/* ADIB STAGE 1 - Add-on Pengalaman Baca (Tanpa Database & Tanpa Hapus Kode Lama) */
(function () {
  if (window.__adibStage1Loaded) return;
  window.__adibStage1Loaded = true;
  console.info("[Adib Stage 1] active");

  /* =====================================================================
   * KONFIGURASI MUDAH DIEDIT (tanpa menyentuh logika di bawah)
   * Tambah daftar bab & catatan pinggir penulis di sini.
   * ===================================================================== */
  window.ADIB_STAGE1_CHAPTERS = window.ADIB_STAGE1_CHAPTERS || [
    // Contoh format saat nanti menambah bab lain:
    // {
    //   num: 2,
    //   title: "Judul Bab Berikutnya",
    //   subtitle: "English Subtitle",
    //   href: "./bab-2.html",
    //   song: "Judul Lagu - Artis",
    //   minutes: 5,
    //   mood: "radial-gradient(circle at 80% 25%, rgba(229, 184, 120, 0.45), transparent 65%)"
    // }
  ];

  window.ADIB_STAGE1_NOTES = window.ADIB_STAGE1_NOTES || [
    {
      match: "seharusnya berjalan seperti malam-malam biasa",
      label: "Catatan Penulis",
      title: "Contoh Catatan Pinggir",
      note: "Titik emas ini menandai kalimat dengan cerita kecil di baliknya."
    }
  ];

  const SETTINGS_KEY = "adib_s1_settings_v1";
  const CHAPTERS_KEY = "adib_s1_chapters_v1";
  const READTIME_KEY = "adib_s1_readtime_v1";
  const V5_QUOTES_KEY = "adib_v5_reader_quotes_v1";

  const DEFAULT_SETTINGS = {
    weather: "auto",
    warmth: 0,
    dimmer: 0,
    guide: false,
    tapPeek: true,
    autoSpeed: 1.0
  };

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  }

  function normPath(url) {
    try {
      const u = new URL(url, location.href);
      return u.pathname.replace(/\/index\.html$/i, "/").replace(/\/+$/, "") || "/";
    } catch {
      return location.pathname.replace(/\/+$/, "") || "/";
    }
  }

  function getStoryTitle() {
    const h1 = document.querySelector(".story-hero h1, main h1, article h1, h1");
    const t = h1 ? (h1.textContent || "").replace(/\s+/g, " ").trim() : "";
    return t || "Senandika Adib";
  }

  function getStorySubtitle() {
    const h1 = document.querySelector(".story-hero h1, main h1, article h1, h1");
    if (!h1) return "";
    const sib = h1.nextElementSibling;
    if (sib && /^(P|H2|DIV|SPAN)$/.test(sib.tagName)) {
      const t = (sib.textContent || "").replace(/\s+/g, " ").trim();
      if (t.length > 2 && t.length < 140) return t;
    }
    return "";
  }

  function getSeriesInfo() {
    const nav = document.querySelector(".glass-nav, header, nav");
    if (!nav) return { name: "Senandika Adib", num: "1", el: null };
    const candidates = Array.from(nav.querySelectorAll("a, button, div, span")).filter((el) => {
      if (el.id === "v5-studio-trigger" || el.closest("#v5-studio-trigger")) return false;
      const t = (el.textContent || "").replace(/\s+/g, " ").trim();
      return t.length >= 6 && t.length <= 90 && !/^(Aa Serif|A-|A\+|ID|EN|ID & EN)$/i.test(t);
    });
    const exact = candidates.find((el) => /HUJAN DI TENGAH/i.test(el.textContent || "") && el.children.length <= 4)
      || candidates.find((el) => el.getBoundingClientRect().left < window.innerWidth * 0.45 && el.children.length <= 4);
    if (!exact) return { name: "Senandika Adib", num: "1", el: null };
    const raw = (exact.textContent || "").replace(/\s+/g, " ").trim();
    const numMatch = raw.match(/(\d+)\s*$/);
    const num = numMatch ? numMatch[1] : "1";
    const name = raw.replace(/\s*\d+\s*$/, "").trim() || raw;
    return { name, num, el: exact };
  }

  function getParagraphs() {
    let list = Array.from(document.querySelectorAll(".prose"));
    if (list.length < 2) list = Array.from(document.querySelectorAll("article p, main p"));
    return list.filter((p) => {
      if (p.closest(".glass-nav, .webtoon-dock, .v5-dock-root, #v5-studio-drawer, #v5-poster-modal, #s1-chapter-drawer, #s1-afterword, #s1-note-pop")) return false;
      return (p.textContent || "").trim().length > 0;
    });
  }

  function findNavAction(regex) {
    const dock = document.querySelector(".webtoon-dock");
    if (!dock) return null;
    return Array.from(dock.querySelectorAll("a, button")).find((el) => regex.test((el.textContent || "").trim())) || null;
  }

  function getSongLabel() {
    const dock = document.querySelector(".webtoon-dock");
    if (!dock) return "";
    const hits = Array.from(dock.querySelectorAll("a, button, span, div")).filter((el) => {
      if (el.children.length > 2) return false;
      const t = (el.textContent || "").replace(/\s+/g, " ").trim();
      return t.includes(" - ") && t.length >= 5 && t.length <= 52 && !/sebelum|lanjut/i.test(t);
    });
    return hits[0] ? hits[0].textContent.replace(/\s+/g, " ").trim() : "";
  }

  function buildTextFragmentUrl(text) {
    const base = location.origin + location.pathname + location.search;
    const words = (text || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
    if (!words.length) return base;
    if (words.length <= 8) {
      return base + "#:~:text=" + encodeURIComponent(words.join(" "));
    }
    const start = words.slice(0, 4).join(" ");
    const end = words.slice(-4).join(" ");
    return base + "#:~:text=" + encodeURIComponent(start) + "," + encodeURIComponent(end);
  }

  function boot() {
    const html = document.documentElement;
    const body = document.body;
    const settings = Object.assign({}, DEFAULT_SETTINGS, loadJson(SETTINGS_KEY, {}));
    const saveSettings = () => saveJson(SETTINGS_KEY, settings);

    function ensureDiv(id, cls) {
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement("div");
        el.id = id;
        if (cls) el.className = cls;
        body.appendChild(el);
      }
      return el;
    }

    function whisper(msg, ms) {
      let toast = document.getElementById("v5-toast");
      if (!toast) {
        toast = ensureDiv("s1-toast");
        toast.style.cssText = "position:fixed;top:5.15rem;left:50%;transform:translate(-50%,-10px);padding:0.38rem 1rem;border-radius:999px;background:rgba(12,17,32,0.9);color:#f7f4ec;font-size:0.7rem;border:1px solid rgba(255,255,255,0.2);z-index:1750;opacity:0;pointer-events:none;transition:opacity 0.25s,transform 0.25s;";
      }
      toast.textContent = msg;
      toast.classList.add("show");
      if (toast.id === "s1-toast") {
        toast.style.opacity = "0.96";
        toast.style.transform = "translate(-50%,0)";
      }
      clearTimeout(window.__s1ToastTimer);
      window.__s1ToastTimer = setTimeout(() => {
        toast.classList.remove("show");
        if (toast.id === "s1-toast") {
          toast.style.opacity = "0";
          toast.style.transform = "translate(-50%,-10px)";
        }
      }, ms || 2000);
    }

    function copyText(txt, okMsg) {
      const done = () => whisper(okMsg || "Disalin", 1700);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done).catch(() => fallbackCopy(txt, done));
        return;
      }
      fallbackCopy(txt, done);
    }

    function fallbackCopy(txt, cb) {
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); cb && cb(); } catch {}
      ta.remove();
    }

    const currentKey = normPath(location.href);
    const storyTitle = getStoryTitle();
    const storySub = getStorySubtitle();
    const seriesInfo = getSeriesInfo();
    const songLabel = getSongLabel();
    const paras = getParagraphs();
    const totalWords = paras.reduce((acc, el) => acc + (el.textContent || "").trim().split(/\s+/).filter(Boolean).length, 0);
    const estMinutes = Math.max(1, Math.ceil(totalWords / 210));

    // 1. FILTER CAHAYA MALAM (WARMTH & OLED DIMMER)
    ensureDiv("s1-warmth-overlay").setAttribute("aria-hidden", "true");
    ensureDiv("s1-dimmer-overlay").setAttribute("aria-hidden", "true");

    function applyNightFilters() {
      html.style.setProperty("--s1-warmth", ((Number(settings.warmth) || 0) / 100 * 0.20).toFixed(3));
      html.style.setProperty("--s1-dimmer", ((Number(settings.dimmer) || 0) / 100 * 0.56).toFixed(3));
    }
    applyNightFilters();

    // 2. GARIS BANTU BACA (READING GUIDE)
    ensureDiv("s1-reading-guide").setAttribute("aria-hidden", "true");
    function applyGuide() {
      body.classList.toggle("s1-guide-on", Boolean(settings.guide));
    }
    applyGuide();

    if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("mousemove", (e) => {
        if (!settings.guide) return;
        html.style.setProperty("--s1-guide-y", e.clientY + "px");
      }, { passive: true });
    }

    // 3. PARTIKEL CUACA DINAMIS (MOOD PARTICLE ENGINE)
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let wCanvas = document.getElementById("s1-weather-canvas");
    if (!wCanvas) {
      wCanvas = document.createElement("canvas");
      wCanvas.id = "s1-weather-canvas";
      wCanvas.setAttribute("aria-hidden", "true");
      body.appendChild(wCanvas);
    }
    const wCtx = wCanvas.getContext ? wCanvas.getContext("2d") : null;
    let wParticles = [];
    let wRaf = null;
    let wW = window.innerWidth;
    let wH = window.innerHeight;

    function resolveWeatherKind() {
      if (settings.weather === "off") return "off";
      if (settings.weather === "rain") return "rain";
      if (settings.weather === "gold") return "gold";
      const t = body.dataset.v5Theme || "malam";
      if (t === "sepia") return "gold";
      if (t === "dusk") return "bokeh";
      if (t === "obsidian") return "stars";
      return "rain";
    }

    function resizeWeather() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      wW = window.innerWidth;
      wH = window.innerHeight;
      wCanvas.width = Math.round(wW * dpr);
      wCanvas.height = Math.round(wH * dpr);
      if (wCtx) wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedParticles(kind) {
      wParticles = [];
      if (kind === "off") return;
      const count = kind === "rain" ? Math.min(46, Math.round(wW / 28)) : (kind === "gold" ? 28 : 24);
      for (let i = 0; i < count; i++) {
        wParticles.push({
          x: Math.random() * wW,
          y: Math.random() * wH,
          len: 10 + Math.random() * 14,
          r: 1.2 + Math.random() * 3.0,
          vx: kind === "rain" ? -0.55 - Math.random() * 0.4 : (Math.random() - 0.5) * 0.28,
          vy: kind === "rain" ? 4.2 + Math.random() * 3.8 : -0.18 - Math.random() * 0.26,
          a: kind === "rain" ? 0.08 + Math.random() * 0.14 : 0.1 + Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function stopWeather() {
      if (wRaf) { cancelAnimationFrame(wRaf); wRaf = null; }
      if (wCtx) wCtx.clearRect(0, 0, wW, wH);
    }

    function stepWeather() {
      wRaf = null;
      if (!wCtx || reducedMotion || document.hidden) return;
      const kind = resolveWeatherKind();
      if (kind === "off") { stopWeather(); return; }

      wCtx.clearRect(0, 0, wW, wH);
      for (let i = 0; i < wParticles.length; i++) {
        const p = wParticles[i];
        p.phase += 0.015;
        if (kind === "rain") {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y > wH + 20) { p.y = -20; p.x = Math.random() * (wW + 80); }
          if (p.x < -20) p.x = wW + 10;
          wCtx.strokeStyle = "rgba(182, 210, 255, " + p.a.toFixed(3) + ")";
          wCtx.lineWidth = 1;
          wCtx.beginPath();
          wCtx.moveTo(p.x, p.y);
          wCtx.lineTo(p.x + p.vx * 3.1, p.y + p.len);
          wCtx.stroke();
        } else {
          p.x += p.vx + Math.sin(p.phase) * 0.18;
          p.y += p.vy;
          if (p.y < -16) { p.y = wH + 16; p.x = Math.random() * wW; }
          if (p.x < -16) p.x = wW + 16;
          if (p.x > wW + 16) p.x = -16;
          const color = kind === "gold"
            ? "244, 206, 136"
            : (kind === "bokeh" ? "216, 174, 255" : "202, 218, 255");
          const rad = kind === "bokeh" ? p.r * 1.9 : p.r;
          const alpha = p.a * (0.65 + 0.35 * Math.sin(p.phase * 1.4));
          wCtx.fillStyle = "rgba(" + color + ", " + alpha.toFixed(3) + ")";
          wCtx.beginPath();
          wCtx.arc(p.x, p.y, rad, 0, Math.PI * 2);
          wCtx.fill();
        }
      }
      wRaf = requestAnimationFrame(stepWeather);
    }

    function restartWeather() {
      stopWeather();
      if (reducedMotion || document.hidden) return;
      const kind = resolveWeatherKind();
      if (kind === "off") return;
      resizeWeather();
      seedParticles(kind);
      wRaf = requestAnimationFrame(stepWeather);
    }

    resizeWeather();
    restartWeather();
    window.addEventListener("resize", () => { resizeWeather(); if (settings.weather !== "off") seedParticles(resolveWeatherKind()); }, { passive: true });
    document.addEventListener("visibilitychange", () => { if (document.hidden) stopWeather(); else restartWeather(); });
    try {
      new MutationObserver(() => { if (settings.weather === "auto") restartWeather(); }).observe(body, { attributes: true, attributeFilter: ["data-v5-theme", "class"] });
    } catch {}

    // 4. LAYAR TRANSISI ANTAR-BAB (CHAPTER INTERLUDE)
    const interlude = ensureDiv("s1-interlude");
    interlude.innerHTML =
      '<div class="s1-il-label" id="s1-il-label">Membuka Bab</div>' +
      '<div class="s1-il-title" id="s1-il-title">Senandika Adib</div>' +
      '<div class="s1-il-line"><i></i></div>';

    let interludeBusy = false;
    function triggerInterlude(label, title, navigateFn, delayMs) {
      if (interludeBusy) return;
      interludeBusy = true;
      document.getElementById("s1-il-label").textContent = label || "Membuka Bab";
      document.getElementById("s1-il-title").textContent = title || "Senandika Adib";
      interlude.classList.add("open");
      setTimeout(() => {
        try { navigateFn && navigateFn(); } catch {}
        setTimeout(() => {
          interlude.classList.remove("open");
          interludeBusy = false;
        }, 320);
      }, delayMs || 820);
    }

    // 5. JEJAK BACA PRIBADI & RAK/PETA BAB DRAWER
    let currentPct = 0;

    function getChapterMap() {
      return loadJson(CHAPTERS_KEY, {});
    }
    function updateCurrentChapterProgress(pct) {
      const map = getChapterMap();
      const prev = map[currentKey] || {};
      const done = Boolean(prev.done || pct >= 90);
      map[currentKey] = {
        key: currentKey,
        num: Number(seriesInfo.num) || prev.num || 1,
        title: storyTitle,
        subtitle: storySub || prev.subtitle || "",
        song: songLabel || prev.song || "",
        minutes: estMinutes,
        href: location.pathname + location.search,
        pct: Math.max(prev.pct || 0, pct),
        done: done,
        ts: Date.now()
      };
      saveJson(CHAPTERS_KEY, map);
      return map[currentKey];
    }

    function collectChapters() {
      const stored = getChapterMap();
      const items = [];
      const seen = new Set();
      const seenSig = new Set();
      const canonPath = (p) => String(p || "").replace(/\/index\.html(?=[?#]|$)/i, "/").replace(/\/+$/, "") || "/";
      const curCanon = canonPath(currentKey);

      const addItem = (obj) => {
        if (!obj) return;
        const rawK = obj.href ? normPath(obj.href) : "";
        const k = rawK ? canonPath(rawK) : String(obj.title || "").trim().toLowerCase();
        let st = (rawK && stored[rawK]) || stored[k] || {};
        Object.keys(stored).forEach((sk) => {
          const entry = stored[sk];
          if (!entry) return;
          const samePath = rawK && canonPath(sk) === k;
          const sameTitle = obj.title && entry.title &&
            String(entry.title).trim().toLowerCase() === String(obj.title).trim().toLowerCase() &&
            Number(entry.num || 0) === Number(obj.num || 0);
          if (samePath || sameTitle) {
            st = Object.assign({}, entry, st, {
              pct: Math.max(st.pct || 0, entry.pct || 0),
              done: Boolean(st.done || entry.done)
            });
          }
        });
        const num = obj.num || st.num || items.length + 1;
        const title = obj.title || st.title || "Bab";
        const sig = Number(num) + "|" + String(title).trim().toLowerCase();
        if (seen.has(k) || seenSig.has(sig)) return;
        seen.add(k);
        seenSig.add(sig);
        const isCur = rawK ? (k === curCanon) : false;
        items.push({
          key: k,
          num: num,
          title: title,
          subtitle: obj.subtitle || st.subtitle || "",
          song: obj.song || st.song || "",
          minutes: obj.minutes || st.minutes || estMinutes,
          href: obj.href || st.href || "",
          mood: obj.mood || "",
          pct: isCur ? Math.max(st.pct || 0, currentPct) : (st.pct || 0),
          done: Boolean(st.done),
          isCurrent: isCur
        });
      };

      (window.ADIB_STAGE1_CHAPTERS || []).forEach(addItem);

      addItem({
        num: Number(seriesInfo.num) || 1,
        title: storyTitle,
        subtitle: storySub,
        song: songLabel,
        minutes: estMinutes,
        href: location.pathname + location.search,
        mood: "radial-gradient(circle at 80% 20%, rgba(143, 180, 255, 0.55), transparent 65%)"
      });

      const prevEl = findNavAction(/sebelum|prev/i);
      const nextEl = findNavAction(/lanjut|next|berikutnya/i);
      if (prevEl && prevEl.tagName === "A" && prevEl.getAttribute("href") && !/^#/.test(prevEl.getAttribute("href"))) {
        addItem({
          num: Math.max(1, (Number(seriesInfo.num) || 1) - 1),
          title: prevEl.getAttribute("title") || prevEl.dataset.title || "Bab Sebelumnya",
          href: prevEl.href,
          mood: "radial-gradient(circle at 20% 80%, rgba(212, 166, 255, 0.45), transparent 65%)"
        });
      }
      if (nextEl && nextEl.tagName === "A" && nextEl.getAttribute("href") && !/^#/.test(nextEl.getAttribute("href"))) {
        addItem({
          num: (Number(seriesInfo.num) || 1) + 1,
          title: nextEl.getAttribute("title") || nextEl.dataset.title || "Bab Berikutnya",
          href: nextEl.href,
          mood: "radial-gradient(circle at 82% 75%, rgba(229, 184, 120, 0.48), transparent 65%)"
        });
      }

      Object.keys(stored).forEach((k) => {
        if (!seen.has(k) && stored[k] && stored[k].title) addItem(stored[k]);
      });

      items.sort((a, b) => Number(a.num) - Number(b.num));
      return items;
    }

    const chBackdrop = ensureDiv("s1-ch-backdrop");
    const chDrawer = document.createElement("aside");
    chDrawer.id = "s1-chapter-drawer";
    chDrawer.setAttribute("aria-label", "Rak dan Peta Bab");
    chDrawer.innerHTML =
      '<div class="s1-ch-head">' +
        '<div><strong id="s1-ch-series-name"></strong><span>Rak &amp; Peta Bab \u00B7 Jejak Baca Pribadi</span></div>' +
        '<button type="button" class="s1-ch-close" id="s1-ch-close" aria-label="Tutup">&times;</button>' +
      '</div>' +
      '<div class="s1-ch-stats-bar">' +
        '<div class="s1-stat-pill"><b id="s1-st-done">0</b><small>Bab Tamat</small></div>' +
        '<div class="s1-stat-pill"><b id="s1-st-time">0 mnt</b><small>Waktu Baca</small></div>' +
        '<div class="s1-stat-pill"><b id="s1-st-pct">0%</b><small>Bab Ini</small></div>' +
      '</div>' +
      '<div class="s1-ch-list" id="s1-ch-list"></div>' +
      '<div class="s1-ch-note">Progres baca tersimpan otomatis di perangkat ini.</div>';
    body.appendChild(chDrawer);
    document.getElementById("s1-ch-series-name").textContent = seriesInfo.name;

    function renderChapterDrawer() {
      const list = collectChapters();
      const box = document.getElementById("s1-ch-list");
      box.innerHTML = "";

      const doneCount = list.filter((x) => x.done).length;
      const secs = Number(loadJson(READTIME_KEY, 0)) || 0;
      const mins = Math.max(0, Math.floor(secs / 60));

      document.getElementById("s1-st-done").textContent = String(doneCount);
      document.getElementById("s1-st-time").textContent = mins < 1 ? "< 1 mnt" : (mins + " mnt");
      document.getElementById("s1-st-pct").textContent = currentPct + "%";

      list.forEach((ch) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "s1-ch-card" + (ch.isCurrent ? " is-current" : "");
        if (ch.mood) el.style.setProperty("--card-mood", ch.mood);

        const stCls = ch.done ? "done" : (ch.isCurrent ? "active" : "");
        const stTxt = ch.done ? "Sudah Dibaca \u2713" : (ch.isCurrent ? "Sedang Dibaca" : (ch.pct > 0 ? ch.pct + "%" : "Belum Dibaca"));
        const metaParts = [];
        if (ch.song) metaParts.push(ch.song);
        if (ch.minutes) metaParts.push("~" + ch.minutes + " mnt");

        el.innerHTML =
          '<div class="s1-ch-card-top">' +
            '<span class="s1-ch-num">Bab ' + ch.num + '</span>' +
            '<span class="s1-ch-status ' + stCls + '">' + stTxt + '</span>' +
          '</div>' +
          '<span class="s1-ch-title"></span>' +
          '<div class="s1-ch-meta"></div>' +
          '<div class="s1-ch-prog"><i style="width:' + Math.min(100, ch.done ? 100 : ch.pct) + '%"></i></div>';

        el.querySelector(".s1-ch-title").textContent = ch.title;
        el.querySelector(".s1-ch-meta").textContent = metaParts.join(" \u00B7 ") || (ch.subtitle || "Senandika Adib");

        el.addEventListener("click", () => {
          setChapterDrawerOpen(false);
          if (ch.isCurrent) {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
          }
          if (ch.href) {
            const tgt = new URL(ch.href, location.href).pathname.replace(/\/index\.html$/i, "/").replace(/\/+$/, "") || "/";
            const cur = location.pathname.replace(/\/index\.html$/i, "/").replace(/\/+$/, "") || "/";
            if (tgt === cur) {
              window.scrollTo({ top: 0, behavior: "smooth" });
              return;
            }
            triggerInterlude("Membuka Bab " + ch.num, ch.title, () => { location.href = ch.href; }, 820);
          }
        });
        box.appendChild(el);
      });
    }

    function setChapterDrawerOpen(open) {
      if (document.getElementById("chapter-drawer") && typeof window.adibOpenDrawer === "function") {
        chDrawer.classList.remove("open");
        chBackdrop.classList.remove("open");
        body.classList.remove("s1-chapters-open");
        if (open) {
          const v5d = document.getElementById("v5-studio-drawer");
          if (v5d && v5d.classList.contains("open")) {
            const cb = document.getElementById("v5-dw-close");
            if (cb) cb.click();
          }
          window.adibOpenDrawer();
        } else if (typeof window.adibCloseDrawer === "function") {
          window.adibCloseDrawer();
        }
        return;
      }
      chDrawer.classList.toggle("open", open);
      chBackdrop.classList.toggle("open", open);
      body.classList.toggle("s1-chapters-open", open);
      if (open) {
        const v5d = document.getElementById("v5-studio-drawer");
        if (v5d && v5d.classList.contains("open")) {
          const cb = document.getElementById("v5-dw-close");
          if (cb) cb.click();
        }
        renderChapterDrawer();
      }
    }

    document.getElementById("s1-ch-close").addEventListener("click", () => setChapterDrawerOpen(false));
    chBackdrop.addEventListener("click", () => setChapterDrawerOpen(false));

    if (seriesInfo.el) {
      seriesInfo.el.classList.add("s1-series-trigger");
      seriesInfo.el.title = "Buka Rak & Peta Bab (B)";
      if (!seriesInfo.el.querySelector(".s1-series-chevron")) {
        const chev = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        chev.setAttribute("viewBox", "0 0 24 24");
        chev.setAttribute("fill", "none");
        chev.setAttribute("stroke", "currentColor");
        chev.setAttribute("stroke-width", "2.4");
        chev.setAttribute("stroke-linecap", "round");
        chev.setAttribute("stroke-linejoin", "round");
        chev.setAttribute("class", "s1-series-chevron");
        chev.setAttribute("aria-hidden", "true");
        chev.innerHTML = '<polyline points="6 9 12 15 18 9"/>';
        seriesInfo.el.appendChild(chev);
      }
      // Biarkan klik tombol seri membuka Drawer Rak Judul asli (script.js: #chapter-drawer)
      if (!document.getElementById("chapter-drawer")) {
        seriesInfo.el.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          setChapterDrawerOpen(!((document.getElementById("chapter-drawer") || chDrawer).classList.contains("open")));
        }, true);
      }
    }

    const dockEl = document.querySelector(".webtoon-dock");
    if (dockEl) {
      dockEl.addEventListener("click", (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
        const target = e.target && e.target.closest ? e.target.closest("a, button") : null;
        if (!target || target.disabled || target.getAttribute("aria-disabled") === "true") return;
        const txt = (target.textContent || "").trim();
        const isNext = /lanjut|next|berikutnya/i.test(txt);
        const isPrev = /sebelum|prev/i.test(txt);
        if (!isNext && !isPrev) return;

        if (target.tagName === "A") {
          const href = target.getAttribute("href") || "";
          if (target.target === "_blank" || !href || /^#|^javascript:/i.test(href)) return;
          try {
            const dest = new URL(target.href, location.href);
            if (dest.origin !== location.origin || normPath(dest.href) === normPath(location.href)) return;
            e.preventDefault();
            e.stopPropagation();
            triggerInterlude(isNext ? "Bab Berikutnya" : "Bab Sebelumnya", target.getAttribute("title") || target.dataset.title || "Senandika Adib", () => {
              location.href = dest.href;
            }, 820);
          } catch {}
        } else {
          interlude.classList.add("open");
          document.getElementById("s1-il-label").textContent = isNext ? "Bab Berikutnya" : "Bab Sebelumnya";
          document.getElementById("s1-il-title").textContent = "Menyiapkan halaman\u2026";
          setTimeout(() => {
            interlude.classList.remove("open");
            setTimeout(() => { rebuildTicks(); }, 350);
          }, 560);
        }
      }, true);
    }

    // 6. CATATAN PINGGIR PENULIS (MARGIN NOTES)
    const notePop = ensureDiv("s1-note-pop");
    notePop.setAttribute("role", "dialog");
    notePop.setAttribute("aria-label", "Catatan Pinggir Penulis");
    notePop.innerHTML =
      '<div class="s1-np-head">' +
        '<span class="s1-np-badge" id="s1-np-badge">Catatan Penulis</span>' +
        '<button type="button" class="s1-np-close" id="s1-np-close" aria-label="Tutup">&times;</button>' +
      '</div>' +
      '<p class="s1-np-title" id="s1-np-title"></p>' +
      '<p class="s1-np-body" id="s1-np-body"></p>';

    function closeNotePop() {
      notePop.classList.remove("open");
    }
    document.getElementById("s1-np-close").addEventListener("click", closeNotePop);
    document.addEventListener("click", (e) => {
      if (!notePop.classList.contains("open")) return;
      if (e.target && e.target.closest && e.target.closest("#s1-note-pop, .s1-note-ref, .s1-note-dot")) return;
      closeNotePop();
    });

    function openNotePop(noteObj, anchorEl) {
      document.getElementById("s1-np-badge").textContent = noteObj.label || "Catatan Penulis";
      document.getElementById("s1-np-title").textContent = noteObj.title || "";
      document.getElementById("s1-np-title").style.display = noteObj.title ? "block" : "none";
      document.getElementById("s1-np-body").textContent = noteObj.note || "";

      const r = anchorEl.getBoundingClientRect();
      const popW = Math.min(window.innerWidth * 0.88, 310);
      const left = Math.max(16, Math.min(window.innerWidth - popW - 16, r.left + r.width / 2 - popW / 2));
      const top = r.bottom + 14 > window.innerHeight - 170 ? Math.max(72, r.top - 150) : r.bottom + 10;
      notePop.style.left = left + "px";
      notePop.style.top = top + "px";
      notePop.classList.add("open");
    }

    const noteAnchors = [];
    function injectMarginNotes() {
      const notes = window.ADIB_STAGE1_NOTES || [];
      if (!notes.length) return;
      const scopeParas = getParagraphs();

      notes.forEach((nObj, idx) => {
        if (!nObj || !nObj.match || nObj.match.length < 4) return;
        const needle = nObj.match.toLowerCase();
        for (let pIdx = 0; pIdx < scopeParas.length; pIdx++) {
          const p = scopeParas[pIdx];
          if (p.querySelector(".s1-note-ref[data-note-idx='" + idx + "']")) break;
          const isFirstDrop = Boolean(p.closest(".first-paragraph"));
          const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
          let node = walker.nextNode();
          let matched = false;
          let isVeryFirstText = true;
          while (node) {
            const parent = node.parentElement;
            if (!parent || !parent.closest("button, a, .s1-note-ref, mark")) {
              const val = node.nodeValue || "";
              const found = val.toLowerCase().indexOf(needle);
              if (found >= 0 && !(isFirstDrop && isVeryFirstText && found === 0)) {
                const startNode = node.splitText(found);
                startNode.splitText(nObj.match.length);
                const span = document.createElement("span");
                span.className = "s1-note-ref";
                span.dataset.noteIdx = String(idx);
                span.setAttribute("role", "button");
                span.setAttribute("tabindex", "0");
                span.textContent = startNode.nodeValue;

                const dot = document.createElement("span");
                dot.className = "s1-note-dot";
                dot.setAttribute("aria-hidden", "true");

                startNode.parentNode.replaceChild(span, startNode);
                span.parentNode.insertBefore(dot, span.nextSibling);

                const openFn = (ev) => {
                  ev.stopPropagation();
                  openNotePop(nObj, span);
                };
                span.addEventListener("click", openFn);
                dot.addEventListener("click", openFn);
                span.addEventListener("keydown", (ev) => {
                  if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openFn(ev); }
                });

                noteAnchors.push({ el: span, label: nObj.title || nObj.label || "Catatan Penulis" });
                matched = true;
                break;
              }
              if (val.trim().length > 0) isVeryFirstText = false;
            }
            node = walker.nextNode();
          }
          if (matched) break;
        }
      });
    }
    injectMarginNotes();

    // 7. UPGRADE MODE ID & EN (SPLIT VIEW DESKTOP & TAP-TO-PEEK MOBILE)
    function applyTapPeekClass() {
      body.classList.toggle("s1-peek-on", Boolean(settings.tapPeek));
    }
    applyTapPeekClass();

    function enhanceBilingualBlocks() {
      const pairSelectors = [
        ['[data-lang="id"]', '[data-lang="en"]'],
        ['.lang-id', '.lang-en'],
        ['.prose-id', '.prose-en'],
        ['.bilingual-id', '.bilingual-en']
      ];
      pairSelectors.forEach(([idSel, enSel]) => {
        document.querySelectorAll(idSel).forEach((idEl) => {
          if (idEl.closest(".glass-nav, .webtoon-dock, #v5-studio-drawer, #s1-chapter-drawer")) return;
          const par = idEl.parentElement;
          if (!par || par.classList.contains("s1-bilingual-grid")) return;
          const enEl = par.querySelector(":scope > " + enSel);
          if (enEl && idEl.parentElement === enEl.parentElement && par.children.length <= 3) {
            par.classList.add("s1-bilingual-grid");
            enEl.classList.add("s1-bilingual-en-col");
            if (!enEl.dataset.s1PeekBound) {
              enEl.dataset.s1PeekBound = "1";
              enEl.addEventListener("click", () => {
                if (window.innerWidth <= 959 && settings.tapPeek) {
                  enEl.classList.toggle("s1-peek-revealed");
                }
              });
            }
          }
        });
      });
    }
    enhanceBilingualBlocks();
    const bilingualNav = document.querySelector(".glass-nav");
    if (bilingualNav) {
      bilingualNav.addEventListener("click", () => setTimeout(enhanceBilingualBlocks, 120));
    }

    // 8. PENANDA TEPI LAYAR (MINIMAP TICKS)
    const minimap = ensureDiv("s1-minimap");
    minimap.setAttribute("aria-label", "Penanda Catatan dan Kutipan");

    function findElementByQuoteSnippet(snippet) {
      const clean = (snippet || "").replace(/\s+/g, " ").trim().slice(0, 48).toLowerCase();
      if (clean.length < 8) return null;
      return getParagraphs().find((p) => (p.textContent || "").replace(/\s+/g, " ").toLowerCase().includes(clean)) || null;
    }

    function rebuildTicks() {
      minimap.innerHTML = "";
      const docH = Math.max(1, document.documentElement.scrollHeight);

      const addTick = (el, cls, title) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const absTop = r.top + window.scrollY;
        const pct = Math.max(2, Math.min(98, (absTop / docH) * 100));
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "s1-tick " + cls;
        btn.style.top = pct + "%";
        btn.title = title;
        btn.addEventListener("click", () => {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.classList.remove("s1-flash-highlight");
          void el.offsetWidth;
          el.classList.add("s1-flash-highlight");
          setTimeout(() => el.classList.remove("s1-flash-highlight"), 1900);
        });
        minimap.appendChild(btn);
      };

      noteAnchors.forEach((a) => addTick(a.el, "note", "Catatan: " + a.label));
      const quotes = loadJson(V5_QUOTES_KEY, []);
      quotes.forEach((q) => {
        const el = findElementByQuoteSnippet(q.text);
        if (el) addTick(el, "quote", "Kutipan: " + (q.text || "").slice(0, 42) + "\u2026");
      });
    }
    rebuildTicks();
    window.addEventListener("resize", rebuildTicks, { passive: true });
    let minimapHideTimer = null;
    window.addEventListener("scroll", () => {
      body.classList.add("s1-minimap-show");
      clearTimeout(minimapHideTimer);
      minimapHideTimer = setTimeout(() => body.classList.remove("s1-minimap-show"), 1600);
    }, { passive: true });

    // 9. AUTO-SCROLL SINEMATIK (HANDS-FREE)
    const autoPill = document.createElement("button");
    autoPill.type = "button";
    autoPill.id = "s1-autoscroll-pill";
    autoPill.innerHTML = '<i></i><span id="s1-auto-pill-txt">Auto-Scroll \u00B7 Ketuk jeda</span>';
    body.appendChild(autoPill);

    let autoActive = false;
    let autoPausedTemp = false;
    let autoRaf = null;
    let autoAcc = 0;
    let autoLastTs = 0;
    let autoResumeTimer = null;

    function syncAutoUi() {
      autoPill.classList.toggle("show", autoActive);
      const txt = document.getElementById("s1-auto-pill-txt");
      if (txt) txt.textContent = autoPausedTemp ? "Auto-Scroll dijeda \u00B7 Ketuk lanjut" : ("Auto-Scroll " + Number(settings.autoSpeed).toFixed(1) + "\u00D7 \u00B7 Ketuk jeda");
      const btn = document.getElementById("s1-auto-toggle");
      if (btn) {
        btn.classList.toggle("active", autoActive);
        btn.textContent = autoActive ? "Jeda" : "Mulai";
      }
    }

    function autoStep(ts) {
      if (!autoActive) { autoRaf = null; return; }
      if (!autoLastTs) autoLastTs = ts;
      const dt = Math.min(0.08, (ts - autoLastTs) / 1000);
      autoLastTs = ts;

      const drawerOpen = chDrawer.classList.contains("open") || (document.getElementById("v5-studio-drawer") && document.getElementById("v5-studio-drawer").classList.contains("open"));
      if (!autoPausedTemp && !drawerOpen && !document.hidden) {
        const pxPerSec = 28 * (Number(settings.autoSpeed) || 1);
        autoAcc += pxPerSec * dt;
        const step = Math.floor(autoAcc);
        if (step >= 1) {
          autoAcc -= step;
          window.scrollBy(0, step);
        }
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY >= maxScroll - 2) {
          setAutoScroll(false);
          whisper("Auto-Scroll selesai di akhir bab", 1800);
          return;
        }
      }
      autoRaf = requestAnimationFrame(autoStep);
    }

    function setAutoScroll(on) {
      autoActive = Boolean(on);
      autoPausedTemp = false;
      autoAcc = 0;
      autoLastTs = 0;
      syncAutoUi();
      if (autoActive) {
        if (!autoRaf) autoRaf = requestAnimationFrame(autoStep);
      } else if (autoRaf) {
        cancelAnimationFrame(autoRaf);
        autoRaf = null;
      }
    }

    autoPill.addEventListener("click", () => {
      setAutoScroll(false);
      whisper("Auto-Scroll dimatikan", 1300);
    });

    const pauseOnUserScroll = () => {
      if (!autoActive) return;
      autoPausedTemp = true;
      syncAutoUi();
      clearTimeout(autoResumeTimer);
      autoResumeTimer = setTimeout(() => { autoPausedTemp = false; syncAutoUi(); }, 2200);
    };
    window.addEventListener("wheel", pauseOnUserScroll, { passive: true });
    window.addEventListener("touchmove", pauseOnUserScroll, { passive: true });

    // 10. SLEEP TIMER (FADE-OUT MUSIK & SUARA LATAR)
    let sleepTimerId = null;
    let sleepEndsAt = 0;
    let sleepOrigVol = null;
    let ambStoppedForTimer = false;

    function getAudioEl() {
      return document.getElementById("bgm-audio-player") || document.querySelector("audio");
    }

    function stopSleepTimer(keepMsg) {
      if (sleepTimerId) { clearInterval(sleepTimerId); sleepTimerId = null; }
      sleepEndsAt = 0;
      ambStoppedForTimer = false;
      const aud = getAudioEl();
      if (aud && sleepOrigVol !== null) {
        aud.volume = sleepOrigVol;
        sleepOrigVol = null;
      }
      const badge = document.getElementById("s1-sleep-status");
      if (badge) badge.textContent = "Mati";
      document.querySelectorAll("[data-s1-sleep]").forEach((b) => b.classList.toggle("active", b.dataset.s1Sleep === "0"));
      if (keepMsg) whisper(keepMsg, 2200);
    }

    function startSleepTimer(minutes) {
      stopSleepTimer();
      const mins = Number(minutes) || 0;
      if (mins <= 0) return;
      const aud = getAudioEl();
      if (aud) sleepOrigVol = aud.volume;
      sleepEndsAt = Date.now() + mins * 60 * 1000;
      document.querySelectorAll("[data-s1-sleep]").forEach((b) => b.classList.toggle("active", Number(b.dataset.s1Sleep) === mins));

      const tick = () => {
        const leftMs = sleepEndsAt - Date.now();
        const badge = document.getElementById("s1-sleep-status");
        if (leftMs <= 0) {
          const a = getAudioEl();
          if (a) {
            try { a.pause(); } catch {}
            if (sleepOrigVol !== null) a.volume = sleepOrigVol;
          }
          const ambOff = document.querySelector("#v5-studio-drawer [data-amb='mati']");
          if (ambOff) ambOff.click();
          setAutoScroll(false);
          stopSleepTimer("Sleep Timer selesai \u00B7 Selamat istirahat");
          return;
        }
        const totalSec = Math.ceil(leftMs / 1000);
        const mm = Math.floor(totalSec / 60);
        const ss = totalSec % 60;
        if (badge) badge.textContent = mm + ":" + (ss < 10 ? "0" + ss : ss);

        if (leftMs <= 20000) {
          const ratio = Math.max(0, leftMs / 20000);
          const a = getAudioEl();
          if (a && sleepOrigVol !== null) {
            try { a.volume = sleepOrigVol * ratio; } catch {}
          }
          if (!ambStoppedForTimer && ratio < 0.08) {
            ambStoppedForTimer = true;
            const ambOff = document.querySelector("#v5-studio-drawer [data-amb='mati']");
            if (ambOff) ambOff.click();
          }
        }
      };
      tick();
      sleepTimerId = setInterval(tick, 1000);
      whisper("Sleep Timer aktif: " + mins + " menit", 1800);
    }

    // 11. KARTU AKHIR BAB (AFTERWORD)
    function injectAfterword() {
      if (document.getElementById("s1-afterword") || paras.length === 0) return;
      const lastP = paras[paras.length - 1];
      const host = lastP.closest("article") || lastP.parentElement;
      if (!host || host.closest(".glass-nav, .webtoon-dock, .v5-dock-root")) return;

      const card = document.createElement("section");
      card.id = "s1-afterword";
      card.setAttribute("aria-label", "Penutup Bab");
      const nextEl = findNavAction(/lanjut|next|berikutnya/i);
      const nextHref = (nextEl && nextEl.tagName === "A" && nextEl.getAttribute("href") && !/^#/.test(nextEl.getAttribute("href"))) ? nextEl.href : "";

      card.innerHTML =
        '<span class="s1-aw-badge" id="s1-aw-badge">Akhir Bab</span>' +
        '<h2 class="s1-aw-title"></h2>' +
        '<p class="s1-aw-sub">Terima kasih sudah meluangkan waktu di ruang ini. Kamu bisa menyimpan kalimat favorit dengan memblok teksnya, atau buka Rak Bab untuk melihat perjalanan baca.</p>' +
        '<div class="s1-aw-stats">' +
          '<span>' + totalWords + ' kata</span>' +
          '<span>~' + estMinutes + ' mnt baca</span>' +
          '<span id="s1-aw-total-time">0 mnt total</span>' +
        '</div>' +
        '<div class="s1-aw-actions">' +
          '<button type="button" class="s1-aw-btn" id="s1-aw-copy">Salin Link Bab</button>' +
          '<button type="button" class="s1-aw-btn" id="s1-aw-top">Baca Ulang</button>' +
          '<button type="button" class="s1-aw-btn" id="s1-aw-shelf">Rak Bab</button>' +
          (nextHref || nextEl ? '<button type="button" class="s1-aw-btn primary" id="s1-aw-next">Bab Berikutnya \u203A</button>' : '') +
        '</div>';

      card.querySelector(".s1-aw-title").textContent = storyTitle;
      if (lastP.parentElement === host && lastP.nextSibling) {
        host.insertBefore(card, lastP.nextSibling);
      } else {
        host.appendChild(card);
      }

      document.getElementById("s1-aw-copy").addEventListener("click", () => {
        copyText(location.origin + location.pathname + location.search, "Tautan bab disalin");
      });
      document.getElementById("s1-aw-top").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      document.getElementById("s1-aw-shelf").addEventListener("click", () => {
        setChapterDrawerOpen(true);
      });
      const awNext = document.getElementById("s1-aw-next");
      if (awNext) {
        awNext.addEventListener("click", () => {
          if (nextHref) {
            triggerInterlude("Bab Berikutnya", nextEl.getAttribute("title") || "Senandika Adib", () => { location.href = nextHref; }, 820);
          } else if (nextEl) {
            nextEl.click();
          }
        });
      }
    }
    injectAfterword();

    function syncAfterwordStats() {
      const card = document.getElementById("s1-afterword");
      if (!card) return;
      const done = currentPct >= 90 || (getChapterMap()[currentKey] && getChapterMap()[currentKey].done);
      card.classList.toggle("is-finished", Boolean(done));
      const badge = document.getElementById("s1-aw-badge");
      if (badge) badge.textContent = done ? "Sudah Dibaca \u2713" : "Akhir Bab";
      const secs = Number(loadJson(READTIME_KEY, 0)) || 0;
      const mins = Math.max(0, Math.floor(secs / 60));
      const tt = document.getElementById("s1-aw-total-time");
      if (tt) tt.textContent = mins < 1 ? "< 1 mnt total" : (mins + " mnt total di perangkat ini");
    }

    // 12. MIKRO-ANIMASI REAKSI HATI (SPARKLE BURST)
    function spawnSparkles(x, y) {
      if (reducedMotion) return;
      const colors = ["#9dbdff", "#f4c2e8", "#f1c97e", "#ffffff"];
      for (let i = 0; i < 10; i++) {
        const sp = document.createElement("span");
        sp.className = "s1-spark";
        const ang = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.3;
        const dist = 22 + Math.random() * 24;
        sp.style.left = x + "px";
        sp.style.top = y + "px";
        sp.style.background = colors[i % colors.length];
        sp.style.boxShadow = "0 0 8px " + colors[i % colors.length];
        sp.style.setProperty("--dx", Math.cos(ang) * dist + "px");
        sp.style.setProperty("--dy", Math.sin(ang) * dist + "px");
        body.appendChild(sp);
        setTimeout(() => sp.remove(), 750);
      }
    }

    if (dockEl) {
      dockEl.addEventListener("click", (e) => {
        const btn = e.target && e.target.closest ? e.target.closest("button, a") : null;
        if (!btn) return;
        const label = ((btn.getAttribute("aria-label") || "") + " " + (btn.title || "") + " " + (btn.className || "")).toLowerCase();
        const hasHeart = Boolean(btn.querySelector("svg path[d*='12 21'], svg path[d*='20.84'], .fa-heart, .lucide-heart"));
        if (/like|heart|suka|love/.test(label) || hasHeart) {
          const r = btn.getBoundingClientRect();
          spawnSparkles(e.clientX || (r.left + r.width / 2), e.clientY || (r.top + r.height / 2));
        }
      }, true);
    }

    // 13. TOMBOL SHARE LINK KALIMAT (#:~:text=...) DI #v5-sel-pop
    let cachedSelection = "";
    const captureSel = () => {
      const sel = window.getSelection();
      const t = sel ? sel.toString().replace(/\s+/g, " ").trim() : "";
      if (t.length >= 6) cachedSelection = t.slice(0, 320);
    };
    document.addEventListener("selectionchange", captureSel);

    function enhanceSelPop() {
      const pop = document.getElementById("v5-sel-pop");
      if (!pop || document.getElementById("s1-sel-link")) return Boolean(pop);
      const sep = document.createElement("span");
      sep.className = "v5-sel-sep";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "s1-sel-link";
      btn.title = "Salin tautan langsung ke kalimat ini";
      btn.textContent = "Tautan";
      btn.addEventListener("pointerdown", captureSel);
      btn.addEventListener("click", () => {
        const txt = cachedSelection || (window.getSelection() ? window.getSelection().toString().trim() : "");
        if (!txt) return;
        copyText(buildTextFragmentUrl(txt), "Tautan ke kalimat disalin");
        pop.classList.add("hidden");
        window.getSelection && window.getSelection().removeAllRanges();
      });
      pop.appendChild(sep);
      pop.appendChild(btn);
      return true;
    }

    // 14. INTEGRASI KE DALAM #v5-studio-drawer
    function injectStudioControls() {
      const dw = document.getElementById("v5-studio-drawer");
      if (!dw || document.getElementById("s1-studio-section")) return Boolean(dw);

      const hints = dw.querySelector(".v5-dw-hints");
      const wrap = document.createElement("div");
      wrap.id = "s1-studio-section";
      wrap.innerHTML =
        '<div class="v5-dw-section">' +
          '<div class="s1-dw-extra-title"><span>Rak &amp; Cuaca</span><span id="s1-w-label">' + settings.weather + '</span></div>' +
          '<div class="s1-seg-4" style="margin-bottom:0.46rem">' +
            '<button type="button" class="v5-seg-btn" data-s1-weather="auto">Auto</button>' +
            '<button type="button" class="v5-seg-btn" data-s1-weather="rain">Hujan</button>' +
            '<button type="button" class="v5-seg-btn" data-s1-weather="gold">Emas</button>' +
            '<button type="button" class="v5-seg-btn" data-s1-weather="off">Mati</button>' +
          '</div>' +
          '<button type="button" class="v5-chip-btn" id="s1-open-shelf-btn" style="width:100%">Buka Rak &amp; Peta Bab (B)</button>' +
        '</div>' +
        '<div class="v5-dw-section">' +
          '<div class="v5-dw-label"><span>Sleep Timer</span><span class="s1-timer-badge" id="s1-sleep-status">Mati</span></div>' +
          '<div class="s1-seg-4">' +
            '<button type="button" class="v5-seg-btn active" data-s1-sleep="0">Mati</button>' +
            '<button type="button" class="v5-seg-btn" data-s1-sleep="10">10m</button>' +
            '<button type="button" class="v5-seg-btn" data-s1-sleep="15">15m</button>' +
            '<button type="button" class="v5-seg-btn" data-s1-sleep="30">30m</button>' +
          '</div>' +
        '</div>' +
        '<div class="v5-dw-section">' +
          '<div class="v5-dw-label"><span>Auto-Scroll (A)</span><span class="s1-auto-speed-txt" id="s1-auto-speed-txt">' + Number(settings.autoSpeed).toFixed(1) + '\u00D7</span></div>' +
          '<div class="s1-auto-row">' +
            '<button type="button" id="s1-auto-toggle">Mulai</button>' +
            '<input type="range" id="s1-auto-speed" min="0.3" max="2.5" step="0.1" value="' + Number(settings.autoSpeed).toFixed(1) + '">' +
          '</div>' +
        '</div>' +
        '<div class="v5-dw-section">' +
          '<div class="v5-dw-label"><span>Cahaya Malam</span><button type="button" class="bgm-mini-btn" id="s1-filter-reset">Reset</button></div>' +
          '<div class="s1-range-row"><span>Hangat</span><input type="range" id="s1-warmth" min="0" max="100" value="' + Number(settings.warmth) + '"><span id="s1-warmth-txt">' + Number(settings.warmth) + '%</span></div>' +
          '<div class="s1-range-row"><span>Redup</span><input type="range" id="s1-dimmer" min="0" max="100" value="' + Number(settings.dimmer) + '"><span id="s1-dimmer-txt">' + Number(settings.dimmer) + '%</span></div>' +
        '</div>' +
        '<div class="v5-dw-section">' +
          '<div class="v5-dw-label"><span>Bantu Baca</span></div>' +
          '<div class="s1-toggle-row">' +
            '<button type="button" class="s1-toggle-btn" id="s1-guide-toggle">Garis Bantu</button>' +
            '<button type="button" class="s1-toggle-btn" id="s1-peek-toggle">EN Peek (HP)</button>' +
          '</div>' +
        '</div>';

      if (hints) dw.insertBefore(wrap, hints);
      else dw.appendChild(wrap);

      const weatherLabels = { auto: "Auto", rain: "Hujan", gold: "Emas", off: "Mati" };
      const syncW = () => {
        document.getElementById("s1-w-label").textContent = weatherLabels[settings.weather] || "Auto";
        wrap.querySelectorAll("[data-s1-weather]").forEach((b) => b.classList.toggle("active", b.dataset.s1Weather === settings.weather));
      };
      syncW();
      wrap.querySelectorAll("[data-s1-weather]").forEach((b) => {
        b.addEventListener("click", () => {
          settings.weather = b.dataset.s1Weather;
          saveSettings();
          syncW();
          restartWeather();
        });
      });

      document.getElementById("s1-open-shelf-btn").addEventListener("click", () => setChapterDrawerOpen(true));

      wrap.querySelectorAll("[data-s1-sleep]").forEach((b) => {
        b.addEventListener("click", () => startSleepTimer(b.dataset.s1Sleep));
      });

      document.getElementById("s1-auto-toggle").addEventListener("click", () => setAutoScroll(!autoActive));
      document.getElementById("s1-auto-speed").addEventListener("input", (e) => {
        settings.autoSpeed = Number(e.target.value) || 1.0;
        saveSettings();
        document.getElementById("s1-auto-speed-txt").textContent = settings.autoSpeed.toFixed(1) + "\u00D7";
        syncAutoUi();
      });
      syncAutoUi();

      const wIn = document.getElementById("s1-warmth");
      const dIn = document.getElementById("s1-dimmer");
      wIn.addEventListener("input", () => {
        settings.warmth = Number(wIn.value) || 0;
        document.getElementById("s1-warmth-txt").textContent = settings.warmth + "%";
        saveSettings();
        applyNightFilters();
      });
      dIn.addEventListener("input", () => {
        settings.dimmer = Number(dIn.value) || 0;
        document.getElementById("s1-dimmer-txt").textContent = settings.dimmer + "%";
        saveSettings();
        applyNightFilters();
      });
      document.getElementById("s1-filter-reset").addEventListener("click", () => {
        settings.warmth = 0; settings.dimmer = 0;
        wIn.value = "0"; dIn.value = "0";
        document.getElementById("s1-warmth-txt").textContent = "0%";
        document.getElementById("s1-dimmer-txt").textContent = "0%";
        saveSettings();
        applyNightFilters();
        whisper("Filter cahaya malam direset", 1400);
      });

      const gBtn = document.getElementById("s1-guide-toggle");
      const pBtn = document.getElementById("s1-peek-toggle");
      gBtn.classList.toggle("active", Boolean(settings.guide));
      pBtn.classList.toggle("active", Boolean(settings.tapPeek));
      gBtn.addEventListener("click", () => {
        settings.guide = !settings.guide;
        saveSettings();
        gBtn.classList.toggle("active", settings.guide);
        applyGuide();
      });
      pBtn.addEventListener("click", () => {
        settings.tapPeek = !settings.tapPeek;
        saveSettings();
        pBtn.classList.toggle("active", settings.tapPeek);
        applyTapPeekClass();
        whisper(settings.tapPeek ? "EN Tap-to-Peek (HP) aktif" : "EN selalu tampil di HP", 1500);
      });

      const saveQBtn = document.getElementById("v5-sel-save");
      if (saveQBtn && !saveQBtn.dataset.s1Bound) {
        saveQBtn.dataset.s1Bound = "1";
        saveQBtn.addEventListener("click", () => setTimeout(rebuildTicks, 150));
      }
      const clrQBtn = document.getElementById("v5-q-clear");
      if (clrQBtn && !clrQBtn.dataset.s1Bound) {
        clrQBtn.dataset.s1Bound = "1";
        clrQBtn.addEventListener("click", () => setTimeout(rebuildTicks, 150));
      }
      return true;
    }

    let tries = 0;
    const poll = setInterval(() => {
      tries++;
      const ok1 = injectStudioControls();
      const ok2 = enhanceSelPop();
      if ((ok1 && ok2) || tries >= 25) clearInterval(poll);
    }, 180);
    injectStudioControls();
    enhanceSelPop();

    // 15. SCROLL PROGRESS, WAKTU BACA & FOCUS MODE SYNC
    let scrollSaveTimer = null;
    function onScroll() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      currentPct = Math.round(ratio * 100);
      clearTimeout(scrollSaveTimer);
      scrollSaveTimer = setTimeout(() => {
        updateCurrentChapterProgress(currentPct);
        syncAfterwordStats();
      }, 450);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    updateCurrentChapterProgress(currentPct);
    syncAfterwordStats();

    setInterval(() => {
      if (document.hidden) return;
      const cur = Number(loadJson(READTIME_KEY, 0)) || 0;
      saveJson(READTIME_KEY, cur + 5);
      syncAfterwordStats();
    }, 5000);

    try {
      new MutationObserver(() => {
        if (html.classList.contains("v5-focus-mode") || body.classList.contains("v5-focus-mode")) {
          setChapterDrawerOpen(false);
          closeNotePop();
        }
      }).observe(html, { attributes: true, attributeFilter: ["class"] });
    } catch {}

    window.addEventListener("keydown", (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target ? e.target.tagName : "") || (e.target && e.target.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = (e.key || "").toLowerCase();
      if (k === "escape") {
        if (notePop.classList.contains("open")) {
          e.preventDefault(); e.stopImmediatePropagation();
          closeNotePop();
        } else if ((document.getElementById("chapter-drawer") || chDrawer).classList.contains("open")) {
          e.preventDefault(); e.stopImmediatePropagation();
          setChapterDrawerOpen(false);
        }
      } else if (k === "b") {
        e.preventDefault(); e.stopImmediatePropagation();
        setChapterDrawerOpen(!((document.getElementById("chapter-drawer") || chDrawer).classList.contains("open")));
      } else if (k === "a") {
        e.preventDefault(); e.stopImmediatePropagation();
        setAutoScroll(!autoActive);
        whisper(autoActive ? "Auto-Scroll aktif \u00B7 Tekan A untuk jeda" : "Auto-Scroll dijeda", 1600);
      }
    }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();