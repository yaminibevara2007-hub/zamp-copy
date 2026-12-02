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

  var PALETTE = ["#d9d9d9", "#838383", "#6eaafe", "#93c5fd", "#7c3aed", "#53233f", "#672b4b", "#3b663a", "#a7b89c", "#111111"];
  var COLOR_WEIGHTS = [0, 0, 0, 1, 2, 3, 4, 4, 5, 5, 6, 7, 8, 9];

  function sampleCanvasToDots(off, alphaThreshold) {
    var octx = off.getContext("2d");
    if (!octx) return null;
    var img = octx.getImageData(0, 0, off.width, off.height).data;
    var minX = off.width;
    var maxX = -1;
    var minY = off.height;
    var maxY = -1;

    for (var y = 0; y < off.height; y++) {
      for (var x = 0; x < off.width; x++) {
        var alpha = img[(y * off.width + x) * 4 + 3];
        if (alpha >= alphaThreshold) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX < minX || maxY < minY) return null;

    var dotRng = mulberry32(20261201);
    var dots = [];
    for (var py = minY; py <= maxY; py++) {
      for (var px = minX; px <= maxX; px++) {
        var a = img[(py * off.width + px) * 4 + 3];
        if (a >= alphaThreshold) {
          var colorIdx = COLOR_WEIGHTS[Math.floor(dotRng() * COLOR_WEIGHTS.length)];
          dots.push([px - minX, py - minY, colorIdx]);
        }
      }
    }

    return {
      cols: maxX - minX + 1,
      rows: maxY - minY + 1,
      dots: dots
    };
  }

  function generateLockupDots(text, symbolImg) {
    if (typeof document === "undefined") {
      return { cols: 1, rows: 1, dots: [[0, 0, 7]] };
    }
    var off = document.createElement("canvas");
    off.width = 360;
    off.height = 40;
    var octx = off.getContext("2d");
    if (!octx) {
      return { cols: 1, rows: 1, dots: [[0, 0, 7]] };
    }
    octx.clearRect(0, 0, off.width, off.height);
    octx.fillStyle = "#000000";
    octx.font = '700 22px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    octx.textBaseline = "middle";

    var centerY = Math.floor(off.height / 2);
    var symHeight = 18;
    var symWidth = 0;
    var gap = 9;
    var startX = 6;

    if (symbolImg && symbolImg.naturalWidth && symbolImg.naturalHeight) {
      symWidth = Math.round(symHeight * (symbolImg.naturalWidth / symbolImg.naturalHeight));
      octx.drawImage(symbolImg, startX, Math.round(centerY - symHeight / 2), symWidth, symHeight);
    }

    var textX = symWidth > 0 ? startX + symWidth + gap : startX;
    // Draw text with natural, tight letter spacing
    octx.fillText(text, textX, centerY);

    return sampleCanvasToDots(off, 92) || { cols: 1, rows: 1, dots: [[0, 0, 7]] };
  }

  var WORDMARK = generateLockupDots("THE RAISE LABS", null);
  var GRID_COLS = WORDMARK.cols;
  var GRID_ROWS = WORDMARK.rows;
  var LOGO_DOTS = WORDMARK.dots;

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
    function buildParticles() {
      rng = mulberry32(20261128);
      return LOGO_DOTS.map(function (entry, idx) {
        var col = entry[0];
        var row = entry[1];
        var colorIdx = entry[2];
        var color = PALETTE[colorIdx];
        var angle = rng() * Math.PI * 2;
        var dist = 0.6 + rng() * 1.4;
        // Stagger wave roughly left-to-right with organic jitter, matching reference video
        var colNorm = col / Math.max(1, GRID_COLS - 1);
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
    }
    var particles = buildParticles();

    var wordmarkAttr = container.getAttribute("data-wordmark") || "THE RAISE LABS";
    var symbolSrc = container.getAttribute("data-symbol-src");

    var initialLockup = generateLockupDots(wordmarkAttr, null);
    if (initialLockup && initialLockup.dots.length > 10) {
      GRID_COLS = initialLockup.cols;
      GRID_ROWS = initialLockup.rows;
      LOGO_DOTS = initialLockup.dots;
      particles = buildParticles();
    }

    var pointer = { active: false, x: -9999, y: -9999, prevX: -9999, prevY: -9999 };
    var hasEntered = false;
    var isInView = false;
    var animElapsed = 0;
    var rafId = null;
    var lastTime = 0;

    if (symbolSrc && typeof Image !== "undefined") {
      var symImg = new Image();
      symImg.onload = function () {
        var combined = generateLockupDots(wordmarkAttr, symImg);
        if (combined && combined.dots.length > 10) {
          GRID_COLS = combined.cols;
          GRID_ROWS = combined.rows;
          LOGO_DOTS = combined.dots;
          particles = buildParticles();
          computeLayout();
          if (hasEntered) {
            for (var k = 0; k < particles.length; k++) {
              particles[k].x = particles[k].homeX;
              particles[k].y = particles[k].homeY;
              particles[k].settledFactor = 1;
            }
          }
        }
      };
      symImg.src = symbolSrc;
    }

    function computeLayout() {
      var prevWidth = width;
      var rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fit wordmark grid cleanly with balanced breathing room for shatter scatter
      var padX = width * 0.015;
      var padY = height * 0.15;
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
