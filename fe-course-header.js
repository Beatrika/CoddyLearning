(function () {
  const feYear = document.getElementById("feYear");
  if (feYear) feYear.textContent = String(new Date().getFullYear());

  const siteHeader = document.getElementById("feSiteHeader");
  const menuToggle = document.getElementById("feHeaderMenuToggle");
  const primaryNav = document.getElementById("fePrimaryNav");
  if (!siteHeader || !menuToggle || !primaryNav) return;

  function isMobileNavViewport() {
    return window.matchMedia("(max-width: 720px)").matches;
  }

  function syncNavA11y(open) {
    if (isMobileNavViewport()) {
      primaryNav.setAttribute("aria-hidden", open ? "false" : "true");
    } else {
      primaryNav.removeAttribute("aria-hidden");
    }
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "Mbyll menunë" : "Hap menunë");
  }

  function setFeNavOpen(open) {
    siteHeader.classList.toggle("is-fe-nav-open", Boolean(open));
    syncNavA11y(Boolean(open));
  }

  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setFeNavOpen(!siteHeader.classList.contains("is-fe-nav-open"));
  });

  primaryNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setFeNavOpen(false));
  });

  document.addEventListener("click", (e) => {
    if (!siteHeader.classList.contains("is-fe-nav-open")) return;
    if (siteHeader.contains(e.target)) return;
    setFeNavOpen(false);
  });

  window.addEventListener("resize", () => {
    if (!isMobileNavViewport()) setFeNavOpen(false);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (siteHeader.classList.contains("is-fe-nav-open")) setFeNavOpen(false);
  });

  syncNavA11y(false);
})();
