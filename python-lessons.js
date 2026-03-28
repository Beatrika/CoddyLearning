/**
 * Python lessons list — Lessons 1–2 open full pages. ?embed=1 → lesson 1 embed URL.
 */
(function () {
  "use strict";

  const embed = new URLSearchParams(window.location.search).get("embed") === "1";
  if (embed) {
    window.location.replace("./python-lesson-1.html?embed=1");
    return;
  }

  const soonDialog = document.getElementById("soonDialog");
  const soonClose = document.getElementById("soonClose");

  function initLessonCards() {
    const lesson1Btn = document.querySelector('.lesson-card[data-lesson="1"]:not(.lesson-card--locked)');
    if (lesson1Btn) {
      lesson1Btn.addEventListener("click", () => {
        window.location.href = "./python-lesson-1.html";
      });
    }
    const lesson2Btn = document.querySelector('.lesson-card[data-lesson="2"]:not(.lesson-card--locked)');
    if (lesson2Btn) {
      lesson2Btn.addEventListener("click", () => {
        window.location.href = "./python-lesson-2.html";
      });
    }
  }

  if (soonClose && soonDialog) {
    soonClose.addEventListener("click", () => soonDialog.close());
    soonDialog.addEventListener("click", (e) => {
      if (e.target === soonDialog) soonDialog.close();
    });
  }

  const plYear = document.getElementById("plYear");
  if (plYear) plYear.textContent = String(new Date().getFullYear());

  const PROGRESS_KEY = "lwc_python_progress";
  const L1_COUNT = 7;
  const L2_COUNT = 8;
  const TOTAL_TASKS = L1_COUNT + L2_COUNT;

  function parseTasks(block, count) {
    const t = block && block.tasks;
    if (!Array.isArray(t)) return Array(count).fill(false);
    const b = t.map(Boolean);
    while (b.length < count) b.push(false);
    return b.slice(0, count);
  }

  function getLessonTaskBools(id, count) {
    try {
      const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
      return parseTasks(all[id], count);
    } catch (e) {
      return Array(count).fill(false);
    }
  }

  function refreshProgressFromStorage() {
    const t1 = getLessonTaskBools("1", L1_COUNT);
    const t2 = getLessonTaskBools("2", L2_COUNT);
    const d1 = t1.filter(Boolean).length;
    const d2 = t2.filter(Boolean).length;
    const l1Complete = d1 === L1_COUNT;
    const l2Complete = d2 === L2_COUNT;
    const doneAll = d1 + d2;
    const pct = Math.round((doneAll / TOTAL_TASKS) * 100);

    const fill = document.getElementById("plProgressFill");
    if (fill) fill.style.width = `${pct}%`;

    const bar = document.getElementById("plProgressBar");
    if (bar) bar.setAttribute("aria-valuenow", String(pct));

    const l1El = document.getElementById("plProgressL1");
    if (l1El) l1El.textContent = `${d1} / ${L1_COUNT}`;

    const l2El = document.getElementById("plProgressL2");
    if (l2El) l2El.textContent = `${d2} / ${L2_COUNT}`;

    const pctEl = document.getElementById("plProgressPct");
    if (pctEl) pctEl.textContent = `${pct}%`;

    const lessonsDone = (l1Complete ? 1 : 0) + (l2Complete ? 1 : 0);
    const lessonsEl = document.getElementById("plProgressLessons");
    if (lessonsEl) lessonsEl.textContent = `${lessonsDone} / 30`;

    const sub = document.getElementById("plProgressSub");
    if (sub) {
      if (l1Complete && l2Complete) {
        sub.innerHTML =
          "<strong>Lessons 1–2 completed.</strong> Great work — more lessons soon.";
      } else {
        sub.innerHTML = `Pass tasks with <strong>Check</strong> after <strong>Run</strong>. (L1: ${d1}/${L1_COUNT} · L2: ${d2}/${L2_COUNT})`;
      }
    }

    const card1 = document.querySelector('.lesson-card[data-lesson="1"]');
    if (card1) card1.classList.toggle("lesson-card--completed", l1Complete);
    const badge1 = document.getElementById("lessonCard1Completed");
    if (badge1) badge1.hidden = !l1Complete;

    const card2 = document.querySelector('.lesson-card[data-lesson="2"]');
    if (card2) card2.classList.toggle("lesson-card--completed", l2Complete);
    const badge2 = document.getElementById("lessonCard2Completed");
    if (badge2) badge2.hidden = !l2Complete;
  }

  window.addEventListener("storage", (e) => {
    if (e.key === PROGRESS_KEY) refreshProgressFromStorage();
  });

  initLessonCards();
  refreshProgressFromStorage();
})();
