(function () {
  "use strict";

  // Snapshot read-only daftar bab dari adib-stage1.js agar terbaca di admin.html
  try {
    if (typeof ADIB_STAGE1_CHAPTERS !== "undefined" && Array.isArray(ADIB_STAGE1_CHAPTERS)) {
      localStorage.setItem("senandika_adib_stage1_snapshot_v1", JSON.stringify(ADIB_STAGE1_CHAPTERS));
    }
  } catch (_) {}

  function checkAdminHash() {
    if (location.hash && location.hash.indexOf("#/admin") === 0) {
      window.location.href = "./admin.html";
    }
  }
  window.addEventListener("hashchange", checkAdminHash);
  checkAdminHash();

  function mountAdminButton() {
    if (document.getElementById("adib-stage2-admin-btn")) return;
    var btn = document.createElement("a");
    btn.id = "adib-stage2-admin-btn";
    btn.href = "./admin.html";
    btn.textContent = "Studio Admin";
    btn.setAttribute("title", "Buka Author Studio (/admin) — Tahap 2");
    btn.style.cssText = [
      "position:fixed",
      "left:16px",
      "bottom:16px",
      "z-index:900",
      "padding:8px 14px",
      "border-radius:999px",
      "background:rgba(20,27,46,0.92)",
      "color:#e2e8f0",
      "border:1px solid rgba(167,139,250,0.45)",
      "font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif",
      "font-size:12px",
      "font-weight:600",
      "letter-spacing:0.02em",
      "text-decoration:none",
      "box-shadow:0 8px 24px rgba(0,0,0,0.45)",
      "backdrop-filter:blur(8px)",
      "transition:border-color .15s,background .15s"
    ].join(";");
    btn.addEventListener("mouseenter", function () {
      btn.style.background = "rgba(46,56,88,0.96)";
      btn.style.borderColor = "rgba(167,139,250,0.9)";
    });
    btn.addEventListener("mouseleave", function () {
      btn.style.background = "rgba(20,27,46,0.92)";
      btn.style.borderColor = "rgba(167,139,250,0.45)";
    });
    document.body.appendChild(btn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAdminButton);
  } else {
    mountAdminButton();
  }
})();