/**
 * Lesson 2 — slides + kuiz (pyetje A–D), pa terminal / Skulpt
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
  const statusBadge = document.getElementById("lesson2StatusBadge");

  let slideIndex = 0;
  let slides = [];
  let taskIndex = 0;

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
  const taskPanels = document.querySelectorAll(".task-panels--quiz .task-panel");

  const PROGRESS_KEY = "lwc_python_progress";
  const L2_ID = "2";
  const L2_TASK_COUNT = 8;

  /** Indeksi 0-based i opsionit të saktë për çdo pyetje (vlera e radio input) */
  const QUIZ_CORRECT = ["1", "0", "1", "0", "0", "0", "0", "0"];

  function getAllProgress() {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function getL2TaskBools() {
    const all = getAllProgress();
    const block = all[L2_ID];
    if (block && Array.isArray(block.tasks)) {
      const t = block.tasks.map(Boolean);
      while (t.length < L2_TASK_COUNT) t.push(false);
      return t.slice(0, L2_TASK_COUNT);
    }
    return Array(L2_TASK_COUNT).fill(false);
  }

  function saveL2Tasks(tasks) {
    const all = getAllProgress();
    const done = tasks.every(Boolean);
    all[L2_ID] = {
      tasks: tasks.slice(0, L2_TASK_COUNT),
      completed: done,
      completedAt: done ? Date.now() : null,
    };
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
    } catch (e) {
      /* private mode / quota */
    }
  }

  function updateLesson2StatusUI(tasks) {
    if (!statusBadge) return;
    const n = tasks.filter(Boolean).length;
    const allDone = n === L2_TASK_COUNT;
    statusBadge.textContent = allDone ? "Completed" : `${n}/${L2_TASK_COUNT} pyetje`;
    statusBadge.classList.toggle("pl-lesson1-status--done", allDone);
    statusBadge.setAttribute(
      "aria-label",
      allDone ? "Lesson 2 completed" : `${n} of ${L2_TASK_COUNT} quiz questions passed`,
    );
  }

  function restoreLesson2Progress() {
    const tasks = getL2TaskBools();
    const btns = stepper && stepper.querySelectorAll(".task-stepper__btn");
    tasks.forEach((done, i) => {
      if (done && btns && btns[i]) btns[i].classList.add("task-stepper__btn--done");
    });
    updateLesson2StatusUI(tasks);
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
  }

  if (stepper) {
    stepper.querySelectorAll(".task-stepper__btn").forEach((btn, i) => {
      btn.addEventListener("click", () => {
        taskIndex = i;
        updateTaskStepper();
      });
    });
  }

  function wireQuizTask(taskNum) {
    const correct = QUIZ_CORRECT[taskNum - 1];
    const name = `l2q${taskNum}`;
    const panel = document.querySelector(`.task-panel[data-task="${taskNum}"]`);
    const checkBtn = document.getElementById(`checkTask${taskNum}`);
    const fbEl = document.getElementById(`fbTask${taskNum}`);
    const hintBtn = document.getElementById(`hintTask${taskNum}`);
    const hintPanel = document.getElementById(`hintPanel${taskNum}`);
    const hintText = document.getElementById(`hintText${taskNum}`);

    if (checkBtn && fbEl && panel) {
      checkBtn.addEventListener("click", () => {
        const sel = panel.querySelector(`input[name="${name}"]:checked`);
        if (!sel) {
          fbEl.textContent = "Zgjidh një opsion (A–D), pastaj Kontrollo.";
          fbEl.style.color = "#b45309";
          return;
        }
        const ok = sel.value === correct;
        fbEl.textContent = ok ? "✓ Saktë!" : "Jo plotësisht — provo përsëri ose Ndihmë.";
        fbEl.style.color = ok ? "#15803d" : "#b45309";
        if (ok) {
          const btns = stepper && stepper.querySelectorAll(".task-stepper__btn");
          const btn = btns && btns[taskNum - 1];
          if (btn) btn.classList.add("task-stepper__btn--done");
          const tasks = getL2TaskBools();
          tasks[taskNum - 1] = true;
          saveL2Tasks(tasks);
          updateLesson2StatusUI(tasks);
        }
      });
    }

    if (hintBtn && hintPanel) {
      hintBtn.addEventListener("click", () => {
        hintPanel.hidden = !hintPanel.hidden;
        if (hintText && !hintPanel.hidden) hintText.focus();
      });
    }
  }

  initTabs();
  initDeck();
  updateTaskStepper();
  restoreLesson2Progress();

  for (let i = 1; i <= L2_TASK_COUNT; i++) {
    wireQuizTask(i);
  }
})();
