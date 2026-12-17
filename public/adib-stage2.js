(function () {
  "use strict";

  var CLEAN_NOTE = "Progres baca tersimpan otomatis di perangkat ini.";

  function norm(s) {
    return String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function cleanTechnicalNotes(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll("p, div, span, footer, small");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length > 4) continue;
      var txt = norm(el.textContent);
      if (txt.indexOf("adib_stage1_chapters") >= 0 && txt.indexOf("adib-stage1.js") >= 0) {
        el.textContent = CLEAN_NOTE;
      }
    }
  }

  function scoreCard(txt) {
    if (txt.indexOf("sedang dibaca") >= 0) return 200;
    if (txt.indexOf("sudah dibaca") >= 0) return 150;
    var pm = txt.match(/(\d+)\s*%/);
    if (pm) return parseInt(pm[1], 10);
    return 0;
  }

  function dedupeChapterCards() {
    var all = document.querySelectorAll("div, section, article, aside");
    var modal = null;
    for (var i = 0; i < all.length; i++) {
      var t = norm(all[i].textContent);
      if (t.indexOf("rak & peta bab") >= 0 && all[i].textContent.length < 4000) {
        modal = all[i];
      }
    }
    if (!modal) return;

    cleanTechnicalNotes(modal);

    var candidates = modal.querySelectorAll("button, a, div");
    var groups = {};
    var order = [];

    for (var j = 0; j < candidates.length; j++) {
      var card = candidates[j];
      if (card.dataset && card.dataset.adibDeduped === "1") continue;
      var rawText = card.textContent || "";
      if (rawText.length < 15 || rawText.length > 260) continue;
      var nt = norm(rawText);
      var babMatch = nt.match(/bab\s*(\d+[a-z]?)/i);
      if (!babMatch) continue;
      if (nt.indexOf("mnt") < 0 && nt.indexOf("%") < 0 && nt.indexOf("dibaca") < 0) continue;

      // Pastikan bukan wrapper luar yang membungkus banyak kartu
      var innerBabCount = (nt.match(/bab\s*\d+/gi) || []).length;
      if (innerBabCount !== 1) continue;

      var titleEl = card.querySelector("h2, h3, h4, strong, [class*='title']");
      var titleText = titleEl ? norm(titleEl.textContent) : "";
      if (!titleText) continue;

      var key = "bab:" + babMatch[1] + "|title:" + titleText;
      if (!groups[key]) {
        groups[key] = [];
        order.push(key);
      }
      groups[key].push(card);
    }

    for (var k = 0; k < order.length; k++) {
      var list = groups[order[k]];
      if (list.length < 2) continue;

      // Hanya deduplikasi elemen selevel (bukan parent/child)
      var topLevel = list.filter(function (el) {
        return !list.some(function (other) { return other !== el && other.contains(el); });
      });
      if (topLevel.length < 2) continue;

      var best = topLevel[0];
      var bestScore = scoreCard(norm(best.textContent));
      for (var m = 1; m < topLevel.length; m++) {
        var sc = scoreCard(norm(topLevel[m].textContent));
        if (sc > bestScore) {
          best = topLevel[m];
          bestScore = sc;
        }
      }
      for (var n = 0; n < topLevel.length; n++) {
        if (topLevel[n] !== best) {
          topLevel[n].style.display = "none";
          topLevel[n].dataset.adibDeduped = "1";
        }
      }
    }
  }

  function runPolish() {
    cleanTechnicalNotes(document);
    dedupeChapterCards();
    var oldBtn = document.getElementById("adib-stage2-admin-btn");
    if (oldBtn) oldBtn.remove();
  }

  var scheduled = false;
  function schedulePolish() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      runPolish();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      runPolish();
      if (window.MutationObserver && document.body) {
        new MutationObserver(schedulePolish).observe(document.body, { childList: true, subtree: true });
      }
    });
  } else {
    runPolish();
    if (window.MutationObserver && document.body) {
      new MutationObserver(schedulePolish).observe(document.body, { childList: true, subtree: true });
    }
  }
})();