(function () {
  const slot = document.documentElement.getAttribute("data-lesson-code-slot") || "1";
  const STORAGE_KEY = "lwc_python_lesson_code_" + slot;

  const toggle = document.getElementById("lessonUploadToggle");
  const panel = document.getElementById("lessonUploadPanel");

  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      const closed = panel.hasAttribute("hidden");
      if (closed) {
        panel.removeAttribute("hidden");
        toggle.setAttribute("aria-expanded", "true");
        const ta = document.getElementById("lessonCodeUploadTextarea");
        if (ta) requestAnimationFrame(() => ta.focus());
      } else {
        panel.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const ta = document.getElementById("lessonCodeUploadTextarea");
  const fileInput = document.getElementById("lessonCodeUploadFile");
  const pickBtn = document.getElementById("lessonCodeUploadPickFile");
  const saveBtn = document.getElementById("lessonCodeUploadSave");
  const dlBtn = document.getElementById("lessonCodeUploadDownload");
  const copyBtn = document.getElementById("lessonCodeUploadCopy");
  const clearBtn = document.getElementById("lessonCodeUploadClear");
  const statusEl = document.getElementById("lessonCodeUploadStatus");

  if (!ta) return;

  function setStatus(msg, ok) {
    if (!statusEl) return;
    statusEl.textContent = msg || "";
    statusEl.style.color = ok === false ? "#b45309" : "#15803d";
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) ta.value = saved;
  } catch (e) {
    /* ignore */
  }

  if (pickBtn && fileInput) {
    pickBtn.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        ta.value = String(reader.result || "");
        setStatus('U lexua skedari "' + f.name + '".', true);
        fileInput.value = "";
      };
      reader.onerror = () => setStatus("Nuk u lexua skedari. Provo përsëri.", false);
      reader.readAsText(f);
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      try {
        localStorage.setItem(STORAGE_KEY, ta.value);
        setStatus("Ruajtur në këtë shfletues (në këtë pajisje).", true);
      } catch (e) {
        setStatus("Ruajtja dështoi (private mode ose hapësirë e plotë).", false);
      }
    });
  }

  if (dlBtn) {
    dlBtn.addEventListener("click", () => {
      const code = ta.value;
      if (!code.trim()) {
        setStatus("Shto pak kod para se të shkarkosh.", false);
        return;
      }
      const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const d = new Date();
      const stamp =
        d.getFullYear() +
        "-" +
        String(d.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(d.getDate()).padStart(2, "0");
      a.href = url;
      a.download = `coddy-python-l${slot}-${stamp}.py`;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setStatus("Shkarkimi filloi (.py).", true);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const code = ta.value;
      if (!code.trim()) {
        setStatus("Nuk ka çfarë kopjosh — shto kod.", false);
        return;
      }
      try {
        await navigator.clipboard.writeText(code);
        setStatus("Kopjuar në clipboard.", true);
      } catch (e) {
        setStatus("Kopjimi dështoi — zgjidh tekstin manualisht.", false);
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      ta.value = "";
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        /* ignore */
      }
      setStatus("U pastrua.", true);
    });
  }
})();
