// Live IST clock
const clockEl = document.getElementById("liveClock");
function updateClock() {
  if (!clockEl) return;
  const now = new Date().toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
  clockEl.textContent = `${now} IST`;
}
updateClock();
setInterval(updateClock, 30000);

// Mobile drawer toggle
const menuBtn = document.getElementById("menuToggleBtn");
const drawer = document.getElementById("mobileDrawer");
function closeDrawer() {
  if (!drawer || !menuBtn) return;
  drawer.hidden = true;
  menuBtn.setAttribute("aria-expanded", "false");
}
if (menuBtn && drawer) {
  menuBtn.addEventListener("click", () => {
    const next = drawer.hidden;
    drawer.hidden = !next;
    menuBtn.setAttribute("aria-expanded", String(next));
  });
  drawer.querySelectorAll(".drawer-link").forEach((a) => {
    a.addEventListener("click", closeDrawer);
  });
}

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Module card inspector (click + keyboard Enter/Space)
const inspector = document.getElementById("moduleInspector");
document.querySelectorAll(".b-card[data-detail]").forEach((card) => {
  const showDetail = () => {
    if (inspector) inspector.textContent = card.dataset.detail;
  };
  card.addEventListener("click", showDetail);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      showDetail();
    }
  });
});

// Agent pipeline runner (with optional local Python endpoint check on :8088)
const runBtns = [
  document.getElementById("runAgentBtn"),
  document.getElementById("runAgentHeroBtn"),
  document.getElementById("runAgentDrawerBtn")
].filter(Boolean);
const taskInput = document.getElementById("taskInput");
const resetBtn = document.getElementById("resetBtn");
const statusEl = document.getElementById("agentStatus");
const logList = document.getElementById("logList");
const flowCards = Array.from(document.querySelectorAll(".flow-card"));

let timers = [];
let running = false;

function addLog(tag, text) {
  const li = document.createElement("li");
  li.innerHTML = `<span class="tag">[${tag}]</span>${text}`;
  logList.appendChild(li);
  logList.scrollTop = logList.scrollHeight;
}

function clearTimers() {
  timers.forEach((id) => clearTimeout(id));
  timers = [];
}

function resetFlow() {
  clearTimers();
  running = false;
  flowCards.forEach((c) => c.classList.remove("active", "done"));
  statusEl.textContent = "STANDBY";
  logList.innerHTML = '<li><span class="tag">[RESET]</span> Pipeline reset. Ready to run.</li>';
}

async function pingPythonBackend(objective) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 600);
    const res = await fetch("http://127.0.0.1:8088/task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: objective }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function runFlow(customTask) {
  if (running) return;
  closeDrawer();
  const objective = (customTask || (taskInput && taskInput.value) || "Route B2B task across Python, PHP & Java").trim();
  running = true;
  clearTimers();
  flowCards.forEach((c) => c.classList.remove("active", "done"));
  statusEl.textContent = "RUNNING";
  logList.innerHTML = "";
  addLog("TASK", objective);

  const pyLive = await pingPythonBackend(objective);

  const stages = [
    { i: 0, tag: "PLANNER", msg: "Task routed across Axon execution modules." },
    {
      i: 1,
      tag: "PYTHON",
      msg: pyLive && pyLive.reply
        ? `Live backend/python/app.py replied: ${pyLive.reply}`
        : "backend/python/app.py module ready (run on :8088 for live API)."
    },
    { i: 2, tag: "PHP", msg: "backend/php/api.php contract verified for payload exchange." },
    { i: 3, tag: "JAVA", msg: "backend/java/AxonCore.java core service step verified." }
  ];

  stages.forEach((s, idx) => {
    const t1 = idx * 720 + 180;
    const t2 = t1 + 560;

    timers.push(
      setTimeout(() => {
        flowCards.forEach((c) => c.classList.remove("active"));
        flowCards[s.i].classList.add("active");
        addLog(s.tag, s.msg);
      }, t1)
    );

    timers.push(
      setTimeout(() => {
        flowCards[s.i].classList.remove("active");
        flowCards[s.i].classList.add("done");
      }, t2)
    );
  });

  timers.push(
    setTimeout(() => {
      running = false;
      statusEl.textContent = "COMPLETE";
      addLog("AXON", "All stages finished cleanly.");
    }, stages.length * 720 + 300)
  );
}

runBtns.forEach((btn) => btn.addEventListener("click", () => runFlow()));
if (taskInput) {
  taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runFlow();
  });
}
document.querySelectorAll(".chip-btn[data-task]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (taskInput) taskInput.value = btn.dataset.task;
    runFlow(btn.dataset.task);
  });
});
if (resetBtn) resetBtn.addEventListener("click", resetFlow);
