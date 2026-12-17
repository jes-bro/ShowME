// Method figure build-up (v5): show (a), then fade in (b), then fade in (c), like the slides.
// Starts the first time the figure scrolls into view; the Replay button runs it again.
// A page opened with "?method=a", "?method=b" or "?method=c" holds that stage (used to check the layout).

(function () {
  "use strict";
  var fig = document.getElementById("method-fig");
  if (!fig) { return; }

  var HOLD_A = 1800;      // ms that (a) is shown alone
  var HOLD_B = 2200;      // ms from (b) starting to fade in until (c) starts
  var timers = [];

  function play() {
    timers.forEach(clearTimeout);
    timers = [];
    fig.classList.add("reset");                       // covers back on, instantly
    fig.classList.remove("show-b", "show-c");
    void fig.offsetWidth;                             // let the browser apply that before fading again
    fig.classList.remove("reset");
    timers.push(setTimeout(function () { fig.classList.add("show-b"); }, HOLD_A));
    timers.push(setTimeout(function () { fig.classList.add("show-c"); }, HOLD_A + HOLD_B));
  }

  var hold = new URLSearchParams(window.location.search).get("method");
  if (hold) {                                         // fixed stage for checking
    fig.classList.add("reset");                       // no fade: the stage is there at once
    if (hold === "b" || hold === "c") { fig.classList.add("show-b"); }
    if (hold === "c") { fig.classList.add("show-c"); }
    return;
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); play(); }
    }, { threshold: 0.4 });
    io.observe(fig);
  } else {
    fig.classList.add("show-b", "show-c");            // very old browsers: just show the whole figure
  }

  var btn = document.getElementById("method-replay");
  if (btn) { btn.addEventListener("click", play); }
})();
