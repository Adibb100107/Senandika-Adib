document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. DATA LOTTIE VEKTOR (CINCIN ORBIT & PELITA CAHAYA)
     ========================================================= */
  const LOTTIE_CELESTIAL_ORB = {
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 90,
    w: 120,
    h: 120,
    nm: "CelestialOrb",
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: "OuterRing",
        sr: 1,
        ks: {
          o: {
            a: 1,
            k: [
              { t: 0, s: [35], e: [85] },
              { t: 45, s: [85], e: [35] },
              { t: 90, s: [35] },
            ],
          },
          r: { a: 0, k: 0 },
          p: { a: 0, k: [60, 60, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: {
            a: 1,
            k: [
              { t: 0, s: [86, 86, 100], e: [106, 106, 100] },
              { t: 45, s: [106, 106, 100], e: [86, 86, 100] },
              { t: 90, s: [86, 86, 100] },
            ],
          },
        },
        ao: 0,
        shapes: [
          {
            ty: "gr",
            nm: "RingGroup",
            mn: "ADBE Vector Group",
            it: [
              {
                ty: "el",
                d: 1,
                p: { a: 0, k: [0, 0] },
                s: { a: 0, k: [76, 76] },
                nm: "Ellipse",
                mn: "ADBE Vector Shape - Ellipse",
              },
              {
                ty: "st",
                c: { a: 0, k: [0.976, 0.886, 0.686, 1] },
                o: { a: 0, k: 80 },
                w: { a: 0, k: 2 },
                lc: 2,
                lj: 2,
                ml: 4,
                nm: "Stroke",
                mn: "ADBE Vector Graphic - Stroke",
              },
              {
                ty: "tr",
                p: { a: 0, k: [0, 0] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: 0 },
                o: { a: 0, k: 100 },
                sk: { a: 0, k: 0 },
                sa: { a: 0, k: 0 },
              },
            ],
          },
        ],
        ip: 0,
        op: 90,
        st: 0,
      },
      {
        ddd: 0,
        ind: 2,
        ty: 4,
        nm: "OrbitDot",
        sr: 1,
        ks: {
          o: { a: 0, k: 95 },
          r: {
            a: 1,
            k: [
              { t: 0, s: [0], e: [360] },
              { t: 90, s: [360] },
            ],
          },
          p: { a: 0, k: [60, 60, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 0, k: [100, 100, 100] },
        },
        ao: 0,
        shapes: [
          {
            ty: "gr",
            nm: "PlanetGroup",
            mn: "ADBE Vector Group",
            it: [
              {
                ty: "el",
                d: 1,
                p: { a: 0, k: [0, -38] },
                s: { a: 0, k: [9, 9] },
                nm: "Dot",
                mn: "ADBE Vector Shape - Ellipse",
              },
              {
                ty: "fl",
                c: { a: 0, k: [0.976, 0.886, 0.686, 1] },
                o: { a: 0, k: 100 },
                r: 1,
                nm: "Fill",
                mn: "ADBE Vector Graphic - Fill",
              },
              {
                ty: "tr",
                p: { a: 0, k: [0, 0] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: 0 },
                o: { a: 0, k: 100 },
                sk: { a: 0, k: 0 },
                sa: { a: 0, k: 0 },
              },
            ],
          },
        ],
        ip: 0,
        op: 90,
        st: 0,
      },
      {
        ddd: 0,
        ind: 3,
        ty: 4,
        nm: "CenterCore",
        sr: 1,
        ks: {
          o: {
            a: 1,
            k: [
              { t: 0, s: [65], e: [100] },
              { t: 45, s: [100], e: [65] },
              { t: 90, s: [65] },
            ],
          },
          r: { a: 0, k: 0 },
          p: { a: 0, k: [60, 60, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: {
            a: 1,
            k: [
              { t: 0, s: [85, 85, 100], e: [115, 115, 100] },
              { t: 45, s: [115, 115, 100], e: [85, 85, 100] },
              { t: 90, s: [85, 85, 100] },
            ],
          },
        },
        ao: 0,
        shapes: [
          {
            ty: "gr",
            nm: "CoreGroup",
            mn: "ADBE Vector Group",
            it: [
              {
                ty: "el",
                d: 1,
                p: { a: 0, k: [0, 0] },
                s: { a: 0, k: [16, 16] },
                nm: "Core",
                mn: "ADBE Vector Shape - Ellipse",
              },
              {
                ty: "fl",
                c: { a: 0, k: [0.976, 0.886, 0.686, 1] },
                o: { a: 0, k: 100 },
                r: 1,
                nm: "Fill",
                mn: "ADBE Vector Graphic - Fill",
              },
              {
                ty: "tr",
                p: { a: 0, k: [0, 0] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: 0 },
                o: { a: 0, k: 100 },
                sk: { a: 0, k: 0 },
                sa: { a: 0, k: 0 },
              },
            ],
          },
        ],
        ip: 0,
        op: 90,
        st: 0,
      },
    ],
  };

  /* =========================================================
     2. PANEL ILUSTRASI SUASANA CERITA
     ========================================================= */
  function getSceneArtSVG(type, accent = "#7aa2f7") {
    const safeAccent = /^#[0-9a-fA-F]{6}$/.test(accent) ? accent : "#7aa2f7";
    switch (type) {
      case "four-stars":
        return `
          <svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" class="webtoon-svg-frame">
            <defs>
              <radialGradient id="gStars" cx="50%" cy="45%" r="65%">
                <stop offset="0%" stop-color="#2b2113"/>
                <stop offset="100%" stop-color="#0b0d14"/>
              </radialGradient>
            </defs>
            <rect width="800" height="340" fill="url(#gStars)"/>
            <polyline points="220,165 340,115 470,135 585,95" fill="none" stroke="#f9e2af" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="6 6"/>
            <circle cx="220" cy="165" r="7" fill="#f9e2af"/>
            <circle cx="220" cy="165" r="22" fill="#f9e2af" fill-opacity="0.16"/>
            <text x="220" y="200" text-anchor="middle" fill="#f9e2af" font-size="13" font-family="Plus Jakarta Sans, sans-serif">DIRA</text>
            <circle cx="340" cy="115" r="7" fill="#f9e2af"/>
            <circle cx="340" cy="115" r="22" fill="#f9e2af" fill-opacity="0.16"/>
            <text x="340" y="150" text-anchor="middle" fill="#f9e2af" font-size="13" font-family="Plus Jakarta Sans, sans-serif">AULIA</text>
            <circle cx="470" cy="135" r="7" fill="#f9e2af"/>
            <circle cx="470" cy="135" r="22" fill="#f9e2af" fill-opacity="0.16"/>
            <text x="470" y="170" text-anchor="middle" fill="#f9e2af" font-size="13" font-family="Plus Jakarta Sans, sans-serif">DION</text>
            <circle cx="585" cy="95" r="7" fill="#f9e2af"/>
            <circle cx="585" cy="95" r="22" fill="#f9e2af" fill-opacity="0.16"/>
            <text x="585" y="130" text-anchor="middle" fill="#f9e2af" font-size="13" font-family="Plus Jakarta Sans, sans-serif">EZZY</text>
            <path d="M0,290 Q400,245 800,295 L800,340 L0,340 Z" fill="#080a10"/>
          </svg>
        `;
      case "rain-cafe":
        return `
          <svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" class="webtoon-svg-frame">
            <defs>
              <linearGradient id="gRain" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#191328"/>
                <stop offset="100%" stop-color="#0b101d"/>
              </linearGradient>
            </defs>
            <rect width="800" height="340" fill="url(#gRain)"/>
            <rect x="140" y="45" width="520" height="240" rx="18" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
            <line x1="400" y1="45" x2="400" y2="285" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
            <circle cx="260" cy="140" r="34" fill="${safeAccent}" fill-opacity="0.22"/>
            <circle cx="530" cy="175" r="46" fill="#f9e2af" fill-opacity="0.16"/>
            <line x1="210" y1="75" x2="195" y2="120" stroke="#aeb6d4" stroke-opacity="0.35" stroke-width="1.5"/>
            <line x1="330" y1="90" x2="315" y2="145" stroke="#aeb6d4" stroke-opacity="0.35" stroke-width="1.5"/>
            <line x1="480" y1="70" x2="465" y2="125" stroke="#aeb6d4" stroke-opacity="0.35" stroke-width="1.5"/>
            <line x1="590" y1="100" x2="575" y2="155" stroke="#aeb6d4" stroke-opacity="0.35" stroke-width="1.5"/>
          </svg>
        `;
      case "paper-lanterns":
        return `
          <svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" class="webtoon-svg-frame">
            <defs>
              <linearGradient id="gLantern" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#121024"/>
                <stop offset="100%" stop-color="#22172b"/>
              </linearGradient>
            </defs>
            <rect width="800" height="340" fill="url(#gLantern)"/>
            <g fill="#f9e2af">
              <rect x="230" y="150" width="26" height="34" rx="8" fill-opacity="0.85"/>
              <circle cx="243" cy="167" r="36" fill-opacity="0.14"/>
              <rect x="395" y="95" width="32" height="42" rx="10" fill-opacity="0.95"/>
              <circle cx="411" cy="116" r="48" fill-opacity="0.18"/>
              <rect x="555" y="165" width="24" height="32" rx="8" fill-opacity="0.8"/>
              <circle cx="567" cy="181" r="34" fill-opacity="0.14"/>
            </g>
            <path d="M0,285 Q240,260 460,288 T800,275 L800,340 L0,340 Z" fill="#090b12"/>
          </svg>
        `;
      case "sunrise-peak":
        return `
          <svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" class="webtoon-svg-frame">
            <defs>
              <linearGradient id="gDawn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0d1726"/>
                <stop offset="65%" stop-color="#1d2d3d"/>
                <stop offset="100%" stop-color="#f9e2af" stop-opacity="0.35"/>
              </linearGradient>
            </defs>
            <rect width="800" height="340" fill="url(#gDawn)"/>
            <circle cx="400" cy="225" r="68" fill="#f9e2af" fill-opacity="0.32"/>
            <polygon points="80,340 290,175 490,340" fill="#0b111c"/>
            <polygon points="310,340 535,155 760,340" fill="#080d16"/>
          </svg>
        `;
      default:
        return `
          <svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" class="webtoon-svg-frame">
            <defs>
              <linearGradient id="gCity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#080c18"/>
                <stop offset="100%" stop-color="#141d36"/>
              </linearGradient>
            </defs>
            <rect width="800" height="340" fill="url(#gCity)"/>
            <circle cx="615" cy="82" r="28" fill="#f9e2af" fill-opacity="0.85"/>
            <circle cx="615" cy="82" r="62" fill="#f9e2af" fill-opacity="0.14"/>
            <rect x="90" y="160" width="75" height="180" fill="#090d18"/>
            <rect x="180" y="120" width="95" height="220" fill="#0b101e"/>
            <rect x="295" y="175" width="80" height="165" fill="#090d18"/>
            <rect x="395" y="105" width="110" height="235" fill="#0c1222"/>
            <rect x="525" y="150" width="85" height="190" fill="#090d18"/>
            <rect x="625" y="135" width="95" height="205" fill="#0b101e"/>
            <rect x="205" y="145" width="12" height="12" fill="${safeAccent}" fill-opacity="0.7"/>
            <rect x="425" y="135" width="14" height="14" fill="#f9e2af" fill-opacity="0.75"/>
            <rect x="455" y="170" width="14" height="14" fill="${safeAccent}" fill-opacity="0.65"/>
          </svg>
        `;
    }
  }

  /* =========================================================
     3. VANTA.JS 3D FOG & PARTIKEL KUNANG-KUNANG
     ========================================================= */
  let vantaEffect = null;

  function hexToInt(hex) {
    return parseInt(String(hex || "#090d1a").replace("#", ""), 16);
  }

  function updateVantaAtmosphere(bgHex, accentHex) {
    if (window.VANTA && window.VANTA.FOG) {
      try {
        if (!vantaEffect) {
          vantaEffect = window.VANTA.FOG({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            highlightColor: hexToInt(accentHex || "#7aa2f7"),
            midtoneColor: 0x161b30,
            lowlightColor: hexToInt(bgHex || "#090d1a"),
            baseColor: hexToInt(bgHex || "#090d1a"),
            blurFactor: 0.65,
            speed: 1.1,
            zoom: 0.85,
          });
        } else {
          vantaEffect.setOptions({
            highlightColor: hexToInt(accentHex || "#7aa2f7"),
            lowlightColor: hexToInt(bgHex || "#090d1a"),
            baseColor: hexToInt(bgHex || "#090d1a"),
          });
        }
      } catch {
        // Fallback jika WebGL tidak aktif
      }
    }
  }

  const cursorGlow = document.getElementById("cursor-glow");
  const cursorRing = document.getElementById("cursor-ring");
  let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let ringPos = { x: mouse.x, y: mouse.y };

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (cursorGlow) {
      cursorGlow.style.left = `${mouse.x}px`;
      cursorGlow.style.top = `${mouse.y}px`;
    }
  });

  function animateCursor() {
    ringPos.x += (mouse.x - ringPos.x) * 0.16;
    ringPos.y += (mouse.y - ringPos.y) * 0.16;
    if (cursorRing) {
      cursorRing.style.left = `${ringPos.x}px`;
      cursorRing.style.top = `${ringPos.y}px`;
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  const canvas = document.getElementById("atmosphere-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let bloomBoost = 0;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  class Firefly {
    constructor() {
      this.reset(true);
    }
    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 20;
      this.size = Math.random() * 2 + 0.7;
      this.speedY = -(Math.random() * 0.32 + 0.1);
      this.angle = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.018 + 0.006;
      this.alpha = Math.random() * 0.55 + 0.2;
      this.pulsePhase = Math.random() * Math.PI * 2;
    }
    update() {
      this.angle += this.wobbleSpeed;
      this.pulsePhase += 0.025;
      this.x += Math.sin(this.angle) * 0.4;
      this.y += this.speedY - bloomBoost * 0.5;
      if (this.y < -20) this.reset(false);
    }
    draw() {
      const dynamicAlpha =
        this.alpha * (0.65 + 0.35 * Math.sin(this.pulsePhase));
      const radius = this.size + bloomBoost * 1.3;
      ctx.beginPath();
      const grad = ctx.createRadialGradient(
        this.x,
        this.y,
        0,
        this.x,
        this.y,
        radius * 4,
      );
      grad.addColorStop(0, `hsla(45, 92%, 78%, ${dynamicAlpha})`);
      grad.addColorStop(1, `hsla(45, 92%, 60%, 0)`);
      ctx.fillStyle = grad;
      ctx.arc(this.x, this.y, radius * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < (window.innerWidth < 640 ? 28 : 55); i++) {
    particles.push(new Firefly());
  }

  function renderAtmosphere() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(renderAtmosphere);
  }
  renderAtmosphere();

  /* =========================================================
     4. STATE MULTI-JUDUL, KENYAMANAN BACA & GULIR OTOMATIS
     ========================================================= */
  let state = {
    series: [],
    currentSeriesIndex:
      Number(localStorage.getItem("adib_last_series_idx")) || 0,
    currentIndex: Number(localStorage.getItem("adib_last_chapter_idx")) || 0,
    readEpisodes: JSON.parse(
      localStorage.getItem("adib_read_episodes") || "[]",
    ),
    likedEpisodes: JSON.parse(
      localStorage.getItem("adib_liked_episodes") || "[]",
    ),
    activeCategoryFilter: "ALL",
    lanternCount: 64,
    whispers: [],
    verifiedPin: "",
    autoScrollSpeed: 0,
  };

  function getActiveSeries() {
    if (!state.series.length) return null;
    if (state.currentSeriesIndex >= state.series.length) {
      state.currentSeriesIndex = 0;
    }
    return state.series[state.currentSeriesIndex];
  }

  function getActiveChapters() {
    const s = getActiveSeries();
    return s && Array.isArray(s.chapters) ? s.chapters : [];
  }

  function formatChapterLabel(rawLabel) {
    const str = String(rawLabel || "").trim();
    if (/SEASON FINALE/i.test(str)) return "BAB X ‚Ä¢ PENUTUP";
    return str.replace(/^EPISODE\s*/i, "BAB ");
  }

  function markEpisodeAsRead(id) {
    if (!id || state.readEpisodes.includes(id)) return;
    state.readEpisodes.push(id);
    localStorage.setItem(
      "adib_read_episodes",
      JSON.stringify(state.readEpisodes),
    );
  }

  const sizes = ["size-sm", "size-md", "size-lg"];
  let currentSizeIdx = Number(localStorage.getItem("adib_font_size_idx") || 1);
  let isSansMode = localStorage.getItem("adib_font_family") === "sans";

  function applyReaderPreferences() {
    document.body.classList.remove("size-sm", "size-md", "size-lg");
    document.body.classList.add(sizes[currentSizeIdx]);

    const fontBtn = document.getElementById("font-family-btn");
    if (isSansMode) {
      document.body.classList.add("font-sans-mode");
      if (fontBtn) fontBtn.textContent = "Aa Sans";
    } else {
      document.body.classList.remove("font-sans-mode");
      if (fontBtn) fontBtn.textContent = "Aa Serif";
    }
  }
  applyReaderPreferences();

  document.getElementById("font-family-btn")?.addEventListener("click", () => {
    isSansMode = !isSansMode;
    localStorage.setItem("adib_font_family", isSansMode ? "sans" : "serif");
    applyReaderPreferences();
  });

  document.getElementById("font-dec-btn")?.addEventListener("click", () => {
    currentSizeIdx = Math.max(0, currentSizeIdx - 1);
    localStorage.setItem("adib_font_size_idx", String(currentSizeIdx));
    applyReaderPreferences();
  });

  document.getElementById("font-inc-btn")?.addEventListener("click", () => {
    currentSizeIdx = Math.min(sizes.length - 1, currentSizeIdx + 1);
    localStorage.setItem("adib_font_size_idx", String(currentSizeIdx));
    applyReaderPreferences();
  });

  const autoScrollBtn = document.getElementById("dock-autoscroll-btn");
  const autoScrollLabel = document.getElementById("autoscroll-label");

  function setAutoScroll(speed) {
    state.autoScrollSpeed = speed;
    if (!autoScrollBtn || !autoScrollLabel) return;
    if (speed === 0) {
      autoScrollBtn.classList.remove("active-mode");
      autoScrollLabel.textContent = "‚ñ∂ Gulir";
    } else {
      autoScrollBtn.classList.add("active-mode");
      autoScrollLabel.textContent = `‚è∏ ${speed}x`;
    }
  }

  autoScrollBtn?.addEventListener("click", () => {
    const nextSpeed = (state.autoScrollSpeed + 1) % 3;
    setAutoScroll(nextSpeed);
  });

  window.addEventListener(
    "wheel",
    () => {
      if (state.autoScrollSpeed > 0) setAutoScroll(0);
    },
    { passive: true },
  );

  function tickAutoScroll() {
    if (state.autoScrollSpeed > 0) {
      window.scrollBy(0, state.autoScrollSpeed * 1.15);
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (reachedBottom) setAutoScroll(0);
    }
    requestAnimationFrame(tickAutoScroll);
  }
  requestAnimationFrame(tickAutoScroll);

  /* =========================================================
     5. PROGRES BACA & ROUGH NOTATION
     ========================================================= */
  const progressBar = document.getElementById("reading-progress");
  window.addEventListener(
    "scroll",
    () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
      if (progressBar) progressBar.style.width = `${ratio * 100}%`;
    },
    { passive: true },
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          entry.target
            .querySelectorAll(".rn-annotate:not([data-rn-done])")
            .forEach((el) => {
              el.setAttribute("data-rn-done", "1");
              if (window.RoughNotation && window.RoughNotation.annotate) {
                const type = el.dataset.rnType || "underline";
                const color = el.dataset.rnColor || "#f9e2af";
                setTimeout(() => {
                  const annotation = window.RoughNotation.annotate(el, {
                    type,
                    color,
                    strokeWidth: 2,
                    padding: 3,
                    multiline: true,
                    animationDuration: 1100,
                  });
                  annotation.show();
                }, 300);
              }
            });
        }
      });
    },
    { threshold: 0.1 },
  );

  function observeReveals() {
    document
      .querySelectorAll(".reveal-line")
      .forEach((el) => revealObserver.observe(el));
  }

  /* =========================================================
     6. PENGALIH BAHASA (ID / EN / DUAL)
     ========================================================= */
  const langButtons = document.querySelectorAll(".lang-btn");
  const langIndicator = document.getElementById("lang-indicator");

  function moveLangIndicator(btn) {
    if (!langIndicator || !btn) return;
    langIndicator.style.width = `${btn.offsetWidth}px`;
    langIndicator.style.transform = `translateX(${btn.offsetLeft - 3}px)`;
  }

  moveLangIndicator(document.querySelector(".lang-btn.active"));
  window.addEventListener("resize", () =>
    moveLangIndicator(document.querySelector(".lang-btn.active")),
  );

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      langButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      moveLangIndicator(btn);
      document.body.classList.remove("mode-id", "mode-en", "mode-dual");
      document.body.classList.add(`mode-${btn.dataset.lang}`);
    });
  });

  /* =========================================================
     7. RENDER RAK JUDUL CERITA, BAB & CATATAN PEMBACA
     ========================================================= */
  const chapterStage = document.getElementById("chapter-stage");
  const chapterCountBadge = document.getElementById("chapter-count-badge");
  const navSeriesTitle = document.getElementById("nav-series-title");
  const drawerChaptersList = document.getElementById("chapters-list-container");
  const seriesSelectorList = document.getElementById("series-selector-list");

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str || "";
    return div.innerHTML;
  }

  function applyRoughNotationMarkup(rawText, highlightPhrase, accentColor) {
    let safe = escapeHTML(rawText);
    safe = safe.replace(
      /\b(Dira|Aulia|Dion|Ezzy)\b/g,
      `<span class="rn-annotate" data-rn-type="underline" data-rn-color="${escapeHTML(accentColor)}">$1</span>`,
    );

    if (highlightPhrase) {
      const safePhrase = escapeHTML(highlightPhrase);
      if (safePhrase && safe.includes(safePhrase)) {
        safe = safe.replace(
          safePhrase,
          `<span class="rn-annotate" data-rn-type="highlight" data-rn-color="rgba(249, 226, 175, 0.22)">${safePhrase}</span>`,
        );
      }
    }
    return safe;
  }

  function estimateReadMinutes(ch) {
    const words = (ch.paragraphsId || [])
      .join(" ")
      .split(/\s+/)
      .filter(Boolean).length;
    return Math.max(3, Math.ceil(words / 135));
  }

  function updateDockControls() {
    const chapters = getActiveChapters();
    const ch = chapters[state.currentIndex];

    const prevBtn = document.getElementById("dock-prev-btn");
    const nextBtn = document.getElementById("dock-next-btn");
    const likeBtn = document.getElementById("dock-like-btn");
    const likeCount = document.getElementById("dock-like-count");

    if (!ch) {
      if (prevBtn) prevBtn.disabled = true;
      if (nextBtn) nextBtn.disabled = true;
      if (likeCount) likeCount.textContent = "0";
      return;
    }

    if (prevBtn) prevBtn.disabled = state.currentIndex <= 0;
    if (nextBtn) nextBtn.disabled = state.currentIndex >= chapters.length - 1;
    if (likeCount) likeCount.textContent = ch.likes || 0;
    if (likeBtn) {
      likeBtn.classList.toggle("liked", state.likedEpisodes.includes(ch.id));
    }
  }

  document.getElementById("dock-prev-btn")?.addEventListener("click", () => {
    if (state.currentIndex > 0) switchChapter(state.currentIndex - 1);
  });

  document.getElementById("dock-next-btn")?.addEventListener("click", () => {
    const chapters = getActiveChapters();
    if (state.currentIndex < chapters.length - 1)
      switchChapter(state.currentIndex + 1);
  });

  document
    .getElementById("dock-like-btn")
    ?.addEventListener("click", async () => {
      const chapters = getActiveChapters();
      const ch = chapters[state.currentIndex];
      if (!ch || state.likedEpisodes.includes(ch.id)) return;

      state.likedEpisodes.push(ch.id);
      localStorage.setItem(
        "adib_liked_episodes",
        JSON.stringify(state.likedEpisodes),
      );
      ch.likes = (ch.likes || 0) + 1;
      updateDockControls();
      renderDrawerList();

      try {
        const res = await fetch(
          `/api/chapters/${encodeURIComponent(ch.id)}/like`,
          { method: "POST" },
        );
        if (res.ok) {
          const data = await res.json();
          if (data.series) state.series = data.series;
          updateDockControls();
          renderDrawerList();
        }
      } catch {
        // Abaikan jika offline
      }
    });

  function renderSeriesSelector() {
    const activeSeries = getActiveSeries();
    if (navSeriesTitle && activeSeries) {
      navSeriesTitle.textContent = activeSeries.titleId.toUpperCase();
    }
    if (!seriesSelectorList) return;

    seriesSelectorList.style.setProperty("display", "flex", "important");
    seriesSelectorList.style.setProperty("flex-direction", "column", "important");
    seriesSelectorList.style.setProperty("max-height", "none", "important");
    seriesSelectorList.style.setProperty("overflow", "visible", "important");

    seriesSelectorList.innerHTML = state.series
      .map((s, idx) => {
        const active = idx === state.currentSeriesIndex;
        const count = (s.chapters || []).length;
        return `
          <button type="button" class="series-pill-card ${active ? "active" : ""}" data-sidx="${idx}" style="display:block !important;visibility:visible !important;opacity:1 !important;">
            <div class="series-pill-top">
              <span class="series-dot" style="background:${escapeHTML(s.accent || "#7aa2f7")}"></span>
              <span class="series-pill-title">${escapeHTML(s.titleId)}</span>
              <span class="series-pill-count">${count} Bab</span>
            </div>
            ${s.taglineId ? `<p class="series-pill-sub">${escapeHTML(s.taglineId)}</p>` : ""}
          </button>
        `;
      })
      .join("");

    seriesSelectorList.querySelectorAll(".series-pill-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sIdx = Number(btn.dataset.sidx);
        switchSeries(sIdx);
      });
    });
  }

  function switchSeries(seriesIdx) {
    if (seriesIdx < 0 || seriesIdx >= state.series.length) return;
    setAutoScroll(0);
    state.currentSeriesIndex = seriesIdx;
    state.currentIndex = 0;
    state.activeCategoryFilter = "ALL";
    localStorage.setItem("adib_last_series_idx", String(seriesIdx));
    localStorage.setItem("adib_last_chapter_idx", "0");

    document
      .querySelectorAll(".filter-pill")
      .forEach((p) => p.classList.toggle("active", p.dataset.cat === "ALL"));

    renderSeriesSelector();
    renderDrawerList();
    renderActiveChapter();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderDrawerList() {
    const chapters = getActiveChapters();
    if (chapterCountBadge) chapterCountBadge.textContent = chapters.length;
    const drawerEpCount = document.getElementById("drawer-ep-count");
    if (drawerEpCount) drawerEpCount.textContent = chapters.length;
    if (!drawerChaptersList) return;

    if (chapters.length === 0) {
      drawerChaptersList.innerHTML = `<p style="color:var(--text-secondary);font-size:0.86rem;padding:0.5rem;">Judul cerita ini belum memiliki bab.</p>`;
      return;
    }

    const filtered = chapters
      .map((ch, idx) => ({ ch, idx }))
      .filter(
        ({ ch }) =>
          state.activeCategoryFilter === "ALL" ||
          ch.category === state.activeCategoryFilter,
      );

    drawerChaptersList.innerHTML = filtered
      .map(({ ch, idx }) => {
        const isRead = state.readEpisodes.includes(ch.id);
        const displayLabel = formatChapterLabel(ch.label);
        return `
          <button class="drawer-chapter-item ${idx === state.currentIndex ? "active" : ""} ${isRead ? "is-read" : ""}" data-index="${idx}">
            <div class="ep-thumb-box">${getSceneArtSVG(ch.sceneArt, ch.accent)}</div>
            <div class="ep-info-col">
              <div class="drawer-item-top">
                <span>${escapeHTML(displayLabel)} &bull; ${escapeHTML(ch.category || "Cerita")}</span>
                ${isRead ? '<span class="read-check-badge">Dibaca &#10003;</span>' : ""}
              </div>
              <div class="drawer-item-title">${escapeHTML(ch.titleId)}</div>
              <div class="drawer-item-stats">
                <span>&#9829; ${ch.likes || 0}</span>
                <span>&#128172; ${(ch.comments || []).length}</span>
                <span>~${estimateReadMinutes(ch)} mnt</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    drawerChaptersList
      .querySelectorAll(".drawer-chapter-item")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetIdx = Number(btn.dataset.index);
          closeDrawer();
          switchChapter(targetIdx);
        });
      });
  }

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-pill")
        .forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.activeCategoryFilter = pill.dataset.cat;
      renderDrawerList();
    });
  });

  function switchChapter(index) {
    const chapters = getActiveChapters();
    if (index < 0 || index >= chapters.length) return;
    setAutoScroll(0);
    chapterStage.classList.add("switching");

    setTimeout(() => {
      state.currentIndex = index;
      localStorage.setItem("adib_last_chapter_idx", String(index));
      renderActiveChapter();
      renderDrawerList();
      window.scrollTo({ top: 0, behavior: "smooth" });
      chapterStage.classList.remove("switching");
    }, 340);
  }

  function mountLottieAnimations() {
    if (!window.lottie) return;
    ["lottie-chapter-emblem", "lottie-epilogue-emblem"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        window.lottie.loadAnimation({
          container: el,
          renderer: "svg",
          loop: true,
          autoplay: true,
          animationData: LOTTIE_CELESTIAL_ORB,
        });
      }
    });
  }

  function buildEpisodeCommentsHTML(ch) {
    const sorted = [...(ch.comments || [])].sort(
      (a, b) => (b.likes || 0) - (a.likes || 0),
    );
    if (sorted.length === 0) {
      return `<p style="color:var(--text-secondary);font-size:0.86rem;">Belum ada tanggapan di bab ini. Tuliskan kesanmu setelah membaca.</p>`;
    }

    return sorted
      .map(
        (cm, i) => `
        <div class="ep-comment-item">
          <div class="ep-comment-top">
            <div>
              ${i === 0 && (cm.likes || 0) >= 5 ? '<span class="top-comment-badge">PILIHAN</span>' : ""}
              <strong style="color:var(--accent-color);">${escapeHTML(cm.name)}</strong>
              <span style="color:var(--text-secondary);margin-left:0.4rem;">&bull; ${escapeHTML(cm.createdAt || "")}</span>
            </div>
            <button type="button" class="comment-like-btn" data-cid="${escapeHTML(String(cm.id))}">
              &#9829; ${cm.likes || 0}
            </button>
          </div>
          <p style="font-size:0.9rem;line-height:1.6;">${escapeHTML(cm.message)}</p>
        </div>
      `,
      )
      .join("");
  }

  function renderActiveChapter() {
    const activeSeries = getActiveSeries();
    const chapters = getActiveChapters();
    if (!activeSeries || !chapterStage) return;

    // Jika judul cerita baru belum memiliki bab
    if (chapters.length === 0) {
      document.documentElement.style.setProperty("--bg-color", "#090d1a");
      document.documentElement.style.setProperty(
        "--accent-color",
        activeSeries.accent || "#f9e2af",
      );
      updateVantaAtmosphere("#090d1a", activeSeries.accent || "#f9e2af");
      updateDockControls();

      chapterStage.innerHTML = `
        <article class="container" style="padding-top:8.5rem;">
          <div class="chapter-end-banner reveal-line" style="margin-top:1rem;">
            <p class="end-seal">JUDUL CERITA BARU &bull; MENANTI BAB PERTAMA</p>
            <h2 class="end-title">${escapeHTML(activeSeries.titleId)}</h2>
            <p style="color:var(--text-secondary);max-width:560px;margin:0 auto 1.6rem;">
              ${escapeHTML(activeSeries.taglineId || "Belum ada bab yang diterbitkan di judul cerita ini.")}
            </p>
            <div class="end-actions">
              <button type="button" id="empty-write-first-btn" class="next-chapter-btn">
                + Tulis Bab I Sekarang (Meja Tulis)
              </button>
              <button type="button" id="empty-browse-btn" class="outline-pill-btn">
                Buka Daftar Judul &amp; Bab
              </button>
            </div>
          </div>
        </article>
      `;

      document
        .getElementById("empty-browse-btn")
        ?.addEventListener("click", openDrawer);
      document
        .getElementById("empty-write-first-btn")
        ?.addEventListener("click", () => {
          openSecretAdmin();
        });
      observeReveals();
      return;
    }

    if (state.currentIndex >= chapters.length) state.currentIndex = 0;
    const ch = chapters[state.currentIndex];

    const displayLabel = formatChapterLabel(ch.label);
    markEpisodeAsRead(ch.id);
    updateDockControls();

    document.documentElement.style.setProperty(
      "--bg-color",
      ch.bg || "#090d1a",
    );
    document.documentElement.style.setProperty(
      "--accent-color",
      ch.accent || "#7aa2f7",
    );
    updateVantaAtmosphere(ch.bg, ch.accent);

    const readMinutes = estimateReadMinutes(ch);
    const maxLen = Math.max(ch.paragraphsId.length, ch.paragraphsEn.length);
    let paragraphsHTML = "";

    const scenePanelHTML = `
      <figure class="webtoon-scene-panel reveal-line">
        ${getSceneArtSVG(ch.sceneArt, ch.accent)}
        ${
          ch.sceneCaptionId
            ? `<figcaption class="webtoon-narration-box">
                 <span class="lang-id">${escapeHTML(ch.sceneCaptionId)}</span>
                 <span class="lang-en">${escapeHTML(ch.sceneCaptionEn || ch.sceneCaptionId)}</span>
               </figcaption>`
            : ""
        }
      </figure>
    `;

    for (let i = 0; i < maxLen; i++) {
      const pId = applyRoughNotationMarkup(
        ch.paragraphsId[i] || "",
        ch.highlightPhraseId,
        ch.accent,
      );
      const pEn = applyRoughNotationMarkup(
        ch.paragraphsEn[i] || ch.paragraphsId[i] || "",
        ch.highlightPhraseEn,
        ch.accent,
      );
      const isFirst = i === 0 ? "first-paragraph" : "";

      if (i === 2) {
        paragraphsHTML += scenePanelHTML;
      }

      paragraphsHTML += `
        <div class="bilingual-group ${isFirst} reveal-line">
          <p class="prose lang-id">${pId}</p>
          <p class="prose lang-en">${pEn}</p>
        </div>
      `;
    }

    const quoteHTML =
      ch.quoteId || ch.quoteEn
        ? `
      <blockquote class="poetic-quote reveal-line">
        <p class="lang-id">
          <span class="rn-annotate" data-rn-type="bracket" data-rn-color="${escapeHTML(ch.accent)}">${escapeHTML(ch.quoteId)}</span>
        </p>
        <p class="lang-en">${escapeHTML(ch.quoteEn || ch.quoteId)}</p>
      </blockquote>
    `
        : "";

    const cardsHTML =
      Array.isArray(ch.cards) && ch.cards.length > 0
        ? `
      <div class="cards-grid reveal-line">
        ${ch.cards
          .map(
            (c) => `
          <div class="monologue-card" tabindex="0" role="button">
            <div class="card-inner">
              <div class="card-face card-front">
                <span class="card-tag">BISIKAN KETAKUTAN &bull; FEAR</span>
                <h3 class="lang-id">${escapeHTML(c.fearId)}</h3>
                <h3 class="lang-en">${escapeHTML(c.fearEn)}</h3>
                <span class="card-hint">Ketuk untuk merenung &rarr;</span>
              </div>
              <div class="card-face card-back">
                <span class="card-tag">JAWABAN HATI &bull; COURAGE</span>
                <p class="lang-id">${escapeHTML(c.courageId)}</p>
                <p class="lang-en">${escapeHTML(c.courageEn)}</p>
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    `
        : "";

    const hasNext = state.currentIndex < chapters.length - 1;
    const nextCh = hasNext ? chapters[state.currentIndex + 1] : null;
    const nextDisplayLabel = nextCh ? formatChapterLabel(nextCh.label) : "";

    const endBannerHTML = `
      <div class="chapter-end-banner reveal-line">
        <p class="end-seal">&mdash; AKHIR ${escapeHTML(displayLabel)} &bull; ${escapeHTML(activeSeries.titleId)} &mdash;</p>
        <h3 class="end-title">
          ${
            hasNext
              ? `<span class="lang-id">Bab ini telah selesai dibaca. Lanjut menyusuri ${escapeHTML(nextDisplayLabel)}?</span>
                 <span class="lang-en">This chapter has concluded. Continue to ${escapeHTML(nextDisplayLabel)}?</span>`
              : `<span class="lang-id">Seluruh bab di judul cerita ini telah selesai dibaca.</span>
                 <span class="lang-en">All chapters in this story title have been read.</span>`
          }
        </h3>
        <div class="end-actions">
          ${
            hasNext
              ? `<button id="next-chapter-btn" class="next-chapter-btn">
                   Lanjut ${escapeHTML(nextDisplayLabel)}: ${escapeHTML(nextCh.titleId)} &rarr;
                 </button>`
              : `<button id="restart-story-btn" class="next-chapter-btn">
                   &larr; Baca Ulang dari Bab Pertama
                 </button>`
          }
          <button id="end-browse-btn" class="outline-pill-btn">Rak Judul &amp; Daftar Bab (${chapters.length})</button>
        </div>
      </div>
    `;

    chapterStage.innerHTML = `
      <article class="container">
        <header class="story-hero">
          <div class="hero-top-flex">
            <div>
              <div class="eyebrow-row reveal-line">
                <p class="eyebrow">${escapeHTML(displayLabel)} &bull; ${escapeHTML(activeSeries.titleId)}</p>
                <span class="category-badge">${escapeHTML(ch.category || "Cerita")}</span>
                <span class="read-time-pill">~${readMinutes} Menit Baca</span>
              </div>
              <h1 class="hero-title reveal-line">
                <span class="lang-id">${escapeHTML(ch.titleId)}</span>
                <span class="lang-en">${escapeHTML(ch.titleEn)}</span>
              </h1>
              <p class="hero-subtitle-en lang-id reveal-line">${escapeHTML(ch.titleEn)}</p>
            </div>
            <div id="lottie-chapter-emblem" class="lottie-hero-box" aria-hidden="true"></div>
          </div>
        </header>

        ${paragraphsHTML}
        ${quoteHTML}
        ${cardsHTML}

        <div class="epilogue-box reveal-line">
          <div class="bilingual-group">
            <p class="prose lang-id">
              <strong>Tahan lingkaran pelita di bawah ini</strong> hingga penuh untuk membuka catatan doa &amp; akhir ${escapeHTML(displayLabel)}.
            </p>
            <p class="prose lang-en">
              <strong>Press and hold the luminous ring below</strong> until full to unseal the prayer &amp; endnote of ${escapeHTML(displayLabel)}.
            </p>
          </div>

          <div class="hold-wrapper">
            <button id="courage-hold-btn" class="hold-btn" aria-label="Tahan untuk membuka catatan akhir">
              <svg class="hold-svg" viewBox="0 0 140 140">
                <circle class="ring-bg" cx="70" cy="70" r="62" />
                <circle id="courage-ring-progress" class="ring-progress" cx="70" cy="70" r="62" />
              </svg>
              <div class="hold-center">
                <span class="hold-icon">&#10022;</span>
                <span class="hold-text lang-id">Tahan</span>
                <span class="hold-text lang-en">Hold</span>
              </div>
            </button>
            <p id="hold-status" class="hold-status">
              <span class="lang-id">Genggam perlahan untuk membuka catatan doa...</span>
              <span class="lang-en">Hold gently to unseal the prayer note...</span>
            </p>
          </div>

          <div id="epilogue-letter" class="epilogue-letter" aria-hidden="true">
            <div class="epilogue-letter-top">
              <div id="lottie-epilogue-emblem" class="lottie-epilogue-box" aria-hidden="true"></div>
              <div>
                <h3 class="lang-id">${escapeHTML(ch.closingTitleId)}</h3>
                <h3 class="lang-en">${escapeHTML(ch.closingTitleEn)}</h3>
              </div>
            </div>
            <div class="bilingual-group" style="margin-bottom:0;">
              <p class="lang-id">${escapeHTML(ch.closingBodyId)}</p>
              <p class="lang-en">${escapeHTML(ch.closingBodyEn)}</p>
            </div>
          </div>
        </div>

        ${endBannerHTML}

        <section class="episode-comments-box reveal-line">
          <div class="ep-comments-header">
            <h3>Catatan Pembaca &bull; ${escapeHTML(displayLabel)} (${(ch.comments || []).length})</h3>
            <span style="font-size:0.75rem;color:var(--text-secondary);">Jejak kesan di halaman ini</span>
          </div>
          <form id="ep-comment-form" class="ep-comment-form">
            <input type="text" id="ep-comment-name" maxlength="45" placeholder="Namamu (opsional)..." />
            <textarea id="ep-comment-msg" rows="2" maxlength="320" required placeholder="Tinggalkan tanggapan atau doa untuk bab ini..."></textarea>
            <div style="text-align:right;">
              <button type="submit" class="submit-whisper-btn">Kirim Catatan</button>
            </div>
          </form>
          <div id="ep-comments-list">${buildEpisodeCommentsHTML(ch)}</div>
        </section>
      </article>
    `;

    mountLottieAnimations();
    bindStageInteractions();
    observeReveals();
  }

  function bindStageInteractions() {
    document.querySelectorAll(".monologue-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const rotateX = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
        const rotateY = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0deg) rotateY(0deg)";
      });
      card.addEventListener("click", () => card.classList.toggle("flipped"));
    });

    const holdBtn = document.getElementById("courage-hold-btn");
    const ringProgress = document.getElementById("courage-ring-progress");
    const epilogueLetter = document.getElementById("epilogue-letter");
    const holdStatus = document.getElementById("hold-status");

    const circumference = 2 * Math.PI * 62;
    let holdProgress = 0;
    let isHolding = false;
    let isUnlocked = false;

    function tickHold() {
      if (!document.body.contains(holdBtn) || isUnlocked) return;
      if (isHolding) {
        holdProgress = Math.min(holdProgress + 1.6, 100);
        bloomBoost = (holdProgress / 100) * 1.4;
      } else {
        holdProgress = Math.max(holdProgress - 2.4, 0);
        bloomBoost = Math.max(bloomBoost - 0.05, 0);
      }

      if (ringProgress) {
        ringProgress.style.strokeDashoffset =
          circumference - (holdProgress / 100) * circumference;
      }

      if (holdProgress >= 100 && !isUnlocked) {
        isUnlocked = true;
        bloomBoost = 1.5;
        notifyLanternLit();
        if (epilogueLetter) {
          epilogueLetter.classList.add("unlocked");
          epilogueLetter.setAttribute("aria-hidden", "false");
        }
        if (holdStatus) {
          holdStatus.innerHTML = `
            <span class="lang-id">Pelita doa menyala &amp; catatan terbuka.</span>
            <span class="lang-en">Prayer lantern lit &amp; note unsealed.</span>
          `;
        }
        setTimeout(() => {
          bloomBoost = 0.25;
        }, 1500);
      }
      requestAnimationFrame(tickHold);
    }
    requestAnimationFrame(tickHold);

    if (holdBtn) {
      const start = (e) => {
        e.preventDefault();
        isHolding = true;
      };
      const end = () => {
        isHolding = false;
      };
      holdBtn.addEventListener("mousedown", start);
      holdBtn.addEventListener("touchstart", start, { passive: false });
      window.addEventListener("mouseup", end);
      window.addEventListener("touchend", end);
    }

    document
      .getElementById("next-chapter-btn")
      ?.addEventListener("click", () => switchChapter(state.currentIndex + 1));
    document
      .getElementById("restart-story-btn")
      ?.addEventListener("click", () => switchChapter(0));
    document
      .getElementById("end-browse-btn")
      ?.addEventListener("click", openDrawer);

    const chapters = getActiveChapters();
    const ch = chapters[state.currentIndex];
    document
      .getElementById("ep-comment-form")
      ?.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!ch) return;
        const name = document.getElementById("ep-comment-name").value.trim();
        const message = document.getElementById("ep-comment-msg").value.trim();
        if (!message) return;

        const res = await fetch(
          `/api/chapters/${encodeURIComponent(ch.id)}/comments`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, message }),
          },
        );
        if (res.ok) {
          const data = await res.json();
          if (data.series) state.series = data.series;
          document.getElementById("ep-comment-msg").value = "";
          const updatedCh = getActiveChapters()[state.currentIndex];
          const listEl = document.getElementById("ep-comments-list");
          if (listEl && updatedCh)
            listEl.innerHTML = buildEpisodeCommentsHTML(updatedCh);
          bindCommentLikeButtons();
          renderDrawerList();
        }
      });

    bindCommentLikeButtons();
  }

  function bindCommentLikeButtons() {
    const ch = getActiveChapters()[state.currentIndex];
    if (!ch) return;
    document.querySelectorAll(".comment-like-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const cid = btn.dataset.cid;
        const res = await fetch(
          `/api/chapters/${encodeURIComponent(ch.id)}/comments/${encodeURIComponent(cid)}/like`,
          {
            method: "POST",
          },
        );
        if (res.ok) {
          const data = await res.json();
          if (data.series) state.series = data.series;
          const updatedCh = getActiveChapters()[state.currentIndex];
          const listEl = document.getElementById("ep-comments-list");
          if (listEl && updatedCh)
            listEl.innerHTML = buildEpisodeCommentsHTML(updatedCh);
          bindCommentLikeButtons();
        }
      });
    });
  }

  /* =========================================================
     8. DRAWER RAK JUDUL & MEJA TULIS ADMIN (MULTI-JUDUL)
     ========================================================= */
  const drawer = document.getElementById("chapter-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const writerModal = document.getElementById("writer-modal");
  const writerBackdrop = document.getElementById("writer-backdrop");

  function openDrawer() {
    renderSeriesSelector();
    renderDrawerList();
    drawer.classList.add("open");
    drawerBackdrop.classList.add("open");
  }

  function closeDrawer() {
    drawer.classList.remove("open");
    drawerBackdrop.classList.remove("open");
  }

  document.querySelectorAll(".drawer-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".drawer-tab-btn")
        .forEach((b) => b.classList.remove("active"));
      document
        .querySelectorAll(".drawer-pane")
        .forEach((p) => p.classList.add("hidden"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.dtab)?.classList.remove("hidden");
    });
  });

  function syncAdminSeriesDropdowns() {
    const activeSeries = getActiveSeries();
    const compSelect = document.getElementById("comp-series-id");
    const manageSelect = document.getElementById("manage-series-filter");

    const optionsHTML = state.series
      .map(
        (s) =>
          `<option value="${escapeHTML(s.id)}">${escapeHTML(s.titleId)} (${(s.chapters || []).length} Bab)</option>`,
      )
      .join("");

    if (compSelect) {
      const prev = compSelect.value;
      compSelect.innerHTML = optionsHTML;
      if (state.series.some((s) => s.id === prev)) {
        compSelect.value = prev;
      } else if (activeSeries) {
        compSelect.value = activeSeries.id;
      }
    }

    if (manageSelect) {
      const prev = manageSelect.value;
      manageSelect.innerHTML = optionsHTML;
      if (state.series.some((s) => s.id === prev)) {
        manageSelect.value = prev;
      } else if (activeSeries) {
        manageSelect.value = activeSeries.id;
      }
    }
  }

  function openSecretAdmin() {
    closeDrawer();
    syncAdminSeriesDropdowns();
    renderAdminSeriesList();
    renderAdminManageList();
    renderAdminWhispersList();
    writerModal.classList.add("open");
    writerBackdrop.classList.add("open");
  }

  function closeWriterModal() {
    writerModal.classList.remove("open");
    writerBackdrop.classList.remove("open");
  }

  document
    .getElementById("open-chapters-btn")
    ?.addEventListener("click", openDrawer);
  document
    .getElementById("close-drawer-btn")
    ?.addEventListener("click", closeDrawer);
  drawerBackdrop?.addEventListener("click", closeDrawer);

  document
    .getElementById("close-writer-btn")
    ?.addEventListener("click", closeWriterModal);
  writerBackdrop?.addEventListener("click", closeWriterModal);

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
      e.preventDefault();
      openSecretAdmin();
    }
  });

  let secretTapCount = 0;
  let secretTapTimer = null;
  document
    .getElementById("secret-admin-trigger")
    ?.addEventListener("click", () => {
      secretTapCount += 1;
      clearTimeout(secretTapTimer);
      if (secretTapCount >= 5) {
        secretTapCount = 0;
        openSecretAdmin();
      } else {
        secretTapTimer = setTimeout(() => {
          secretTapCount = 0;
        }, 1600);
      }
    });

  if (new URLSearchParams(window.location.search).get("admin") === "1") {
    setTimeout(openSecretAdmin, 400);
  }

  document.querySelectorAll(".admin-tab-btn").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      document
        .querySelectorAll(".admin-tab-btn")
        .forEach((b) => b.classList.remove("active"));
      document
        .querySelectorAll(".admin-tab-panel")
        .forEach((p) => p.classList.add("hidden"));
      tabBtn.classList.add("active");
      document.getElementById(tabBtn.dataset.tab)?.classList.remove("hidden");
    });
  });

  const verifyPinBtn = document.getElementById("verify-pin-btn");
  const pinInput = document.getElementById("author-pin-input");
  const pinError = document.getElementById("pin-error");
  const pinGate = document.getElementById("pin-gate");
  const adminWorkspace = document.getElementById("admin-workspace");

  verifyPinBtn?.addEventListener("click", async () => {
    const entered = pinInput.value.trim();
    if (!entered) {
      pinError.textContent = "Masukkan PIN terlebih dahulu.";
      return;
    }

    try {
      const res = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: entered }),
      });
      if (!res.ok) {
        pinError.textContent = "PIN Admin salah.";
        return;
      }
      state.verifiedPin = entered;
      pinError.textContent = "";
      pinGate.classList.add("hidden");
      adminWorkspace.classList.remove("hidden");
      syncAdminSeriesDropdowns();
      resetComposerForm();
      renderAdminSeriesList();
      renderAdminManageList();
      renderAdminWhispersList();
    } catch {
      pinError.textContent =
        "Server belum aktif. Jalankan node server.js terlebih dahulu.";
    }
  });

  /* --- KELOLA JUDUL CERITA (SERI) --- */
  function resetSeriesForm() {
    document.getElementById("series-composer-form")?.reset();
    document.getElementById("editing-series-id").value = "";
    document.getElementById("series-edit-banner")?.classList.add("hidden");
    document.getElementById("submit-series-btn").textContent =
      "+ Buat Judul Cerita Baru";
  }

  document
    .getElementById("cancel-series-edit-btn")
    ?.addEventListener("click", resetSeriesForm);

  function renderAdminSeriesList() {
    const countSpan = document.getElementById("admin-series-count");
    if (countSpan) countSpan.textContent = state.series.length;

    const listEl = document.getElementById("admin-series-manage");
    if (!listEl) return;

    listEl.innerHTML = state.series
      .map(
        (s, idx) => `
        <div class="admin-manage-row">
          <div>
            <span class="series-dot" style="display:inline-block;margin-right:6px;background:${escapeHTML(s.accent || "#7aa2f7")}"></span>
            <strong>${escapeHTML(s.titleId)}</strong>
            <span style="color:var(--text-secondary);font-size:0.78rem;"> (${(s.chapters || []).length} Bab)</span>
            ${s.taglineId ? `<div style="color:var(--text-secondary);font-size:0.76rem;margin-top:2px;">${escapeHTML(s.taglineId)}</div>` : ""}
          </div>
          <div class="admin-row-actions">
            <button type="button" class="mini-outline-btn write-in-series-btn" data-sid="${escapeHTML(s.id)}">+ Tulis Bab</button>
            <button type="button" class="mini-outline-btn edit-series-btn" data-sid="${escapeHTML(s.id)}">Edit</button>
            ${state.series.length > 1 ? `<button type="button" class="delete-ch-btn del-series-btn" data-sid="${escapeHTML(s.id)}" data-idx="${idx}">Hapus</button>` : ""}
          </div>
        </div>
      `,
      )
      .join("");

    listEl.querySelectorAll(".write-in-series-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        syncAdminSeriesDropdowns();
        const compSelect = document.getElementById("comp-series-id");
        if (compSelect) compSelect.value = btn.dataset.sid;
        resetComposerForm();
        if (compSelect) compSelect.value = btn.dataset.sid;
        updateNextBabLabelSuggestion();
        document
          .querySelector('.admin-tab-btn[data-tab="tab-editor"]')
          ?.click();
      });
    });

    listEl.querySelectorAll(".edit-series-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = state.series.find((item) => item.id === btn.dataset.sid);
        if (!s) return;
        document.getElementById("editing-series-id").value = s.id;
        document.getElementById("series-title-id").value = s.titleId;
        document.getElementById("series-title-en").value = s.titleEn || "";
        document.getElementById("series-tagline-id").value = s.taglineId || "";
        document.getElementById("series-accent").value = s.accent || "#7aa2f7";
        document
          .getElementById("series-edit-banner")
          ?.classList.remove("hidden");
        document.getElementById("submit-series-btn").textContent =
          "Simpan Perubahan Judul";
      });
    });

    listEl.querySelectorAll(".del-series-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const res = await fetch(
          `/api/series/${encodeURIComponent(btn.dataset.sid)}`,
          {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ pin: state.verifiedPin }),
          },
        );
        if (res.ok) {
          const data = await res.json();
          state.series = data.series;
          if (state.currentSeriesIndex >= state.series.length) {
            state.currentSeriesIndex = 0;
            state.currentIndex = 0;
          }
          syncAdminSeriesDropdowns();
          renderAdminSeriesList();
          renderAdminManageList();
          renderSeriesSelector();
          renderDrawerList();
          renderActiveChapter();
        }
      });
    });
  }

  document
    .getElementById("series-composer-form")
    ?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editingSeriesId = document
        .getElementById("editing-series-id")
        .value.trim();
      const statusEl = document.getElementById("series-status");
      const submitBtn = document.getElementById("submit-series-btn");

      const payload = {
        pin: state.verifiedPin,
        titleId: document.getElementById("series-title-id").value.trim(),
        titleEn: document.getElementById("series-title-en").value.trim(),
        taglineId: document.getElementById("series-tagline-id").value.trim(),
        taglineEn: document.getElementById("series-tagline-id").value.trim(),
        accent: document.getElementById("series-accent").value,
      };

      const url = editingSeriesId
        ? `/api/series/${encodeURIComponent(editingSeriesId)}`
        : "/api/series";
      const method = editingSeriesId ? "PUT" : "POST";

      if (submitBtn) submitBtn.disabled = true;
      if (statusEl) statusEl.textContent = "Menyimpan judul cerita...";

      try {
        const res = await fetch(url, {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (!res.ok) {
          if (res.status === 401) {
            state.verifiedPin = "";
            adminWorkspace?.classList.add("hidden");
            pinGate?.classList.remove("hidden");
            if (pinError) {
              pinError.textContent =
                data.error || "Sesi PIN berakhir. Masukkan kembali PIN Admin.";
            }
            return;
          }
          if (statusEl) {
            statusEl.textContent =
              data.error || "Gagal menyimpan judul cerita.";
          }
          return;
        }

        state.series = data.series;
        const newIdx = editingSeriesId
          ? state.series.findIndex((s) => s.id === editingSeriesId)
          : state.series.length - 1;

        resetSeriesForm();
        syncAdminSeriesDropdowns();
        renderAdminSeriesList();
        renderAdminManageList();

        if (!editingSeriesId && newIdx >= 0) {
          switchSeries(newIdx);
          const compSelect = document.getElementById("comp-series-id");
          if (compSelect) compSelect.value = state.series[newIdx].id;
          updateNextBabLabelSuggestion();
          if (statusEl) {
            statusEl.textContent =
              "Judul cerita baru dibuat! Silakan lanjut tulis Bab I.";
            setTimeout(() => (statusEl.textContent = ""), 4000);
          }
          document
            .querySelector('.admin-tab-btn[data-tab="tab-editor"]')
            ?.click();
        } else {
          renderSeriesSelector();
          renderActiveChapter();
          if (statusEl) {
            statusEl.textContent = "Perubahan judul cerita disimpan!";
            setTimeout(() => (statusEl.textContent = ""), 3500);
          }
        }
      } catch {
        if (statusEl) {
          statusEl.textContent =
            "Koneksi ke server terputus. Coba muat ulang halaman.";
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

  /* --- KELOLA & TULIS BAB PER JUDUL --- */
  function updateNextBabLabelSuggestion() {
    const compSelect = document.getElementById("comp-series-id");
    const targetSeries =
      state.series.find((s) => s.id === compSelect?.value) || getActiveSeries();
    const nextNum = (targetSeries?.chapters?.length || 0) + 1;
    const labelInput = document.getElementById("comp-label");
    if (labelInput && !document.getElementById("editing-chapter-id").value) {
      labelInput.value = `BAB ${nextNum}`;
    }
  }

  document
    .getElementById("comp-series-id")
    ?.addEventListener("change", updateNextBabLabelSuggestion);

  function resetComposerForm() {
    const currentSeriesId =
      document.getElementById("comp-series-id")?.value ||
      getActiveSeries()?.id ||
      "";
    document.getElementById("chapter-composer-form")?.reset();
    document.getElementById("editing-chapter-id").value = "";
    syncAdminSeriesDropdowns();
    if (currentSeriesId && document.getElementById("comp-series-id")) {
      document.getElementById("comp-series-id").value = currentSeriesId;
    }
    updateNextBabLabelSuggestion();
    document.getElementById("edit-mode-banner")?.classList.add("hidden");
    document.getElementById("submit-chapter-btn").textContent =
      "Terbitkan Bab Baru";
  }

  document
    .getElementById("cancel-edit-btn")
    ?.addEventListener("click", resetComposerForm);

  function loadChapterIntoEditor(ch, seriesId) {
    syncAdminSeriesDropdowns();
    if (seriesId && document.getElementById("comp-series-id")) {
      document.getElementById("comp-series-id").value = seriesId;
    }
    document.getElementById("editing-chapter-id").value = ch.id;
    document.getElementById("comp-label").value = formatChapterLabel(ch.label);
    document.getElementById("comp-category").value =
      ch.category || "Percintaan";
    document.getElementById("comp-scene-art").value =
      ch.sceneArt || "city-night";
    document.getElementById("comp-scene-caption-id").value =
      ch.sceneCaptionId || "";
    document.getElementById("comp-title-id").value = ch.titleId;
    document.getElementById("comp-title-en").value = ch.titleEn;
    document.getElementById("comp-hl-id").value = ch.highlightPhraseId || "";
    document.getElementById("comp-hl-en").value = ch.highlightPhraseEn || "";
    document.getElementById("comp-body-id").value = (
      ch.paragraphsId || []
    ).join("\n\n");
    document.getElementById("comp-body-en").value = (
      ch.paragraphsEn || []
    ).join("\n\n");
    document.getElementById("comp-quote-id").value = ch.quoteId || "";
    document.getElementById("comp-quote-en").value = ch.quoteEn || "";
    document.getElementById("comp-closing-id").value = ch.closingBodyId || "";
    document.getElementById("comp-closing-en").value = ch.closingBodyEn || "";

    document.getElementById("edit-mode-banner")?.classList.remove("hidden");
    document.getElementById("submit-chapter-btn").textContent =
      "Simpan Perubahan Bab";
    document.querySelector('.admin-tab-btn[data-tab="tab-editor"]')?.click();
  }

  document
    .getElementById("manage-series-filter")
    ?.addEventListener("change", renderAdminManageList);

  function renderAdminManageList() {
    const totalChapters = state.series.reduce(
      (acc, s) => acc + (s.chapters?.length || 0),
      0,
    );
    const countSpan = document.getElementById("admin-ch-count");
    if (countSpan) countSpan.textContent = totalChapters;

    const manageSelect = document.getElementById("manage-series-filter");
    const targetSeries =
      state.series.find((s) => s.id === manageSelect?.value) ||
      getActiveSeries();

    const listEl = document.getElementById("admin-chapters-manage");
    if (!listEl || !targetSeries) return;

    const list = targetSeries.chapters || [];
    if (list.length === 0) {
      listEl.innerHTML = `<p style="color:var(--text-secondary);font-size:0.85rem;">Belum ada bab di judul "${escapeHTML(targetSeries.titleId)}".</p>`;
      return;
    }

    listEl.innerHTML = list
      .map(
        (ch, idx) => `
        <div class="admin-manage-row">
          <div>
            <strong>${escapeHTML(formatChapterLabel(ch.label))}</strong> (${escapeHTML(ch.category || "Cerita")}) &mdash; ${escapeHTML(ch.titleId)}
          </div>
          <div class="admin-row-actions">
            ${idx > 0 ? `<button type="button" class="mini-outline-btn move-ch-btn" data-id="${escapeHTML(ch.id)}" data-dir="up" title="Geser Naik">&uarr;</button>` : ""}
            ${idx < list.length - 1 ? `<button type="button" class="mini-outline-btn move-ch-btn" data-id="${escapeHTML(ch.id)}" data-dir="down" title="Geser Turun">&darr;</button>` : ""}
            <button type="button" class="mini-outline-btn edit-ch-btn" data-id="${escapeHTML(ch.id)}">Edit</button>
            <button type="button" class="delete-ch-btn" data-id="${escapeHTML(ch.id)}">Hapus</button>
          </div>
        </div>
      `,
      )
      .join("");

    listEl.querySelectorAll(".edit-ch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = list.find((c) => c.id === btn.dataset.id);
        if (ch) loadChapterIntoEditor(ch, targetSeries.id);
      });
    });

    listEl.querySelectorAll(".move-ch-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const res = await fetch("/api/chapters/reorder", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            pin: state.verifiedPin,
            id: btn.dataset.id,
            direction: btn.dataset.dir,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.series) state.series = data.series;
          renderAdminManageList();
          renderDrawerList();
          renderActiveChapter();
        }
      });
    });

    listEl.querySelectorAll(".delete-ch-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const res = await fetch(
          `/api/chapters/${encodeURIComponent(btn.dataset.id)}`,
          {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ pin: state.verifiedPin }),
          },
        );
        if (res.ok) {
          const data = await res.json();
          if (data.series) state.series = data.series;
          renderAdminSeriesList();
          renderAdminManageList();
          renderSeriesSelector();
          renderDrawerList();
          renderActiveChapter();
        }
      });
    });
  }

  function renderAdminWhispersList() {
    const listEl = document.getElementById("admin-whispers-manage");
    if (!listEl) return;
    if (state.whispers.length === 0) {
      listEl.innerHTML =
        '<p style="color:var(--text-secondary);font-size:0.85rem;">Belum ada doa di dinding.</p>';
      return;
    }

    listEl.innerHTML = state.whispers
      .map(
        (w) => `
        <div class="admin-manage-row">
          <div>
            <strong>${escapeHTML(w.name)}</strong>: ‚Äú${escapeHTML(w.message)}‚Äù
          </div>
          <button type="button" class="delete-ch-btn del-whisper-btn" data-id="${escapeHTML(String(w.id))}">Hapus</button>
        </div>
      `,
      )
      .join("");

    listEl.querySelectorAll(".del-whisper-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const res = await fetch(
          `/api/whispers/${encodeURIComponent(btn.dataset.id)}`,
          {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ pin: state.verifiedPin }),
          },
        );
        if (res.ok) {
          const data = await res.json();
          state.whispers = data.whispers;
          renderWhispers(state.whispers);
          renderAdminWhispersList();
        }
      });
    });
  }

  document
    .getElementById("save-new-pin-btn")
    ?.addEventListener("click", async () => {
      const newPin = document.getElementById("new-pin-input").value.trim();
      const statusEl = document.getElementById("pin-change-status");
      const res = await fetch("/api/admin/pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: state.verifiedPin, newPin }),
      });
      const data = await res.json();
      if (res.ok) {
        state.verifiedPin = newPin;
        document.getElementById("new-pin-input").value = "";
        statusEl.textContent = "PIN Admin berhasil diperbarui!";
      } else {
        statusEl.textContent = data.error || "Gagal mengganti PIN.";
      }
    });

  const composerForm = document.getElementById("chapter-composer-form");
  composerForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const editingId = document
      .getElementById("editing-chapter-id")
      .value.trim();
    const selectedSeriesId = document.getElementById("comp-series-id").value;
    const [bg, accent] = document.getElementById("comp-mood").value.split("|");

    const payload = {
      pin: state.verifiedPin,
      seriesId: selectedSeriesId,
      label: document.getElementById("comp-label").value.trim(),
      category: document.getElementById("comp-category").value,
      sceneArt: document.getElementById("comp-scene-art").value,
      sceneCaptionId: document
        .getElementById("comp-scene-caption-id")
        .value.trim(),
      sceneCaptionEn: document
        .getElementById("comp-scene-caption-id")
        .value.trim(),
      titleId: document.getElementById("comp-title-id").value.trim(),
      titleEn: document.getElementById("comp-title-en").value.trim(),
      bg,
      accent,
      highlightPhraseId: document.getElementById("comp-hl-id").value.trim(),
      highlightPhraseEn: document.getElementById("comp-hl-en").value.trim(),
      paragraphsId: document
        .getElementById("comp-body-id")
        .value.split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      paragraphsEn: document
        .getElementById("comp-body-en")
        .value.split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      quoteId: document.getElementById("comp-quote-id").value.trim(),
      quoteEn: document.getElementById("comp-quote-en").value.trim(),
      closingTitleId: `Catatan Akhir ${document.getElementById("comp-label").value.trim()}`,
      closingTitleEn: `Endnote of ${document.getElementById("comp-label").value.trim()}`,
      closingBodyId: document.getElementById("comp-closing-id").value.trim(),
      closingBodyEn: document.getElementById("comp-closing-en").value.trim(),
    };

    const url = editingId
      ? `/api/chapters/${encodeURIComponent(editingId)}`
      : "/api/chapters";
    const method = editingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.series) state.series = data.series;

      const sIdx = state.series.findIndex((s) => s.id === selectedSeriesId);
      if (sIdx !== -1) {
        state.currentSeriesIndex = sIdx;
        localStorage.setItem("adib_last_series_idx", String(sIdx));
      }

      const targetChapters = getActiveChapters();
      const targetIndex = editingId
        ? targetChapters.findIndex((c) => c.id === editingId)
        : targetChapters.length - 1;

      resetComposerForm();
      closeWriterModal();
      renderSeriesSelector();
      switchChapter(Math.max(0, targetIndex));
    }
  });

  /* =========================================================
     9. INISIALISASI ANTOLOGI, PELITA & DINDING DOA
     ========================================================= */
  const lanternCountId = document.getElementById("lantern-count-id");
  const lanternCountEn = document.getElementById("lantern-count-en");
  const whispersList = document.getElementById("whispers-list");

  function updateLanternUI(count) {
    state.lanternCount = count;
    if (lanternCountId) lanternCountId.textContent = count;
    if (lanternCountEn) lanternCountEn.textContent = count;
  }

  function renderWhispers(list) {
    state.whispers = list;
    if (!whispersList) return;
    whispersList.innerHTML = "";
    list.forEach((item) => {
      const card = document.createElement("div");
      card.className = "whisper-card";
      card.innerHTML = `
        <div class="whisper-header">
          <span class="whisper-author">${escapeHTML(item.name)}</span>
          <span class="whisper-date">${escapeHTML(item.createdAt)}</span>
        </div>
        <p class="whisper-body">‚Äú${escapeHTML(item.message)}‚Äù</p>
      `;
      whispersList.appendChild(card);
    });
  }

  async function initAnthology() {
    try {
      const res = await fetch("/api/anthology");
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      state.series = data.series || [];
      if (state.currentSeriesIndex >= state.series.length) {
        state.currentSeriesIndex = 0;
      }
      updateLanternUI(data.lanternCount || 64);
      renderWhispers(data.whispers || []);
      renderSeriesSelector();
      renderDrawerList();
      renderActiveChapter();
    } catch {
      chapterStage.innerHTML = `
        <div class="container" style="padding-top:10rem;text-align:center;">
          <h2>Menghubungkan ke server Senandika Adib...</h2>
          <p style="color:var(--text-secondary);margin-top:0.8rem;">Pastikan terminal menjalankan <code>node server.js</code> lalu muat ulang halaman.</p>
        </div>
      `;
    }
  }

  async function notifyLanternLit() {
    try {
      const res = await fetch("/api/lantern", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        updateLanternUI(data.lanternCount);
      }
    } catch {
      // Abaikan jika offline
    }
  }

  document
    .getElementById("whisper-form")
    ?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("whisper-name").value.trim();
      const message = document.getElementById("whisper-message").value.trim();
      const feedback = document.getElementById("form-feedback");
      if (!message) return;

      const res = await fetch("/api/whispers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      if (res.ok) {
        const data = await res.json();
        renderWhispers(data.whispers);
        document.getElementById("whisper-name").value = "";
        document.getElementById("whisper-message").value = "";
        if (feedback) {
          feedback.textContent = "Doa & jejakmu tersimpan abadi di dinding.";
          setTimeout(() => (feedback.textContent = ""), 4000);
        }
      }
    });

  /* =========================================================
     10. PEMUTAR BGM: LANA DEL REY & you! - LANY
     ========================================================= */
  const BGM_TRACKS = [
    {
      label: "Lana Del Rey",
      src: "/audio/lana-del-rey.mp3",
      chords: [
        [174.61, 220.0, 261.63, 329.63],
        [110.0, 220.0, 261.63, 329.63],
        [146.83, 220.0, 293.66, 349.23],
        [116.54, 220.0, 293.66, 349.23],
      ],
      tempoMs: 3600,
    },
    {
      label: "you! - LANY",
      src: "/audio/you-lany.mp3",
      chords: [
        [196.0, 246.94, 293.66, 392.0],
        [146.83, 220.0, 293.66, 369.99],
        [164.81, 246.94, 329.63, 392.0],
        [130.81, 261.63, 329.63, 392.0],
      ],
      tempoMs: 2800,
    },
    {
      label: "Beranjak Dewasa",
      src: "/audio/beranjak-dewasa.mp3",
      chords: [
        [196.0, 246.94, 293.66, 392.0],
        [146.83, 220.0, 293.66, 369.99],
        [164.81, 246.94, 329.63, 392.0],
        [130.81, 261.63, 329.63, 392.0],
      ],
      tempoMs: 3200,
    },
  ];
  const soundToggle = document.getElementById("sound-toggle");
  const bgmSwitchBtn = document.getElementById("bgm-switch-btn");
  const soundLabel = document.getElementById("sound-label");
  const htmlAudio = document.getElementById("bgm-audio-player");

  let currentTrackIdx = Number(localStorage.getItem("adib_bgm_track_idx")) || 0;
  let isPlaying = false;
  let useSynthFallback = false;
  let audioCtx = null;
  let synthGain = null;
  let synthOscs = [];
  let chordInterval = null;

  if (htmlAudio) htmlAudio.loop = true;

  function updateTrackLabelUI() {
    const track = BGM_TRACKS[currentTrackIdx];
    if (soundLabel && track) {
      soundLabel.textContent = isPlaying ? `‚ô™ ${track.label}` : track.label;
    }
  }
  updateTrackLabelUI();

  function stopSynthFallback() {
    if (chordInterval) {
      clearInterval(chordInterval);
      chordInterval = null;
    }
    if (synthGain && audioCtx) {
      synthGain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioCtx.currentTime + 0.5,
      );
    }
    setTimeout(() => {
      synthOscs.forEach((o) => {
        try {
          o.stop();
        } catch {}
      });
      synthOscs = [];
    }, 550);
  }

  function startSynthFallback(track) {
    stopSynthFallback();
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();

    synthGain = audioCtx.createGain();
    synthGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    synthGain.connect(audioCtx.destination);

    let step = 0;
    synthOscs = track.chords[0].map((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      g.gain.setValueAtTime(0.028 / (idx + 1), audioCtx.currentTime);
      osc.connect(g);
      g.connect(synthGain);
      osc.start();
      return osc;
    });

    synthGain.gain.exponentialRampToValueAtTime(
      0.28,
      audioCtx.currentTime + 1.2,
    );

    chordInterval = setInterval(() => {
      if (!isPlaying || !audioCtx) return;
      step = (step + 1) % track.chords.length;
      const chord = track.chords[step];
      synthOscs.forEach((osc, idx) => {
        if (chord[idx]) {
          osc.frequency.exponentialRampToValueAtTime(
            chord[idx],
            audioCtx.currentTime + 0.8,
          );
        }
      });
    }, track.tempoMs);
  }

  async function playCurrentBgm() {
    const track = BGM_TRACKS[currentTrackIdx];
    isPlaying = true;
    soundToggle?.classList.add("playing");
    updateTrackLabelUI();

    if (htmlAudio) {
      htmlAudio.src = track.src;
      try {
        await htmlAudio.play();
        useSynthFallback = false;
        stopSynthFallback();
        return;
      } catch {
        useSynthFallback = true;
      }
    }
    startSynthFallback(track);
  }

  function pauseCurrentBgm() {
    isPlaying = false;
    soundToggle?.classList.remove("playing");
    updateTrackLabelUI();
    if (htmlAudio && !htmlAudio.paused) {
      htmlAudio.pause();
    }
    stopSynthFallback();
  }

  soundToggle?.addEventListener("click", () => {
    if (!isPlaying) {
      playCurrentBgm();
    } else {
      pauseCurrentBgm();
    }
  });

  bgmSwitchBtn?.addEventListener("click", () => {
    currentTrackIdx = (currentTrackIdx + 1) % BGM_TRACKS.length;
    localStorage.setItem("adib_bgm_track_idx", String(currentTrackIdx));
    updateTrackLabelUI();
    if (isPlaying) {
      playCurrentBgm();
    }
  });
    // PULLUP-SANCTUARY-JS-START
  function initPullupSanctuary() {
    const dock = document.getElementById("adib-pullup-dock");
    const pill = document.getElementById("adib-pullup-pill");
    const toggleBtn = document.getElementById("adib-pullup-toggle");
    const pillTitle = document.getElementById("pullup-pill-title");
    const pillPreview = document.getElementById("pullup-pill-preview");
    const badgeEl = document.getElementById("bgm-lyric-badge");
    const timeEl = document.getElementById("bgm-lyric-time");
    const lineEl = document.getElementById("bgm-lyric-line");
    const meaningEl = document.getElementById("bgm-lyric-meaning");
    const progressWrap = document.getElementById("bgm-lyric-progress");
    const fillEl = document.getElementById("bgm-lyric-progress-fill");
    const minusBtn = document.getElementById("bgm-offset-minus");
    const plusBtn = document.getElementById("bgm-offset-plus");

    if (!dock || !pill) return;

    // 1. Buka / Tutup Pil Tarik-Ke-Atas (Klik Panah atau Usap Ke Atas)
    function setExpanded(open) {
      dock.classList.toggle("expanded", open);
      pill.setAttribute("aria-expanded", String(open));
    }

    pill.addEventListener("click", (e) => {
      if (e.target.closest(".adib-pullup-sheet")) return;
      setExpanded(!dock.classList.contains("expanded"));
    });
    toggleBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      setExpanded(!dock.classList.contains("expanded"));
    });

    let touchStartY = 0;
    pill.addEventListener("touchstart", (e) => {
      touchStartY = e.touches[0]?.clientY || 0;
    }, { passive: true });
    pill.addEventListener("touchend", (e) => {
      const endY = e.changedTouches[0]?.clientY || 0;
      if (touchStartY - endY > 22) setExpanded(true);
      else if (endY - touchStartY > 22) setExpanded(false);
    }, { passive: true });

    // 2. Sinkronisasi Lirik & Arti Lagu Terkunci ke Detik Audio Asli
    let lastCueIdx = -1;
    let syncOffset = Number(localStorage.getItem("adib_lyric_offset") || "0");

    function fmtTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return "0:00";
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${s < 10 ? "0" : ""}${s}`;
    }

    function updateSyncUI() {
      const track = BGM_TRACKS[currentTrackIdx];
      if (!track) return;
      if (pillTitle) pillTitle.textContent = track.label;

      const cur = htmlAudio?.currentTime || 0;
      const dur = htmlAudio?.duration || 0;
      if (timeEl) {
        const offStr = syncOffset !== 0 ? ` (${syncOffset > 0 ? "+" : ""}${syncOffset.toFixed(1)}s)` : "";
        timeEl.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}${offStr}`;
      }
      if (fillEl && dur > 0) {
        fillEl.style.width = `${Math.min(100, (cur / dur) * 100)}%`;
      }

      const effectiveTime = Math.max(0, cur - syncOffset);
      const cues = track.cues || [];
      let activeIdx = 0;
      for (let i = 0; i < cues.length; i++) {
        if (effectiveTime >= cues[i].t) activeIdx = i;
        else break;
      }
      if (activeIdx !== lastCueIdx && cues[activeIdx]) {
        lastCueIdx = activeIdx;
        if (badgeEl) badgeEl.textContent = cues[activeIdx].badge || "? LIRIK";
        if (lineEl) lineEl.textContent = cues[activeIdx].lyric;
        if (meaningEl) meaningEl.textContent = cues[activeIdx].meaning;
        if (pillPreview) {
          pillPreview.textContent = isPlaying
            ? cues[activeIdx].meaning
            : "Ketuk lagu di bawah atau tarik panah ke atas...";
        }
      } else if (!isPlaying && pillPreview) {
        pillPreview.textContent = "Ketuk lagu di bawah atau tarik panah ke atas...";
      }
    }

    updateSyncUI();
    function tickSync() {
      if (isPlaying) {
        updateSyncUI();
        requestAnimationFrame(tickSync);
      }
    }
    htmlAudio?.addEventListener("play", () => {
      lastCueIdx = -1;
      updateSyncUI();
      requestAnimationFrame(tickSync);
    });
    htmlAudio?.addEventListener("pause", updateSyncUI);
    htmlAudio?.addEventListener("timeupdate", updateSyncUI);
    htmlAudio?.addEventListener("loadedmetadata", updateSyncUI);
    bgmSwitchBtn?.addEventListener("click", () => {
      lastCueIdx = -1;
      setTimeout(updateSyncUI, 50);
    });
    soundToggle?.addEventListener("click", () => {
      setTimeout(updateSyncUI, 50);
    });

    progressWrap?.addEventListener("click", (e) => {
      if (!htmlAudio || !Number.isFinite(htmlAudio.duration) || htmlAudio.duration <= 0) return;
      const rect = progressWrap.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      htmlAudio.currentTime = ratio * htmlAudio.duration;
      lastCueIdx = -1;
      updateSyncUI();
    });

    minusBtn?.addEventListener("click", () => {
      syncOffset = Math.round((syncOffset - 0.5) * 10) / 10;
      localStorage.setItem("adib_lyric_offset", String(syncOffset));
      lastCueIdx = -1;
      updateSyncUI();
    });
    plusBtn?.addEventListener("click", () => {
      syncOffset = Math.round((syncOffset + 0.5) * 10) / 10;
      localStorage.setItem("adib_lyric_offset", String(syncOffset));
      lastCueIdx = -1;
      updateSyncUI();
    });

    // 3. Spectrum Visualizer 18 Bar
    const specWrap = document.getElementById("luxury-spectrum-wrap");
    const specBars = [];
    if (specWrap && specWrap.children.length === 0) {
      for (let i = 0; i < 18; i++) {
        const b = document.createElement("span");
        b.className = "luxury-spectrum-bar";
        specWrap.appendChild(b);
        specBars.push(b);
      }
    }
    let phase = 0;
    function animSpec() {
      phase += 0.14;
      specBars.forEach((bar, idx) => {
        if (isPlaying) {
          const w = Math.sin(phase + idx * 0.55) * 0.5 + 0.5;
          bar.style.height = `${Math.round(3 + w * 10)}px`;
        } else {
          bar.style.height = "3px";
        }
      });
      requestAnimationFrame(animSpec);
    }
    requestAnimationFrame(animSpec);

    // 4. Cuaca Latar (Bawaan / Hujan Malam / Hujan Meteor)
    const wCanvas = document.getElementById("luxury-weather-canvas");
    const wBtn = document.getElementById("luxury-weather-btn");
    const wIcon = document.getElementById("luxury-weather-icon");
    const wLabel = document.getElementById("luxury-weather-label");
    const wModes = [
      { id: "none", icon: "?", label: "Suasana: Bawaan" },
      { id: "rain", icon: "??", label: "Hujan Malam" },
      { id: "meteor", icon: "??", label: "Hujan Meteor" },
    ];
    let wIdx = Number(localStorage.getItem("adib_weather_mode") || "0") % wModes.length;
    let wParticles = [];
    function resizeW() {
      if (!wCanvas) return;
      wCanvas.width = window.innerWidth;
      wCanvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeW);
    resizeW();
    function applyW() {
      if (wIcon) wIcon.textContent = wModes[wIdx].icon;
      if (wLabel) wLabel.textContent = wModes[wIdx].label;
      wParticles = [];
      if (!wCanvas) return;
      if (wModes[wIdx].id === "rain") {
        for (let i = 0; i < 80; i++) wParticles.push({ x: Math.random() * wCanvas.width, y: Math.random() * wCanvas.height, len: 14 + Math.random() * 16, speed: 7 + Math.random() * 6 });
      } else if (wModes[wIdx].id === "meteor") {
        for (let i = 0; i < 6; i++) wParticles.push({ x: Math.random() * wCanvas.width * 1.2, y: -Math.random() * wCanvas.height, len: 80 + Math.random() * 90, speed: 6 + Math.random() * 4 });
      }
    }
    applyW();
    wBtn?.addEventListener("click", () => {
      wIdx = (wIdx + 1) % wModes.length;
      localStorage.setItem("adib_weather_mode", String(wIdx));
      applyW();
    });
    function loopW() {
      if (wCanvas) {
        const ctx = wCanvas.getContext("2d");
        ctx.clearRect(0, 0, wCanvas.width, wCanvas.height);
        const m = wModes[wIdx].id;
        if (m === "rain") {
          ctx.strokeStyle = "rgba(180, 205, 255, 0.26)";
          ctx.lineWidth = 1;
          wParticles.forEach((p) => {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2, p.y + p.len); ctx.stroke();
            p.x -= 1.1; p.y += p.speed;
            if (p.y > wCanvas.height) { p.y = -20; p.x = Math.random() * (wCanvas.width + 60); }
          });
        } else if (m === "meteor") {
          wParticles.forEach((p) => {
            const g = ctx.createLinearGradient(p.x, p.y, p.x + p.len, p.y - p.len * 0.6);
            g.addColorStop(0, "rgba(249, 226, 175, 0.55)"); g.addColorStop(1, "rgba(249, 226, 175, 0)");
            ctx.strokeStyle = g; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.len, p.y - p.len * 0.6); ctx.stroke();
            p.x -= p.speed * 1.35; p.y += p.speed * 0.85;
            if (p.y > wCanvas.height + 120 || p.x < -160) { p.x = Math.random() * wCanvas.width + 200; p.y = -60 - Math.random() * 200; }
          });
        }
      }
      requestAnimationFrame(loopW);
    }
    requestAnimationFrame(loopW);

    // 5. Suara Alam Ringkas (Mati -> Hujan -> Api -> Angin)
    let ambCtx = null, ambNode = null, ambIdx = 0;
    const ambModes = [
      { id: "off", label: "Alam: Mati" },
      { id: "rain", label: "Alam: Hujan" },
      { id: "fire", label: "Alam: Api Unggun" },
      { id: "wind", label: "Alam: Angin" },
    ];
    const ambBtn = document.getElementById("sp-ambient-cycle-btn");
    const ambLbl = document.getElementById("sp-ambient-label");
    ambBtn?.addEventListener("click", () => {
      ambIdx = (ambIdx + 1) % ambModes.length;
      const mode = ambModes[ambIdx];
      if (ambLbl) ambLbl.textContent = mode.label;
      ambBtn.classList.toggle("active", mode.id !== "off");
      if (ambNode) { try { ambNode.stop(); ambNode.disconnect(); } catch {} ambNode = null; }
      if (mode.id === "off") return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ambCtx) ambCtx = new AC();
      if (ambCtx.state === "suspended") ambCtx.resume();
      const buf = ambCtx.createBuffer(1, ambCtx.sampleRate * 2, ambCtx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < d.length; i++) {
        const w = Math.random() * 2 - 1;
        if (mode.id === "rain") d[i] = w * 0.25;
        else if (mode.id === "wind") { last = (last + 0.02 * w) / 1.02; d[i] = last * 2.2; }
        else { last = (last + 0.05 * w) / 1.05; d[i] = last * 1.4 + (Math.random() > 0.996 ? w * 0.6 : 0); }
      }
      const src = ambCtx.createBufferSource(); src.buffer = buf; src.loop = true;
      const flt = ambCtx.createBiquadFilter(); flt.type = mode.id === "rain" ? "bandpass" : "lowpass";
      flt.frequency.value = mode.id === "rain" ? 1100 : mode.id === "wind" ? 340 : 620;
      const gn = ambCtx.createGain(); gn.gain.value = 0.09;
      src.connect(flt); flt.connect(gn); gn.connect(ambCtx.destination); src.start();
      ambNode = src;
    });

    // 6. Kartu Kutipan HD, Pencarian (Ctrl+K), Penanda & Kunci Anti-Refresh
    const qModal = document.getElementById("luxury-quote-modal");
    const qCanvas = document.getElementById("luxury-quote-canvas");
    const qInput = document.getElementById("luxury-quote-input");
    const qThemeBtn = document.getElementById("luxury-quote-theme-btn");
    const qCopyBtn = document.getElementById("luxury-quote-copy-btn");
    const selPop = document.getElementById("luxury-selection-pop");
    const themes = [
      { name: "Tengah Malam", bg1: "#090e1f", bg2: "#141d38", accent: "#f9e2af", text: "#f4f6ff" },
      { name: "Senja Hangat", bg1: "#1c121d", bg2: "#2f1b2e", accent: "#f5c2e7", text: "#fff5f9" },
      { name: "Kertas Klasik", bg1: "#f5efe4", bg2: "#e8decb", accent: "#7c5826", text: "#1e1b18" },
    ];
    let tIdx = 0;

    function drawPoster() {
      if (!qCanvas || !qInput) return;
      const ctx = qCanvas.getContext("2d"), W = qCanvas.width, H = qCanvas.height, th = themes[tIdx];
      const s = typeof getActiveSeries === "function" ? getActiveSeries() : state.series[0];
      const ch = s?.chapters?.[state.currentIndex] || s?.chapters?.[0];
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, th.bg1); g.addColorStop(1, th.bg2);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = th.accent; ctx.globalAlpha = 0.32; ctx.lineWidth = 3;
      ctx.strokeRect(64, 64, W - 128, H - 128); ctx.globalAlpha = 1;
      ctx.fillStyle = th.accent; ctx.font = "600 26px 'Plus Jakarta Sans', sans-serif"; ctx.textAlign = "center";
      ctx.fillText((s?.titleId || "SENANDIKA ADIB").toUpperCase(), W / 2, 165);
      ctx.fillStyle = th.text; ctx.globalAlpha = 0.65; ctx.font = "400 22px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(`${ch?.label || "BAB I"} ó ${ch?.titleId || ""}`.slice(0, 48), W / 2, 208); ctx.globalAlpha = 1;
      const raw = (qInput.value || ch?.quoteId || ch?.paragraphsId?.[0] || "Senandika Adib").replace(/^[ì"]|[î"]$/g, "").trim();
      const text = `ì${raw}î`;
      ctx.fillStyle = th.text; ctx.font = "italic 50px 'Cormorant Garamond', Georgia, serif";
      const words = text.split(/\s+/), lines = []; let ln = "";
      for (const w of words) {
        const test = ln ? `${ln} ${w}` : w;
        if (ctx.measureText(test).width > W - 210 && ln) { lines.push(ln); ln = w; } else ln = test;
      }
      if (ln) lines.push(ln);
      const vis = lines.slice(0, 9), lh = 70, sy = H / 2 - ((vis.length - 1) * lh) / 2 + 20;
      vis.forEach((l, i) => ctx.fillText(l, W / 2, sy + i * lh));
      ctx.fillStyle = th.accent; ctx.font = "600 24px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("Ditulis oleh Adib", W / 2, H - 155);
    }

    function openQuote(txt) {
      const s = typeof getActiveSeries === "function" ? getActiveSeries() : state.series[0];
      const ch = s?.chapters?.[state.currentIndex] || s?.chapters?.[0];
      if (qInput) qInput.value = (txt || ch?.quoteId || ch?.paragraphsId?.[0] || "").replace(/^[ì"]|[î"]$/g, "").trim().slice(0, 340);
      qModal?.classList.remove("hidden");
      drawPoster();
    }
    document.getElementById("luxury-quote-open-btn")?.addEventListener("click", () => openQuote());
    document.getElementById("luxury-quote-close")?.addEventListener("click", () => qModal?.classList.add("hidden"));
    qModal?.addEventListener("click", (e) => { if (e.target === qModal) qModal.classList.add("hidden"); });
    qInput?.addEventListener("input", drawPoster);
    qThemeBtn?.addEventListener("click", () => {
      tIdx = (tIdx + 1) % themes.length;
      qThemeBtn.textContent = `Tema: ${themes[tIdx].name}`;
      drawPoster();
    });
    qCopyBtn?.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(`ì${qInput.value.trim()}î ó Senandika Adib`); qCopyBtn.textContent = "Tersalin!"; setTimeout(() => (qCopyBtn.textContent = "Salin Teks"), 1600); } catch {}
    });
    document.getElementById("luxury-quote-download-btn")?.addEventListener("click", () => {
      if (!qCanvas) return;
      const a = document.createElement("a"); a.download = `kutipan-senandika-adib-${Date.now()}.png`; a.href = qCanvas.toDataURL("image/png"); a.click();
    });
    document.addEventListener("mouseup", () => {
      const sel = window.getSelection();
      const txt = sel ? sel.toString().trim() : "";
      if (txt.length >= 12 && txt.length <= 340 && selPop) {
        const r = sel.getRangeAt(0).getBoundingClientRect();
        selPop.style.left = `${Math.min(window.innerWidth - 110, Math.max(110, r.left + r.width / 2))}px`;
        selPop.style.top = `${Math.max(60, r.top)}px`;
        selPop.dataset.quote = txt;
        selPop.classList.remove("hidden");
      } else selPop?.classList.add("hidden");
    });
    selPop?.addEventListener("click", () => { const t = selPop.dataset.quote || ""; selPop.classList.add("hidden"); openQuote(t); });

    // Pencarian (Ctrl + K)
    const sModal = document.getElementById("sp-search-modal");
    const sInput = document.getElementById("sp-search-input");
    const sRes = document.getElementById("sp-search-results");
    function renderHits(q) {
      if (!sRes) return;
      const term = (q || "").trim().toLowerCase();
      const hits = [];
      (state.series || []).forEach((s, sIdx) => {
        (s.chapters || []).forEach((ch, cIdx) => {
          const hay = [s.titleId, ch.label, ch.titleId, ...(ch.paragraphsId || [])].join(" ").toLowerCase();
          if (!term || hay.includes(term)) {
            const snip = (ch.paragraphsId || []).find((p) => term && p.toLowerCase().includes(term)) || ch.paragraphsId?.[0] || "";
            hits.push({ sIdx, cIdx, sTitle: s.titleId, cLabel: ch.label, cTitle: ch.titleId, snip });
          }
        });
      });
      sRes.innerHTML = hits.slice(0, 18).map((h) => `
        <button type="button" class="sp-search-hit" data-sidx="${h.sIdx}" data-cidx="${h.cIdx}">
          <small>${escapeHTML(h.sTitle)} &bull; ${escapeHTML(h.cLabel)}</small>
          <strong>${escapeHTML(h.cTitle)}</strong>
          <p>${escapeHTML(h.snip.slice(0, 110))}...</p>
        </button>
      `).join("");
      sRes.querySelectorAll(".sp-search-hit").forEach((b) => b.addEventListener("click", () => {
        sModal?.classList.add("hidden");
        if (typeof switchSeries === "function") switchSeries(Number(b.dataset.sidx));
        setTimeout(() => { if (typeof switchChapter === "function") switchChapter(Number(b.dataset.cidx)); }, 80);
      }));
    }
    function openSearch() { sModal?.classList.remove("hidden"); if (sInput) { sInput.value = ""; renderHits(""); setTimeout(() => sInput.focus(), 40); } }
    document.getElementById("sp-search-btn")?.addEventListener("click", openSearch);
    document.getElementById("sp-search-close")?.addEventListener("click", () => sModal?.classList.add("hidden"));
    sModal?.addEventListener("click", (e) => { if (e.target === sModal) sModal.classList.add("hidden"); });
    sInput?.addEventListener("input", () => renderHits(sInput.value));
    document.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); } });

    // Penanda Bab
    const BM_KEY = "adib_saved_bookmarks_v1";
    document.getElementById("sp-bookmark-btn")?.addEventListener("click", () => {
      const s = typeof getActiveSeries === "function" ? getActiveSeries() : state.series[state.currentSeriesIndex];
      const ch = s?.chapters?.[state.currentIndex];
      if (!s || !ch) return;
      let list = [];
      try { list = JSON.parse(localStorage.getItem(BM_KEY) || "[]"); } catch {}
      const idx = list.findIndex((b) => b.seriesId === s.id && b.chapterId === ch.id);
      if (idx >= 0) list.splice(idx, 1);
      else list.unshift({ seriesId: s.id, seriesTitle: s.titleId, chapterId: ch.id, chapterLabel: ch.label, chapterTitle: ch.titleId });
      localStorage.setItem(BM_KEY, JSON.stringify(list));
      const saved = idx < 0;
      const ic = document.getElementById("sp-bookmark-icon");
      const lb = document.getElementById("sp-bookmark-label");
      if (ic) ic.textContent = saved ? "?" : "?";
      if (lb) lb.textContent = saved ? "Tersimpan" : "Tandai";
    });

    // Kunci Pilihan Judul & Cadangan Editan Anti-Refresh
    const VAULT_KEY = "adib_series_vault_v1";
    const LAST_SID = "adib_last_series_id";
    const LAST_CID = "adib_last_chapter_id";
    function saveVault() {
      try {
        if (Array.isArray(state.series) && state.series.length > 0) localStorage.setItem(VAULT_KEY, JSON.stringify(state.series));
        const s = typeof getActiveSeries === "function" ? getActiveSeries() : state.series[state.currentSeriesIndex];
        if (s?.id) {
          localStorage.setItem(LAST_SID, s.id);
          const ch = s.chapters?.[state.currentIndex];
          if (ch?.id) localStorage.setItem(LAST_CID, ch.id);
        }
      } catch {}
    }
    document.addEventListener("click", (e) => {
      const sBtn = e.target.closest(".series-pill-card");
      if (sBtn) {
        const s = state.series[Number(sBtn.dataset.sidx)];
        if (s?.id) { localStorage.setItem(LAST_SID, s.id); if (s.chapters?.[0]?.id) localStorage.setItem(LAST_CID, s.chapters[0].id); }
      }
      if (e.target.closest(".drawer-chapter-item")) setTimeout(saveVault, 60);
    });
    ["series-composer-form", "chapter-composer-form"].forEach((fid) => {
      document.getElementById(fid)?.addEventListener("submit", () => {
        setTimeout(() => {
          saveVault();
          if (state.series?.length) fetch("/api/sync-snapshot", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ series: state.series }) }).catch(() => {});
        }, 700);
      });
    });
    (async () => {
      let t = 0;
      while ((!state.series || state.series.length === 0) && t < 30) { await new Promise((r) => setTimeout(r, 120)); t++; }
      if (!state.series?.length) return;
      try {
        const v = JSON.parse(localStorage.getItem(VAULT_KEY) || "null");
        if (Array.isArray(v) && v.length > 0) {
          const byId = new Map(state.series.map((s) => [s.id, s]));
          v.forEach((vs) => { if (vs?.id) byId.set(vs.id, vs); });
          state.series = Array.from(byId.values());
        }
      } catch {}
      const sid = localStorage.getItem(LAST_SID);
      const cid = localStorage.getItem(LAST_CID);
      if (sid) {
        const sIdx = state.series.findIndex((s) => s.id === sid);
        if (sIdx >= 0) {
          state.currentSeriesIndex = sIdx;
          const cIdx = (state.series[sIdx].chapters || []).findIndex((c) => c.id === cid);
          if (cIdx >= 0) state.currentIndex = cIdx;
        }
      }
      if (typeof renderSeriesSelector === "function") renderSeriesSelector();
      if (typeof renderDrawerList === "function") renderDrawerList();
      if (typeof renderActiveChapter === "function") renderActiveChapter();
      saveVault();
    })();
  }
  initPullupSanctuary();
  // PULLUP-SANCTUARY-JS-END

    // PULLUP-CLICK-FIX-JS-START
  (function fixPullupInteraction() {
    if (Array.isArray(BGM_TRACKS)) {
      const defaultCues = [
        [
          { t: 0, badge: "? INTRO", lyric: "Alunan pembuka mengalir pelan...", meaning: "Menarik napas sejenak sebelum kata-kata pertama diucapkan." },
          { t: 14, badge: "? BAIT 1", lyric: "Di antara sunyi dan ingatan yang tinggal...", meaning: "Ada perasaan yang tidak perlu tergesa-gesa dijelaskan, cukup dirasakan pelan-pelan." },
          { t: 38, badge: "? BAIT 2", lyric: "Langkah kecil yang belajar menerima keadaan...", meaning: "Kedewasaan sering lahir dari hal-hal sederhana yang diam-diam kita ikhlaskan." },
          { t: 68, badge: "? REFF", lyric: "Meski jarak dan waktu terus berjalan...", meaning: "Apa yang tulus selalu menemukan ruang pulangnya sendiri di dalam hati." },
          { t: 105, badge: "? JEDA", lyric: "Nada-nada lembut menemani halaman berikutnya...", meaning: "Biarkan setiap kalimat dalam cerita ini meresap tanpa beban." },
          { t: 140, badge: "? AKHIR", lyric: "Perlahan mereda, menyisakan hangat yang tenang...", meaning: "Cerita boleh berlanjut, namun rasa hangatnya tetap tinggal." }
        ],
        [
          { t: 0, badge: "? INTRO", lyric: "Petikan nada hangat memulai suasana...", meaning: "Membuka ruang tenang untuk menyimak baris demi baris cerita." },
          { t: 12, badge: "? BAIT 1", lyric: "Semua hal rumit terasa lebih ringan saat bersamamu...", meaning: "Kehadiran seseorang yang tepat mampu menenangkan riuh di kepala." },
          { t: 35, badge: "? REFF", lyric: "Di antara banyak pilihan, pulang selalu mengarah padamu...", meaning: "Bukan tentang tempat yang mewah, melainkan rasa aman saat diterima apa adanya." },
          { t: 72, badge: "? BAIT 2", lyric: "Kita tumbuh lewat tawa kecil dan percakapan larut malam...", meaning: "Kenangan paling berharga justru dibangun dari momen-momen yang tidak direncanakan." },
          { t: 115, badge: "? AKHIR", lyric: "Alunan menutup bait dengan senyum yang tenang...", meaning: "Menyimpan rasa syukur atas perjalanan yang sudah sampai di titik ini." }
        ]
      ];
      BGM_TRACKS.forEach((tr, idx) => {
        if (!Array.isArray(tr.cues) || tr.cues.length === 0) {
          tr.cues = defaultCues[idx % defaultCues.length];
        }
      });
    }

    const dock = document.getElementById("adib-pullup-dock");
    const pill = document.getElementById("adib-pullup-pill");
    const arrowBtn = document.getElementById("adib-pullup-toggle");
    if (!dock || !pill) return;

    function togglePullup(forceState) {
      const next = typeof forceState === "boolean" ? forceState : !dock.classList.contains("expanded");
      dock.classList.toggle("expanded", next);
      pill.setAttribute("aria-expanded", String(next));
    }

    // Pastikan klik pada pil atau panah selalu merespons
    pill.onclick = function (e) {
      e.stopPropagation();
      togglePullup();
    };
    if (arrowBtn) {
      arrowBtn.onclick = function (e) {
        e.stopPropagation();
        togglePullup();
      };
    }

    // Dukungan tarik (drag/swipe) ke atas & bawah memakai mouse maupun sentuhan
    let startY = null;
    pill.addEventListener("pointerdown", (e) => {
      startY = e.clientY;
    });
    pill.addEventListener("pointerup", (e) => {
      if (startY === null) return;
      const diff = startY - e.clientY;
      startY = null;
      if (diff > 18) togglePullup(true);
      else if (diff < -18) togglePullup(false);
    });
  })();
  // PULLUP-CLICK-FIX-JS-END

    // NOVEL-LITERARY-SUITE-JS-START
  (function initNovelLiterarySuite() {
    // A. Suasana Kertas Novel (Malam -> Hangat Sepia -> Obsidian)
    const themeBtn = document.getElementById("novel-theme-btn");
    const themeLabel = document.getElementById("novel-theme-label");
    const paperModes = [
      { cls: "", label: "Kertas: Malam" },
      { cls: "novel-paper-warm", label: "Kertas: Sepia" },
      { cls: "novel-paper-obsidian", label: "Kertas: Obsidian" },
    ];
    let pIdx = Number(localStorage.getItem("adib_novel_paper_idx") || "0") % paperModes.length;

    function applyPaperMode() {
      document.body.classList.remove("novel-paper-warm", "novel-paper-obsidian");
      if (paperModes[pIdx].cls) document.body.classList.add(paperModes[pIdx].cls);
      if (themeLabel) themeLabel.textContent = paperModes[pIdx].label;
      themeBtn?.classList.toggle("active", pIdx !== 0);
    }
    applyPaperMode();

    themeBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      pIdx = (pIdx + 1) % paperModes.length;
      localStorage.setItem("adib_novel_paper_idx", String(pIdx));
      applyPaperMode();
    });

    // B. Penghitung Persentase & Sisa Menit Baca Real-Time
    const etaEl = document.getElementById("novel-read-eta");
    function updateReadingEta() {
      if (!etaEl) return;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docH) * 100))) : 0;
      const s = typeof getActiveSeries === "function" ? getActiveSeries() : state.series[state.currentSeriesIndex];
      const ch = s?.chapters?.[state.currentIndex];
      const words = (ch?.paragraphsId || []).join(" ").split(/\s+/).filter(Boolean).length;
      const totalMin = Math.max(2, Math.ceil(words / 145));
      const remMin = Math.max(0, Math.ceil(totalMin * (1 - pct / 100)));
      etaEl.textContent = pct >= 98 ? "Selesai dibaca" : `${pct}% ï sisa ~${remMin} mnt`;
    }
    window.addEventListener("scroll", updateReadingEta, { passive: true });
    setTimeout(updateReadingEta, 500);

    // C. Stabilo Catatan Pinggir Pembaca (Tersimpan Permanen per Bab)
    const HL_STORAGE_KEY = "adib_novel_highlights_v1";
    const hlPop = document.getElementById("novel-highlight-pop");

    function getHighlightsMap() {
      try { return JSON.parse(localStorage.getItem(HL_STORAGE_KEY) || "{}"); } catch { return {}; }
    }
    function saveHighlightsMap(map) {
      localStorage.setItem(HL_STORAGE_KEY, JSON.stringify(map));
    }
    function getCurrentChapterKey() {
      const s = typeof getActiveSeries === "function" ? getActiveSeries() : state.series[state.currentSeriesIndex];
      const ch = s?.chapters?.[state.currentIndex];
      return ch?.id || "";
    }

    function applySavedHighlightsToStage() {
      const cid = getCurrentChapterKey();
      const stage = document.getElementById("chapter-stage");
      if (!cid || !stage) return;
      const list = getHighlightsMap()[cid] || [];
      if (!list.length) return;

      stage.querySelectorAll("p.prose").forEach((p) => {
        let html = p.innerHTML;
        list.forEach((phrase) => {
          if (!phrase || html.includes(`data-hl="${phrase.replace(/"/g, "&quot;")}"`)) return;
          const idx = html.indexOf(phrase);
          if (idx !== -1) {
            const safeAttr = phrase.replace(/"/g, "&quot;");
            html = html.slice(0, idx) + `<mark class="novel-user-hl" data-hl="${safeAttr}" title="Klik untuk hapus tanda">${phrase}</mark>` + html.slice(idx + phrase.length);
          }
        });
        p.innerHTML = html;
      });
    }

    // Pantau perubahan bab di panggung cerita agar stabilo otomatis muncul kembali
    const stageNode = document.getElementById("chapter-stage");
    if (stageNode && window.MutationObserver) {
      const obs = new MutationObserver(() => {
        applySavedHighlightsToStage();
        updateReadingEta();
      });
      obs.observe(stageNode, { childList: true });
    }

    document.addEventListener("mouseup", () => {
      const sel = window.getSelection();
      const txt = sel ? sel.toString().trim() : "";
      const anchorEl = sel?.anchorNode?.parentElement;
      if (txt.length >= 6 && txt.length <= 220 && anchorEl?.closest("#chapter-stage .prose") && hlPop) {
        const r = sel.getRangeAt(0).getBoundingClientRect();
        hlPop.style.left = `${Math.min(window.innerWidth - 100, Math.max(100, r.left + r.width / 2))}px`;
        hlPop.style.top = `${Math.max(55, r.top)}px`;
        hlPop.dataset.phrase = txt;
        hlPop.classList.remove("hidden");
      } else {
        hlPop?.classList.add("hidden");
      }
    });

    hlPop?.addEventListener("click", (e) => {
      e.stopPropagation();
      const phrase = hlPop.dataset.phrase || "";
      const cid = getCurrentChapterKey();
      if (phrase && cid) {
        const map = getHighlightsMap();
        map[cid] = map[cid] || [];
        if (!map[cid].includes(phrase)) map[cid].push(phrase);
        saveHighlightsMap(map);
        applySavedHighlightsToStage();
      }
      hlPop.classList.add("hidden");
      window.getSelection()?.removeAllRanges();
    });

    // Klik stabilo yang sudah ada untuk menghapusnya
    document.addEventListener("click", (e) => {
      const mark = e.target.closest("mark.novel-user-hl");
      if (!mark) return;
      const phrase = mark.dataset.hl;
      const cid = getCurrentChapterKey();
      if (phrase && cid) {
        const map = getHighlightsMap();
        map[cid] = (map[cid] || []).filter((item) => item !== phrase);
        saveHighlightsMap(map);
        mark.replaceWith(document.createTextNode(mark.textContent || ""));
      }
    });

    // D. Pintasan Keyboard Panah Kiri / Kanan untuk Pindah Bab
    document.addEventListener("keydown", (e) => {
      const tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "ArrowRight") {
        const chs = typeof getActiveChapters === "function" ? getActiveChapters() : [];
        if (state.currentIndex < chs.length - 1 && typeof switchChapter === "function") {
          switchChapter(state.currentIndex + 1);
        }
      } else if (e.key === "ArrowLeft") {
        if (state.currentIndex > 0 && typeof switchChapter === "function") {
          switchChapter(state.currentIndex - 1);
        }
      }
    });
  })();
  // NOVEL-LITERARY-SUITE-JS-END

    // ZEN-FOCUS-CLEAN-JS-START
  (function setupZenFocusClean() {
    const dock = document.getElementById("adib-pullup-dock");
    const pill = document.getElementById("adib-pullup-pill");
    if (!dock) return;

    let focusBtn = document.getElementById("sp-zen-focus-btn");
    const toolsGrid = document.querySelector(".pullup-tools-grid");
    if (!focusBtn && toolsGrid) {
      focusBtn = document.createElement("button");
      focusBtn.type = "button";
      focusBtn.id = "sp-zen-focus-btn";
      focusBtn.className = "pullup-tool-chip";
      focusBtn.innerHTML = '<span>&#9673;</span><span id="sp-zen-focus-label">Mode Fokus</span>';
      toolsGrid.prepend(focusBtn);
    }

    let exitPill = document.getElementById("zen-exit-pill");
    if (!exitPill) {
      exitPill = document.createElement("button");
      exitPill.type = "button";
      exitPill.id = "zen-exit-pill";
      exitPill.className = "zen-exit-pill";
      exitPill.innerHTML = '<span>&#9650;</span><span>Tampilkan Bilah</span>';
      document.body.appendChild(exitPill);
    }

    function setZen(on) {
      document.body.classList.toggle("zen-focus-mode", on);
      const lbl = document.getElementById("sp-zen-focus-label");
      if (lbl) lbl.textContent = on ? "Fokus: Aktif" : "Mode Fokus";
      focusBtn?.classList.toggle("active", on);
      if (on) {
        dock.classList.remove("expanded");
        pill?.setAttribute("aria-expanded", "false");
      }
    }

    // Delegasi klik agar tombol Mode Fokus selalu merespons meskipun DOM diperbarui
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("#sp-zen-focus-btn");
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        setZen(!document.body.classList.contains("zen-focus-mode"));
        return;
      }
      if (e.target.closest("#zen-exit-pill")) {
        e.preventDefault();
        e.stopPropagation();
        setZen(false);
      }
    }, true);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("zen-focus-mode")) {
        setZen(false);
      }
    });
  })();
  // ZEN-FOCUS-CLEAN-JS-END

  initAnthology();
});
