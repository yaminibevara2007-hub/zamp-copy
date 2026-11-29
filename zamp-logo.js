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

  var GRID_COLS = 66;
  var GRID_ROWS = 17;
  var PALETTE = ["#d9d9d9", "#838383", "#6eaafe", "#cedca1", "#672b4b", "#3b663a", "#c4c4b4", "#000000"];
  // Compact [col, row, paletteIndex] tuples for all 559 dots
  var LOGO_DOTS = [[21, 0, 0], [22, 0, 3], [23, 0, 0], [41, 0, 0], [42, 0, 2], [43, 0, 6], [21, 1, 5], [22, 1, 1], [23, 1, 4], [41, 1, 0], [42, 1, 0], [43, 1, 3], [21, 2, 1], [22, 2, 0], [23, 2, 6], [41, 2, 6], [42, 2, 0], [43, 2, 0], [21, 3, 4], [22, 3, 2], [23, 3, 1], [41, 3, 0], [42, 3, 1], [43, 3, 4], [2, 4, 1], [3, 4, 4], [4, 4, 0], [5, 4, 5], [6, 4, 0], [7, 4, 0], [8, 4, 1], [9, 4, 3], [10, 4, 3], [11, 4, 5], [12, 4, 3], [13, 4, 6], [14, 4, 0], [21, 4, 3], [22, 4, 0], [23, 4, 2], [30, 4, 1], [31, 4, 3], [32, 4, 3], [33, 4, 1], [34, 4, 6], [41, 4, 2], [42, 4, 0], [43, 4, 1], [45, 4, 0], [46, 4, 0], [47, 4, 4], [48, 4, 5], [49, 4, 7], [50, 4, 0], [57, 4, 3], [58, 4, 0], [59, 4, 2], [60, 4, 0], [61, 4, 7], [62, 4, 0], [63, 4, 1], [2, 5, 0], [3, 5, 0], [4, 5, 0], [5, 5, 3], [6, 5, 0], [7, 5, 0], [8, 5, 1], [9, 5, 5], [10, 5, 4], [11, 5, 0], [12, 5, 5], [13, 5, 6], [14, 5, 2], [21, 5, 2], [22, 5, 0], [23, 5, 0], [28, 5, 0], [29, 5, 4], [30, 5, 4], [31, 5, 2], [32, 5, 1], [33, 5, 4], [34, 5, 0], [35, 5, 3], [36, 5, 0], [41, 5, 2], [42, 5, 0], [43, 5, 2], [44, 5, 1], [45, 5, 7], [46, 5, 0], [47, 5, 0], [48, 5, 0], [49, 5, 6], [50, 5, 2], [51, 5, 0], [56, 5, 3], [57, 5, 1], [58, 5, 4], [59, 5, 4], [60, 5, 2], [61, 5, 6], [62, 5, 6], [63, 5, 0], [64, 5, 3], [1, 6, 0], [2, 6, 4], [3, 6, 0], [4, 6, 4], [5, 6, 6], [6, 6, 3], [7, 6, 4], [8, 6, 0], [9, 6, 0], [10, 6, 1], [11, 6, 2], [12, 6, 0], [13, 6, 0], [21, 6, 2], [22, 6, 5], [23, 6, 1], [28, 6, 4], [29, 6, 2], [30, 6, 5], [34, 6, 3], [35, 6, 0], [36, 6, 0], [37, 6, 0], [41, 6, 0], [42, 6, 4], [43, 6, 3], [44, 6, 0], [45, 6, 2], [49, 6, 0], [50, 6, 3], [51, 6, 5], [52, 6, 2], [55, 6, 5], [56, 6, 0], [57, 6, 1], [63, 6, 5], [64, 6, 0], [65, 6, 4], [1, 7, 3], [2, 7, 4], [3, 7, 4], [4, 7, 0], [5, 7, 0], [6, 7, 4], [7, 7, 4], [8, 7, 6], [9, 7, 6], [10, 7, 3], [11, 7, 2], [12, 7, 6], [21, 7, 4], [22, 7, 0], [23, 7, 6], [27, 7, 0], [28, 7, 0], [29, 7, 0], [35, 7, 7], [36, 7, 1], [37, 7, 1], [41, 7, 0], [42, 7, 6], [43, 7, 0], [44, 7, 0], [50, 7, 4], [51, 7, 0], [52, 7, 0], [55, 7, 6], [56, 7, 1], [57, 7, 0], [64, 7, 0], [65, 7, 3], [0, 8, 0], [1, 8, 3], [2, 8, 0], [3, 8, 0], [4, 8, 5], [5, 8, 0], [6, 8, 0], [7, 8, 1], [8, 8, 1], [9, 8, 6], [10, 8, 2], [11, 8, 2], [12, 8, 5], [21, 8, 0], [22, 8, 0], [23, 8, 5], [35, 8, 2], [36, 8, 0], [37, 8, 5], [41, 8, 0], [42, 8, 4], [43, 8, 0], [44, 8, 0], [51, 8, 0], [52, 8, 2], [56, 8, 0], [57, 8, 0], [58, 8, 0], [59, 8, 1], [0, 9, 4], [1, 9, 6], [2, 9, 2], [3, 9, 5], [4, 9, 4], [5, 9, 2], [6, 9, 2], [7, 9, 0], [8, 9, 5], [9, 9, 0], [10, 9, 0], [11, 9, 3], [21, 9, 0], [22, 9, 3], [23, 9, 6], [33, 9, 5], [34, 9, 0], [35, 9, 0], [36, 9, 1], [37, 9, 0], [41, 9, 0], [42, 9, 2], [43, 9, 4], [44, 9, 3], [51, 9, 5], [52, 9, 5], [57, 9, 0], [58, 9, 0], [59, 9, 5], [60, 9, 2], [61, 9, 3], [62, 9, 3], [63, 9, 1], [21, 10, 1], [22, 10, 3], [23, 10, 3], [29, 10, 1], [30, 10, 0], [31, 10, 3], [32, 10, 0], [33, 10, 6], [34, 10, 0], [35, 10, 5], [36, 10, 0], [37, 10, 5], [41, 10, 4], [42, 10, 0], [43, 10, 3], [44, 10, 0], [51, 10, 4], [52, 10, 7], [59, 10, 5], [60, 10, 5], [61, 10, 0], [62, 10, 0], [63, 10, 0], [64, 10, 0], [21, 11, 0], [22, 11, 4], [23, 11, 0], [28, 11, 0], [29, 11, 4], [30, 11, 3], [31, 11, 0], [32, 11, 0], [35, 11, 0], [36, 11, 6], [37, 11, 2], [41, 11, 1], [42, 11, 6], [43, 11, 6], [44, 11, 5], [51, 11, 0], [52, 11, 1], [63, 11, 0], [64, 11, 2], [65, 11, 0], [2, 12, 2], [3, 12, 6], [4, 12, 0], [5, 12, 3], [6, 12, 3], [7, 12, 4], [8, 12, 0], [9, 12, 3], [10, 12, 0], [11, 12, 5], [12, 12, 0], [13, 12, 0], [14, 12, 4], [21, 12, 0], [22, 12, 0], [23, 12, 4], [27, 12, 0], [28, 12, 4], [29, 12, 5], [35, 12, 4], [36, 12, 1], [37, 12, 1], [41, 12, 0], [42, 12, 2], [43, 12, 5], [44, 12, 3], [50, 12, 3], [51, 12, 3], [52, 12, 0], [55, 12, 3], [56, 12, 0], [63, 12, 2], [64, 12, 1], [65, 12, 4], [1, 13, 1], [2, 13, 0], [3, 13, 0], [4, 13, 5], [5, 13, 1], [6, 13, 2], [7, 13, 2], [8, 13, 0], [9, 13, 0], [10, 13, 0], [11, 13, 1], [12, 13, 3], [13, 13, 0], [21, 13, 0], [22, 13, 0], [23, 13, 0], [27, 13, 0], [28, 13, 5], [29, 13, 2], [35, 13, 4], [36, 13, 0], [37, 13, 0], [41, 13, 0], [42, 13, 0], [43, 13, 0], [44, 13, 5], [45, 13, 3], [50, 13, 5], [51, 13, 0], [52, 13, 0], [55, 13, 2], [56, 13, 5], [57, 13, 0], [63, 13, 4], [64, 13, 6], [65, 13, 2], [1, 14, 5], [2, 14, 0], [3, 14, 5], [4, 14, 0], [5, 14, 0], [6, 14, 0], [7, 14, 5], [8, 14, 0], [9, 14, 0], [10, 14, 6], [11, 14, 2], [12, 14, 3], [13, 14, 1], [21, 14, 5], [22, 14, 0], [23, 14, 2], [27, 14, 1], [28, 14, 0], [29, 14, 1], [34, 14, 6], [35, 14, 5], [36, 14, 0], [37, 14, 2], [41, 14, 0], [42, 14, 0], [43, 14, 0], [44, 14, 0], [45, 14, 0], [46, 14, 0], [47, 14, 4], [48, 14, 5], [49, 14, 2], [50, 14, 1], [51, 14, 4], [55, 14, 0], [56, 14, 0], [57, 14, 4], [63, 14, 5], [64, 14, 0], [65, 14, 0], [0, 15, 6], [1, 15, 5], [2, 15, 1], [3, 15, 6], [4, 15, 5], [5, 15, 3], [6, 15, 3], [7, 15, 1], [8, 15, 5], [9, 15, 0], [10, 15, 6], [11, 15, 1], [12, 15, 5], [21, 15, 0], [22, 15, 1], [23, 15, 0], [27, 15, 2], [28, 15, 0], [29, 15, 0], [30, 15, 0], [31, 15, 0], [32, 15, 0], [33, 15, 1], [34, 15, 2], [36, 15, 0], [37, 15, 2], [38, 15, 0], [41, 15, 2], [42, 15, 0], [43, 15, 2], [45, 15, 0], [46, 15, 0], [47, 15, 6], [48, 15, 1], [49, 15, 0], [50, 15, 1], [56, 15, 1], [57, 15, 6], [58, 15, 0], [59, 15, 0], [60, 15, 0], [61, 15, 0], [62, 15, 2], [63, 15, 4], [64, 15, 0], [0, 16, 4], [1, 16, 2], [2, 16, 0], [3, 16, 0], [4, 16, 0], [5, 16, 0], [6, 16, 0], [7, 16, 0], [8, 16, 6], [9, 16, 0], [10, 16, 0], [11, 16, 1], [21, 16, 6], [22, 16, 5], [23, 16, 2], [28, 16, 5], [29, 16, 0], [30, 16, 5], [31, 16, 4], [32, 16, 0], [33, 16, 3], [36, 16, 6], [37, 16, 3], [38, 16, 3], [41, 16, 0], [42, 16, 0], [43, 16, 3], [47, 16, 2], [48, 16, 6], [49, 16, 0], [57, 16, 6], [58, 16, 1], [59, 16, 2], [60, 16, 4], [61, 16, 5], [62, 16, 0], [63, 16, 3]];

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
