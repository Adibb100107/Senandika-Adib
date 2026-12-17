/* ADIB UI V4 — Bulletproof Focus Mode + Theme Sync + Persistent Editable Titles */
(function () {
  if (window.__adibUiV4Loaded) return;
  window.__adibUiV4Loaded = true;
  console.info("[Adib UI v4] active");

  const TITLE_STORE_KEY = "adib_v4_custom_titles_v1";
  const INPUT_STORE_KEY = "adib_v4_custom_inputs_v1";
  const JUNK_PREFIX = /^(?:[\s?\uFFFD\u2022\u25CF\u25CB\u25D0\u263D\u263E\u266A\u266B\u2726\u2728\u2764\uFE0F]|\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDFFF])+/g;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function cleanLeading(el, fallback) {
    if (!el) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n = w.nextNode();
    while (n) {
      if (n.nodeValue && n.nodeValue.trim().length > 0) {
        const next = n.nodeValue.replace(JUNK_PREFIX, "");
        if (next !== n.nodeValue) n.nodeValue = next.trimStart();
        break;
      }
      n = w.nextNode();
    }
    if (fallback && !(el.textContent || "").trim()) el.textContent = fallback;
  }

  function boot() {
    const html = document.documentElement;
    const body = document.body;

    function ensureEl(id, cls) {
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement("div");
        el.id = id;
        if (cls) el.className = cls;
        el.setAttribute("aria-hidden", "true");
        body.appendChild(el);
      }
      return el;
    }

    ensureEl("v4-aura");
    ensureEl("v4-grain");
    ensureEl("v4-edge-top", "v4-edge-fade");
    ensureEl("v4-edge-bottom", "v4-edge-fade");
    ensureEl("v4-grip");
    const toast = ensureEl("v4-toast");

    let toastTimer = null;
    function whisper(msg, ms = 2000) {
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), ms);
    }

    // ---------------------------------------------------------
    // 1. SINKRONISASI TEMA (Malam / Sepia / Obsidian / Senja)
    // ---------------------------------------------------------
    function syncThemeFromDom() {
      const btn = document.getElementById("novel-theme-btn");
      const btnTxt = (btn ? btn.textContent : "").toLowerCase();
      const cls = (body.className + " " + html.className).toLowerCase();
      let theme = "malam";
      if (/sepia|hangat|warm/.test(btnTxt) || /novel-paper-warm|sepia/.test(cls)) theme = "sepia";
      else if (/obsidian|pekat/.test(btnTxt) || /novel-paper-obsidian/.test(cls)) theme = "obsidian";
      else if (/senja|dusk|ungu/.test(btnTxt) || /novel-paper-dusk/.test(cls)) theme = "dusk";
      if (body.dataset.v4Theme !== theme) {
        body.dataset.v4Theme = theme;
      }
    }
    try {
      syncThemeFromDom();
      new MutationObserver(syncThemeFromDom).observe(body, { attributes: true, attributeFilter: ["class"] });
      const themeBtnObs = document.getElementById("novel-theme-btn");
      if (themeBtnObs) {
        new MutationObserver(syncThemeFromDom).observe(themeBtnObs, { childList: true, subtree: true, characterData: true });
      }
    } catch (e) { console.warn("[Adib UI v4] theme sync:", e); }

    // ---------------------------------------------------------
    // 2. DETEKSI CHROME ATAS & BAWAH + LAYOUT LIQUID GLASS
    // ---------------------------------------------------------
    const badgeEl = document.getElementById("bgm-lyric-badge");
    const focusBtn = document.getElementById("sp-zen-focus-btn");
    const themeBtn = document.getElementById("novel-theme-btn");
    const offsetMinus = document.getElementById("bgm-offset-minus");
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

    if (dockRoot) dockRoot.classList.add("v4-dock-root");
    if (sheetEl) sheetEl.classList.add("v4-sheet");
    if (pillEl) pillEl.classList.add("v4-pill");

    if (badgeEl) {
      const headRow = badgeEl.closest(".pullup-sheet-head") || badgeEl.parentElement;
      if (headRow) headRow.classList.add("v4-sheet-head");
    }
    if (offsetMinus && offsetMinus.parentElement) {
      offsetMinus.parentElement.classList.add("v4-offset-group");
    }
    if (focusBtn && focusBtn.parentElement) {
      focusBtn.parentElement.classList.add("v4-actions-row");
    }

    function hideClutter() {
      const eta = document.getElementById("novel-read-eta");
      if (eta) eta.classList.add("v4-hidden-clutter");
      document.querySelectorAll("span, small").forEach((el) => {
        if (el.children.length > 0) return;
        const t = el.textContent || "";
        if (/sisa\s*~\s*\d+\s*mnt/i.test(t) || (/\d+\s*%/.test(t) && /mnt/i.test(t) && el.closest(".v4-dock-root, .v4-sheet"))) {
          el.classList.add("v4-hidden-clutter");
        }
      });
    }

    function sanitizeUi() {
      hideClutter();
      if (badgeEl) {
        cleanLeading(badgeEl, "INTRO");
        const clean = (badgeEl.textContent || "").replace(/\uFFFD/g, "").replace(/^\?+\s*/, "").trim();
        if (clean && badgeEl.textContent !== clean) badgeEl.textContent = clean;
      }
      if (focusBtn) {
        cleanLeading(focusBtn);
        focusBtn.classList.add("v4-btn-ico");
      }
      if (themeBtn) {
        cleanLeading(themeBtn);
        themeBtn.classList.add("v4-btn-ico");
        const w = document.createTreeWalker(themeBtn, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) {
          if (/Kertas:\s*/i.test(w.currentNode.nodeValue)) {
            w.currentNode.nodeValue = w.currentNode.nodeValue.replace(/Kertas:\s*/i, "Tema: ");
          }
        }
      }
      if (pillEl) {
        pillEl.querySelectorAll("span, div, button").forEach((el) => {
          const t = (el.textContent || "").trim();
          if (/^[\s?\uFFFD\uD83D\uDCD6]*Makna$/i.test(t) && el.children.length <= 1) {
            cleanLeading(el, "Makna");
            el.classList.add("v4-makna-tag");
          }
          if (el.children.length === 0 && /^[\s?\uFFFD\u266A\u266B\uD83C\uDFB5]+$/.test(t)) {
            el.classList.add("v4-pill-old-icon");
          }
          if (el.children.length === 0 && /Ketuk lagu di bawah atau tarik panah ke atas/i.test(t)) {
            el.textContent = "Tarik atas untuk lirik & fokus";
          }
        });
        if (!pillEl.querySelector(".v4-eq")) {
          const oldEq = pillEl.querySelector(".adib-eq, .v3-eq");
          if (oldEq) oldEq.classList.add("v4-eq");
          else {
            const eq = document.createElement("span");
            eq.className = "v4-eq";
            eq.setAttribute("aria-hidden", "true");
            eq.innerHTML = "<i></i><i></i><i></i>";
            pillEl.insertBefore(eq, pillEl.firstChild);
          }
        }
        const arrowBtn = pillEl.querySelector("button[class*='arrow'], #adib-pullup-toggle");
        if (arrowBtn) arrowBtn.classList.add("v4-arrow-btn");
      }
    }

    try {
      sanitizeUi();
      const target = dockRoot || sheetEl || pillEl;
      if (target) {
        let mutLock = false;
        new MutationObserver(() => {
          if (mutLock) return;
          mutLock = true;
          try { sanitizeUi(); } finally { setTimeout(() => { mutLock = false; }, 0); }
        }).observe(target, { childList: true, subtree: true, characterData: true });
      }
    } catch (e) { console.warn("[Adib UI v4] sanitize:", e); }

    let focusOn = false;

    function syncGeometry() {
      if (focusOn || !webtoonDock) return;
      const r = webtoonDock.getBoundingClientRect();
      const occ = Math.max(0, window.innerHeight - r.top);
      if (occ > 28 && occ < 200) {
        const px = Math.round(occ + 12);
        html.style.setProperty("--v4-pill-bottom", px + "px");
        if (dockRoot) dockRoot.style.setProperty("bottom", px + "px", "important");
        const w = Math.min(568, Math.max(Math.round(r.width + 24), 460));
        html.style.setProperty("--v4-dock-w", w + "px");
      }
    }
    syncGeometry();
    window.addEventListener("resize", syncGeometry, { passive: true });
    if ("ResizeObserver" in window && webtoonDock) {
      new ResizeObserver(syncGeometry).observe(webtoonDock);
    }

    if (audioEl) {
      const syncAudio = () => {
        body.classList.toggle("v4-audio-playing", !audioEl.paused && !audioEl.ended);
      };
      ["play", "pause", "ended"].forEach((ev) => audioEl.addEventListener(ev, syncAudio));
      syncAudio();
    }

    // ---------------------------------------------------------
    // 3. MODE FOKUS MURNI (Sembunyikan SEMUA bar atas & bawah)
    // ---------------------------------------------------------
    const SKIP_ID_RE = /^(v4-aura|v4-grain|v4-edge-top|v4-edge-bottom|v4-grip|v4-toast|v4-edit-bar|reading-progress|adib-fx-canvas|atmosphere-canvas|cursor-ring)$/;

    function getChromeSets() {
      const topSet = new Set();
      const botSet = new Set();

      document.querySelectorAll(".glass-nav").forEach((el) => topSet.add(el));
      if (dockRoot) botSet.add(dockRoot);
      if (webtoonDock) botSet.add(webtoonDock);
      document.querySelectorAll("#adib-pullup-dock, .adib-pullup-dock, .pullup-dock, #pullup-sanctuary, .v3-dock-root").forEach((el) => botSet.add(el));

      // Scan tambahan: elemen fixed lain di tepi atas/bawah yang bukan canvas/backdrop/toast
      document.querySelectorAll("header, nav, footer, div, section, aside").forEach((el) => {
        if (SKIP_ID_RE.test(el.id)) return;
        if (el.classList.contains("adib-vignette") || el.classList.contains("v4-edge-fade")) return;
        if (getComputedStyle(el).position !== "fixed") return;
        const r = el.getBoundingClientRect();
        if (r.height <= 0 || r.height > 230 || r.width < window.innerWidth * 0.25) return;
        if (r.top <= 48 && r.bottom <= 150) topSet.add(el);
        else if (window.innerHeight - r.bottom <= 170 && r.top >= window.innerHeight - 360) botSet.add(el);
      });

      // Hapus anak jika induknya sudah masuk set agar tidak double-translate
      const topArr = Array.from(topSet).filter((el) => !Array.from(topSet).some((p) => p !== el && p.contains(el)));
      const botArr = Array.from(botSet).filter((el) => !Array.from(botSet).some((p) => p !== el && p.contains(el)));

      topArr.forEach((el) => el.classList.add("v4-chrome-top"));
      botArr.forEach((el) => el.classList.add("v4-chrome-bottom"));
      return { topArr, botArr };
    }

    function getParagraphs() {
      let list = Array.from(document.querySelectorAll(".prose"));
      if (list.length < 2) list = Array.from(document.querySelectorAll("article p, main p"));
      return list.filter((p) => !p.closest(".v4-chrome-top, .v4-chrome-bottom, .glass-nav, .webtoon-dock, .v4-dock-root") && p.textContent.trim().length > 0);
    }

    let wakeLock = null;
    async function syncWakeLock(active) {
      if (!("wakeLock" in navigator)) return;
      try {
        if (active && !wakeLock && document.visibilityState === "visible") {
          wakeLock = await navigator.wakeLock.request("screen");
          wakeLock.addEventListener("release", () => { wakeLock = null; });
        } else if (!active && wakeLock) {
          await wakeLock.release();
          wakeLock = null;
        }
      } catch {}
    }

    function updateSpotlight() {
      const paras = getParagraphs();
      if (!focusOn) {
        paras.forEach((p) => p.classList.remove("v4-spot-p", "v4-spot-active", "v4-spot-near"));
        return;
      }
      const midY = window.innerHeight * 0.44;
      let best = 0;
      let minDist = Infinity;
      paras.forEach((p, idx) => {
        p.classList.add("v4-spot-p");
        p.classList.remove("v4-spot-active", "v4-spot-near");
        const r = p.getBoundingClientRect();
        const d = Math.abs(r.top + r.height * 0.5 - midY);
        if (d < minDist) { minDist = d; best = idx; }
      });
      if (paras[best]) paras[best].classList.add("v4-spot-active");
      if (paras[best - 1]) paras[best - 1].classList.add("v4-spot-near");
      if (paras[best + 1]) paras[best + 1].classList.add("v4-spot-near");
    }

    function clearInlineChrome() {
      document.querySelectorAll(".v4-chrome-top, .v4-chrome-bottom").forEach((el) => {
        el.classList.remove("v4-dragging");
        el.style.removeProperty("translate");
        el.style.removeProperty("opacity");
        el.style.removeProperty("pointer-events");
      });
    }

    function setFocusMode(on, silent) {
      focusOn = Boolean(on);
      const { topArr, botArr } = getChromeSets();

      if (focusOn) {
        // Tutup sheet dulu supaya transisi keluarnya mulus
        if (dockRoot) dockRoot.classList.remove("expanded", "open", "is-open");
        if (pillEl) pillEl.setAttribute("aria-expanded", "false");

        html.classList.add("v4-focus-mode", "zen-focus-mode");
        body.classList.add("v4-focus-mode", "zen-focus-mode");

        topArr.forEach((el) => {
          el.classList.remove("v4-dragging");
          el.style.setProperty("translate", "0 -220%", "important");
          el.style.setProperty("opacity", "0", "important");
          el.style.setProperty("pointer-events", "none", "important");
        });
        botArr.forEach((el) => {
          el.classList.remove("v4-dragging");
          el.style.setProperty("translate", "0 260%", "important");
          el.style.setProperty("opacity", "0", "important");
          el.style.setProperty("pointer-events", "none", "important");
        });

        const btnNow = document.getElementById("sp-zen-focus-btn");
        if (btnNow) btnNow.classList.add("active");
        updateSpotlight();
        syncWakeLock(true);
        if (!silent) whisper("Mode Fokus aktif \u00B7 Tarik atas tepi bawah, ketuk 2x, atau Esc", 2400);
      } else {
        html.classList.remove("v4-focus-mode", "zen-focus-mode", "v3-focus-mode", "adib-pure-focus");
        body.classList.remove("v4-focus-mode", "zen-focus-mode", "v3-focus-mode", "adib-pure-focus");
        clearInlineChrome();

        const btnNow = document.getElementById("sp-zen-focus-btn");
        if (btnNow) btnNow.classList.remove("active");
        updateSpotlight();
        syncWakeLock(false);
        setTimeout(syncGeometry, 60);
        if (!silent) whisper("Tampilan penuh kembali", 1400);
      }
    }

    // Event capture di level WINDOW agar 100% menang atas listener lama/v3!
    window.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest && e.target.closest("#sp-zen-focus-btn, [id*='zen-focus']");
      if (!btn) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      setFocusMode(!focusOn);
    }, true);

    // Theme click -> re-sync tema sesaat setelah skrip lama ganti class
    window.addEventListener("click", (e) => {
      if (e.target && e.target.closest && e.target.closest("#novel-theme-btn")) {
        setTimeout(syncThemeFromDom, 40);
      }
    }, true);

    // Gesture TARIK KE BAWAH elastis pada pill / webtoon-dock / navbar
    function bindPullDown(el) {
      if (!el || el.dataset.v4PullBound) return;
      el.dataset.v4PullBound = "1";
      let sy = null;
      let sx = null;
      let dragging = false;
      let suppressClick = false;

      el.addEventListener("pointerdown", (e) => {
        if (focusOn) return;
        if (el === webtoonDock && e.target.closest("a, button")) return;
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
            const { topArr, botArr } = getChromeSets();
            [...topArr, ...botArr].forEach((n) => n.classList.add("v4-dragging"));
          } else if (dy < -10) {
            sy = null;
            return;
          } else {
            return;
          }
        }
        const pull = Math.max(0, Math.min(180, dy));
        const ratio = Math.min(1, pull / 95);
        const { topArr, botArr } = getChromeSets();
        topArr.forEach((n) => {
          n.style.setProperty("translate", `0 ${-pull * 0.95}px`, "important");
          n.style.setProperty("opacity", String(1 - ratio * 0.72), "important");
        });
        botArr.forEach((n) => {
          n.style.setProperty("translate", `0 ${pull * 1.25}px`, "important");
          n.style.setProperty("opacity", String(1 - ratio * 0.72), "important");
        });
      }, { passive: true });

      const finish = (e) => {
        if (sy === null) return;
        const dy = (e && typeof e.clientY === "number" ? e.clientY : sy) - sy;
        const wasDrag = dragging;
        sy = null; sx = null; dragging = false;
        if (!wasDrag) return;
        if (dy > 44) setFocusMode(true);
        else clearInlineChrome();
      };
      window.addEventListener("pointerup", finish, { passive: true });
      window.addEventListener("pointercancel", () => {
        if (sy !== null) { sy = null; dragging = false; clearInlineChrome(); }
      }, { passive: true });

      el.addEventListener("click", (e) => {
        if (suppressClick) {
          e.preventDefault();
          e.stopImmediatePropagation();
          suppressClick = false;
        }
      }, true);
    }

    const navEl = document.querySelector(".glass-nav");
    if (pillEl) bindPullDown(pillEl);
    if (webtoonDock) bindPullDown(webtoonDock);
    if (navEl) bindPullDown(navEl);

    // Gesture TARIK KE ATAS dari tepi bawah untuk keluar Mode Fokus
    let touchEdgeY = null;
    document.addEventListener("touchstart", (e) => {
      if (focusOn && e.touches.length === 1 && e.touches[0].clientY >= window.innerHeight - 72) {
        touchEdgeY = e.touches[0].clientY;
      }
    }, { passive: true });
    document.addEventListener("touchend", (e) => {
      if (!focusOn || touchEdgeY === null) return;
      const dy = touchEdgeY - (e.changedTouches[0] ? e.changedTouches[0].clientY : touchEdgeY);
      touchEdgeY = null;
      if (dy > 38) setFocusMode(false);
    }, { passive: true });

    let mouseEdgeY = null;
    document.addEventListener("mousedown", (e) => {
      if (focusOn && e.clientY >= window.innerHeight - 72) mouseEdgeY = e.clientY;
    });
    document.addEventListener("mouseup", (e) => {
      if (!focusOn || mouseEdgeY === null) return;
      const dy = mouseEdgeY - e.clientY;
      mouseEdgeY = null;
      if (dy > 38) setFocusMode(false);
    });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && focusOn) syncWakeLock(true);
    });

    let spotRaf = null;
    window.addEventListener("scroll", () => {
      if (!focusOn) return;
      if (!spotRaf) spotRaf = requestAnimationFrame(() => { spotRaf = null; updateSpotlight(); });
    }, { passive: true });

    // ---------------------------------------------------------
    // 4. EDIT JUDUL LANGSUNG & SIMPAN PERMANEN SAAT REFRESH
    // ---------------------------------------------------------
    let activeEdit = null;
    let applyingTitle = false;

    const editBar = ensureEl("v4-edit-bar", "hidden");
    editBar.removeAttribute("aria-hidden");
    editBar.innerHTML = '<span>Edit judul</span><button type="button" id="v4-edit-reset">Reset</button><button type="button" id="v4-edit-cancel">Batal</button><button type="button" id="v4-edit-save" class="primary">Simpan</button>';

    const editSaveBtn = document.getElementById("v4-edit-save");
    const editCancelBtn = document.getElementById("v4-edit-cancel");
    const editResetBtn = document.getElementById("v4-edit-reset");

    function getChapterKey() {
      const chBadge = document.querySelector(".chapter-label, .story-eyebrow, [class*='eyebrow'], [class*='bab'], .story-hero p:first-child");
      const rawHint = chBadge ? (chBadge.textContent || "").trim().slice(0, 32) : "";
      return (location.pathname + location.hash + "::" + rawHint).replace(/\s+/g, "_");
    }

    function getBrandElement() {
      const nav = document.querySelector(".glass-nav");
      if (!nav) return null;
      const direct = nav.querySelector(".brand-name, .nav-brand, .logo-text");
      if (direct) return direct;
      const w = document.createTreeWalker(nav, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const n = w.currentNode;
        if (n.nodeValue && n.nodeValue.trim().length >= 3 && !/^(Aa Serif|A-|A\+|ID|EN|ID & EN|\d+)$/i.test(n.nodeValue.trim())) {
          const parent = n.parentElement;
          if (parent && parent.children.length === 0) return parent;
        }
      }
      return null;
    }

    function getEditableSlots() {
      const slots = [];
      const h1 = document.querySelector(".story-hero h1, main h1, article h1, h1");
      if (h1) slots.push({ el: h1, slot: "hero_title", global: false });

      if (h1 && h1.nextElementSibling) {
        const sub = h1.nextElementSibling;
        if (/^(P|DIV|H2|EM|SPAN)$/.test(sub.tagName) && (sub.textContent || "").trim().length > 0 && (sub.textContent || "").trim().length < 160) {
          slots.push({ el: sub, slot: "hero_subtitle", global: false });
        }
      }
      const brand = getBrandElement();
      if (brand) slots.push({ el: brand, slot: "brand_title", global: true });
      return slots;
    }

    function slotStorageKey(slotObj) {
      return slotObj.global ? "GLOBAL::" + slotObj.slot : getChapterKey() + "::" + slotObj.slot;
    }

    function applySavedTitles() {
      const map = loadJson(TITLE_STORE_KEY, {});
      applyingTitle = true;
      try {
        const chKey = getChapterKey();
        getEditableSlots().forEach((s) => {
          const el = s.el;
          if (el.classList.contains("v4-editing")) return;
          if (el.dataset.v4Ch !== chKey && !s.global) {
            el.dataset.v4Ch = chKey;
            el.dataset.v4Orig = (el.textContent || "").replace(/\s+/g, " ").trim();
          } else if (!el.dataset.v4Orig) {
            el.dataset.v4Orig = (el.textContent || "").replace(/\s+/g, " ").trim();
          }
          el.classList.add("v4-editable-title");
          el.dataset.v4Slot = s.slot;
          if (!el.title) el.title = "Klik 2x untuk mengganti teks (tersimpan saat refresh)";

          const rec = map[slotStorageKey(s)];
          if (rec && typeof rec.text === "string" && rec.text.trim().length > 0) {
            if ((el.textContent || "").trim() !== rec.text.trim()) {
              el.textContent = rec.text.trim();
            }
            if (s.slot === "hero_title") {
              document.title = rec.text.trim() + " \u00B7 Senandika Adib";
            }
          }
        });
      } finally {
        setTimeout(() => { applyingTitle = false; }, 0);
      }
    }

    function startEditTitle(slotObj) {
      if (!slotObj || activeEdit) return;
      const el = slotObj.el;
      activeEdit = {
        slotObj,
        el,
        before: (el.textContent || "").replace(/\s+/g, " ").trim()
      };
      el.classList.add("v4-editing");
      el.contentEditable = "true";
      el.focus();
      try {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      } catch {}
      editBar.classList.remove("hidden");
    }

    function closeEditUi() {
      if (!activeEdit) return;
      const el = activeEdit.el;
      el.contentEditable = "false";
      el.classList.remove("v4-editing");
      editBar.classList.add("hidden");
      activeEdit = null;
    }

    function commitEditTitle() {
      if (!activeEdit) return;
      const { slotObj, el } = activeEdit;
      const val = (el.textContent || "").replace(/\s+/g, " ").trim();
      const map = loadJson(TITLE_STORE_KEY, {});
      const key = slotStorageKey(slotObj);
      if (val.length > 0) {
        map[key] = { text: val, updatedAt: Date.now() };
        saveJson(TITLE_STORE_KEY, map);
        el.textContent = val;
        if (slotObj.slot === "hero_title") document.title = val + " \u00B7 Senandika Adib";
        whisper("Judul tersimpan permanen di browser ini", 2000);
      } else {
        el.textContent = activeEdit.before;
      }
      closeEditUi();
    }

    function cancelEditTitle() {
      if (!activeEdit) return;
      activeEdit.el.textContent = activeEdit.before;
      closeEditUi();
    }

    function resetEditTitle() {
      if (!activeEdit) return;
      const { slotObj, el } = activeEdit;
      const map = loadJson(TITLE_STORE_KEY, {});
      delete map[slotStorageKey(slotObj)];
      saveJson(TITLE_STORE_KEY, map);
      if (el.dataset.v4Orig) el.textContent = el.dataset.v4Orig;
      whisper("Judul dikembalikan ke default", 1700);
      closeEditUi();
    }

    editSaveBtn && editSaveBtn.addEventListener("click", commitEditTitle);
    editCancelBtn && editCancelBtn.addEventListener("click", cancelEditTitle);
    editResetBtn && editResetBtn.addEventListener("click", resetEditTitle);

    // Juga simpan otomatis input/textarea judul bawaan jika halaman memilikinya
    function bindTitleInputs() {
      const saved = loadJson(INPUT_STORE_KEY, {});
      document.querySelectorAll("input, textarea").forEach((inp) => {
        if (inp.dataset.v4InpBound) return;
        const meta = ((inp.id || "") + " " + (inp.name || "") + " " + (inp.placeholder || "")).toLowerCase();
        if (!/(title|judul|headline|chapter-name)/.test(meta)) return;
        inp.dataset.v4InpBound = "1";
        const key = location.pathname + "::" + (inp.id || inp.name || inp.placeholder);
        if (typeof saved[key] === "string" && saved[key].length > 0 && inp.value !== saved[key]) {
          inp.value = saved[key];
          inp.dispatchEvent(new Event("input", { bubbles: true }));
        }
        const persist = () => {
          const cur = loadJson(INPUT_STORE_KEY, {});
          cur[key] = inp.value;
          saveJson(INPUT_STORE_KEY, cur);
        };
        inp.addEventListener("input", persist);
        inp.addEventListener("change", persist);
      });
    }

    try {
      applySavedTitles();
      bindTitleInputs();
      let reApplyRaf = null;
      new MutationObserver(() => {
        if (applyingTitle || activeEdit) return;
        if (!reApplyRaf) {
          reApplyRaf = requestAnimationFrame(() => {
            reApplyRaf = null;
            applySavedTitles();
            bindTitleInputs();
          });
        }
      }).observe(body, { childList: true, subtree: true });
    } catch (e) { console.warn("[Adib UI v4] title persistence:", e); }

    // ---------------------------------------------------------
    // 5. DOUBLE-CLICK / DOUBLE-TAP / KEYBOARD (Prioritas WINDOW)
    // ---------------------------------------------------------
    function findEditableSlotForTarget(target) {
      if (!target || !target.closest) return null;
      const slots = getEditableSlots();
      for (const s of slots) {
        if (s.el === target || s.el.contains(target)) return s;
      }
      return null;
    }

    function isUi(target) {
      return Boolean(target && target.closest && target.closest("button, a, input, select, textarea, mark, .v4-chrome-top, .v4-chrome-bottom, .glass-nav, .webtoon-dock, .v4-dock-root, #v4-edit-bar, #novel-highlight-pop"));
    }

    window.addEventListener("dblclick", (e) => {
      if (activeEdit) return;
      const slot = findEditableSlotForTarget(e.target);
      if (slot) {
        e.preventDefault();
        e.stopImmediatePropagation();
        startEditTitle(slot);
        return;
      }
      if (isUi(e.target)) return;
      if (window.getSelection && window.getSelection().toString().trim()) return;
      e.stopImmediatePropagation();
      setFocusMode(!focusOn);
    }, true);

    let lastTap = { t: 0, x: 0, y: 0 };
    let lpTimer = null;
    document.addEventListener("touchstart", (e) => {
      if (activeEdit || e.touches.length !== 1) return;
      const slot = findEditableSlotForTarget(e.target);
      if (!slot) return;
      lpTimer = setTimeout(() => startEditTitle(slot), 550);
    }, { passive: true });
    ["touchmove", "touchcancel"].forEach((ev) => {
      document.addEventListener(ev, () => { clearTimeout(lpTimer); lpTimer = null; }, { passive: true });
    });

    window.addEventListener("touchend", (e) => {
      clearTimeout(lpTimer); lpTimer = null;
      if (activeEdit || isUi(e.target) || e.touches.length > 0) return;
      if (findEditableSlotForTarget(e.target)) return;
      if (window.getSelection && window.getSelection().toString().trim()) return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      const now = Date.now();
      const dist = Math.hypot(touch.clientX - lastTap.x, touch.clientY - lastTap.y);
      if (now - lastTap.t < 290 && dist < 24) {
        lastTap = { t: 0, x: 0, y: 0 };
        e.stopImmediatePropagation();
        setFocusMode(!focusOn);
      } else {
        lastTap = { t: now, x: touch.clientX, y: touch.clientY };
      }
    }, { capture: true, passive: true });

    window.addEventListener("keydown", (e) => {
      if (activeEdit) {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          e.stopImmediatePropagation();
          commitEditTitle();
        } else if (e.key === "Escape") {
          e.preventDefault();
          e.stopImmediatePropagation();
          cancelEditTitle();
        }
        return;
      }
      const tag = e.target ? e.target.tagName : "";
      if (/INPUT|TEXTAREA|SELECT/.test(tag) || (e.target && e.target.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = (e.key || "").toLowerCase();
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
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();