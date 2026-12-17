/* ADIB LIQUID GLASS UI V3 — Auto-detect DOM, kill mojibake, pull-down Focus */
(function () {
  if (window.__adibUiV3Loaded) return;
  window.__adibUiV3Loaded = true;

  const JUNK_PREFIX = /^(?:[\s?\uFFFD\u2022\u25CF\u25CB\u25D0\u263D\u263E\u266A\u266B\u2726\u2728\u2764\uFE0F]|\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDFFF])+/g;

  function cleanLeadingTextNodes(el, fallbackText) {
    if (!el) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (node.nodeValue && node.nodeValue.trim().length > 0) {
        const cleaned = node.nodeValue.replace(JUNK_PREFIX, "");
        if (cleaned !== node.nodeValue) {
          node.nodeValue = cleaned.trimStart();
        }
        break;
      }
      node = walker.nextNode();
    }
    if (fallbackText && !(el.textContent || "").trim()) {
      el.textContent = fallbackText;
    }
  }

  function hideEtaClutter() {
    const eta = document.getElementById("novel-read-eta");
    if (eta) eta.classList.add("v3-hidden-clutter");
    document.querySelectorAll("span, small, div").forEach((el) => {
      if (el.children.length > 0) return;
      const t = el.textContent || "";
      if (/sisa\s*~\s*\d+\s*mnt/i.test(t) || (/\d+\s*%/.test(t) && /mnt/i.test(t)) || t.includes("\uFFFD")) {
        if (/mnt/i.test(t) || /sisa/i.test(t)) {
          el.classList.add("v3-hidden-clutter");
        }
      }
    });
  }

  function boot() {
    const html = document.documentElement;
    const body = document.body;

    function ensureDiv(id) {
      let d = document.getElementById(id);
      if (!d) {
        d = document.createElement("div");
        d.id = id;
        d.setAttribute("aria-hidden", "true");
        body.appendChild(d);
      }
      return d;
    }

    ensureDiv("v3-aura");
    ensureDiv("v3-grain");
    ensureDiv("v3-grip");
    const toast = ensureDiv("v3-toast");
    let toastTimer = null;
    function showToast(msg, ms = 1750) {
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), ms);
    }

    // Deteksi elemen existing dari screenshot tanpa bergantung satu ID saja
    const badgeEl = document.getElementById("bgm-lyric-badge");
    const focusBtn = document.getElementById("sp-zen-focus-btn");
    const themeBtn = document.getElementById("novel-theme-btn");
    const offsetMinus = document.getElementById("bgm-offset-minus");
    const progressEl = document.getElementById("bgm-lyric-progress");
    const audioEl = document.getElementById("bgm-audio-player") || document.querySelector("audio");
    const webtoonDock = document.querySelector(".webtoon-dock");

    const pillEl = document.getElementById("adib-pullup-pill")
      || document.querySelector(".adib-pullup-pill, .pullup-pill, [id*='pullup-pill']");

    const sheetEl = document.getElementById("adib-pullup-sheet")
      || document.querySelector(".adib-pullup-sheet, .pullup-sheet")
      || (badgeEl && badgeEl.closest("[class*='sheet'], [id*='sheet']"));

    let dockRoot = document.getElementById("adib-pullup-dock")
      || document.querySelector(".adib-pullup-dock, #pullup-sanctuary, .pullup-sanctuary, .pullup-dock");

    if (!dockRoot && pillEl) {
      let cur = pillEl.parentElement;
      while (cur && cur !== body) {
        if (getComputedStyle(cur).position === "fixed") {
          dockRoot = cur;
          break;
        }
        cur = cur.parentElement;
      }
    }

    if (dockRoot) dockRoot.classList.add("v3-dock-root");
    if (sheetEl) sheetEl.classList.add("v3-sheet");
    if (pillEl) pillEl.classList.add("v3-pill");

    // Tandai header row & actions row agar layout simetris
    if (badgeEl) {
      const headRow = badgeEl.closest(".pullup-sheet-head") || badgeEl.parentElement;
      if (headRow) {
        headRow.classList.add("v3-sheet-head");
      }
    }
    if (offsetMinus && offsetMinus.parentElement) {
      offsetMinus.parentElement.classList.add("v3-offset-group");
    }
    if (focusBtn && focusBtn.parentElement) {
      focusBtn.parentElement.classList.add("v3-actions-row");
    }

    // Bersihkan karakter rusak (?) & (U+FFFD) & emoji jelek sekarang + pantau perubahan
    function sanitizeAll() {
      hideEtaClutter();

      if (badgeEl) {
        cleanLeadingTextNodes(badgeEl, "INTRO");
        const bText = (badgeEl.textContent || "").replace(/\uFFFD/g, "").replace(/^\?+\s*/, "").trim();
        if (bText && badgeEl.textContent !== bText) badgeEl.textContent = bText;
      }

      if (focusBtn) {
        cleanLeadingTextNodes(focusBtn);
        focusBtn.classList.add("v3-btn-ico");
      }
      if (themeBtn) {
        cleanLeadingTextNodes(themeBtn);
        themeBtn.classList.add("v3-btn-ico");
        // Rapikan "Kertas: Malam" -> "Tema: Malam"
        const walker = document.createTreeWalker(themeBtn, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const n = walker.currentNode;
          if (/Kertas:/i.test(n.nodeValue)) {
            n.nodeValue = n.nodeValue.replace(/Kertas:\s*/i, "");
          }
        }
      }

      if (pillEl) {
        // Cari tag Makna
        pillEl.querySelectorAll("span, div, button").forEach((el) => {
          const txt = (el.textContent || "").trim();
          if (/^[\s?\uFFFD\uD83D\uDCD6]*Makna$/i.test(txt) && el.children.length <= 1) {
            cleanLeadingTextNodes(el, "Makna");
            el.classList.add("v3-makna-tag");
          }
          if (el.children.length === 0 && /^[\s?\uFFFD\u266A\u266B\uD83C\uDFB5]+$/.test(txt)) {
            el.classList.add("v3-pill-old-icon");
          }
          if (el.children.length === 0 && /Ketuk lagu di bawah atau tarik panah ke atas/i.test(txt)) {
            el.textContent = "Tarik atas untuk lirik & fokus";
          }
        });

        // Pasang equalizer 3 batang di kiri pill jika belum ada
        if (!pillEl.querySelector(".v3-eq")) {
          const eq = document.createElement("span");
          eq.className = "v3-eq";
          eq.setAttribute("aria-hidden", "true");
          eq.innerHTML = "<i></i><i></i><i></i>";
          pillEl.insertBefore(eq, pillEl.firstChild);
        }

        // Rapikan tombol panah di kanan pill
        const arrowBtn = pillEl.querySelector("button[class*='arrow'], #adib-pullup-toggle");
        if (arrowBtn) arrowBtn.classList.add("v3-arrow-btn");
      }
    }

    sanitizeAll();

    // Observer agar saat lagu/JS lama update teks, ikon/badge tetap bersih bebas ? atau U+FFFD
    const watchTarget = dockRoot || sheetEl || pillEl;
    if (watchTarget) {
      let mutLock = false;
      const mo = new MutationObserver(() => {
        if (mutLock) return;
        mutLock = true;
        try {
          hideEtaClutter();
          if (badgeEl) {
            const raw = badgeEl.textContent || "";
            const fixed = raw.replace(JUNK_PREFIX, "").replace(/\uFFFD/g, "").trim() || "INTRO";
            if (raw.trim() !== fixed) badgeEl.textContent = fixed;
          }
          if (themeBtn) {
            cleanLeadingTextNodes(themeBtn);
          }
          if (focusBtn) {
            cleanLeadingTextNodes(focusBtn);
          }
        } finally {
          setTimeout(() => { mutLock = false; }, 0);
        }
      });
      mo.observe(watchTarget, { childList: true, subtree: true, characterData: true });
    }

    // Hitung posisi pill otomatis tepat 12px di atas .webtoon-dock agar TIDAK pernah overlap
    function syncGeometry() {
      if (!webtoonDock) return;
      const r = webtoonDock.getBoundingClientRect();
      const occupiedBottom = Math.max(0, window.innerHeight - r.top);
      if (occupiedBottom > 24 && occupiedBottom < 220) {
        html.style.setProperty("--v3-pill-bottom", Math.round(occupiedBottom + 12) + "px");
        const targetW = Math.min(560, Math.max(Math.round(r.width + 24), 460));
        html.style.setProperty("--v3-dock-w", targetW + "px");
      }
    }
    syncGeometry();
    window.addEventListener("resize", syncGeometry, { passive: true });
    if ("ResizeObserver" in window && webtoonDock) {
      new ResizeObserver(syncGeometry).observe(webtoonDock);
    }

    // Sync status audio untuk equalizer & breathing aura
    if (audioEl) {
      const syncAudio = () => {
        body.classList.toggle("v3-audio-playing", !audioEl.paused && !audioEl.ended);
      };
      ["play", "pause", "ended"].forEach((ev) => audioEl.addEventListener(ev, syncAudio));
      syncAudio();
    }

    // Paragraf untuk Spotlight Mode Fokus
    function getParagraphs() {
      let list = Array.from(document.querySelectorAll(".prose"));
      if (list.length < 2) {
        list = Array.from(document.querySelectorAll("article p, main p"));
      }
      return list.filter((p) => !p.closest(".v3-dock-root, .webtoon-dock, .glass-nav") && p.textContent.trim().length > 0);
    }

    let focusOn = false;
    function updateSpotlight() {
      const paras = getParagraphs();
      if (!focusOn) {
        paras.forEach((p) => p.classList.remove("v3-spot-p", "v3-spot-active", "v3-spot-near"));
        return;
      }
      const midY = window.innerHeight * 0.44;
      let best = 0;
      let minDist = Infinity;
      paras.forEach((p, idx) => {
        p.classList.add("v3-spot-p");
        p.classList.remove("v3-spot-active", "v3-spot-near");
        const r = p.getBoundingClientRect();
        const d = Math.abs(r.top + r.height * 0.5 - midY);
        if (d < minDist) {
          minDist = d;
          best = idx;
        }
      });
      if (paras[best]) paras[best].classList.add("v3-spot-active");
      if (paras[best - 1]) paras[best - 1].classList.add("v3-spot-near");
      if (paras[best + 1]) paras[best + 1].classList.add("v3-spot-near");
    }

    function clearDrag() {
      [dockRoot, webtoonDock, document.querySelector(".glass-nav")].forEach((el) => {
        if (!el) return;
        el.classList.remove("v3-dragging");
        el.style.translate = "";
        el.style.opacity = "";
      });
    }

    function setFocusMode(on, silent) {
      focusOn = Boolean(on);
      clearDrag();
      html.classList.toggle("v3-focus-mode", focusOn);
      body.classList.toggle("v3-focus-mode", focusOn);
      html.classList.toggle("zen-focus-mode", focusOn);
      body.classList.toggle("zen-focus-mode", focusOn);
      if (focusBtn) focusBtn.classList.toggle("active", focusOn);
      updateSpotlight();
      if (!silent) {
        showToast(focusOn ? "Mode Fokus aktif - Tarik atas, ketuk ganda, atau Esc" : "Tampilan penuh kembali", 1800);
      }
    }

    // Ambil alih klik tombol Mode Fokus agar pasti sinkron & tidak double-toggle
    if (focusBtn) {
      focusBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        setFocusMode(!focusOn);
      }, true);
    }

    // Gesture TARIK KE BAWAH elastis pada pill / webtoon-dock / navbar
    function bindPullDown(el) {
      if (!el || el.dataset.v3DragBound) return;
      el.dataset.v3DragBound = "1";
      let sy = null;
      let sx = null;
      let dragging = false;
      let suppressClick = false;

      el.addEventListener("pointerdown", (e) => {
        if (focusOn) return;
        if (e.target.closest("a, button") && el === webtoonDock) return;
        sy = e.clientY;
        sx = e.clientX;
        dragging = false;
        suppressClick = false;
      });

      window.addEventListener("pointermove", (e) => {
        if (sy === null || focusOn) return;
        const dy = e.clientY - sy;
        const dx = Math.abs(e.clientX - sx);
        if (!dragging) {
          if (dy > 10 && dy > dx * 1.15) {
            dragging = true;
            suppressClick = true;
            [dockRoot, webtoonDock, document.querySelector(".glass-nav")].forEach((n) => n && n.classList.add("v3-dragging"));
          } else if (dy < -10) {
            sy = null;
            return;
          } else {
            return;
          }
        }
        const pull = Math.max(0, Math.min(180, dy));
        const ratio = Math.min(1, pull / 95);
        [dockRoot, webtoonDock].forEach((n) => {
          if (!n) return;
          n.style.translate = `0 ${pull * 1.2}px`;
          n.style.opacity = String(1 - ratio * 0.72);
        });
        const nav = document.querySelector(".glass-nav");
        if (nav) {
          nav.style.translate = `0 ${-pull * 0.9}px`;
          nav.style.opacity = String(1 - ratio * 0.72);
        }
      }, { passive: true });

      const end = (e) => {
        if (sy === null) return;
        const dy = (e?.clientY ?? sy) - sy;
        const wasDrag = dragging;
        sy = null;
        sx = null;
        dragging = false;
        if (!wasDrag) return;
        clearDrag();
        if (dy > 44) setFocusMode(true);
      };
      window.addEventListener("pointerup", end, { passive: true });
      window.addEventListener("pointercancel", () => { sy = null; dragging = false; clearDrag(); }, { passive: true });

      el.addEventListener("click", (e) => {
        if (suppressClick) {
          e.preventDefault();
          e.stopImmediatePropagation();
          suppressClick = false;
        }
      }, true);
    }

    if (pillEl) bindPullDown(pillEl);
    if (webtoonDock) bindPullDown(webtoonDock);
    const navEl = document.querySelector(".glass-nav");
    if (navEl) bindPullDown(navEl);

    // Gesture TARIK KE ATAS dari tepi bawah untuk keluar Mode Fokus
    let ey = null;
    document.addEventListener("touchstart", (e) => {
      if (focusOn && e.touches.length === 1 && e.touches[0].clientY >= window.innerHeight - 70) {
        ey = e.touches[0].clientY;
      }
    }, { passive: true });
    document.addEventListener("touchend", (e) => {
      if (!focusOn || ey === null) return;
      const dy = ey - (e.changedTouches[0]?.clientY ?? ey);
      ey = null;
      if (dy > 38) setFocusMode(false);
    }, { passive: true });

    let mey = null;
    document.addEventListener("mousedown", (e) => {
      if (focusOn && e.clientY >= window.innerHeight - 70) mey = e.clientY;
    });
    document.addEventListener("mouseup", (e) => {
      if (!focusOn || mey === null) return;
      const dy = mey - e.clientY;
      mey = null;
      if (dy > 38) setFocusMode(false);
    });

    // Double-click / Double-tap area baca
    function isUi(target) {
      return Boolean(target?.closest("button, a, input, select, textarea, mark, .v3-dock-root, .webtoon-dock, .glass-nav"));
    }
    document.addEventListener("dblclick", (e) => {
      if (isUi(e.target) || window.getSelection()?.toString().trim()) return;
      e.stopImmediatePropagation();
      setFocusMode(!focusOn);
    }, true);

    let tapT = 0;
    document.addEventListener("touchend", (e) => {
      if (isUi(e.target) || e.touches.length > 0 || window.getSelection()?.toString().trim()) return;
      const now = Date.now();
      if (now - tapT < 290) {
        tapT = 0;
        e.stopImmediatePropagation();
        setFocusMode(!focusOn);
      } else {
        tapT = now;
      }
    }, { capture: true, passive: true });

    // Shortcut F & Esc
    document.addEventListener("keydown", (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName || "")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "f") {
        e.preventDefault();
        e.stopImmediatePropagation();
        setFocusMode(!focusOn);
      } else if (k === "escape" && focusOn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setFocusMode(false);
      }
    }, true);

    // Sync Spotlight saat scroll
    let sRaf = null;
    window.addEventListener("scroll", () => {
      if (!focusOn) return;
      if (!sRaf) sRaf = requestAnimationFrame(() => { sRaf = null; updateSpotlight(); });
    }, { passive: true });

    // Re-sync progress click visual
    if (progressEl && !progressEl.querySelector("#bgm-lyric-progress-fill")) {
      progressEl.setAttribute("data-v3-progress", "1");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();