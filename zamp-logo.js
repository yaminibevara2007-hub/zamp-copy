/*!
 * Zamp Animated Dotted Logo (HTML5 Canvas)
 * Exact 559-dot matrix & 8-color palette derived from the reference animation.
 * Zero external dependencies. Responsive, lightweight, viewport-triggered.
 */
(function (global, factory) {
  if (typeof module === "object" && typeof module.exports === "object") {
    module.exports = factory();
  } else {
    global.ZampLogo = factory();
  }
})(typeof window !== "undefined" ? window : this, function () {
  "use strict";

  var GRID_COLS = 125;
  var GRID_ROWS = 17;
  var PALETTE = ["#d9d9d9", "#838383", "#6eaafe", "#cedca1", "#672b4b", "#3b663a", "#c4c4b4", "#000000"];
  // Compact [col, row, paletteIndex] tuples for all 559 dots
  var LOGO_DOTS = [[44, 0, 0], [45, 0, 4], [46, 0, 1], [80, 0, 0], [81, 0, 0], [82, 0, 0], [100, 0, 0], [101, 0, 2], [102, 0, 6], [44, 1, 3], [45, 1, 0], [46, 1, 4], [80, 1, 2], [81, 1, 1], [82, 1, 3], [100, 1, 0], [101, 1, 0], [102, 1, 3], [80, 2, 5], [81, 2, 4], [82, 2, 4], [100, 2, 6], [101, 2, 0], [102, 2, 0], [80, 3, 0], [81, 3, 4], [82, 3, 2], [100, 3, 0], [101, 3, 1], [102, 3, 4], [2, 4, 1], [3, 4, 4], [4, 4, 0], [5, 4, 5], [6, 4, 0], [7, 4, 0], [8, 4, 1], [9, 4, 3], [10, 4, 3], [11, 4, 5], [12, 4, 3], [13, 4, 6], [14, 4, 0], [21, 4, 4], [22, 4, 6], [23, 4, 0], [26, 4, 6], [27, 4, 0], [28, 4, 0], [33, 4, 1], [34, 4, 3], [35, 4, 3], [36, 4, 1], [37, 4, 6], [44, 4, 3], [45, 4, 2], [46, 4, 2], [51, 4, 3], [52, 4, 4], [53, 4, 3], [54, 4, 7], [55, 4, 0], [56, 4, 5], [57, 4, 4], [64, 4, 0], [65, 4, 0], [66, 4, 0], [67, 4, 0], [68, 4, 4], [69, 4, 0], [70, 4, 2], [80, 4, 0], [81, 4, 6], [82, 4, 1], [89, 4, 1], [90, 4, 3], [91, 4, 3], [92, 4, 1], [93, 4, 6], [100, 4, 2], [101, 4, 0], [102, 4, 1], [104, 4, 0], [105, 4, 0], [106, 4, 4], [107, 4, 5], [108, 4, 7], [109, 4, 0], [116, 4, 3], [117, 4, 4], [118, 4, 3], [119, 4, 7], [120, 4, 0], [121, 4, 5], [122, 4, 4], [2, 5, 0], [3, 5, 0], [4, 5, 0], [5, 5, 3], [6, 5, 0], [7, 5, 0], [8, 5, 1], [9, 5, 5], [10, 5, 4], [11, 5, 0], [12, 5, 5], [13, 5, 6], [14, 5, 2], [21, 5, 3], [22, 5, 0], [23, 5, 1], [24, 5, 0], [25, 5, 0], [26, 5, 3], [27, 5, 0], [28, 5, 3], [31, 5, 0], [32, 5, 4], [33, 5, 4], [34, 5, 2], [35, 5, 1], [36, 5, 4], [37, 5, 0], [38, 5, 3], [39, 5, 0], [44, 5, 1], [45, 5, 6], [46, 5, 0], [50, 5, 0], [51, 5, 0], [52, 5, 1], [53, 5, 0], [54, 5, 4], [55, 5, 4], [56, 5, 6], [57, 5, 3], [58, 5, 0], [63, 5, 3], [64, 5, 0], [65, 5, 5], [66, 5, 0], [67, 5, 3], [68, 5, 0], [69, 5, 2], [70, 5, 5], [71, 5, 1], [80, 5, 2], [81, 5, 0], [82, 5, 6], [87, 5, 0], [88, 5, 4], [89, 5, 4], [90, 5, 2], [91, 5, 1], [92, 5, 4], [93, 5, 0], [94, 5, 3], [95, 5, 0], [100, 5, 2], [101, 5, 0], [102, 5, 2], [103, 5, 1], [104, 5, 7], [105, 5, 0], [106, 5, 0], [107, 5, 0], [108, 5, 6], [109, 5, 2], [110, 5, 0], [115, 5, 0], [116, 5, 0], [117, 5, 1], [118, 5, 0], [119, 5, 4], [120, 5, 4], [121, 5, 6], [122, 5, 3], [123, 5, 0], [1, 6, 0], [2, 6, 4], [3, 6, 0], [4, 6, 4], [5, 6, 6], [6, 6, 3], [7, 6, 4], [8, 6, 0], [9, 6, 0], [10, 6, 1], [11, 6, 2], [12, 6, 0], [13, 6, 0], [21, 6, 2], [22, 6, 2], [23, 6, 3], [24, 6, 1], [25, 6, 5], [31, 6, 4], [32, 6, 2], [33, 6, 5], [37, 6, 3], [38, 6, 0], [39, 6, 0], [40, 6, 0], [44, 6, 5], [45, 6, 1], [46, 6, 5], [49, 6, 5], [50, 6, 1], [51, 6, 4], [57, 6, 0], [58, 6, 6], [59, 6, 2], [62, 6, 4], [63, 6, 0], [64, 6, 0], [70, 6, 0], [71, 6, 3], [72, 6, 0], [80, 6, 0], [81, 6, 6], [82, 6, 4], [87, 6, 4], [88, 6, 2], [89, 6, 5], [93, 6, 3], [94, 6, 0], [95, 6, 0], [96, 6, 0], [100, 6, 0], [101, 6, 4], [102, 6, 3], [103, 6, 0], [104, 6, 2], [108, 6, 0], [109, 6, 3], [110, 6, 5], [111, 6, 2], [114, 6, 5], [115, 6, 1], [116, 6, 4], [122, 6, 0], [123, 6, 6], [124, 6, 2], [1, 7, 3], [2, 7, 4], [3, 7, 4], [4, 7, 0], [5, 7, 0], [6, 7, 4], [7, 7, 4], [8, 7, 6], [9, 7, 6], [10, 7, 3], [11, 7, 2], [12, 7, 6], [21, 7, 5], [22, 7, 5], [23, 7, 0], [24, 7, 4], [30, 7, 0], [31, 7, 0], [32, 7, 0], [38, 7, 7], [39, 7, 1], [40, 7, 1], [44, 7, 0], [45, 7, 0], [46, 7, 3], [49, 7, 0], [50, 7, 2], [51, 7, 3], [58, 7, 0], [59, 7, 1], [62, 7, 0], [63, 7, 1], [64, 7, 3], [70, 7, 3], [71, 7, 0], [72, 7, 0], [80, 7, 5], [81, 7, 0], [82, 7, 5], [86, 7, 0], [87, 7, 0], [88, 7, 0], [94, 7, 7], [95, 7, 1], [96, 7, 1], [100, 7, 0], [101, 7, 6], [102, 7, 0], [103, 7, 0], [109, 7, 4], [110, 7, 0], [111, 7, 0], [114, 7, 0], [115, 7, 2], [116, 7, 3], [123, 7, 0], [124, 7, 1], [0, 8, 0], [1, 8, 3], [2, 8, 0], [3, 8, 0], [4, 8, 5], [5, 8, 0], [6, 8, 0], [7, 8, 1], [8, 8, 1], [9, 8, 6], [10, 8, 2], [11, 8, 2], [12, 8, 5], [21, 8, 0], [22, 8, 4], [23, 8, 4], [38, 8, 2], [39, 8, 0], [40, 8, 5], [44, 8, 0], [45, 8, 0], [46, 8, 1], [50, 8, 1], [51, 8, 2], [52, 8, 4], [53, 8, 2], [62, 8, 1], [63, 8, 4], [64, 8, 0], [70, 8, 6], [71, 8, 5], [72, 8, 6], [80, 8, 0], [81, 8, 0], [82, 8, 2], [94, 8, 2], [95, 8, 0], [96, 8, 5], [100, 8, 0], [101, 8, 4], [102, 8, 0], [103, 8, 0], [110, 8, 0], [111, 8, 2], [115, 8, 1], [116, 8, 2], [117, 8, 4], [118, 8, 2], [0, 9, 4], [1, 9, 6], [2, 9, 2], [3, 9, 5], [4, 9, 4], [5, 9, 2], [6, 9, 2], [7, 9, 0], [8, 9, 5], [9, 9, 0], [10, 9, 0], [11, 9, 3], [21, 9, 2], [22, 9, 3], [23, 9, 0], [36, 9, 5], [37, 9, 0], [38, 9, 0], [39, 9, 1], [40, 9, 0], [44, 9, 0], [45, 9, 4], [46, 9, 6], [51, 9, 0], [52, 9, 6], [53, 9, 0], [54, 9, 1], [55, 9, 5], [56, 9, 5], [57, 9, 0], [62, 9, 0], [63, 9, 1], [64, 9, 5], [65, 9, 5], [66, 9, 0], [67, 9, 0], [68, 9, 1], [69, 9, 4], [70, 9, 5], [71, 9, 0], [72, 9, 7], [80, 9, 6], [81, 9, 0], [82, 9, 0], [92, 9, 5], [93, 9, 0], [94, 9, 0], [95, 9, 1], [96, 9, 0], [100, 9, 0], [101, 9, 2], [102, 9, 4], [103, 9, 3], [110, 9, 5], [111, 9, 5], [116, 9, 0], [117, 9, 6], [118, 9, 0], [119, 9, 1], [120, 9, 5], [121, 9, 5], [122, 9, 0], [21, 10, 2], [22, 10, 2], [23, 10, 0], [32, 10, 1], [33, 10, 0], [34, 10, 3], [35, 10, 0], [36, 10, 6], [37, 10, 0], [38, 10, 5], [39, 10, 0], [40, 10, 5], [44, 10, 3], [45, 10, 2], [46, 10, 0], [53, 10, 3], [54, 10, 0], [55, 10, 2], [56, 10, 2], [57, 10, 0], [58, 10, 4], [62, 10, 4], [63, 10, 5], [64, 10, 1], [65, 10, 0], [66, 10, 0], [67, 10, 4], [68, 10, 4], [69, 10, 0], [70, 10, 0], [71, 10, 0], [72, 10, 2], [80, 10, 5], [81, 10, 3], [82, 10, 0], [88, 10, 1], [89, 10, 0], [90, 10, 3], [91, 10, 0], [92, 10, 6], [93, 10, 0], [94, 10, 5], [95, 10, 0], [96, 10, 5], [100, 10, 4], [101, 10, 0], [102, 10, 3], [103, 10, 0], [110, 10, 4], [111, 10, 7], [118, 10, 3], [119, 10, 0], [120, 10, 2], [121, 10, 2], [122, 10, 0], [123, 10, 4], [21, 11, 0], [22, 11, 1], [23, 11, 6], [31, 11, 0], [32, 11, 4], [33, 11, 3], [34, 11, 0], [35, 11, 0], [38, 11, 0], [39, 11, 6], [40, 11, 2], [44, 11, 6], [45, 11, 0], [46, 11, 0], [57, 11, 0], [58, 11, 2], [59, 11, 0], [62, 11, 6], [63, 11, 0], [64, 11, 0], [80, 11, 0], [81, 11, 0], [82, 11, 5], [87, 11, 0], [88, 11, 4], [89, 11, 3], [90, 11, 0], [91, 11, 0], [94, 11, 0], [95, 11, 6], [96, 11, 2], [100, 11, 1], [101, 11, 6], [102, 11, 6], [103, 11, 5], [110, 11, 0], [111, 11, 1], [122, 11, 0], [123, 11, 2], [124, 11, 0], [2, 12, 2], [3, 12, 6], [4, 12, 0], [5, 12, 3], [6, 12, 3], [7, 12, 4], [8, 12, 0], [9, 12, 3], [10, 12, 0], [11, 12, 5], [12, 12, 0], [13, 12, 0], [14, 12, 4], [21, 12, 0], [22, 12, 0], [23, 12, 0], [30, 12, 0], [31, 12, 4], [32, 12, 5], [38, 12, 4], [39, 12, 1], [40, 12, 1], [44, 12, 5], [45, 12, 0], [46, 12, 0], [49, 12, 6], [50, 12, 0], [57, 12, 3], [58, 12, 0], [59, 12, 1], [62, 12, 0], [63, 12, 6], [64, 12, 0], [80, 12, 0], [81, 12, 0], [82, 12, 1], [86, 12, 0], [87, 12, 4], [88, 12, 5], [94, 12, 4], [95, 12, 1], [96, 12, 1], [100, 12, 0], [101, 12, 2], [102, 12, 5], [103, 12, 3], [109, 12, 3], [110, 12, 3], [111, 12, 0], [114, 12, 6], [115, 12, 0], [122, 12, 3], [123, 12, 0], [124, 12, 1], [1, 13, 1], [2, 13, 0], [3, 13, 0], [4, 13, 5], [5, 13, 1], [6, 13, 2], [7, 13, 2], [8, 13, 0], [9, 13, 0], [10, 13, 0], [11, 13, 1], [12, 13, 3], [13, 13, 0], [21, 13, 0], [22, 13, 5], [23, 13, 0], [30, 13, 0], [31, 13, 5], [32, 13, 2], [38, 13, 4], [39, 13, 0], [40, 13, 0], [44, 13, 4], [45, 13, 0], [46, 13, 2], [49, 13, 0], [50, 13, 3], [51, 13, 2], [57, 13, 3], [58, 13, 0], [59, 13, 2], [62, 13, 2], [63, 13, 1], [64, 13, 1], [70, 13, 2], [71, 13, 0], [72, 13, 4], [80, 13, 1], [81, 13, 1], [82, 13, 3], [86, 13, 0], [87, 13, 5], [88, 13, 2], [94, 13, 4], [95, 13, 0], [96, 13, 0], [100, 13, 0], [101, 13, 0], [102, 13, 0], [103, 13, 5], [104, 13, 3], [109, 13, 5], [110, 13, 0], [111, 13, 0], [114, 13, 0], [115, 13, 3], [116, 13, 2], [122, 13, 3], [123, 13, 0], [124, 13, 2], [1, 14, 5], [2, 14, 0], [3, 14, 5], [4, 14, 0], [5, 14, 0], [6, 14, 0], [7, 14, 5], [8, 14, 0], [9, 14, 0], [10, 14, 6], [11, 14, 2], [12, 14, 3], [13, 14, 1], [21, 14, 5], [22, 14, 0], [23, 14, 1], [30, 14, 1], [31, 14, 0], [32, 14, 1], [37, 14, 6], [38, 14, 5], [39, 14, 0], [40, 14, 2], [44, 14, 0], [45, 14, 5], [46, 14, 3], [49, 14, 5], [50, 14, 0], [51, 14, 5], [57, 14, 0], [58, 14, 6], [59, 14, 0], [63, 14, 1], [64, 14, 2], [65, 14, 2], [66, 14, 2], [67, 14, 1], [68, 14, 4], [69, 14, 6], [70, 14, 0], [71, 14, 2], [80, 14, 0], [81, 14, 2], [82, 14, 0], [86, 14, 1], [87, 14, 0], [88, 14, 1], [93, 14, 6], [94, 14, 5], [95, 14, 0], [96, 14, 2], [100, 14, 0], [101, 14, 0], [102, 14, 0], [103, 14, 0], [104, 14, 0], [105, 14, 0], [106, 14, 4], [107, 14, 5], [108, 14, 2], [109, 14, 1], [110, 14, 4], [114, 14, 5], [115, 14, 0], [116, 14, 5], [122, 14, 0], [123, 14, 6], [124, 14, 0], [0, 15, 6], [1, 15, 5], [2, 15, 1], [3, 15, 6], [4, 15, 5], [5, 15, 3], [6, 15, 3], [7, 15, 1], [8, 15, 5], [9, 15, 0], [10, 15, 6], [11, 15, 1], [12, 15, 5], [21, 15, 1], [22, 15, 1], [23, 15, 0], [30, 15, 2], [31, 15, 0], [32, 15, 0], [33, 15, 0], [34, 15, 0], [35, 15, 0], [36, 15, 1], [37, 15, 2], [39, 15, 0], [40, 15, 2], [41, 15, 0], [44, 15, 4], [45, 15, 0], [46, 15, 2], [50, 15, 0], [51, 15, 0], [52, 15, 4], [53, 15, 5], [54, 15, 0], [55, 15, 6], [56, 15, 0], [57, 15, 0], [58, 15, 1], [63, 15, 3], [64, 15, 1], [65, 15, 3], [66, 15, 3], [67, 15, 6], [68, 15, 3], [69, 15, 5], [70, 15, 5], [71, 15, 6], [80, 15, 4], [81, 15, 2], [82, 15, 3], [86, 15, 2], [87, 15, 0], [88, 15, 0], [89, 15, 0], [90, 15, 0], [91, 15, 0], [92, 15, 1], [93, 15, 2], [95, 15, 0], [96, 15, 2], [97, 15, 0], [100, 15, 2], [101, 15, 0], [102, 15, 2], [104, 15, 0], [105, 15, 0], [106, 15, 6], [107, 15, 1], [108, 15, 0], [109, 15, 1], [115, 15, 0], [116, 15, 0], [117, 15, 4], [118, 15, 5], [119, 15, 0], [120, 15, 6], [121, 15, 0], [122, 15, 0], [123, 15, 1], [0, 16, 4], [1, 16, 2], [2, 16, 0], [3, 16, 0], [4, 16, 0], [5, 16, 0], [6, 16, 0], [7, 16, 0], [8, 16, 6], [9, 16, 0], [10, 16, 0], [11, 16, 1], [21, 16, 4], [22, 16, 0], [23, 16, 6], [31, 16, 5], [32, 16, 0], [33, 16, 5], [34, 16, 4], [35, 16, 0], [36, 16, 3], [39, 16, 6], [40, 16, 3], [41, 16, 3], [44, 16, 0], [45, 16, 1], [46, 16, 0], [51, 16, 0], [52, 16, 1], [53, 16, 0], [54, 16, 1], [55, 16, 0], [56, 16, 0], [57, 16, 5], [64, 16, 3], [65, 16, 0], [66, 16, 0], [67, 16, 0], [68, 16, 0], [69, 16, 2], [70, 16, 0], [80, 16, 0], [81, 16, 3], [82, 16, 1], [87, 16, 5], [88, 16, 0], [89, 16, 5], [90, 16, 4], [91, 16, 0], [92, 16, 3], [95, 16, 6], [96, 16, 3], [97, 16, 3], [100, 16, 0], [101, 16, 0], [102, 16, 3], [106, 16, 2], [107, 16, 6], [108, 16, 0], [116, 16, 0], [117, 16, 1], [118, 16, 0], [119, 16, 1], [120, 16, 0], [121, 16, 0], [122, 16, 5]];

  // Deterministic pseudo-random generator so each dot has consistent organic behavior
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createZampLogo(container, options) {
    if (!container) return null;
    options = options || {};

    var bgColor = options.backgroundColor || "#ffffff";
    var triggerOnce = options.triggerOnce !== undefined ? options.triggerOnce : true;
    var interactive = options.interactive !== undefined ? options.interactive : true;
    var threshold = options.threshold !== undefined ? options.threshold : 0.15;

    var canvas = container.querySelector(".zamp-logo-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "zamp-logo-canvas";
      canvas.setAttribute("aria-hidden", "true");
      container.appendChild(canvas);
    }

    var ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return null;

    var reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var cellStep = 10;
    var dotRadius = 4.36;
    var offsetX = 0;
    var offsetY = 0;

    var rng = mulberry32(20261128);
    var particles = LOGO_DOTS.map(function (entry, idx) {
      var col = entry[0];
      var row = entry[1];
      var colorIdx = entry[2];
      var color = PALETTE[colorIdx];
      var angle = rng() * Math.PI * 2;
      var dist = 0.6 + rng() * 1.4;
      // Stagger wave roughly left-to-right with organic jitter, matching reference video
      var colNorm = col / (GRID_COLS - 1);
      // Stagger: left columns arrive first (~0.3s), right columns last (~1.8s).
      // Small random jitter per dot so it looks organic not grid-stepped.
      var settleDelay = 0.3 + colNorm * 1.5 + rng() * 0.35;
      // Hollow rings and smaller dots occur on plum (#672b4b) and forest green (#3b663a) dots while shattered
      var isDarkAccent = colorIdx === 4 || colorIdx === 5;
      var canHollow = isDarkAccent && rng() < 0.72;
      var shatterScale = isDarkAccent ? (0.68 + rng() * 0.24) : 1.0;
      return {
        col: col,
        row: row,
        color: color,
        colorIdx: colorIdx,
        homeX: 0,
        homeY: 0,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        // Scatter vector normalized to logo dimensions
        scatterAngle: angle,
        scatterDist: dist,
        settleDelay: settleDelay,
        canHollow: canHollow,
        isDarkAccent: isDarkAccent,
        // Organic shatter scatter variance per dot
        shatterAngleOffset: (rng() - 0.5) * 2.2,
        shatterReach: 0.45 + rng() * 1.45,
        shatterScale: shatterScale,
        wanderFreq: 1.2 + rng() * 1.6,
        // Subtle continuous ambient motion parameters
        phaseX: rng() * Math.PI * 2,
        phaseY: rng() * Math.PI * 2,
        freqX: 0.7 + rng() * 0.6,
        freqY: 0.6 + rng() * 0.6,
        breathPhase: rng() * Math.PI * 2,
        springStiffness: 18 + rng() * 10,
        damping: 0.80 + rng() * 0.06,
        settledFactor: 0,
        idx: idx
      };
    });

    var pointer = { active: false, x: -9999, y: -9999, prevX: -9999, prevY: -9999 };
    var hasEntered = false;
    var isInView = false;
    var animElapsed = 0;
    var rafId = null;
    var lastTime = 0;

    function computeLayout() {
      var prevWidth = width;
      var rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fit 78x17 grid inside container with generous vertical room for shatter scatter
      var padX = width * 0.04;
      var padY = height * 0.18;
      var availW = Math.max(10, width - padX * 2);
      var availH = Math.max(10, height - padY * 2);

      cellStep = Math.min(availW / (GRID_COLS - 1), availH / (GRID_ROWS - 1));
      // Reference ratio: dot diameter 12px at grid step 13.75px => radius = 0.436 * cellStep
      dotRadius = Math.max(1.25, cellStep * 0.436);

      var logoW = (GRID_COLS - 1) * cellStep;
      var logoH = (GRID_ROWS - 1) * cellStep;
      offsetX = (width - logoW) * 0.5;
      offsetY = (height - logoH) * 0.5;

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        var oldHomeX = p.homeX;
        var oldHomeY = p.homeY;
        p.homeX = offsetX + p.col * cellStep;
        p.homeY = offsetY + p.row * cellStep;

        if (!hasEntered || (prevWidth < 10 && width >= 10 && animElapsed < 0.25)) {
          placeScattered(p);
        } else if (prevWidth >= 10 && (oldHomeX !== 0 || oldHomeY !== 0)) {
          p.x += p.homeX - oldHomeX;
          p.y += p.homeY - oldHomeY;
        } else {
          p.x = p.homeX;
          p.y = p.homeY;
        }
      }
    }

    function placeScattered(p) {
      if (reducedMotion) {
        p.x = p.homeX;
        p.y = p.homeY;
        p.vx = 0;
        p.vy = 0;
        return;
      }
      // Each dot starts at a random position OUTSIDE the visible canvas area
      // then flies inward to its home — matching the reference video's "rain-in" entrance.
      // 70% come from above/below, 30% from left/right edges, biased toward the dot's home column.
      var side = rng() < 0.7 ? (rng() < 0.5 ? 'top' : 'bottom') : (rng() < 0.5 ? 'left' : 'right');
      var spread = 0.9 + rng() * 2.2;
      if (side === 'top') {
        p.x = p.homeX + (rng() - 0.5) * width * 0.35 * spread;
        p.y = -dotRadius * 2 - rng() * height * 0.6 * spread;
      } else if (side === 'bottom') {
        p.x = p.homeX + (rng() - 0.5) * width * 0.35 * spread;
        p.y = height + dotRadius * 2 + rng() * height * 0.6 * spread;
      } else if (side === 'left') {
        p.x = -dotRadius * 2 - rng() * width * 0.6 * spread;
        p.y = p.homeY + (rng() - 0.5) * height * 0.4 * spread;
      } else {
        p.x = width + dotRadius * 2 + rng() * width * 0.6 * spread;
        p.y = p.homeY + (rng() - 0.5) * height * 0.4 * spread;
      }
      // Initial velocity aimed roughly toward home with organic variance
      var angle = Math.atan2(p.homeY - p.y, p.homeX - p.x);
      var speed = cellStep * (3.5 + rng() * 2.5);
      p.vx = Math.cos(angle + (rng() - 0.5) * 0.6) * speed;
      p.vy = Math.sin(angle + (rng() - 0.5) * 0.6) * speed;
    }

    function startEntrance() {
      hasEntered = true;
      animElapsed = 0;
      rng = mulberry32(20261128); // reset RNG so scatter is deterministic each replay
      for (var i = 0; i < particles.length; i++) {
        placeScattered(particles[i]);
      }
    }

    function shatterAt(px, py, boost) {
      if (reducedMotion) return;
      var shatterRadius = Math.max(38, cellStep * 4.6);
      var shatterRadiusSq = shatterRadius * shatterRadius;
      var strength = cellStep * (9 + boost * 6);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        var hdx = p.homeX - px;
        var hdy = p.homeY - py;
        var distSq = hdx * hdx + hdy * hdy;
        if (distSq < shatterRadiusSq) {
          var dist = Math.sqrt(distSq);
          var falloff = 1 - dist / shatterRadius;
          var baseAngle = dist > 0.5 ? Math.atan2(hdy, hdx) : p.scatterAngle;
          var angle = baseAngle + p.shatterAngleOffset;
          var impulse = (0.3 + falloff * 0.8) * p.shatterReach * strength;
          p.settleDelay = Math.min(p.settleDelay, animElapsed);
          p.vx += Math.cos(angle) * impulse;
          p.vy += Math.sin(angle) * impulse;
        }
      }
    }

    function stepPhysics(dt) {
      animElapsed += dt;
      var shatterRadius = Math.max(38, cellStep * 4.6);
      var shatterRadiusSq = shatterRadius * shatterRadius;
      var tipRadius = Math.max(12, cellStep * 1.4);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];

        if (reducedMotion) {
          p.x = p.homeX;
          p.y = p.homeY;
          continue;
        }

        // Subtle continuous ambient motion once settled so the logo feels alive
        var ambientAmp = cellStep * 0.045;
        var driftX = Math.sin(animElapsed * p.freqX + p.phaseX) * ambientAmp;
        var driftY = Math.cos(animElapsed * p.freqY + p.phaseY) * ambientAmp;
        var targetX = p.homeX + driftX;
        var targetY = p.homeY + driftY;

        if (animElapsed < p.settleDelay) {
          // --- ENTRANCE PHASE: dot is still flying in from outside ---
          // Gravity-like pull toward home with gentle deceleration
          var dxh = p.homeX - p.x;
          var dyh = p.homeY - p.y;
          var distH = Math.sqrt(dxh * dxh + dyh * dyh);

          // Spring pull — stronger when far, gentler on approach (ease-in-out feel)
          var pull = Math.min(1, distH / (cellStep * 2)) * 28 * dt;
          if (distH > 0.1) {
            p.vx += (dxh / distH) * pull * distH * 0.18;
            p.vy += (dyh / distH) * pull * distH * 0.18;
          }
          // Damping so they decelerate and don't overshoot violently
          var entranceDamp = Math.pow(0.88, dt * 60);
          p.vx *= entranceDamp;
          p.vy *= entranceDamp;
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // If dot has essentially arrived, snap it and unlock settle phase
          var remainDist = Math.abs(p.homeX - p.x) + Math.abs(p.homeY - p.y);
          if (remainDist < cellStep * 0.4 && animElapsed > p.settleDelay * 0.85) {
            p.settleDelay = animElapsed; // unlock immediately
          }
          continue;
        }

        // Compute organic dispersed shatter target when cursor is placed nearby
        var springStiff = p.springStiffness;
        if (interactive && pointer.active) {
          var hdx = p.homeX - pointer.x;
          var hdy = p.homeY - pointer.y;
          var hDistSq = hdx * hdx + hdy * hdy;
          if (hDistSq < shatterRadiusSq) {
            var hDist = Math.sqrt(hDistSq);
            var factor = 1 - hDist / shatterRadius;
            var baseAngle = hDist > 0.5 ? Math.atan2(hdy, hdx) : p.scatterAngle;
            var dispAngle = baseAngle + p.shatterAngleOffset + Math.sin(animElapsed * p.wanderFreq + p.phaseX) * 0.22;
            var offsetMag = factor * p.shatterReach * cellStep * 2.7;
            targetX += Math.cos(dispAngle) * offsetMag;
            targetY += Math.sin(dispAngle) * offsetMag;
            // Softer spring while shattered so dots drift smoothly in cloud
            springStiff *= (0.45 + 0.55 * (1 - factor));
          }
        }

        // Smooth spring attraction toward target (home when idle, dispersed cloud when hovered)
        var dx = targetX - p.x;
        var dy = targetY - p.y;
        p.vx += dx * springStiff * dt;
        p.vy += dy * springStiff * dt;

        // Soft nudge away from exact cursor tip only (avoids hard circular crater wall)
        if (interactive && pointer.active) {
          var pdx = p.x - pointer.x;
          var pdy = p.y - pointer.y;
          var pDistSq = pdx * pdx + pdy * pdy;
          if (pDistSq < tipRadius * tipRadius && pDistSq > 0.01) {
            var pDist = Math.sqrt(pDistSq);
            var push = (1 - pDist / tipRadius) * cellStep * 65;
            p.vx += (pdx / pDist) * push * dt;
            p.vy += (pdy / pDist) * push * dt;
          }
        }

        var damp = Math.pow(p.damping, dt * 60);
        p.vx *= damp;
        p.vy *= damp;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // Keep shattered dots cleanly inside the canvas bounds
        if (p.x < dotRadius) { p.x = dotRadius; p.vx = Math.abs(p.vx) * 0.6; }
        if (p.x > width - dotRadius) { p.x = width - dotRadius; p.vx = -Math.abs(p.vx) * 0.6; }
        if (p.y < dotRadius) { p.y = dotRadius; p.vy = Math.abs(p.vy) * 0.6; }
        if (p.y > height - dotRadius) { p.y = height - dotRadius; p.vy = -Math.abs(p.vy) * 0.6; }
      }
    }

    function render() {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      var hollowThreshold = cellStep * 0.65;
      var ringStroke = Math.max(1.2, dotRadius * 0.27);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        var dx = p.x - p.homeX;
        var dy = p.y - p.homeY;
        var disp = Math.sqrt(dx * dx + dy * dy);
        var dispNorm = Math.min(1, disp / (cellStep * 2.2));

        // Subtle radius breath (~ +/-3%) on settled dots + dark accent scale while shattered
        var breath = reducedMotion
          ? 1
          : 1 + 0.025 * Math.sin(animElapsed * 1.9 + p.breathPhase);
        var shatterSize = reducedMotion
          ? 1
          : 1 - dispNorm * (1 - p.shatterScale);
        var r = dotRadius * breath * shatterSize;

        ctx.beginPath();
        if (!reducedMotion && p.isDarkAccent && disp > hollowThreshold) {
          ctx.shadowColor = "rgba(0, 0, 0, 0.16)";
          ctx.shadowBlur = Math.max(1.5, dotRadius * 0.48);
        } else {
          ctx.shadowBlur = 0;
        }

        if (!reducedMotion && p.canHollow && disp > hollowThreshold) {
          var ringR = Math.max(1.8, r * 0.92);
          ctx.arc(p.x, p.y, ringR, 0, Math.PI * 2);
          ctx.fillStyle = bgColor;
          ctx.fill();
          ctx.lineWidth = ringStroke;
          ctx.strokeStyle = p.color;
          ctx.stroke();
        } else {
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
      }
      ctx.shadowBlur = 0;
    }

    function loop(now) {
      if (!isInView) {
        rafId = null;
        return;
      }
      if (!lastTime) lastTime = now;
      var dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      stepPhysics(dt);
      render();
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (!rafId && isInView) {
        lastTime = 0;
        rafId = requestAnimationFrame(loop);
      }
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    // Pointer / touch shatter interactivity
    function updatePointer(clientX, clientY, isEntryOrTap) {
      var rect = canvas.getBoundingClientRect();
      var nx = clientX - rect.left;
      var ny = clientY - rect.top;
      var moveDist = pointer.active
        ? Math.sqrt((nx - pointer.x) * (nx - pointer.x) + (ny - pointer.y) * (ny - pointer.y))
        : 24;
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;

      if (isEntryOrTap || moveDist > 3) {
        var boost = isEntryOrTap ? 1.4 : Math.min(1.6, moveDist / 24);
        shatterAt(nx, ny, boost);
      }
    }

    function clearPointer() {
      pointer.active = false;
    }

    function onMouseEnter(e) {
      updatePointer(e.clientX, e.clientY, true);
    }

    function onMouseMove(e) {
      updatePointer(e.clientX, e.clientY, false);
    }

    function onClick(e) {
      updatePointer(e.clientX, e.clientY, true);
    }

    function onTouchStart(e) {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    }

    function onTouchMove(e) {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY, false);
      }
    }

    if (interactive) {
      canvas.addEventListener("mouseenter", onMouseEnter, { passive: true });
      canvas.addEventListener("mousemove", onMouseMove, { passive: true });
      canvas.addEventListener("click", onClick, { passive: true });
      canvas.addEventListener("mouseleave", clearPointer, { passive: true });
      canvas.addEventListener("touchstart", onTouchStart, { passive: true });
      canvas.addEventListener("touchmove", onTouchMove, { passive: true });
      canvas.addEventListener("touchend", clearPointer, { passive: true });
    }

    // Observe resize for desktop & mobile responsiveness
    var resizeObserver = null;
    function onWindowResize() {
      computeLayout();
      render();
    }

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(function () {
        computeLayout();
        render();
      });
      resizeObserver.observe(container);
    } else {
      window.addEventListener("resize", onWindowResize, { passive: true });
    }

    // Observe viewport entry (triggers automatically when footer enters viewport)
    var intersectionObserver = null;
    var observeTarget = container.closest("footer") || container;

    computeLayout();
    render();

    if (typeof IntersectionObserver !== "undefined") {
      intersectionObserver = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              isInView = true;
              if (!hasEntered || !triggerOnce) {
                startEntrance();
              }
              startLoop();
            } else {
              isInView = false;
              stopLoop();
            }
          }
        },
        { threshold: threshold }
      );
      intersectionObserver.observe(observeTarget);
    } else {
      isInView = true;
      startEntrance();
      startLoop();
    }

    return {
      replay: function () {
        startEntrance();
        isInView = true;
        startLoop();
      },
      destroy: function () {
        stopLoop();
        if (intersectionObserver) intersectionObserver.disconnect();
        if (resizeObserver) resizeObserver.disconnect();
        window.removeEventListener("resize", onWindowResize);
        if (interactive) {
          canvas.removeEventListener("mouseenter", onMouseEnter);
          canvas.removeEventListener("mousemove", onMouseMove);
          canvas.removeEventListener("click", onClick);
          canvas.removeEventListener("mouseleave", clearPointer);
          canvas.removeEventListener("touchstart", onTouchStart);
          canvas.removeEventListener("touchmove", onTouchMove);
          canvas.removeEventListener("touchend", clearPointer);
        }
      }
    };
  }

  function initAll(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll("[data-zamp-logo]");
    var instances = [];
    for (var i = 0; i < nodes.length; i++) {
      if (!nodes[i]._zampLogoInstance) {
        nodes[i]._zampLogoInstance = createZampLogo(nodes[i]);
      }
      instances.push(nodes[i]._zampLogoInstance);
    }
    return instances;
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        initAll(document);
      });
    } else {
      initAll(document);
    }
  }

  return {
    create: createZampLogo,
    initAll: initAll
  };
});
