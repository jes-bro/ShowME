// ShowME project page (v3). Builds the feedback example cards (main page: window.HIGHLIGHTS, results page:
// window.EXAMPLES), layers the moving figures onto the method figure, runs the task filter, and plays
// looping clips only while they are on screen.

(function () {
  "use strict";

  // Escape text before it goes into HTML.
  function esc(s) {
    return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  // Bold the highlighted phrases of a feedback sentence: one pass, longest phrase first, whole words only.
  function boldPhrases(text, phrases) {
    var uniq = Array.from(new Set(phrases)).sort(function (a, b) { return b.length - a.length; });
    if (!uniq.length) { return esc(text); }
    var pattern = uniq.map(function (p) { return p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|");
    var re = new RegExp("\\b(" + pattern + ")\\b", "g");
    var out = "", last = 0, m;
    while ((m = re.exec(text)) !== null) {
      out += esc(text.slice(last, m.index)) + "<strong>" + esc(m[0]) + "</strong>";
      last = m.index + m[0].length;
    }
    return out + esc(text.slice(last));
  }

  // ---- example cards: a grid element names its data with data-source="HIGHLIGHTS" or "EXAMPLES" ----
  document.querySelectorAll(".grid[data-source]").forEach(function (grid) {
    (window[grid.dataset.source] || []).forEach(function (ex) {
      var card = document.createElement("article");
      card.className = "panel card";
      card.dataset.group = ex.group;
      card.innerHTML =
        '<div class="card-head"><span class="card-group">' + esc(ex.group) + '</span>' +
        '<span class="card-task">' + esc(ex.task) + '</span></div>' +
        '<div class="clip"><video class="loop" muted loop playsinline preload="none" src="' + esc(ex.video) + '"></video>' +
        '<span class="arrow-inline"></span></div>' +
        '<p class="quote">“' + boldPhrases(ex.text, ex.bold) + '”</p>';
      grid.appendChild(card);
    });
  });

  // ---- task filter (results page) ----
  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.toggle("on", t === tab); });
      var g = tab.dataset.group;
      document.querySelectorAll(".grid[data-source] .card").forEach(function (card) {
        card.style.display = (g === "all" || card.dataset.group === g) ? "" : "none";
      });
    });
  });

  // ---- method figure: the still background with each moving figure placed where it sits on the slide ----
  var fig = document.getElementById("method-fig");
  if (fig) {
    (window.METHOD_GIFS || []).forEach(function (g) {
      var img = document.createElement("img");
      img.src = g.src;
      img.alt = "";
      img.loading = "lazy";
      img.style.cssText = "left:" + g.left + "%;top:" + g.top + "%;width:" + g.width + "%;height:" + g.height + "%";
      fig.appendChild(img);
    });
  }

  // ---- play looping clips only while visible ----
  var loops = document.querySelectorAll("video.loop");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.play().catch(function () {}); } else { e.target.pause(); }
      });
    }, { rootMargin: "200px 0px" });
    loops.forEach(function (v) { io.observe(v); });
  } else {
    loops.forEach(function (v) { v.autoplay = true; v.play().catch(function () {}); });
  }
})();
