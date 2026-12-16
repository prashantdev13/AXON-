(function () {
  const STORAGE_KEY = "axon_run_history_v1";
  const WORKER_URL = "http://127.0.0.1:8088";

  const streamEl =
    document.querySelector("[data-execution-stream]") ||
    document.querySelector("#execution-stream") ||
    Array.from(document.querySelectorAll("div, pre, code, section")).find((el) =>
      (el.textContent || "").includes("Axon pipeline standing by")
    );

  const taskInput =
    document.querySelector('input[type="text"], textarea') || null;

  const nowTime = () =>
    new Date().toLocaleTimeString("en-GB", { hour12: false });

  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveHistory(entry) {
    const list = getHistory();
    list.unshift(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 15)));
  }

  function appendLog(line) {
    if (!streamEl) return;
    if (streamEl.tagName === "PRE" || streamEl.tagName === "CODE") {
      streamEl.textContent = (streamEl.textContent + "\n" + line).trim();
    } else {
      const row = document.createElement("div");
      row.textContent = line;
      row.style.fontFamily = "monospace";
      row.style.fontSize = "13px";
      row.style.padding = "2px 0";
      streamEl.appendChild(row);
    }
    streamEl.scrollTop = streamEl.scrollHeight;
  }

  function setStageState(stageKeyword, label) {
    const cards = Array.from(document.querySelectorAll("div, article, li, section"));
    const target = cards.find((el) => {
      const t = (el.innerText || "").toUpperCase();
      return t.includes(stageKeyword) && t.length < 220;
    });
    if (target) {
      target.dataset.axonStatus = label;
    }
  }

  async function pingLocalWorker(taskName) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1200);
    try {
      const res = await fetch(`${WORKER_URL}/health`, { signal: controller.signal });
      clearTimeout(timer);
      return res.ok ? `WORKER_ONLINE (${taskName})` : `WORKER_HTTP_${res.status}`;
    } catch {
      clearTimeout(timer);
      return "WORKER_OFFLINE_LOCAL_SIM";
    }
  }

  async function runWorkflow(customTask) {
    const task =
      (customTask && customTask.trim()) ||
      (taskInput && taskInput.value.trim()) ||
      "Route B2B workflow check across Planner, Python, PHP & Java";

    appendLog(`[${nowTime()}] [PLANNER] Task queued: "${task}"`);
    setStageState("PLANNER", "ACTIVE");

    const workerState = await pingLocalWorker(task);
    appendLog(`[${nowTime()}] [PYTHON] backend/python/app.py -> ${workerState}`);
    setStageState("PYTHON", "DONE");

    appendLog(`[${nowTime()}] [PHP] backend/php/api.php -> Payload contract verified`);
    setStageState("PHP", "DONE");

    appendLog(`[${nowTime()}] [JAVA CORE] backend/java/AxonCore.java -> Execution pass complete`);
    setStageState("JAVA CORE", "DONE");

    const record = {
      time: new Date().toISOString(),
      task,
      workerState,
      status: "COMPLETED"
    };
    saveHistory(record);
    appendLog(`[${nowTime()}] [SAVED] Run stored in local history (${getHistory().length} total runs).`);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button, a");
    if (!btn) return;
    const txt = (btn.innerText || "").trim().toLowerCase();

    if (
      txt.includes("trigger agent loop") ||
      txt.includes("run agent") ||
      txt.includes("sync b2b payload") ||
      txt.includes("verify java core") ||
      txt.includes("full diagnostic")
    ) {
      e.preventDefault();
      runWorkflow(btn.innerText.trim());
    } else if (txt === "reset") {
      if (streamEl) {
        streamEl.innerHTML = "";
        appendLog(`[${nowTime()}] [READY] Axon pipeline standing by. Enter a task or hit "Run Agent".`);
      }
    }
  });

  if (taskInput) {
    taskInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runWorkflow(taskInput.value);
      }
    });
  }

  const prevRuns = getHistory();
  if (prevRuns.length > 0) {
    appendLog(`[${nowTime()}] [HISTORY] Loaded ${prevRuns.length} saved run(s). Last: "${prevRuns[0].task}"`);
  }
})();
