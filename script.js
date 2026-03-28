(function () {
  const year = document.getElementById("year");
  const siteHeader = document.getElementById("siteHeader");
  const headerMenuToggle = document.getElementById("headerMenuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const loginModal = document.getElementById("loginModal");
  const loginBackdrop = document.getElementById("loginBackdrop");
  const loginClose = document.getElementById("loginClose");
  const loginForm = document.getElementById("loginForm");
  const loginEmail = document.getElementById("loginEmail");
  const loginHint = document.getElementById("loginHint");

  const registerModal = document.getElementById("registerModal");
  const registerBackdrop = document.getElementById("registerBackdrop");
  const registerOpen = document.getElementById("registerOpen");
  const registerClose = document.getElementById("registerClose");
  const registerForm = document.getElementById("registerForm");
  const registerHint = document.getElementById("registerHint");
  const regParentFirst = document.getElementById("regParentFirst");
  const registerHaveAccount = document.getElementById("registerHaveAccount");

  if (year) year.textContent = String(new Date().getFullYear());

  function isMobileNavViewport() {
    return window.matchMedia("(max-width: 720px)").matches;
  }

  function syncPrimaryNavA11y(menuOpen) {
    if (!primaryNav || !headerMenuToggle) return;
    if (isMobileNavViewport()) {
      primaryNav.setAttribute("aria-hidden", menuOpen ? "false" : "true");
    } else {
      primaryNav.removeAttribute("aria-hidden");
    }
    headerMenuToggle.setAttribute("aria-expanded", menuOpen ? "true" : "false");
    headerMenuToggle.setAttribute("aria-label", menuOpen ? "Close menu" : "Open menu");
  }

  function setHeaderNavOpen(open) {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-nav-open", Boolean(open));
    syncPrimaryNavA11y(Boolean(open));
  }

  if (siteHeader && headerMenuToggle && primaryNav) {
    headerMenuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setHeaderNavOpen(!siteHeader.classList.contains("is-nav-open"));
    });

    primaryNav.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", () => setHeaderNavOpen(false));
    });

    document.addEventListener("click", (e) => {
      if (!siteHeader.classList.contains("is-nav-open")) return;
      if (siteHeader.contains(e.target)) return;
      setHeaderNavOpen(false);
    });

    window.addEventListener("resize", () => {
      if (!isMobileNavViewport()) setHeaderNavOpen(false);
    });

    syncPrimaryNavA11y(false);
  }

  function bodyLockScroll(lock) {
    document.body.style.overflow = lock ? "hidden" : "";
  }

  function anyModalVisible() {
    const loginOpen = loginModal && !loginModal.hidden;
    const regOpen = registerModal && !registerModal.hidden;
    return Boolean(loginOpen || regOpen);
  }

  function syncBodyScroll() {
    bodyLockScroll(anyModalVisible());
  }

  function setLoginOpen(open) {
    if (!loginModal || !loginBackdrop) return;

    if (open) {
      setHeaderNavOpen(false);
      if (registerModal) registerModal.hidden = true;
      if (registerBackdrop) registerBackdrop.hidden = true;
      loginModal.hidden = false;
      loginBackdrop.hidden = false;
      bodyLockScroll(true);
      if (loginEmail) loginEmail.focus();
      if (loginHint) loginHint.textContent = "";
    } else {
      loginModal.hidden = true;
      loginBackdrop.hidden = true;
      syncBodyScroll();
    }
  }

  function setRegisterOpen(open) {
    if (!registerModal || !registerBackdrop) return;

    if (open) {
      setHeaderNavOpen(false);
      if (loginModal) loginModal.hidden = true;
      if (loginBackdrop) loginBackdrop.hidden = true;
      registerModal.hidden = false;
      registerBackdrop.hidden = false;
      bodyLockScroll(true);
      if (regParentFirst) regParentFirst.focus();
      if (registerHint) registerHint.textContent = "";
    } else {
      registerModal.hidden = true;
      registerBackdrop.hidden = true;
      syncBodyScroll();
    }
  }

  const getStartedEls = document.querySelectorAll(
    '.purchase-btn[href="#start"], .btn--primary[href="#start"]'
  );
  getStartedEls.forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      setLoginOpen(true);
    });
  });

  function wireRegisterOpen(el) {
    if (!el) return;
    el.addEventListener("click", (e) => {
      e.preventDefault();
      setRegisterOpen(true);
    });
  }

  wireRegisterOpen(registerOpen);
  document.querySelectorAll("[data-open-register]").forEach((el) => wireRegisterOpen(el));

  if (loginClose) {
    loginClose.addEventListener("click", () => setLoginOpen(false));
  }

  if (loginBackdrop) {
    loginBackdrop.addEventListener("click", () => setLoginOpen(false));
  }

  if (registerClose) {
    registerClose.addEventListener("click", () => setRegisterOpen(false));
  }

  if (registerBackdrop) {
    registerBackdrop.addEventListener("click", () => setRegisterOpen(false));
  }

  if (registerHaveAccount) {
    registerHaveAccount.addEventListener("click", () => {
      setRegisterOpen(false);
      setLoginOpen(true);
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (registerModal && !registerModal.hidden) setRegisterOpen(false);
    else if (loginModal && !loginModal.hidden) setLoginOpen(false);
    else if (siteHeader && siteHeader.classList.contains("is-nav-open")) setHeaderNavOpen(false);
  });

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = loginEmail ? loginEmail.value.trim() : "";
      const hint = loginHint;
      if (hint) {
        hint.textContent = email ? "Demo UI: login is not connected to a backend." : "Please enter your email.";
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!registerHint) return;

      const fd = new FormData(registerForm);
      const parentFirst = String(fd.get("parent_first") || "").trim();
      const parentLast = String(fd.get("parent_last") || "").trim();
      const childFirst = String(fd.get("child_first") || "").trim();
      const childLast = String(fd.get("child_last") || "").trim();
      const age = String(fd.get("child_age") || "").trim();
      const phone = String(fd.get("contact_phone") || "").trim();

      if (!parentFirst || !parentLast || !childFirst || !childLast || !age || !phone) {
        registerHint.textContent = "Ju lutem plotësoni të gjitha fushat e detyrueshme.";
        return;
      }

      const ageNum = Number(age);
      if (Number.isNaN(ageNum) || ageNum < 3 || ageNum > 18) {
        registerHint.textContent = "Mosha duhet të jetë midis 3 dhe 18.";
        return;
      }

      registerHint.textContent =
        "Faleminderit! Aplikimi u regjistrua. Do t’ju kontaktojmë së shpejti me numrin që dhatë.";
      registerForm.reset();
    });
  }

  const whyChooseVideo = document.getElementById("whyChooseIntroVideo");
  const whyChooseEndcard = document.getElementById("whyChooseVideoEndcard");
  if (whyChooseVideo && whyChooseEndcard) {
    let whyChooseCoverPending = true;

    function hideEndcard() {
      whyChooseEndcard.classList.remove("is-visible");
      whyChooseEndcard.setAttribute("aria-hidden", "true");
    }
    function showEndcard() {
      whyChooseEndcard.classList.add("is-visible");
      whyChooseEndcard.setAttribute("aria-hidden", "false");
    }

    function applyCoverAt4s() {
      if (!whyChooseCoverPending) return;
      const d = whyChooseVideo.duration;
      if (!d || !Number.isFinite(d)) return;
      const t = Math.min(4, Math.max(0, d - 0.08));
      whyChooseVideo.currentTime = t;
    }

    whyChooseVideo.addEventListener("loadedmetadata", applyCoverAt4s);
    whyChooseVideo.addEventListener("canplay", applyCoverAt4s);

    whyChooseVideo.addEventListener("play", () => {
      if (whyChooseCoverPending) {
        whyChooseCoverPending = false;
        whyChooseVideo.currentTime = 0;
      }
      hideEndcard();
    });

    whyChooseVideo.addEventListener("seeking", () => {
      if (whyChooseVideo.currentTime < whyChooseVideo.duration - 0.15) {
        hideEndcard();
      }
    });
    whyChooseVideo.addEventListener("ended", showEndcard);
  }

  const whyChooseSection = document.getElementById("pse");
  if (whyChooseSection && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    whyChooseSection.classList.add("why-choose--visible");
  } else if (whyChooseSection && typeof IntersectionObserver !== "undefined") {
    whyChooseSection.classList.add("why-choose--observe");

    let whyChooseRevealed = false;
    let whyIo = null;

    function revealWhyChoose() {
      if (whyChooseRevealed) return;
      whyChooseRevealed = true;
      whyChooseSection.classList.add("why-choose--visible");
      if (whyIo) {
        whyIo.disconnect();
        whyIo = null;
      }
    }

    function whyChooseTouchesViewport() {
      const r = whyChooseSection.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return r.top < vh && r.bottom > 0;
    }

    whyIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealWhyChoose();
          }
        });
      },
      {
        root: null,
        /* Zgjeron zonën poshtë: animacioni nis kur je duke scrolluar drejt seksionit, jo vetëm pas refresh */
        rootMargin: "0px 0px 18% 0px",
        threshold: 0,
      }
    );

    whyIo.observe(whyChooseSection);

    /* Pas layout-it: nëse seksioni është tashmë në ekran (refresh / #pse), shfaq menjëherë */
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (whyChooseTouchesViewport()) {
          revealWhyChoose();
        }
      });
    });

    window.addEventListener(
      "hashchange",
      () => {
        if (location.hash === "#pse") {
          requestAnimationFrame(() => {
            if (whyChooseTouchesViewport()) {
              revealWhyChoose();
            }
          });
        }
      },
      false
    );
  } else if (whyChooseSection) {
    whyChooseSection.classList.add("why-choose--visible");
  }

  (function initWhyChooseTriptych() {
    const root = document.querySelector(".why-choose__triptych");
    const section = document.getElementById("pse");
    if (!root || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let started = false;
    const intervalsMs = [5200, 6400, 5800];

    function start() {
      if (started) return;
      started = true;
      root.querySelectorAll(".why-choose__col").forEach((col, idx) => {
        const slides = col.querySelectorAll(".why-choose__slide");
        if (slides.length < 2) return;
        let i = 0;
        window.setInterval(() => {
          slides[i].classList.remove("is-active");
          i = (i + 1) % slides.length;
          slides[i].classList.add("is-active");
        }, intervalsMs[idx % intervalsMs.length]);
      });
    }

    if (section.classList.contains("why-choose--visible")) {
      start();
    } else {
      const mo = new MutationObserver(() => {
        if (section.classList.contains("why-choose--visible")) {
          start();
          mo.disconnect();
        }
      });
      mo.observe(section, { attributes: true, attributeFilter: ["class"] });
    }
  })();

  const reviewsGrid = document.getElementById("reviewsGrid");
  const reviewsToggleMore = document.getElementById("reviewsToggleMore");
  if (reviewsGrid && reviewsToggleMore) {
    reviewsToggleMore.addEventListener("click", () => {
      const expanded = reviewsGrid.classList.toggle("coddy-reviews__grid--expanded");
      reviewsToggleMore.setAttribute("aria-expanded", expanded ? "true" : "false");
      reviewsToggleMore.textContent = expanded ? "Shiko më pak" : "Shiko më shumë";
    });
  }

  if (location.hash === "#regjistrohu" && registerModal && registerBackdrop) {
    setRegisterOpen(true);
    history.replaceState(null, "", location.pathname + location.search);
  }
})();
