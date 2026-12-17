/* ADIB UI V5 — Read-Only Safe Reader Studio, Quote Poster HD & True Pull-Down Focus */
(function () {
  if (window.__adibUiV5Loaded) return;
  window.__adibUiV5Loaded = true;
  console.info("[Adib UI v5] active (read-only safe)");

  const QUOTES_KEY = "adib_v5_reader_quotes_v1";
  const SPACING_KEY = "adib_v5_spacing_v1";
  const BM_PREFIX = "adib_v5_bm::";
  const JUNK_PREFIX = /^(?:[\s?\uFFFD\u2022\u25CF\u25CB\u25D0\u263D\u263E\u266A\u266B\u2726\u2728\u2764\uFE0F]|\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDFFF])+/g;

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  }

  function cleanLeading(el, fb) {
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
    if (fb && !(el.textContent || "").trim()) el.textContent = fb;
  }

  function getStoryTitle() {
    const h1 = document.querySelector(".story-hero h1, main h1, article h1, h1");
    const t = h1 ? (h1.textContent || "").replace(/\s+/g, " ").trim() : "";
    return t || "Senandika Adib";
  }

  function boot() {
    const html = document.documentElement;
    const body = document.body;
    const bmKey = () => BM_PREFIX + location.pathname + location.hash;

    // Pastikan tidak ada judul yang bisa diedit pembaca
    document.querySelectorAll("[contenteditable='true']").forEach((el) => {
      if (!/INPUT|TEXTAREA/.test(el.tagName) && !el.closest("#v5-studio-drawer, #v5-poster-modal")) {
        el.removeAttribute("contenteditable");
        el.classList.remove("v4-editing", "v4-editable-title");
      }
    });

    function ensureDiv(id, cls) {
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

    ensureDiv("v5-aura");
    ensureDiv("v5-cursor-glow");
    ensureDiv("v5-grain");
    ensureDiv("v5-edge-top", "v5-edge-fade");
    ensureDiv("v5-edge-bottom", "v5-edge-fade");
    ensureDiv("v5-grip");
    const toast = ensureDiv("v5-toast");

    let toastTimer = null;
    function whisper(msg, ms = 2000) {
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), ms);
    }

    // Ambient cursor glow (desktop saja, hemat GPU)
    if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
      let glowTimer = null;
      window.addEventListener("mousemove", (e) => {
        html.style.setProperty("--v5-cursor-x", e.clientX + "px");
        html.style.setProperty("--v5-cursor-y", e.clientY + "px");
        body.classList.add("v5-glow-active");
        clearTimeout(glowTimer);
        glowTimer = setTimeout(() => body.classList.remove("v5-glow-active"), 2600);
      }, { passive: true });
      document.addEventListener("mouseleave", () => body.classList.remove("v5-glow-active"));
    }

    // 1. SINKRONISASI TEMA (Malam / Sepia / Obsidian / Senja)
    function detectThemeName() {
      const btn = document.getElementById("novel-theme-btn");
      const btnTxt = (btn ? btn.textContent : "").toLowerCase();
      const cls = (body.className + " " + html.className).toLowerCase();
      if (/sepia|hangat|warm/.test(btnTxt) || /novel-paper-warm|sepia/.test(cls)) return "sepia";
      if (/obsidian|pekat/.test(btnTxt) || /novel-paper-obsidian/.test(cls)) return "obsidian";
      if (/senja|dusk|ungu/.test(btnTxt) || /novel-paper-dusk/.test(cls)) return "dusk";
      return "malam";
    }
    function syncTheme() {
      const t = detectThemeName();
      if (body.dataset.v5Theme !== t) body.dataset.v5Theme = t;
    }
    try {
      syncTheme();
      new MutationObserver(syncTheme).observe(body, { attributes: true, attributeFilter: ["class"] });
      const tb = document.getElementById("novel-theme-btn");
      if (tb) new MutationObserver(syncTheme).observe(tb, { childList: true, subtree: true, characterData: true });
    } catch {}

    // 2. DETEKSI CHROME, BERSIHKAN MOJIBAKE & ANTI-OVERLAP
    const badgeEl = document.getElementById("bgm-lyric-badge");
    const focusBtn = document.getElementById("sp-zen-focus-btn");
    const themeBtn = document.getElementById("novel-theme-btn");
    const offsetMinus = document.getElementById("bgm-offset-minus");
    const audioEl = document.getElementById("bgm-audio-player") || document.querySelector("audio");
    const webtoonDock = document.querySelector(".webtoon-dock");
    const glassNav = document.querySelector(".glass-nav");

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
        if (getComputedStyle(cur).position === "fixed") { dockRoot = cur; break; }
        cur = cur.parentElement;
      }
    }

    if (dockRoot) dockRoot.classList.add("v5-dock-root");
    if (sheetEl) sheetEl.classList.add("v5-sheet");
    if (pillEl) pillEl.classList.add("v5-pill");

    if (badgeEl) {
      const hr = badgeEl.closest(".pullup-sheet-head") || badgeEl.parentElement;
      if (hr) hr.classList.add("v5-sheet-head");
    }
    if (offsetMinus && offsetMinus.parentElement) offsetMinus.parentElement.classList.add("v5-offset-group");
    if (focusBtn && focusBtn.parentElement) focusBtn.parentElement.classList.add("v5-actions-row");

    // Tandai tombol Lanjut > saja secara akurat
    function tagNextCta() {
      if (!webtoonDock) return;
      webtoonDock.querySelectorAll("a, button").forEach((el) => {
        if (/lanjut|next|berikutnya/i.test(el.textContent || "")) {
          el.classList.add("v5-cta-next");
        }
      });
    }
    tagNextCta();

    function hideClutter() {
      const eta = document.getElementById("novel-read-eta");
      if (eta) eta.classList.add("v5-hidden-clutter");
      document.querySelectorAll("span, small").forEach((el) => {
        if (el.children.length > 0) return;
        const t = el.textContent || "";
        if (/sisa\s*~\s*\d+\s*mnt/i.test(t) || (/\d+\s*%/.test(t) && /mnt/i.test(t) && el.closest(".v5-dock-root, .v5-sheet"))) {
          el.classList.add("v5-hidden-clutter");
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
        focusBtn.classList.add("v5-btn-ico");
      }
      if (themeBtn) {
        cleanLeading(themeBtn);
        themeBtn.classList.add("v5-btn-ico");
        const w = document.createTreeWalker(themeBtn, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) {
          if (/Kertas:\s*/i.test(w.currentNode.nodeValue)) {
            w.currentNode.nodeValue = w.currentNode.nodeValue.replace(/Kertas:\s*/i, "Tema: ");
          }
        }
      }
      if (pillEl) {
        const w = document.createTreeWalker(pillEl, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) {
          const val = w.currentNode.nodeValue || "";
          if (/Ketuk lagu|tarik panah ke atas/i.test(val)) {
            w.currentNode.nodeValue = "Tarik ke atas \u00B7 Lirik & fokus";
          }
        }
        pillEl.querySelectorAll("span, div, button").forEach((el) => {
          const t = (el.textContent || "").trim();
          if (/^[\s?\uFFFD\uD83D\uDCD6]*Makna$/i.test(t) && el.children.length <= 1) {
            cleanLeading(el, "Makna");
            el.classList.add("v5-makna-tag");
          }
          if (el.children.length === 0 && /^[\s?\uFFFD\u266A\u266B\uD83C\uDFB5]+$/.test(t)) {
            el.classList.add("v5-pill-old-icon");
          }
        });
        if (!pillEl.querySelector(".v5-eq")) {
          const oldEq = pillEl.querySelector(".adib-eq, .v3-eq, .v4-eq");
          if (oldEq) oldEq.classList.add("v5-eq");
          else {
            const eq = document.createElement("span");
            eq.className = "v5-eq";
            eq.setAttribute("aria-hidden", "true");
            eq.innerHTML = "<i></i><i></i><i></i>";
            pillEl.insertBefore(eq, pillEl.firstChild);
          }
        }
        const arrowBtn = pillEl.querySelector("button[class*='arrow'], #adib-pullup-toggle");
        if (arrowBtn) arrowBtn.classList.add("v5-arrow-btn");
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
    } catch {}

    let focusOn = false;

    function syncGeometry() {
      if (focusOn || !webtoonDock) return;
      const r = webtoonDock.getBoundingClientRect();
      const occ = Math.max(0, window.innerHeight - r.top);
      if (occ > 28 && occ < 200) {
        const px = Math.round(occ + 14);
        html.style.setProperty("--v5-pill-bottom", px + "px");
        if (dockRoot) dockRoot.style.setProperty("bottom", px + "px", "important");
        const w = Math.min(580, Math.max(Math.round(r.width + 16), 460));
        html.style.setProperty("--v5-dock-w", w + "px");
      }
    }
    syncGeometry();
    window.addEventListener("resize", syncGeometry, { passive: true });
    if ("ResizeObserver" in window && webtoonDock) {
      new ResizeObserver(syncGeometry).observe(webtoonDock);
    }

    if (audioEl) {
      const syncAudio = () => body.classList.toggle("v5-audio-playing", !audioEl.paused && !audioEl.ended);
      ["play", "pause", "ended"].forEach((ev) => audioEl.addEventListener(ev, syncAudio));
      syncAudio();
    }

    // 3. TOMBOL STUDIO PEMBACA + CINCIN PROGRES BACA (Minimalis di Navbar)
    const RING_R = 15;
    const RING_C = 2 * Math.PI * RING_R;

    const studioBtn = document.createElement("button");
    studioBtn.type = "button";
    studioBtn.id = "v5-studio-trigger";
    studioBtn.title = "Studio Baca (G) \u00B7 Kutipan, Suara Latar & Spasi";
    studioBtn.setAttribute("aria-label", "Buka Studio Baca");
    studioBtn.innerHTML =
      '<svg class="v5-ring" viewBox="0 0 34 34" aria-hidden="true">' +
        '<circle cx="17" cy="17" r="' + RING_R + '" stroke-dasharray="' + RING_C.toFixed(2) + '" stroke-dashoffset="' + RING_C.toFixed(2) + '"></circle>' +
      '</svg>' +
      '<svg class="v5-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8-4.9-3.6h6.1z"/>' +
      '</svg>' +
      '<span id="v5-quote-badge-dot" aria-hidden="true"></span>';

    if (glassNav) {
      glassNav.appendChild(studioBtn);
    } else {
      studioBtn.classList.add("v5-floating-fallback");
      body.appendChild(studioBtn);
    }
    const ringCircle = studioBtn.querySelector(".v5-ring circle");

    // 4. DRAWER STUDIO PEMBACA (Read-only Personal Tools)
    const drawerBackdrop = ensureDiv("v5-drawer-backdrop");
    drawerBackdrop.removeAttribute("aria-hidden");

    const drawer = document.createElement("aside");
    drawer.id = "v5-studio-drawer";
    drawer.setAttribute("aria-label", "Studio Baca Pribadi");
    drawer.innerHTML =
      '<div class="v5-dw-head">' +
        '<div class="v5-dw-title"><strong>Studio Baca</strong><span id="v5-dw-stats">0% terbaca \u00B7 ~1 mnt</span></div>' +
        '<button type="button" class="v5-icon-close" id="v5-dw-close" aria-label="Tutup">&times;</button>' +
      '</div>' +
      '<div class="v5-dw-section">' +
        '<div class="v5-dw-label"><span>Suara Latar</span><span id="v5-amb-status">Mati</span></div>' +
        '<div class="v5-seg-group">' +
          '<button type="button" class="v5-seg-btn active" data-amb="mati">Mati</button>' +
          '<button type="button" class="v5-seg-btn" data-amb="hujan">Hujan</button>' +
          '<button type="button" class="v5-seg-btn" data-amb="angin">Angin</button>' +
        '</div>' +
        '<div class="v5-vol-row"><span>Volume</span><input type="range" id="v5-amb-vol" min="0" max="100" value="55"><span id="v5-amb-vol-txt">55%</span></div>' +
      '</div>' +
      '<div class="v5-dw-section">' +
        '<div class="v5-dw-label"><span>Jarak Baris</span></div>' +
        '<div class="v5-seg-group">' +
          '<button type="button" class="v5-seg-btn" data-spacing="rapat">Rapat</button>' +
          '<button type="button" class="v5-seg-btn active" data-spacing="normal">Normal</button>' +
          '<button type="button" class="v5-seg-btn" data-spacing="lega">Lega</button>' +
        '</div>' +
      '</div>' +
      '<div class="v5-dw-section">' +
        '<div class="v5-dw-label"><span>Aksi Cepat</span></div>' +
        '<div class="v5-action-chips">' +
          '<button type="button" class="v5-chip-btn" id="v5-dw-focus-btn">Mode Fokus (F)</button>' +
          '<button type="button" class="v5-chip-btn" id="v5-dw-resume-btn">Posisi Terakhir (R)</button>' +
        '</div>' +
      '</div>' +
      '<div class="v5-dw-section">' +
        '<div class="v5-dw-label"><span>Kutipan Saya (<span id="v5-q-count">0</span>)</span><button type="button" class="bgm-mini-btn" id="v5-q-clear">Bersihkan</button></div>' +
        '<div id="v5-quote-list" class="v5-quote-list"></div>' +
      '</div>' +
      '<div class="v5-dw-hints">Blok kalimat favorit untuk Simpan / Poster HD \u00B7 Tersimpan di perangkatmu</div>';
    body.appendChild(drawer);

    function setDrawerOpen(open) {
      drawer.classList.toggle("open", open);
      drawerBackdrop.classList.toggle("open", open);
      studioBtn.classList.toggle("is-open", open);
      if (open) renderQuotes();
    }
    studioBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setDrawerOpen(!drawer.classList.contains("open"));
    });
    document.getElementById("v5-dw-close").addEventListener("click", () => setDrawerOpen(false));
    drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));

    // Spasi baris persist
    const savedSpacing = loadJson(SPACING_KEY, "normal");
    function applySpacing(mode) {
      const m = ["rapat", "normal", "lega"].includes(mode) ? mode : "normal";
      body.dataset.v5Spacing = m;
      saveJson(SPACING_KEY, m);
      drawer.querySelectorAll("[data-spacing]").forEach((b) => b.classList.toggle("active", b.dataset.spacing === m));
    }
    applySpacing(savedSpacing);
    drawer.querySelectorAll("[data-spacing]").forEach((b) => {
      b.addEventListener("click", () => applySpacing(b.dataset.spacing));
    });

    // Suara Latar Sintetis (Web Audio API — zero file MP3)
    let ambCtx = null;
    let ambGain = null;
    let ambSrc = null;
    let ambMode = "mati";
    const volSlider = document.getElementById("v5-amb-vol");
    const volTxt = document.getElementById("v5-amb-vol-txt");
    const ambStatus = document.getElementById("v5-amb-status");

    function getTargetGain() {
      const v = Number(volSlider.value || 55) / 100;
      return (ambMode === "angin" ? 0.22 : 0.16) * v;
    }

    function stopAmbient() {
      if (!ambCtx || !ambGain) return;
      const now = ambCtx.currentTime;
      ambGain.gain.cancelScheduledValues(now);
      ambGain.gain.setTargetAtTime(0.0001, now, 0.14);
      const old = ambSrc;
      ambSrc = null;
      setTimeout(() => { try { old && old.stop(); } catch {} }, 550);
    }

    function startAmbient(mode) {
      try {
        if (!ambCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) { whisper("Browser tidak mendukung audio latar"); return; }
          ambCtx = new AC();
          ambGain = ambCtx.createGain();
          ambGain.gain.value = 0.0001;
          ambGain.connect(ambCtx.destination);
        }
        if (ambCtx.state === "suspended") ambCtx.resume();
        if (ambSrc) { try { ambSrc.stop(); } catch {} ambSrc = null; }

        const len = ambCtx.sampleRate * 3;
        const buf = ambCtx.createBuffer(1, len, ambCtx.sampleRate);
        const d = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          if (mode === "angin") {
            last = (last + 0.02 * w) / 1.02;
            d[i] = last * 3.1;
          } else {
            last = (last + 0.055 * w) / 1.055;
            d[i] = last * 2.0 + w * 0.13;
          }
        }
        const src = ambCtx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        const flt = ambCtx.createBiquadFilter();
        if (mode === "angin") {
          flt.type = "lowpass";
          flt.frequency.value = 310;
        } else {
          flt.type = "bandpass";
          flt.frequency.value = 980;
          flt.Q.value = 0.55;
        }
        src.connect(flt);
        flt.connect(ambGain);
        src.start();
        ambSrc = src;

        const now = ambCtx.currentTime;
        ambGain.gain.cancelScheduledValues(now);
        ambGain.gain.setTargetAtTime(getTargetGain(), now, 0.3);
      } catch {}
    }

    drawer.querySelectorAll("[data-amb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ambMode = btn.dataset.amb;
        drawer.querySelectorAll("[data-amb]").forEach((x) => x.classList.toggle("active", x === btn));
        ambStatus.textContent = ambMode === "mati" ? "Mati" : (ambMode === "hujan" ? "Hujan" : "Angin");
        if (ambMode === "mati") stopAmbient();
        else startAmbient(ambMode);
      });
    });

    volSlider.addEventListener("input", () => {
      volTxt.textContent = volSlider.value + "%";
      if (ambCtx && ambGain && ambSrc && ambMode !== "mati") {
        ambGain.gain.setTargetAtTime(getTargetGain(), ambCtx.currentTime, 0.08);
      }
    });

    // 5. KUTIPAN PRIBADI & GENERATOR POSTER HD (1080x1350)
    const posterModal = document.createElement("div");
    posterModal.id = "v5-poster-modal";
    posterModal.setAttribute("aria-label", "Generator Poster Kutipan");
    posterModal.innerHTML =
      '<div class="v5-poster-dialog">' +
        '<div class="v5-dw-head" style="margin-bottom:0.2rem">' +
          '<div class="v5-dw-title"><strong>Poster Kutipan</strong><span>1080 \u00D7 1350 \u00B7 Siap dibagikan</span></div>' +
          '<button type="button" class="v5-icon-close" id="v5-poster-close" aria-label="Tutup">&times;</button>' +
        '</div>' +
        '<div class="v5-poster-canvas-wrap"><canvas id="v5-poster-canvas" width="1080" height="1350"></canvas></div>' +
        '<div class="v5-seg-group" id="v5-poster-themes">' +
          '<button type="button" class="v5-seg-btn active" data-ptheme="malam">Malam</button>' +
          '<button type="button" class="v5-seg-btn" data-ptheme="sepia">Sepia</button>' +
          '<button type="button" class="v5-seg-btn" data-ptheme="dusk">Senja</button>' +
        '</div>' +
        '<div class="v5-poster-footer">' +
          '<button type="button" id="v5-poster-copy">Salin Teks</button>' +
          '<button type="button" class="primary" id="v5-poster-dl">Unduh PNG</button>' +
        '</div>' +
      '</div>';
    body.appendChild(posterModal);

    const posterCanvas = document.getElementById("v5-poster-canvas");
    let posterText = "";
    let posterChapter = "";
    let posterTheme = "malam";

    function copyText(txt) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => whisper("Kutipan disalin", 1600)).catch(() => {});
        return;
      }
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); whisper("Kutipan disalin", 1600); } catch {}
      ta.remove();
    }

    function drawPoster() {
      const ctx = posterCanvas.getContext("2d");
      const W = 1080;
      const H = 1350;
      const palettes = {
        malam: { bg1: "#090f22", bg2: "#16213e", glow1: "rgba(130,170,255,0.28)", glow2: "rgba(182,148,255,0.18)", ink: "#f5f7ff", accent: "#95baff", muted: "rgba(196,210,242,0.72)", frame: "rgba(255,255,255,0.16)" },
        sepia: { bg1: "#16100b", bg2: "#2c1f16", glow1: "rgba(232,184,118,0.26)", glow2: "rgba(192,130,82,0.16)", ink: "#f8f0e2", accent: "#e8bd7f", muted: "rgba(220,196,164,0.74)", frame: "rgba(242,214,172,0.18)" },
        dusk:  { bg1: "#120c22", bg2: "#24193f", glow1: "rgba(214,166,255,0.26)", glow2: "rgba(244,194,232,0.16)", ink: "#f8f1ff", accent: "#d8adff", muted: "rgba(218,198,240,0.74)", frame: "rgba(232,204,255,0.18)" }
      };
      const pal = palettes[posterTheme] || palettes.malam;

      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, pal.bg1);
      grad.addColorStop(1, pal.bg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const g1 = ctx.createRadialGradient(W * 0.2, H * 0.16, 10, W * 0.2, H * 0.16, 620);
      g1.addColorStop(0, pal.glow1);
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);

      const g2 = ctx.createRadialGradient(W * 0.84, H * 0.86, 10, W * 0.84, H * 0.86, 560);
      g2.addColorStop(0, pal.glow2);
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, W, H);

      // Soft starlight bokeh deterministik
      let seed = 42;
      const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
      for (let i = 0; i < 42; i++) {
        ctx.fillStyle = "rgba(255,255,255," + (0.06 + rnd() * 0.2).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(rnd() * W, rnd() * H, 1.2 + rnd() * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Frame editorial tipis
      ctx.strokeStyle = pal.frame;
      ctx.lineWidth = 2;
      ctx.strokeRect(64, 64, W - 128, H - 128);

      // Tanda kutip serif besar
      ctx.fillStyle = pal.accent;
      ctx.globalAlpha = 0.52;
      ctx.font = "italic 700 180px Georgia, serif";
      ctx.textAlign = "left";
      ctx.fillText("\u201C", 118, 286);
      ctx.globalAlpha = 1;

      // Bungkus teks kutipan & sesuaikan ukuran font otomatis
      const maxWidth = W - 260;
      const cleanQuote = posterText.trim().slice(0, 420);
      let fontSize = cleanQuote.length > 260 ? 38 : cleanQuote.length > 160 ? 45 : cleanQuote.length > 90 ? 52 : 60;
      let lines = [];

      function buildLines(fs) {
        ctx.font = "italic 400 " + fs + "px Georgia, 'Times New Roman', serif";
        const words = cleanQuote.split(/\s+/);
        const out = [];
        let cur = "";
        words.forEach((wd) => {
          const test = cur ? cur + " " + wd : wd;
          if (ctx.measureText(test).width > maxWidth && cur) {
            out.push(cur);
            cur = wd;
          } else {
            cur = test;
          }
        });
        if (cur) out.push(cur);
        return out;
      }

      while (fontSize >= 28) {
        lines = buildLines(fontSize);
        if (lines.length * fontSize * 1.48 <= 650) break;
        fontSize -= 3;
      }

      const lh = fontSize * 1.48;
      const blockH = lines.length * lh;
      let y = Math.round((H * 0.49) - (blockH * 0.5) + fontSize * 0.35);

      ctx.fillStyle = pal.ink;
      ctx.textAlign = "left";
      ctx.font = "italic 400 " + fontSize + "px Georgia, 'Times New Roman', serif";
      lines.forEach((ln) => {
        ctx.fillText(ln, 130, y);
        y += lh;
      });

      // Garis pembatas halus
      const divY = H - 270;
      ctx.strokeStyle = pal.accent;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(130, divY);
      ctx.lineTo(240, divY);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Judul cerita & kredit Senandika Adib
      ctx.fillStyle = pal.ink;
      ctx.font = "600 32px Georgia, serif";
      const chDisplay = posterChapter.length > 46 ? posterChapter.slice(0, 46) + "\u2026" : posterChapter;
      ctx.fillText(chDisplay, 130, divY + 62);

      ctx.fillStyle = pal.muted;
      ctx.font = "600 22px system-ui, -apple-system, sans-serif";
      ctx.fillText("SENANDIKA ADIB  \u00B7  RUANG TULIS & ANTOLOGI", 130, divY + 110);
    }

    function openPoster(text, chapter) {
      posterText = text;
      posterChapter = chapter || getStoryTitle();
      posterTheme = detectThemeName() === "sepia" ? "sepia" : (detectThemeName() === "dusk" ? "dusk" : "malam");
      posterModal.querySelectorAll("[data-ptheme]").forEach((b) => b.classList.toggle("active", b.dataset.ptheme === posterTheme));
      drawPoster();
      posterModal.classList.add("open");
    }

    posterModal.querySelectorAll("[data-ptheme]").forEach((b) => {
      b.addEventListener("click", () => {
        posterTheme = b.dataset.ptheme;
        posterModal.querySelectorAll("[data-ptheme]").forEach((x) => x.classList.toggle("active", x === b));
        drawPoster();
      });
    });
    document.getElementById("v5-poster-close").addEventListener("click", () => posterModal.classList.remove("open"));
    posterModal.addEventListener("click", (e) => { if (e.target === posterModal) posterModal.classList.remove("open"); });
    document.getElementById("v5-poster-copy").addEventListener("click", () => {
      copyText("\u201C" + posterText + "\u201D \u2014 " + posterChapter + " (Senandika Adib)");
    });
    document.getElementById("v5-poster-dl").addEventListener("click", () => {
      try {
        const link = document.createElement("a");
        link.download = "kutipan-senandika-adib.png";
        link.href = posterCanvas.toDataURL("image/png");
        link.click();
        whisper("Poster kutipan diunduh", 1800);
      } catch {
        whisper("Gagal mengunduh gambar", 1800);
      }
    });

    // Simpan / Tampilkan Kutipan Pembaca
    function renderQuotes() {
      const list = loadJson(QUOTES_KEY, []);
      document.getElementById("v5-q-count").textContent = String(list.length);
      studioBtn.classList.toggle("has-quotes", list.length > 0);
      const box = document.getElementById("v5-quote-list");
      box.innerHTML = "";
      if (!list.length) {
        const emp = document.createElement("div");
        emp.className = "v5-quote-empty";
        emp.textContent = "Blok kalimat favorit di dalam cerita, lalu pilih Simpan atau Jadikan Poster.";
        box.appendChild(emp);
        return;
      }
      list.forEach((item) => {
        const card = document.createElement("div");
        card.className = "v5-quote-card";

        const p = document.createElement("p");
        p.className = "v5-quote-text";
        p.textContent = "\u201C" + (item.text.length > 150 ? item.text.slice(0, 150) + "\u2026" : item.text) + "\u201D";

        const meta = document.createElement("div");
        meta.className = "v5-quote-meta";
        const ch = document.createElement("span");
        ch.className = "v5-quote-ch";
        ch.textContent = item.chapter || "Senandika Adib";

        const acts = document.createElement("div");
        acts.className = "v5-quote-acts";

        const btnP = document.createElement("button");
        btnP.type = "button";
        btnP.textContent = "Poster";
        btnP.addEventListener("click", () => { setDrawerOpen(false); openPoster(item.text, item.chapter); });

        const btnC = document.createElement("button");
        btnC.type = "button";
        btnC.textContent = "Salin";
        btnC.addEventListener("click", () => copyText("\u201C" + item.text + "\u201D \u2014 " + item.chapter));

        const btnD = document.createElement("button");
        btnD.type = "button";
        btnD.textContent = "Hapus";
        btnD.addEventListener("click", () => {
          saveJson(QUOTES_KEY, loadJson(QUOTES_KEY, []).filter((q) => q.id !== item.id));
          renderQuotes();
        });

        acts.appendChild(btnP);
        acts.appendChild(btnC);
        acts.appendChild(btnD);
        meta.appendChild(ch);
        meta.appendChild(acts);
        card.appendChild(p);
        card.appendChild(meta);
        box.appendChild(card);
      });
    }
    renderQuotes();
    document.getElementById("v5-q-clear").addEventListener("click", () => {
      saveJson(QUOTES_KEY, []);
      renderQuotes();
      whisper("Daftar kutipan dibersihkan", 1600);
    });

    // Floating popover seleksi kalimat (Simpan | Jadikan Poster)
    const selPop = ensureDiv("v5-sel-pop", "hidden");
    selPop.removeAttribute("aria-hidden");
    selPop.innerHTML =
      '<button type="button" id="v5-sel-save">Simpan</button>' +
      '<span class="v5-sel-sep"></span>' +
      '<button type="button" class="primary" id="v5-sel-poster">Jadikan Poster</button>';

    let currentSelText = "";
    function checkSelection() {
      const sel = window.getSelection();
      const txt = sel ? sel.toString().replace(/\s+/g, " ").trim() : "";
      if (!sel || sel.rangeCount === 0 || txt.length < 8) {
        selPop.classList.add("hidden");
        currentSelText = "";
        return;
      }
      const range = sel.getRangeAt(0);
      const anc = range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement;
      if (!anc || anc.closest(".glass-nav, .webtoon-dock, .v5-dock-root, #v5-studio-drawer, #v5-poster-modal")) {
        selPop.classList.add("hidden");
        currentSelText = "";
        return;
      }
      const rect = range.getBoundingClientRect();
      if (!rect || (rect.width === 0 && rect.height === 0)) {
        selPop.classList.add("hidden");
        return;
      }
      currentSelText = txt.slice(0, 420);
      selPop.style.left = Math.max(96, Math.min(window.innerWidth - 96, rect.left + rect.width / 2)) + "px";
      selPop.style.top = Math.max(76, rect.top) + "px";
      selPop.classList.remove("hidden");
    }

    document.addEventListener("mouseup", () => setTimeout(checkSelection, 20));
    let selTimer = null;
    document.addEventListener("selectionchange", () => {
      clearTimeout(selTimer);
      selTimer = setTimeout(checkSelection, 220);
    });

    document.getElementById("v5-sel-save").addEventListener("click", () => {
      if (!currentSelText) return;
      const list = loadJson(QUOTES_KEY, []);
      list.unshift({ id: "q_" + Date.now(), text: currentSelText, chapter: getStoryTitle(), ts: Date.now() });
      saveJson(QUOTES_KEY, list.slice(0, 40));
      renderQuotes();
      selPop.classList.add("hidden");
      window.getSelection && window.getSelection().removeAllRanges();
      whisper("Disimpan ke Studio Baca \u00B7 Kutipan Saya", 2000);
    });

    document.getElementById("v5-sel-poster").addEventListener("click", () => {
      if (!currentSelText) return;
      const txt = currentSelText;
      selPop.classList.add("hidden");
      window.getSelection && window.getSelection().removeAllRanges();
      openPoster(txt, getStoryTitle());
    });

    // 6. MODE FOKUS MURNI (Tarik ke Bawah, Ketuk Ganda, Tombol, F, Esc)
    const SKIP_ID_RE = /^(v5-aura|v5-cursor-glow|v5-grain|v5-edge-top|v5-edge-bottom|v5-grip|v5-toast|v5-sel-pop|v5-drawer-backdrop|v5-studio-drawer|v5-poster-modal|reading-progress|adib-fx-canvas|atmosphere-canvas|cursor-ring)$/;

    function getChromeSets() {
      const topSet = new Set();
      const botSet = new Set();
      document.querySelectorAll(".glass-nav").forEach((el) => topSet.add(el));
      if (dockRoot) botSet.add(dockRoot);
      if (webtoonDock) botSet.add(webtoonDock);
      document.querySelectorAll("#adib-pullup-dock, .adib-pullup-dock, .pullup-dock, #pullup-sanctuary").forEach((el) => botSet.add(el));

      document.querySelectorAll("header, nav, footer, div, section, aside").forEach((el) => {
        if (SKIP_ID_RE.test(el.id) || el.classList.contains("adib-vignette") || el.classList.contains("v5-edge-fade")) return;
        if (getComputedStyle(el).position !== "fixed") return;
        const r = el.getBoundingClientRect();
        if (r.height <= 0 || r.height > 230 || r.width < window.innerWidth * 0.25) return;
        if (r.top <= 48 && r.bottom <= 150) topSet.add(el);
        else if (window.innerHeight - r.bottom <= 170 && r.top >= window.innerHeight - 360) botSet.add(el);
      });

      const topArr = Array.from(topSet).filter((el) => !Array.from(topSet).some((p) => p !== el && p.contains(el)));
      const botArr = Array.from(botSet).filter((el) => !Array.from(botSet).some((p) => p !== el && p.contains(el)));
      topArr.forEach((el) => el.classList.add("v5-chrome-top"));
      botArr.forEach((el) => el.classList.add("v5-chrome-bottom"));
      return { topArr, botArr };
    }

    function getParagraphs() {
      let list = Array.from(document.querySelectorAll(".prose"));
      if (list.length < 2) list = Array.from(document.querySelectorAll("article p, main p"));
      return list.filter((p) => !p.closest(".v5-chrome-top, .v5-chrome-bottom, .glass-nav, .webtoon-dock, .v5-dock-root, #v5-studio-drawer, #v5-poster-modal") && p.textContent.trim().length > 0);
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
        paras.forEach((p) => p.classList.remove("v5-spot-p", "v5-spot-active", "v5-spot-near"));
        return;
      }
      const midY = window.innerHeight * 0.44;
      let best = 0;
      let minDist = Infinity;
      paras.forEach((p, idx) => {
        p.classList.add("v5-spot-p");
        p.classList.remove("v5-spot-active", "v5-spot-near");
        const r = p.getBoundingClientRect();
        const d = Math.abs(r.top + r.height * 0.5 - midY);
        if (d < minDist) { minDist = d; best = idx; }
      });
      if (paras[best]) paras[best].classList.add("v5-spot-active");
      if (paras[best - 1]) paras[best - 1].classList.add("v5-spot-near");
      if (paras[best + 1]) paras[best + 1].classList.add("v5-spot-near");
    }

    function clearInlineChrome() {
      document.querySelectorAll(".v5-chrome-top, .v5-chrome-bottom").forEach((el) => {
        el.classList.remove("v5-dragging");
        el.style.removeProperty("translate");
        el.style.removeProperty("opacity");
        el.style.removeProperty("pointer-events");
      });
    }

    function setFocusMode(on, silent) {
      focusOn = Boolean(on);
      const { topArr, botArr } = getChromeSets();
      if (focusOn) {
        setDrawerOpen(false);
        selPop.classList.add("hidden");
        if (dockRoot) dockRoot.classList.remove("expanded", "open", "is-open");
        if (pillEl) pillEl.setAttribute("aria-expanded", "false");

        html.classList.add("v5-focus-mode", "zen-focus-mode");
        body.classList.add("v5-focus-mode", "zen-focus-mode");
        topArr.forEach((el) => {
          el.classList.remove("v5-dragging");
          el.style.setProperty("translate", "0 -220%", "important");
          el.style.setProperty("opacity", "0", "important");
          el.style.setProperty("pointer-events", "none", "important");
        });
        botArr.forEach((el) => {
          el.classList.remove("v5-dragging");
          el.style.setProperty("translate", "0 260%", "important");
          el.style.setProperty("opacity", "0", "important");
          el.style.setProperty("pointer-events", "none", "important");
        });
        if (focusBtn) focusBtn.classList.add("active");
        updateSpotlight();
        syncWakeLock(true);
        if (!silent) whisper("Mode Fokus aktif \u00B7 Tarik atas tepi bawah, ketuk 2x, atau Esc", 2300);
      } else {
        html.classList.remove("v5-focus-mode", "zen-focus-mode");
        body.classList.remove("v5-focus-mode", "zen-focus-mode");
        clearInlineChrome();
        if (focusBtn) focusBtn.classList.remove("active");
        updateSpotlight();
        syncWakeLock(false);
        setTimeout(syncGeometry, 60);
        if (!silent) whisper("Tampilan penuh kembali", 1400);
      }
    }

    document.getElementById("v5-dw-focus-btn").addEventListener("click", () => setFocusMode(!focusOn));
    document.getElementById("v5-dw-resume-btn").addEventListener("click", () => {
      setDrawerOpen(false);
      const saved = loadJson(bmKey(), null);
      if (saved && saved.y > 60) {
        window.scrollTo({ top: saved.y, behavior: "smooth" });
        whisper("Kembali ke " + saved.pct + "%", 1500);
      } else {
        whisper("Belum ada posisi baca tersimpan di bab ini", 1700);
      }
    });

    window.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest && e.target.closest("#sp-zen-focus-btn, [id*='zen-focus']");
      if (!btn) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      setFocusMode(!focusOn);
    }, true);

    window.addEventListener("click", (e) => {
      if (e.target && e.target.closest && e.target.closest("#novel-theme-btn")) {
        setTimeout(syncTheme, 40);
      }
    }, true);

    // Gesture TARIK KE BAWAH elastis
    function bindPullDown(el) {
      if (!el || el.dataset.v5PullBound) return;
      el.dataset.v5PullBound = "1";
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
            [...topArr, ...botArr].forEach((n) => n.classList.add("v5-dragging"));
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
          n.style.setProperty("translate", "0 " + (-pull * 0.95) + "px", "important");
          n.style.setProperty("opacity", String(1 - ratio * 0.72), "important");
        });
        botArr.forEach((n) => {
          n.style.setProperty("translate", "0 " + (pull * 1.25) + "px", "important");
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
      window.addEventListener("pointercancel", () => { if (sy !== null) { sy = null; dragging = false; clearInlineChrome(); } }, { passive: true });
      el.addEventListener("click", (e) => {
        if (suppressClick) { e.preventDefault(); e.stopImmediatePropagation(); suppressClick = false; }
      }, true);
    }

    if (pillEl) bindPullDown(pillEl);
    if (webtoonDock) bindPullDown(webtoonDock);
    if (glassNav) bindPullDown(glassNav);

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

    // Double-click / double-tap hanya untuk Mode Fokus (BUKAN edit judul)
    function isUi(target) {
      return Boolean(target && target.closest && target.closest("button, a, input, select, textarea, mark, .v5-chrome-top, .v5-chrome-bottom, .glass-nav, .webtoon-dock, .v5-dock-root, #v5-studio-drawer, #v5-poster-modal, #v5-sel-pop"));
    }
    window.addEventListener("dblclick", (e) => {
      if (isUi(e.target) || (window.getSelection && window.getSelection().toString().trim())) return;
      e.stopImmediatePropagation();
      setFocusMode(!focusOn);
    }, true);

    let lastTap = { t: 0, x: 0, y: 0 };
    window.addEventListener("touchend", (e) => {
      if (isUi(e.target) || e.touches.length > 0 || (window.getSelection && window.getSelection().toString().trim())) return;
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

    // Shortcuts: F (Fokus), G (Studio), R (Posisi terakhir), Esc (Tutup/Keluar)
    window.addEventListener("keydown", (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target ? e.target.tagName : "") || (e.target && e.target.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = (e.key || "").toLowerCase();
      if (k === "escape") {
        if (posterModal.classList.contains("open")) {
          e.preventDefault(); e.stopImmediatePropagation();
          posterModal.classList.remove("open");
        } else if (drawer.classList.contains("open")) {
          e.preventDefault(); e.stopImmediatePropagation();
          setDrawerOpen(false);
        } else if (focusOn) {
          e.preventDefault(); e.stopImmediatePropagation();
          setFocusMode(false);
        }
      } else if (k === "f") {
        e.preventDefault(); e.stopImmediatePropagation();
        setFocusMode(!focusOn);
      } else if (k === "g") {
        e.preventDefault(); e.stopImmediatePropagation();
        setDrawerOpen(!drawer.classList.contains("open"));
      } else if (k === "r") {
        const saved = loadJson(bmKey(), null);
        if (saved && saved.y > 60) {
          window.scrollTo({ top: saved.y, behavior: "smooth" });
          whisper("Kembali ke " + saved.pct + "%", 1500);
        } else {
          whisper("Belum ada posisi baca tersimpan di bab ini", 1600);
        }
      }
    }, true);

    // 7. Cincin progres baca, statistik di drawer, bookmark diam-diam & Spotlight sync
    const totalWords = getParagraphs().reduce((acc, el) => acc + el.textContent.trim().split(/\s+/).filter(Boolean).length, 0);
    const dwStats = document.getElementById("v5-dw-stats");
    let scrollRaf = null;
    let bmTimer = null;

    function onScroll() {
      scrollRaf = null;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const pct = Math.round(ratio * 100);
      if (ringCircle) ringCircle.style.strokeDashoffset = (RING_C * (1 - ratio)).toFixed(2);
      const minsLeft = Math.max(1, Math.ceil((totalWords * (1 - ratio)) / 210));
      if (dwStats) dwStats.textContent = pct >= 98 ? "100% \u00B7 Selesai dibaca" : (pct + "% terbaca \u00B7 ~" + minsLeft + " mnt");
      if (focusOn) updateSpotlight();
      clearTimeout(bmTimer);
      bmTimer = setTimeout(() => { saveJson(bmKey(), { pct, y: Math.round(window.scrollY), ts: Date.now() }); }, 650);
    }

    window.addEventListener("scroll", () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(onScroll); }, { passive: true });
    onScroll();

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && focusOn) syncWakeLock(true);
    });

    // Reveal lembut paragraf di bawah viewport
    if ("IntersectionObserver" in window && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.remove("v5-reveal-pending");
            en.target.classList.add("v5-reveal-in");
            obs.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });

      getParagraphs().forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight * 1.02) {
          el.classList.add("v5-reveal-pending");
          obs.observe(el);
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();