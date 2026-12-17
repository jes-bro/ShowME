// v9: six examples on the main page; v10: five (reverse layup rev412 removed).
//   three from the video's results part (window.HIGHLIGHTS, from v3_data.js): CPR, Mikan layup, soccer dribbling
//   two picked from the full set (window.EXAMPLES, from examples_data.js): a reverse layup and a second CPR
// The two teaser-figure examples in HIGHLIGHTS stay left out (as in v7).

(function () {
  "use strict";
  var fromVideo = ["cpr_chest_compressions", "basketball_mikan_layup", "soccer_dribbling_a"];
  var added = ["Date09_Sub00_bball_rev429x0817m", "sub567_mkd135s167t002b_0132"];   // v10: rev412 taken off again

  // pick entries by clip name, in the order listed
  function pick(list, names) {
    return names.map(function (n) {
      return (list || []).filter(function (ex) { return ex.clip === n; })[0];
    }).filter(Boolean);
  }

  var extra = pick(window.EXAMPLES, added).map(function (ex) {
    var copy = Object.assign({}, ex);
    if (copy.task === "CPR") { copy.task = "Chest Compressions"; }   // same label as the other CPR card
    return copy;
  });
  window.HIGHLIGHTS = pick(window.HIGHLIGHTS, fromVideo).concat(extra);
})();
