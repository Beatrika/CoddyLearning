/**
 * Lesson 1 — print, +, input, variables: Skulpt + CodeMirror, ?embed=1
 */
(function () {
  "use strict";

  const embed = new URLSearchParams(window.location.search).get("embed") === "1";

  const tabSlides = document.getElementById("tabSlides");
  const tabTasks = document.getElementById("tabTasks");
  const panelSlides = document.getElementById("panelSlides");
  const panelTasks = document.getElementById("panelTasks");
  const deckSlides = document.getElementById("deckSlides");
  const deckPrev = document.getElementById("deckPrev");
  const deckNext = document.getElementById("deckNext");
  const deckMeta = document.getElementById("deckMeta");
  const backLink = document.querySelector(".pl-lesson1-back");
  const lessonWrap = document.querySelector(".pl-lesson1-wrap");

  let slideIndex = 0;
  let slides = [];
  let taskIndex = 0;
  const editors = {};
  let cmReady = typeof CodeMirror !== "undefined";

  if (embed) {
    document.documentElement.classList.add("pl-lesson1-embed");
    if (backLink) backLink.setAttribute("href", "./index.html#meso");
  }

  function setTab(which) {
    const slidesActive = which === "slides";
    if (tabSlides) {
      tabSlides.classList.toggle("is-active", slidesActive);
      tabSlides.setAttribute("aria-selected", slidesActive ? "true" : "false");
    }
    if (tabTasks) {
      tabTasks.classList.toggle("is-active", !slidesActive);
      tabTasks.setAttribute("aria-selected", !slidesActive ? "true" : "false");
    }
    if (panelSlides) panelSlides.hidden = !slidesActive;
    if (panelTasks) panelTasks.hidden = slidesActive;
    if (lessonWrap) lessonWrap.classList.toggle("pl-lesson1-wrap--tasks", !slidesActive);
    requestAnimationFrame(() => initCodeMirrors());
  }

  function updateDeck() {
    slides = deckSlides ? Array.from(deckSlides.querySelectorAll(".pl-slide")) : [];
    slides.forEach((el, i) => el.classList.toggle("is-active", i === slideIndex));
    if (deckMeta) {
      deckMeta.textContent = slides.length ? `${slideIndex + 1} / ${slides.length}` : "";
    }
    if (deckPrev) deckPrev.disabled = slideIndex <= 0;
    if (deckNext) deckNext.disabled = slideIndex >= slides.length - 1;
  }

  function initDeck() {
    if (deckPrev) {
      deckPrev.addEventListener("click", () => {
        slideIndex = Math.max(0, slideIndex - 1);
        updateDeck();
      });
    }
    if (deckNext) {
      deckNext.addEventListener("click", () => {
        slideIndex = Math.min((slides.length || 1) - 1, slideIndex + 1);
        updateDeck();
      });
    }
    updateDeck();
  }

  function initTabs() {
    if (tabSlides) tabSlides.addEventListener("click", () => setTab("slides"));
    if (tabTasks) tabTasks.addEventListener("click", () => setTab("tasks"));
  }

  const stepper = document.getElementById("taskStepper");
  const taskPanels = document.querySelectorAll(".task-panels .task-panel");

  const PROGRESS_KEY = "lwc_python_progress";
  const L1_ID = "1";
  const L1_TASK_COUNT = 7;

  function getAllProgress() {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function getL1TaskBools() {
    const all = getAllProgress();
    const block = all[L1_ID];
    if (block && Array.isArray(block.tasks)) {
      const t = block.tasks.map(Boolean);
      while (t.length < L1_TASK_COUNT) t.push(false);
      return t.slice(0, L1_TASK_COUNT);
    }
    return Array(L1_TASK_COUNT).fill(false);
  }

  function saveL1Tasks(tasks) {
    const all = getAllProgress();
    const done = tasks.every(Boolean);
    all[L1_ID] = {
      tasks: tasks.slice(0, L1_TASK_COUNT),
      completed: done,
      completedAt: done ? Date.now() : null,
    };
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
    } catch (e) {
      /* private mode / quota */
    }
  }

  function updateLesson1StatusUI(tasks) {
    const el = document.getElementById("lesson1StatusBadge");
    if (!el) return;
    const n = tasks.filter(Boolean).length;
    const allDone = n === L1_TASK_COUNT;
    el.textContent = allDone ? "Completed" : `${n}/${L1_TASK_COUNT} tasks`;
    el.classList.toggle("pl-lesson1-status--done", allDone);
    el.setAttribute(
      "aria-label",
      allDone ? "Lesson 1 completed" : `${n} of ${L1_TASK_COUNT} tasks passed`,
    );
  }

  function restoreLesson1Progress() {
    const tasks = getL1TaskBools();
    const btns = stepper && stepper.querySelectorAll(".task-stepper__btn");
    tasks.forEach((done, i) => {
      if (done && btns && btns[i]) btns[i].classList.add("task-stepper__btn--done");
    });
    updateLesson1StatusUI(tasks);
  }

  function updateTaskStepper() {
    if (!stepper) return;
    const btns = stepper.querySelectorAll(".task-stepper__btn");
    btns.forEach((btn, i) => {
      const on = i === taskIndex;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    taskPanels.forEach((p, i) => {
      p.hidden = i !== taskIndex;
    });
    requestAnimationFrame(() => initCodeMirrors());
  }

  if (stepper) {
    stepper.querySelectorAll(".task-stepper__btn").forEach((btn, i) => {
      btn.addEventListener("click", () => {
        taskIndex = i;
        updateTaskStepper();
        initCodeMirrors();
      });
    });
  }

  function initCodeMirrors() {
    if (!cmReady) return;
    document.querySelectorAll("textarea.js-cm").forEach((ta) => {
      if (ta.closest(".task-panel[hidden]")) return;
      const id = ta.id;
      if (!id || editors[id]) return;
      try {
        const cm = CodeMirror.fromTextArea(ta, {
          lineNumbers: true,
          mode: "python",
          theme: "material-darker",
          indentUnit: 4,
          tabSize: 4,
          smartIndent: true,
          viewportMargin: 100,
          styleActiveLine: true,
        });
        editors[id] = cm;
        requestAnimationFrame(() => {
          cm.refresh();
        });
      } catch (e) {
        console.warn("CodeMirror init failed", id, e);
      }
    });
  }

  function getEditorCode(taskNum) {
    const ta = document.querySelector(`#codeTask${taskNum}`);
    if (!ta) return "";
    const cm = editors[`codeTask${taskNum}`];
    return cm ? cm.getValue() : ta.value;
  }

  /**
   * @param {string} code
   * @param {HTMLElement} outEl
   * @param {{ inputAnswers?: string[] }} [opts] — if set, Check uses these instead of window.prompt
   */
  function runSkulpt(code, outEl, opts) {
    opts = opts || {};
    const queue =
      Array.isArray(opts.inputAnswers) && opts.inputAnswers.length > 0
        ? opts.inputAnswers.slice()
        : null;

    function inputfun(prompt) {
      const promptText = prompt != null ? String(prompt) : "";
      function echoPromptAndAnswer(answer) {
        const a = String(answer ?? "");
        outEl.textContent += promptText + a + "\n";
        return a;
      }
      if (queue && queue.length > 0) {
        return Promise.resolve(echoPromptAndAnswer(queue.shift()));
      }
      return new Promise((resolve) => {
        const dialogMsg = promptText || "Input:";
        const v = window.prompt(dialogMsg);
        resolve(echoPromptAndAnswer(v === null ? "" : v));
      });
    }

    if (typeof Sk === "undefined") {
      outEl.textContent = "Python runner is still loading. Try again in a moment.";
      return Promise.resolve();
    }
    outEl.textContent = "";
    function outf(text) {
      outEl.textContent += text;
    }
    function errf(e) {
      outEl.textContent += (e.toString && e.toString()) || String(e);
    }
    Sk.configure({
      output: outf,
      read: (x) => {
        if (Sk.builtinFiles === undefined || Sk.builtinFiles.files[x] === undefined) {
          throw "File not found: '" + x + "'";
        }
        return Sk.builtinFiles.files[x];
      },
      __future__: Sk.python3,
      execLimit: 12000,
      inputfun,
      inputfunTakesPrompt: true,
    });
    return Sk.misceval
      .asyncToPromise(() => Sk.importMainWithBody("<stdin>", false, code, true))
      .catch((err) => errf(err));
  }

  function normalize(s) {
    return String(s || "")
      .trim()
      .replace(/\r\n/g, "\n");
  }

  /**
   * @param {number} taskNum
   * @param {{ expected: string|string[]; checkType?: string; checkInputs?: string[]|null }} options
   */
  function wireTask(taskNum, options) {
    const { expected, checkType = "includes", checkInputs = null } = options || {};

    const runBtn = document.getElementById(`runTask${taskNum}`);
    const checkBtn = document.getElementById(`checkTask${taskNum}`);
    const hintBtn = document.getElementById(`hintTask${taskNum}`);
    const outEl = document.getElementById(`outTask${taskNum}`);
    const fbEl = document.getElementById(`fbTask${taskNum}`);
    const hintPanel = document.getElementById(`hintPanel${taskNum}`);
    const hintText = document.getElementById(`hintText${taskNum}`);

    if (runBtn && outEl) {
      runBtn.addEventListener("click", () => {
        runSkulpt(getEditorCode(taskNum), outEl, {});
      });
    }

    if (checkBtn && fbEl) {
      checkBtn.addEventListener("click", () => {
        if (!outEl) return;
        const runOpts =
          Array.isArray(checkInputs) && checkInputs.length > 0 ? { inputAnswers: checkInputs } : {};
        runSkulpt(getEditorCode(taskNum), outEl, runOpts).then(() => {
          const out = normalize(outEl.textContent);
          let ok = false;
          if (checkType === "includesAll") {
            const parts = Array.isArray(expected) ? expected : [expected];
            ok = parts.every((p) => out.toLowerCase().includes(String(p).toLowerCase()));
          } else if (checkType === "includes") {
            ok = out.toLowerCase().includes(String(expected).toLowerCase());
          } else {
            ok = out.replace(/\s+/g, " ") === String(expected).replace(/\s+/g, " ");
          }
          fbEl.textContent = ok ? "✓ Correct! Nice work." : "Not quite yet — compare with the expected output.";
          fbEl.style.color = ok ? "#15803d" : "#b45309";
          if (ok) {
            const btns = stepper && stepper.querySelectorAll(".task-stepper__btn");
            const btn = btns && btns[taskNum - 1];
            if (btn) btn.classList.add("task-stepper__btn--done");
            const tasks = getL1TaskBools();
            tasks[taskNum - 1] = true;
            saveL1Tasks(tasks);
            updateLesson1StatusUI(tasks);
          }
        });
      });
    }

    if (hintBtn && hintPanel) {
      hintBtn.addEventListener("click", () => {
        hintPanel.hidden = !hintPanel.hidden;
        if (hintText && hintPanel.hidden === false) hintText.focus();
      });
    }
  }

  initTabs();
  initDeck();
  updateTaskStepper();
  restoreLesson1Progress();
  initCodeMirrors();

  wireTask(1, { expected: "python", checkType: "includes" });
  wireTask(2, { expected: ["Hello", "Coddy"], checkType: "includesAll" });
  wireTask(3, { expected: "learn python", checkType: "includes" });
  wireTask(4, { expected: "7", checkType: "exact" });
  wireTask(5, { expected: "River", checkType: "includes", checkInputs: ["River"] });
  wireTask(6, { expected: "Hi You!", checkType: "includes" });
  wireTask(7, {
    expected: ["I love", "Paris"],
    checkType: "includesAll",
    checkInputs: ["Paris"],
  });
})();
