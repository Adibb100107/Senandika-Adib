/* =========================================================
   SENANDIKA ADIB — CINEMATIC LITERARY ADDON (UNIFIED & SLIDE)
   ========================================================= */
(function () {
  if (window.__SA_CINEMA_LOADED__) return;
  window.__SA_CINEMA_LOADED__ = true;

  let legacyMusicBtnRef = null;
  let legacySwitchBtnRef = null;
  let detectedLegacyUrls = [];

  /* Tangkap URL audio jika script lama membuat new Audio(...) */
  const NativeAudio = window.Audio;
  window.Audio = function (src) {
    if (src && typeof src === "string" && !detectedLegacyUrls.includes(src)) {
      detectedLegacyUrls.push(src);
    }
    return new NativeAudio(src);
  };
  window.Audio.prototype = NativeAudio.prototype;

  /* ---------------------------------------------------------
     1. SEMBUNYIKAN PEMUTAR LAGU LAMA DI DOCK BAWAH
     --------------------------------------------------------- */
  function hideLegacyDockMusic() {
    document.querySelectorAll("button").forEach((btn) => {
      if (btn.closest("#sa-music-addon") || btn.id === "sa-restore-arrow") {
        return;
      }
      const txt = (btn.textContent || "").trim();
      const id = (btn.id || "").toLowerCase();

      const isLegacyMusicBtn =
        /lany|lana|beranjak|musik|music|bgm/i.test(txt) ||
        /^•\s/.test(txt) ||
        id.includes("music") ||
        id.includes("bgm");

      if (isLegacyMusicBtn) {
        legacyMusicBtnRef = btn;
        btn.style.setProperty("display", "none", "important");

        const nextEl = btn.nextElementSibling;
        if (
          nextEl &&
          nextEl.tagName === "BUTTON" &&
          !nextEl.closest("#sa-music-addon")
        ) {
          const nextTxt = (nextEl.textContent || "").trim();
          const nextId = (nextEl.id || "").toLowerCase();
          if (
            nextTxt === "⇄" ||
            nextTxt === "⏭" ||
            nextId.includes("music") ||
            nextId.includes("next") ||
            nextId.includes("track")
          ) {
            legacySwitchBtnRef = nextEl;
            nextEl.style.setProperty("display", "none", "important");
          }
        }
      }
    });
  }

  /* ---------------------------------------------------------
     2. DAFTAR LAGU & ARTI PUITIS (NADIN AMIZAH + LANY + LANA)
     --------------------------------------------------------- */
  const TRACKS = [
    {
      title: "Beranjak Dewasa",
      artist: "Nadin Amizah",
      src: "/audio/beranjak-dewasa.mp3",
      whispers: [
        "“Pada akhirnya semua akan beranjak dewasa, belajar memeluk sepi dengan tenang...”",
        "“Tidak apa-apa merasa rapuh di tengah hari yang tampak baik-baik saja.”",
        "“Terkadang yang kita butuhkan bukan nasihat panjang, melainkan seseorang yang mau mendengar.”",
        "“Tarik napas pelan—setiap langkah kecilmu tetap berarti.”",
      ],
    },
    {
      title: "you!",
      artist: "LANY",
      src: "/audio/you-lany.mp3",
      useLegacyFallback: true,
      whispers: [
        "“Kau adalah matahari bagi bumiku—satu-satunya alasan semuanya tetap berputar dengan hangat.”",
        "“Di antara riuh dunia yang terus berubah, memilikimu terasa seperti pulang ke tempat paling aman.”",
        "“Tanpa kehadiranmu, bahkan tempat paling indah pun terasa ada yang kurang.”",
        "“Beberapa nama tidak perlu diucapkan keras-keras untuk selalu dijaga dalam doa.”",
      ],
    },
    {
      title: "Young and Beautiful",
      artist: "Lana Del Rey",
      src: "/audio/lana-del-rey.mp3",
      whispers: [
        "“Akankah kau tetap mencintaiku saat masa muda dan gemerlap ini perlahan memudar?”",
        "“Ketulusan sejati tidak pernah meminta tepuk tangan untuk tetap tinggal.”",
        "“Malam selalu punya cara paling jujur untuk menjaga nama-nama dalam doa.”",
      ],
    },
  ];

  let currentTrackIdx = 0;
  let whisperTimer = null;
  let whisperIdx = 0;
  let playingViaLegacy = false;

  const customAudio = new NativeAudio();
  customAudio.loop = true;
  customAudio.volume = 0.65;

  function syncLegacyAudioSources() {
    document.querySelectorAll("audio").forEach((el) => {
      if (el === customAudio) return;
      const src =
        el.getAttribute("src") ||
        el.currentSrc ||
        el.querySelector("source")?.getAttribute("src") ||
        "";
      if (src && !detectedLegacyUrls.includes(src)) {
        detectedLegacyUrls.push(src);
      }
    });

    for (const url of detectedLegacyUrls) {
      if (/lana|young/i.test(url)) {
        TRACKS[2].src = url;
      } else if (!/beranjak/i.test(url)) {
        TRACKS[1].src = url;
      }
    }
  }

  function stopLegacyPlayback() {
    document.querySelectorAll("audio").forEach((el) => {
      if (el !== customAudio && !el.paused) {
        try {
          el.pause();
        } catch {}
      }
    });
    if (playingViaLegacy && legacyMusicBtnRef) {
      try {
        legacyMusicBtnRef.click();
      } catch {}
    }
    playingViaLegacy = false;
  }

  function initMusicAddon() {
    const bar = document.createElement("div");
    bar.id = "sa-music-addon";
    bar.innerHTML = `
      <div class="sa-eq-bars" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
      </div>
      <button type="button" class="sa-track-btn" id="sa-play-toggle" title="Putar / Jeda Lagu">
        <span id="sa-play-icon">▶</span>
        <span id="sa-track-title">Beranjak Dewasa</span>
        <span class="sa-track-sub" id="sa-track-artist">— Nadin Amizah</span>
      </button>
      <button type="button" class="sa-switch-track" id="sa-next-track" title="Ganti Lagu">
        ⇄ Ganti
      </button>
      <button type="button" class="sa-arrow-btn" id="sa-collapse-arrow" title="Turunkan Bilah (Mode Baca)">
        ▾
      </button>
    `;
    document.body.appendChild(bar);

    const restoreBtn = document.createElement("button");
    restoreBtn.id = "sa-restore-arrow";
    restoreBtn.type = "button";
    restoreBtn.title = "Naikkan Bilah";
    restoreBtn.textContent = "▴";
    document.body.appendChild(restoreBtn);

    const whisperEl = document.createElement("div");
    whisperEl.id = "sa-lyric-whisper";
    document.body.appendChild(whisperEl);

    const playBtn = document.getElementById("sa-play-toggle");
    const nextBtn = document.getElementById("sa-next-track");
    const collapseBtn = document.getElementById("sa-collapse-arrow");
    const playIcon = document.getElementById("sa-play-icon");
    const titleEl = document.getElementById("sa-track-title");
    const artistEl = document.getElementById("sa-track-artist");

    function updatePlayingState(isPlaying) {
      bar.classList.toggle("is-playing", isPlaying);
      playIcon.textContent = isPlaying ? "❚❚" : "▶";
      clearInterval(whisperTimer);

      if (isPlaying) {
        const showNextWhisper = () => {
          const list = TRACKS[currentTrackIdx].whispers;
          whisperEl.classList.remove("visible");
          setTimeout(() => {
            whisperEl.textContent = list[whisperIdx % list.length];
            whisperEl.classList.add("visible");
            whisperIdx++;
          }, 350);
        };
        showNextWhisper();
        whisperTimer = setInterval(showNextWhisper, 7000);
      } else {
        whisperEl.classList.remove("visible");
      }
    }

    function playCurrentTrack() {
      syncLegacyAudioSources();
      stopLegacyPlayback();

      const track = TRACKS[currentTrackIdx];
      customAudio.src = track.src;

      customAudio
        .play()
        .then(() => {
          playingViaLegacy = false;
          updatePlayingState(true);
        })
        .catch(() => {
          // Jika audio bawaan LANY memakai generator musik lama, aktifkan lewat tombol tersembunyi
          if (track.useLegacyFallback && legacyMusicBtnRef) {
            legacyMusicBtnRef.click();
            playingViaLegacy = true;
            updatePlayingState(true);
          } else {
            whisperEl.textContent = `Taruh file MP3 "${track.title}" di ${track.src} untuk memutar lagu.`;
            whisperEl.classList.add("visible");
            updatePlayingState(false);
          }
        });
    }

    function loadTrack(idx, autoPlay = false) {
      currentTrackIdx = (idx + TRACKS.length) % TRACKS.length;
      const track = TRACKS[currentTrackIdx];
      titleEl.textContent = track.title;
      artistEl.textContent = `— ${track.artist}`;
      whisperIdx = 0;

      if (autoPlay) {
        playCurrentTrack();
      } else {
        customAudio.pause();
        stopLegacyPlayback();
        updatePlayingState(false);
      }
    }

    playBtn.addEventListener("click", () => {
      const isCurrentlyPlaying = bar.classList.contains("is-playing");
      if (!isCurrentlyPlaying) {
        playCurrentTrack();
      } else {
        customAudio.pause();
        stopLegacyPlayback();
        updatePlayingState(false);
      }
    });

    nextBtn.addEventListener("click", () => {
      const wasPlaying = bar.classList.contains("is-playing");
      loadTrack(currentTrackIdx + 1, wasPlaying);
    });

    /* Tombol Panah Naik-Turun */
    const setCollapsed = (collapsed) => {
      document.body.classList.toggle("sa-dock-collapsed", collapsed);
    };

    collapseBtn.addEventListener("click", () => setCollapsed(true));
    restoreBtn.addEventListener("click", () => setCollapsed(false));

    loadTrack(0, false);
  }

  /* ---------------------------------------------------------
     3. GARIS PROGRES BACAAN DI PALING ATAS
     --------------------------------------------------------- */
  function initReadingProgress() {
    const progressBar = document.createElement("div");
    progressBar.id = "sa-reading-progress";
    document.body.appendChild(progressBar);

    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  /* ---------------------------------------------------------
     4. KANVAS KUNANG-KUNANG & BINTANG JATUH INTERAKTIF
     --------------------------------------------------------- */
  function initStarlightCanvas() {
    const canvas = document.createElement("canvas");
    canvas.id = "sa-starlight-canvas";
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let mouse = { x: w / 2, y: h / 2 };

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true },
    );

    const fireflies = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -Math.random() * 0.35 - 0.1,
      phase: Math.random() * Math.PI * 2,
    }));

    let shootingStar = null;

    function spawnShootingStar() {
      shootingStar = {
        x: Math.random() * w * 0.8,
        y: Math.random() * h * 0.35,
        len: 110 + Math.random() * 70,
        speed: 11 + Math.random() * 5,
        alpha: 1,
      };
    }

    setInterval(() => {
      if (!shootingStar && Math.random() > 0.35) spawnShootingStar();
    }, 6500);

    function animate() {
      ctx.clearRect(0, 0, w, h);

      for (const f of fireflies) {
        f.phase += 0.025;
        f.x += f.vx + (mouse.x - w / 2) * 0.00015;
        f.y += f.vy;

        if (f.y < -10) f.y = h + 10;
        if (f.x < -10) f.x = w + 10;
        if (f.x > w + 10) f.x = -10;

        const glow = 0.35 + Math.sin(f.phase) * 0.45;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(249, 226, 175, ${Math.max(0.08, glow)})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#f9e2af";
        ctx.fill();
      }

      if (shootingStar) {
        const s = shootingStar;
        const grad = ctx.createLinearGradient(
          s.x,
          s.y,
          s.x - s.len,
          s.y - s.len * 0.45,
        );
        grad.addColorStop(0, `rgba(249, 226, 175, ${s.alpha})`);
        grad.addColorStop(1, "rgba(249, 226, 175, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len, s.y - s.len * 0.45);
        ctx.stroke();

        s.x += s.speed;
        s.y += s.speed * 0.45;
        s.alpha -= 0.022;
        if (s.alpha <= 0) shootingStar = null;
      }

      requestAnimationFrame(animate);
    }

    animate();
  }

  /* ---------------------------------------------------------
     5. KARTU KUTIPAN SIAP UNDUH (CANVAS PNG GENERATOR)
     --------------------------------------------------------- */
  function downloadQuoteImage(quoteText) {
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1350;
    const ctx = c.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
    bg.addColorStop(0, "#080c18");
    bg.addColorStop(0.5, "#111830");
    bg.addColorStop(1, "#090d1a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1350);

    for (let i = 0; i < 85; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * 1080,
        Math.random() * 1350,
        Math.random() * 2.2 + 0.5,
        0,
        Math.PI * 2,
      );
      ctx.fillStyle = `rgba(249, 226, 175, ${Math.random() * 0.6 + 0.15})`;
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(249, 226, 175, 0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(72, 72, 936, 1206);

    ctx.fillStyle = "#f9e2af";
    ctx.font = "600 26px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("SENANDIKA ADIB • ANTOLOGI SASTRA", 540, 175);

    ctx.fillStyle = "#f8f5ec";
    ctx.font = "italic 44px Georgia, serif";
    const words = quoteText.replace(/\s+/g, " ").trim().split(" ");
    const lines = [];
    let currentLine = "";

    for (const word of words) {
      const test = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(test).width > 800) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = test;
      }
    }
    if (currentLine) lines.push(currentLine);

    const lineHeight = 68;
    const startY = 675 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((line, idx) => {
      ctx.fillText(line, 540, startY + idx * lineHeight);
    });

    ctx.fillStyle = "rgba(249, 226, 175, 0.78)";
    ctx.font = "400 24px Georgia, serif";
    ctx.fillText("Ditulis dengan sepenuh hati oleh Adib", 540, 1185);

    const link = document.createElement("a");
    link.download = `kutipan-senandika-adib-${Date.now()}.png`;
    link.href = c.toDataURL("image/png");
    link.click();
  }

  /* ---------------------------------------------------------
     6. PEMANTAU OTOMATIS PARAGRAF, KUTIPAN & DOCK LAMA
     --------------------------------------------------------- */
  function enhanceDynamicContent() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sa-in-view");
          }
        });
      },
      { threshold: 0.08 },
    );

    const scanElements = () => {
      hideLegacyDockMusic();

      document
        .querySelectorAll(
          "main p, article p, blockquote, .chapter-card, .closing-box",
        )
        .forEach((el) => {
          if (!el.classList.contains("sa-silk-item")) {
            el.classList.add("sa-silk-item");
            observer.observe(el);
          }
        });

      document.querySelectorAll("blockquote").forEach((bq) => {
        if (bq.dataset.saEnhanced) return;
        bq.dataset.saEnhanced = "1";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sa-quote-share-btn";
        btn.innerHTML = "✦ Simpan Kartu Kutipan";
        btn.addEventListener("click", () => {
          const cleanQuote = bq.innerText
            .replace("✦ Simpan Kartu Kutipan", "")
            .trim();
          downloadQuoteImage(cleanQuote);
        });
        bq.appendChild(document.createElement("br"));
        bq.appendChild(btn);
      });
    };

    scanElements();
    const mut = new MutationObserver(scanElements);
    mut.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------------------------------------------------------
     7. FESTIVAL LENTERA TERBANG SAAT LIKE / PELITA DIKLIK
     --------------------------------------------------------- */
  function releaseLanterns(count = 7) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const l = document.createElement("div");
        l.className = "sa-floating-lantern";
        l.style.left = `${15 + Math.random() * 70}vw`;
        l.style.setProperty("--dur", `${3.5 + Math.random() * 2}s`);
        l.style.setProperty("--drift", `${(Math.random() - 0.5) * 140}px`);
        document.body.appendChild(l);
        setTimeout(() => l.remove(), 5800);
      }, i * 160);
    }
  }

  function initLanternBurst() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const txt = (btn.innerText || "").toLowerCase();
      if (txt.includes("♥") || txt.includes("pelita") || txt.includes("suka")) {
        releaseLanterns(8);
      }
    });
  }

  /* ---------------------------------------------------------
     INISIALISASI SEMUA FITUR ADDON
     --------------------------------------------------------- */
  window.addEventListener("DOMContentLoaded", () => {
    initStarlightCanvas();
    initReadingProgress();
    initMusicAddon();
    enhanceDynamicContent();
    initLanternBurst();
    setTimeout(() => {
      hideLegacyDockMusic();
      syncLegacyAudioSources();
    }, 250);
  });
})();
