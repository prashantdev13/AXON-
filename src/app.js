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
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Module card inspector
const inspector = document.getElementById("moduleInspector");
document.querySelectorAll(".b-card[data-detail]").forEach((card) => {
  card.addEventListener("click", () => {
    if (inspector) {
      inspector.textContent = card.dataset.detail;
    }
  });
});

// Agent pipeline runner
const runBtns = [document.getElementById("runAgentBtn"), document.getElementById("runAgentHeroBtn")].filter(Boolean);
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

function runFlow(customTask) {
  if (running) return;
  const objective = (customTask || (taskInput && taskInput.value) || "Route B2B task across Python, PHP & Java").trim();
  running = true;
  clearTimers();
  flowCards.forEach((c) => c.classList.remove("active", "done"));
  statusEl.textContent = "RUNNING";
  logList.innerHTML = "";
  addLog("TASK", objective);

  const stages = [
    { i: 0, tag: "PLANNER", msg: "Task routed across Axon execution modules." },
    { i: 1, tag: "PYTHON", msg: "backend/python/app.py ready for HTTP/JSON requests." },
    { i: 2, tag: "PHP", msg: "backend/php/api.php ready for API response payload." },
    { i: 3, tag: "JAVA", msg: "backend/java/AxonCore.java core module verified." }
  ];

  stages.forEach((s, idx) => {
    const t1 = idx * 750 + 200;
    const t2 = t1 + 580;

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
    }, stages.length * 750 + 300)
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
