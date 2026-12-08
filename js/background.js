(function () {
  var canvas = document.getElementById('ambient-canvas');
  var root = document.documentElement;
  var bgButtons = document.querySelectorAll('[data-bg-pick]');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var CELL = 6;
  var DAMP = 0.95;

  var width = 0;
  var height = 0;
  var dpr = 1;
  var rafId = 0;
  var activeMode = 'off';
  var palette = null;
  var pointer = { x: -9999, y: -9999, prevX: -9999, prevY: -9999, active: false, down: false };
  var lastScrollY = window.scrollY || 0;
  var lastScrollSpawn = 0;

  /* Offscreen 2D shallow water wave grid */
  var cols = 0;
  var rows = 0;
  var wA = null;
  var wB = null;
  var offCanvas = document.createElement('canvas');
  var offCtx = offCanvas.getContext('2d');
  var offImg = null;
  var lastAmbientDrop = 0;
  var nextDropInterval = 1100;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function parseColor(raw, fallback) {
    var str = (raw || '').trim();
    if (str.charAt(0) === '#') {
      var hex = str.slice(1);
      if (hex.length === 3) {
        hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      }
      if (hex.length === 6) {
        return [
          parseInt(hex.slice(0, 2), 16),
          parseInt(hex.slice(2, 4), 16),
          parseInt(hex.slice(4, 6), 16)
        ];
      }
    }
    var m = str.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
    if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
    return fallback;
  }

  function rgba(rgb, alpha) {
    return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + alpha + ')';
  }

  function isDarkScheme() {
    return root.getAttribute('data-color-scheme') === 'dark';
  }

  function readPalette() {
    var cs = getComputedStyle(root);
    palette = {
      fg: parseColor(cs.getPropertyValue('--fg'), [27, 25, 23]),
      accent: parseColor(cs.getPropertyValue('--accent'), [37, 70, 122]),
      muted: parseColor(cs.getPropertyValue('--muted'), [120, 113, 108])
    };
  }

  function marginWidth() {
    return Math.max(0, (width - 900) / 2);
  }

  function pickMarginX() {
    var m = marginWidth();
    if (m < 65) return Math.random() * width;
    return Math.random() < 0.5
      ? Math.random() * (m - 12)
      : width - Math.random() * (m - 12);
  }

  function initWaterGrid() {
    cols = Math.max(16, Math.ceil(width / CELL));
    rows = Math.max(16, Math.ceil(height / CELL));
    wA = new Float32Array(cols * rows);
    wB = new Float32Array(cols * rows);
    offCanvas.width = cols;
    offCanvas.height = rows;
    if (offCtx) {
      offImg = offCtx.createImageData(cols, rows);
    }
  }

  function dropWave(px, py, amp, rad) {
    if (!wA || cols < 4 || rows < 4) return;
    var cx = Math.floor(px / CELL);
    var cy = Math.floor(py / CELL);
    var r = rad || 3;
    var r2 = r * r;
    for (var dy = -r; dy <= r; dy++) {
      var y = cy + dy;
      if (y <= 0 || y >= rows - 1) continue;
      for (var dx = -r; dx <= r; dx++) {
        var x = cx + dx;
        if (x <= 0 || x >= cols - 1) continue;
        var d2 = dx * dx + dy * dy;
        if (d2 <= r2) {
          var falloff = 1 - Math.sqrt(d2) / (r + 0.5);
          var idx = y * cols + x;
          wA[idx] = clamp(wA[idx] + amp * falloff, -130, 130);
        }
      }
    }
  }

  function wakeLine(x0, y0, x1, y1, amp, rad) {
    var dist = Math.hypot(x1 - x0, y1 - y0);
    var steps = Math.max(1, Math.min(10, Math.ceil(dist / 14)));
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      dropWave(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, amp, rad);
    }
  }

  function stepWater(t) {
    if (!wA || !wB || !offImg) return;
    if (t - lastAmbientDrop > nextDropInterval) {
      lastAmbientDrop = t;
      nextDropInterval = 800 + Math.random() * 700;
      dropWave(pickMarginX(), (0.08 + Math.random() * 0.84) * height, 26 + Math.random() * 20, 3);
    }

    for (var y = 1; y < rows - 1; y++) {
      var row = y * cols;
      for (var x = 1; x < cols - 1; x++) {
        var idx = row + x;
        var avg = (wA[idx - 1] + wA[idx + 1] + wA[idx - cols] + wA[idx + cols]) * 0.5;
        wB[idx] = (avg - wB[idx]) * DAMP;
      }
    }
    var tmp = wA;
    wA = wB;
    wB = tmp;
  }

  function renderWater() {
    if (!wA || !offImg || !offCtx) return;
    var data = offImg.data;
    var fg = palette.fg;
    var ac = palette.accent;
    var dark = isDarkScheme();
    var crestGain = dark ? 4.4 : 3.6;
    var troughGain = dark ? 5.2 : 4.4;

    for (var y = 1; y < rows - 1; y++) {
      var row = y * cols;
      for (var x = 1; x < cols - 1; x++) {
        var idx = row + x;
        var p = idx * 4;
        var h = wA[idx];
        var dx = wA[idx + 1] - wA[idx - 1];
        var dy = wA[idx + cols] - wA[idx - cols];
        if (Math.abs(h) < 0.08 && Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08) {
          data[p + 3] = 0;
          continue;
        }
        var light = dx * 0.55 + dy * 0.75 + h * 0.14;
        if (light >= 0) {
          data[p] = fg[0];
          data[p + 1] = fg[1];
          data[p + 2] = fg[2];
          data[p + 3] = Math.min(130, (light * crestGain) | 0);
        } else {
          data[p] = ac[0];
          data[p + 1] = ac[1];
          data[p + 2] = ac[2];
          data[p + 3] = Math.min(145, ((-light) * troughGain) | 0);
        }
      }
    }
    offCtx.putImageData(offImg, 0, 0);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(offCanvas, 0, 0, width, height);
    ctx.restore();
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initWaterGrid();
  }

  /* =========================================================
     Renderer: Koi (Shallow Water Wave Layer + Full-Bodied Koi)
     ========================================================= */
  var koiState = { fish: [], splashes: [], droplets: [], initialized: false, lastCount: 0 };

  function koiTargetCount() {
    return width > 980 ? 3 : 2;
  }

  function buildKoi(index) {
    var scales = [1.0, 0.84, 0.72];
    var baseLen = clamp(width * 0.095, 96, 152);
    var len = baseLen * scales[index % scales.length];
    var margin = marginWidth();
    var gutterMode = margin >= 90;
    var lane = index % 2;
    var startX = gutterMode
      ? (lane === 0 ? margin * (0.35 + Math.random() * 0.4) : width - margin * (0.35 + Math.random() * 0.4))
      : width * (0.2 + Math.random() * 0.6);
    var startY = height * (0.18 + Math.random() * 0.64);
    var angle = (Math.random() - 0.5) * Math.PI * 0.6 + (lane === 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
    var segCount = 14;
    var segLen = len / (segCount - 1);
    var spine = [];
    for (var i = 0; i < segCount; i++) {
      spine.push({
        x: startX - Math.cos(angle) * segLen * i,
        y: startY - Math.sin(angle) * segLen * i
      });
    }
    return {
      len: len,
      segCount: segCount,
      segLen: segLen,
      lane: lane,
      x: startX,
      y: startY,
      angle: angle,
      speed: 0.75 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      finPhase: Math.random() * Math.PI * 2,
      turnNoise: Math.random() * 100,
      flick: 0,
      burst: 0,
      z: 0,
      vz: 0,
      leapCooldown: 260 + Math.random() * 340,
      spine: spine,
      patches: [
        { tStart: 0.08, tEnd: 0.28, offset: -0.08, rx: 0.14, ry: 0.85 },
        { tStart: 0.38, tEnd: 0.62, offset: 0.14, rx: 0.15, ry: 0.82 },
        { tStart: 0.68, tEnd: 0.82, offset: -0.06, rx: 0.09, ry: 0.65 }
      ]
    };
  }

  function ensureKoiCount() {
    var target = koiTargetCount();
    if (!koiState.initialized || koiState.lastCount !== target) {
      koiState.initialized = true;
      koiState.lastCount = target;
      koiState.fish = [];
      for (var i = 0; i < target; i++) {
        koiState.fish.push(buildKoi(i));
      }
    }
  }

  function koiWidth(t, wmax) {
    if (t < 0.18) {
      return Math.sin((t / 0.18) * (Math.PI / 2)) * wmax * 0.94;
    }
    if (t < 0.35) {
      return wmax * (0.94 + 0.06 * Math.sin(((t - 0.18) / 0.17) * Math.PI));
    }
    var tailT = clamp((t - 0.35) / 0.65, 0, 1);
    return wmax * (0.09 + 0.91 * Math.pow(1 - tailT, 1.38));
  }

  function traceBodyOutline(leftPts, rightPts) {
    var n = leftPts.length;
    ctx.beginPath();
    ctx.moveTo(leftPts[0].x, leftPts[0].y);
    for (var i = 1; i < n - 1; i++) {
      var mx = (leftPts[i].x + leftPts[i + 1].x) * 0.5;
      var my = (leftPts[i].y + leftPts[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(leftPts[i].x, leftPts[i].y, mx, my);
    }
    ctx.lineTo(leftPts[n - 1].x, leftPts[n - 1].y);
    ctx.lineTo(rightPts[n - 1].x, rightPts[n - 1].y);
    for (var j = n - 2; j > 0; j--) {
      var mx2 = (rightPts[j].x + rightPts[j - 1].x) * 0.5;
      var my2 = (rightPts[j].y + rightPts[j - 1].y) * 0.5;
      ctx.quadraticCurveTo(rightPts[j].x, rightPts[j].y, mx2, my2);
    }
    ctx.quadraticCurveTo(rightPts[0].x, rightPts[0].y, leftPts[0].x, leftPts[0].y);
    ctx.closePath();
  }

  function drawFinPair(anchor, tangentAngle, sideWidth, finLen, sweep, flutter, fillStyle, strokeStyle) {
    for (var side = -1; side <= 1; side += 2) {
      var baseX = anchor.x + Math.cos(tangentAngle + side * Math.PI * 0.5) * sideWidth * 0.72;
      var baseY = anchor.y + Math.sin(tangentAngle + side * Math.PI * 0.5) * sideWidth * 0.72;
      var finAngle = tangentAngle + side * (sweep + flutter * 0.25);
      var tipX = baseX + Math.cos(finAngle) * finLen;
      var tipY = baseY + Math.sin(finAngle) * finLen;
      var backX = baseX - Math.cos(tangentAngle) * finLen * 0.55;
      var backY = baseY - Math.sin(tangentAngle) * finLen * 0.55;
      var ctrlX = (baseX + tipX) * 0.5 + Math.cos(finAngle - side * 0.4) * finLen * 0.35;
      var ctrlY = (baseY + tipY) * 0.5 + Math.sin(finAngle - side * 0.4) * finLen * 0.35;

      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
      ctx.quadraticCurveTo((tipX + backX) * 0.5, (tipY + backY) * 0.5, backX, backY);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();

      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 0.75;
      for (var r = 1; r <= 3; r++) {
        var frac = r / 4;
        ctx.beginPath();
        ctx.moveTo(baseX, baseY);
        ctx.lineTo(
          tipX * (1 - frac * 0.35) + backX * (frac * 0.35),
          tipY * (1 - frac * 0.35) + backY * (frac * 0.35)
        );
        ctx.stroke();
      }
    }
  }

  function drawCaudalTail(tailPt, prevPt, tailAngle, len, phase, flick, finFill, veilFill, rayStroke) {
    var wag = Math.sin(phase - 3.6) * (0.28 + flick * 0.42);
    var tLen = len * 0.22;
    var spread = 0.46;

    function traceLobe(scaleLen, scaleSpread) {
      var l = tLen * scaleLen;
      var sp = spread * scaleSpread;
      var a1 = tailAngle + Math.PI + wag + sp;
      var a2 = tailAngle + Math.PI + wag - sp;
      var midA = tailAngle + Math.PI + wag * 1.15;
      var tip1X = tailPt.x + Math.cos(a1) * l;
      var tip1Y = tailPt.y + Math.sin(a1) * l;
      var tip2X = tailPt.x + Math.cos(a2) * l;
      var tip2Y = tailPt.y + Math.sin(a2) * l;
      var forkX = tailPt.x + Math.cos(midA) * l * 0.58;
      var forkY = tailPt.y + Math.sin(midA) * l * 0.58;

      ctx.beginPath();
      ctx.moveTo(prevPt.x, prevPt.y);
      ctx.quadraticCurveTo(tailPt.x, tailPt.y, tip1X, tip1Y);
      ctx.quadraticCurveTo(forkX, forkY, tip2X, tip2Y);
      ctx.quadraticCurveTo(tailPt.x, tailPt.y, prevPt.x, prevPt.y);
      ctx.closePath();
    }

    traceLobe(1.16, 1.08);
    ctx.fillStyle = veilFill;
    ctx.fill();

    traceLobe(1.0, 0.94);
    ctx.fillStyle = finFill;
    ctx.fill();

    ctx.strokeStyle = rayStroke;
    ctx.lineWidth = 0.8;
    for (var r = -2; r <= 2; r++) {
      var ra = tailAngle + Math.PI + wag + r * 0.16;
      var rl = tLen * (r === 0 ? 0.62 : 0.92);
      ctx.beginPath();
      ctx.moveTo(tailPt.x, tailPt.y);
      ctx.lineTo(tailPt.x + Math.cos(ra) * rl, tailPt.y + Math.sin(ra) * rl);
      ctx.stroke();
    }
  }

  function stepAndDrawKoi(t) {
    ensureKoiCount();
    var margin = marginWidth();
    var gutterMode = margin >= 90;
    var dark = isDarkScheme();

    var bodyRgb = dark ? [255, 150, 70] : [236, 118, 40];
    var patchRgb = dark ? [255, 70, 30] : [214, 48, 20];
    var bodyAlpha = dark ? 0.64 : 0.74;
    var patchAlpha = dark ? 0.68 : 0.78;
    var finFill = rgba(dark ? [255, 196, 140] : [245, 175, 120], dark ? 0.28 : 0.36);
    var veilFill = rgba(dark ? [255, 220, 185] : [252, 208, 165], dark ? 0.14 : 0.18);
    var rayStroke = rgba(dark ? [255, 210, 170] : [180, 72, 28], 0.24);

    for (var s = koiState.splashes.length - 1; s >= 0; s--) {
      var sp = koiState.splashes[s];
      sp.r += 1.4;
      sp.alpha *= 0.94;
      if (sp.alpha < 0.015) {
        koiState.splashes.splice(s, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(palette.accent, sp.alpha);
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }

    for (var d = koiState.droplets.length - 1; d >= 0; d--) {
      var dr = koiState.droplets[d];
      dr.x += dr.vx;
      dr.y += dr.vy;
      dr.vy += 0.08;
      dr.alpha *= 0.93;
      if (dr.alpha < 0.02) {
        koiState.droplets.splice(d, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(dr.x, dr.y, dr.r, 0, Math.PI * 2);
      ctx.fillStyle = rgba(palette.fg, dr.alpha);
      ctx.fill();
    }

    for (var i = 0; i < koiState.fish.length; i++) {
      var f = koiState.fish[i];
      f.flick *= 0.94;
      f.burst *= 0.95;

      if (f.z > 0) {
        f.z += f.vz;
        f.vz -= 0.16;
        if (Math.random() < 0.45) {
          koiState.droplets.push({
            x: f.x + (Math.random() - 0.5) * 14,
            y: f.y - 0.75 * f.z + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 1.1,
            vy: -0.4 - Math.random() * 0.8,
            r: 1.2 + Math.random() * 1.2,
            alpha: 0.45
          });
        }
        if (f.z <= 0) {
          f.z = 0;
          f.vz = 0;
          f.leapCooldown = 360 + Math.random() * 420;
          dropWave(f.x, f.y, 48, 3);
          koiState.splashes.push({ x: f.x, y: f.y, r: 5, alpha: 0.38 });
        }
      } else {
        f.leapCooldown -= 1;
        if (f.leapCooldown <= 0 && f.burst < 0.15) {
          f.z = 0.1;
          f.vz = 3.2 + Math.random() * 0.8;
          dropWave(f.x, f.y, 38, 3);
          koiState.splashes.push({ x: f.x, y: f.y, r: 4, alpha: 0.3 });
        }
      }

      f.phase += 0.08 + f.speed * 0.05 + f.flick * 0.14;
      f.finPhase += 0.1 + f.flick * 0.12;
      f.turnNoise += 0.012;
      f.angle += Math.sin(f.turnNoise + i * 2.1) * 0.018;

      if (gutterMode) {
        var leftBound = margin - 26;
        var rightBound = width - margin + 26;
        if (f.lane === 0 && f.x > leftBound) {
          var targetAngleL = Math.atan2(height * 0.5 - f.y, margin * 0.45 - f.x);
          f.angle += Math.sin(targetAngleL - f.angle) * 0.065;
        } else if (f.lane === 1 && f.x < rightBound) {
          var targetAngleR = Math.atan2(height * 0.5 - f.y, width - margin * 0.45 - f.x);
          f.angle += Math.sin(targetAngleR - f.angle) * 0.065;
        }
      }

      var stepSpeed = f.speed * (1 + f.burst * 1.45);
      f.x += Math.cos(f.angle) * stepSpeed;
      f.y += Math.sin(f.angle) * stepSpeed;

      if (f.x < -f.len) f.x = width + f.len * 0.6;
      if (f.x > width + f.len) f.x = -f.len * 0.6;
      if (f.y < -f.len) f.y = height + f.len * 0.6;
      if (f.y > height + f.len) f.y = -f.len * 0.6;

      /* Update 14-segment fluid spine */
      f.spine[0].x = f.x;
      f.spine[0].y = f.y;
      for (var sIdx = 1; sIdx < f.segCount; sIdx++) {
        var prev = f.spine[sIdx - 1];
        var curr = f.spine[sIdx];
        var dx = curr.x - prev.x;
        var dy = curr.y - prev.y;
        var segAngle = Math.atan2(dy, dx);
        var frac = sIdx / (f.segCount - 1);
        var wave = Math.sin(f.phase - sIdx * 0.52) * frac * f.len * 0.016 * (1 + f.flick * 0.9);
        var perpX = -Math.sin(segAngle) * wave;
        var perpY = Math.cos(segAngle) * wave;
        curr.x = prev.x + Math.cos(segAngle) * f.segLen + perpX;
        curr.y = prev.y + Math.sin(segAngle) * f.segLen + perpY;
      }

      var liftY = -0.75 * f.z;
      var leapScale = 1 + f.z * 0.004;
      var wmax = f.len * 0.115 * leapScale;

      var leftPts = [];
      var rightPts = [];
      var shadowLeft = [];
      var shadowRight = [];
      var shX = 7 + f.z * 0.35;
      var shY = 10 + f.z * 0.5;

      for (var k = 0; k < f.segCount; k++) {
        var p = f.spine[k];
        var pNext = k < f.segCount - 1 ? f.spine[k + 1] : f.spine[k - 1];
        var dir = k < f.segCount - 1
          ? Math.atan2(p.y - pNext.y, p.x - pNext.x)
          : Math.atan2(f.spine[k - 1].y - p.y, f.spine[k - 1].x - p.x);
        var nx = -Math.sin(dir);
        var ny = Math.cos(dir);
        var w = koiWidth(k / (f.segCount - 1), wmax);
        var lx = p.x + nx * w;
        var ly = p.y + liftY + ny * w;
        var rx = p.x - nx * w;
        var ry = p.y + liftY - ny * w;
        leftPts.push({ x: lx, y: ly });
        rightPts.push({ x: rx, y: ry });
        shadowLeft.push({ x: p.x + shX + nx * w * 0.95, y: p.y + shY + ny * w * 0.95 });
        shadowRight.push({ x: p.x + shX - nx * w * 0.95, y: p.y + shY - ny * w * 0.95 });
      }

      /* 1. Soft underwater shadow */
      traceBodyOutline(shadowLeft, shadowRight);
      ctx.fillStyle = rgba(dark ? [0, 0, 0] : [20, 18, 16], dark ? 0.35 : 0.12);
      ctx.fill();

      /* 2. Fins (pectoral, pelvic, caudal) */
      var pectDir = Math.atan2(f.spine[2].y - f.spine[4].y, f.spine[2].x - f.spine[4].x);
      drawFinPair(
        { x: f.spine[3].x, y: f.spine[3].y + liftY },
        pectDir,
        koiWidth(3 / (f.segCount - 1), wmax),
        f.len * 0.18 * leapScale,
        2.15,
        Math.sin(f.finPhase),
        finFill,
        rayStroke
      );

      var pelvDir = Math.atan2(f.spine[6].y - f.spine[8].y, f.spine[6].x - f.spine[8].x);
      drawFinPair(
        { x: f.spine[7].x, y: f.spine[7].y + liftY },
        pelvDir,
        koiWidth(7 / (f.segCount - 1), wmax),
        f.len * 0.11 * leapScale,
        2.25,
        Math.sin(f.finPhase - 1.1),
        finFill,
        rayStroke
      );

      var tailPt = { x: f.spine[f.segCount - 1].x, y: f.spine[f.segCount - 1].y + liftY };
      var prevTail = { x: f.spine[f.segCount - 2].x, y: f.spine[f.segCount - 2].y + liftY };
      var tailAngle = Math.atan2(prevTail.y - tailPt.y, prevTail.x - tailPt.x);
      drawCaudalTail(tailPt, prevTail, tailAngle, f.len * leapScale, f.phase, f.flick, finFill, veilFill, rayStroke);

      /* 3. Warm Kohaku Body + Clipped Dorsal Patches + Sheen */
      traceBodyOutline(leftPts, rightPts);
      ctx.fillStyle = rgba(bodyRgb, bodyAlpha);
      ctx.fill();

      ctx.save();
      traceBodyOutline(leftPts, rightPts);
      ctx.clip();

      for (var pIdx = 0; pIdx < f.patches.length; pIdx++) {
        var pt = f.patches[pIdx];
        var segIdx = Math.min(f.segCount - 2, Math.floor(((pt.tStart + pt.tEnd) * 0.5) * (f.segCount - 1)));
        var spPt = f.spine[segIdx];
        var spNext = f.spine[segIdx + 1];
        var pAngle = Math.atan2(spPt.y - spNext.y, spPt.x - spNext.x);
        var pW = koiWidth(segIdx / (f.segCount - 1), wmax);
        ctx.save();
        ctx.translate(spPt.x, spPt.y + liftY);
        ctx.rotate(pAngle);
        ctx.beginPath();
        ctx.ellipse(0, pt.offset * pW, f.len * pt.rx, pW * pt.ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = rgba(patchRgb, patchAlpha);
        ctx.fill();
        ctx.restore();
      }

      /* Glossy wet shoulder sheen & rim highlight */
      var shPt = f.spine[2];
      var shNext = f.spine[3];
      var shAngle = Math.atan2(shPt.y - shNext.y, shPt.x - shNext.x);
      ctx.save();
      ctx.translate(shPt.x, shPt.y + liftY);
      ctx.rotate(shAngle);
      ctx.beginPath();
      ctx.ellipse(-f.len * 0.02, -wmax * 0.24, f.len * 0.14, wmax * 0.34, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, ' + (dark ? '0.18' : '0.24') + ')';
      ctx.fill();
      ctx.restore();

      ctx.restore();

      /* Subtle body rim */
      traceBodyOutline(leftPts, rightPts);
      ctx.strokeStyle = rgba(patchRgb, 0.22);
      ctx.lineWidth = 0.9;
      ctx.stroke();

      /* 4. Glossy eyes with specular glint */
      var head = f.spine[1];
      var headAngle = Math.atan2(f.spine[0].y - f.spine[2].y, f.spine[0].x - f.spine[2].x);
      var eyeDist = wmax * 0.56;
      var eyeR = Math.max(1.8, wmax * 0.14);
      for (var es = -1; es <= 1; es += 2) {
        var ex = head.x + Math.cos(headAngle + es * Math.PI * 0.5) * eyeDist;
        var ey = head.y + liftY + Math.sin(headAngle + es * Math.PI * 0.5) * eyeDist;
        ctx.beginPath();
        ctx.arc(ex, ey, eyeR, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(20, 16, 14, 0.85)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ex - eyeR * 0.28, ey - eyeR * 0.28, eyeR * 0.34, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.fill();
      }
    }
  }

  function drawKoiMode(t) {
    stepWater(t);
    renderWater();
    stepAndDrawKoi(t);
  }

  /* =========================================================
     Renderer: Field (Coulomb Dipole + Vector Needle Lattice + Carriers)
     ========================================================= */
  var fieldState = {
    poles: [],
    carriers: [],
    pulses: [],
    initialized: false,
    lastW: 0,
    lastH: 0
  };

  function buildFieldPoles() {
    var m = marginWidth();
    var wide = m >= 90;
    var leftX = wide ? m * 0.5 : width * 0.16;
    var rightX = wide ? width - m * 0.5 : width * 0.84;

    if (wide) {
      fieldState.poles = [
        { baseX: leftX, baseY: height * 0.28, x: leftX, y: height * 0.28, q: 1.0, phase: 0.2, rx: 18, ry: 22 },
        { baseX: leftX, baseY: height * 0.72, x: leftX, y: height * 0.72, q: -1.0, phase: 2.1, rx: 18, ry: 22 },
        { baseX: rightX, baseY: height * 0.70, x: rightX, y: height * 0.70, q: 1.0, phase: 1.3, rx: 18, ry: 22 },
        { baseX: rightX, baseY: height * 0.30, x: rightX, y: height * 0.30, q: -1.0, phase: 3.4, rx: 18, ry: 22 }
      ];
    } else {
      fieldState.poles = [
        { baseX: leftX, baseY: height * 0.32, x: leftX, y: height * 0.32, q: 0.9, phase: 0.4, rx: 14, ry: 18 },
        { baseX: rightX, baseY: height * 0.68, x: rightX, y: height * 0.68, q: -0.9, phase: 2.3, rx: 14, ry: 18 }
      ];
    }
  }

  function spawnCarrier(c) {
    var posPoles = [];
    for (var i = 0; i < fieldState.poles.length; i++) {
      if (fieldState.poles[i].q > 0) posPoles.push(fieldState.poles[i]);
    }
    var usePole = posPoles.length > 0 && Math.random() < 0.72;
    if (usePole) {
      var p = posPoles[(Math.random() * posPoles.length) | 0];
      var a = Math.random() * Math.PI * 2;
      var rad = 14 + Math.random() * 14;
      c.x = p.x + Math.cos(a) * rad;
      c.y = p.y + Math.sin(a) * rad;
    } else {
      c.x = pickMarginX();
      c.y = Math.random() * height;
    }
    c.vx = 0;
    c.vy = 0;
    c.trail = [];
    c.age = 0;
    c.maxAge = 240 + Math.random() * 220;
  }

  function initField() {
    if (fieldState.initialized && Math.abs(fieldState.lastW - width) < 4 && Math.abs(fieldState.lastH - height) < 4) {
      return;
    }
    fieldState.initialized = true;
    fieldState.lastW = width;
    fieldState.lastH = height;
    buildFieldPoles();
    fieldState.carriers = [];
    for (var i = 0; i < 50; i++) {
      var c = { r: 2.1 + Math.random() * 1.4, accent: i % 2 === 0, trail: [] };
      spawnCarrier(c);
      c.age = Math.random() * c.maxAge;
      fieldState.carriers.push(c);
    }
  }

  function evalCoulombField(x, y) {
    var ex = 0;
    var ey = 0;
    var eps = 900;
    for (var i = 0; i < fieldState.poles.length; i++) {
      var p = fieldState.poles[i];
      var dx = x - p.x;
      var dy = y - p.y;
      var d2 = dx * dx + dy * dy + eps;
      var inv = p.q / (d2 * Math.sqrt(d2));
      ex += dx * inv;
      ey += dy * inv;
    }
    if (pointer.active) {
      var qProbe = pointer.down ? 3.8 : -1.8;
      var pdx = x - pointer.x;
      var pdy = y - pointer.y;
      var pd2 = pdx * pdx + pdy * pdy + 1100;
      var pinv = qProbe / (pd2 * Math.sqrt(pd2));
      ex += pdx * pinv;
      ey += pdy * pinv;
    }
    return { ex: ex, ey: ey };
  }

  function drawFieldMode(t) {
    initField();
    var m = marginWidth();
    var wide = m >= 90;
    var dark = isDarkScheme();
    var posRgb = dark ? [255, 140, 96] : [224, 98, 58];
    var negRgb = palette.accent;

    /* 1. Breathe dipole poles in calm figure-eight orbits */
    for (var i = 0; i < fieldState.poles.length; i++) {
      var p = fieldState.poles[i];
      var s = t * 0.00038 + p.phase;
      p.x = p.baseX + Math.sin(s) * p.rx;
      p.y = p.baseY + Math.sin(s * 2) * p.ry;
    }

    /* 2. Expanding equipotential click pulse rings */
    for (var puIdx = fieldState.pulses.length - 1; puIdx >= 0; puIdx--) {
      var pu = fieldState.pulses[puIdx];
      pu.r += 4.2;
      pu.alpha *= 0.955;
      if (pu.r > pu.maxR || pu.alpha < 0.01) {
        fieldState.pulses.splice(puIdx, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(pu.x, pu.y, pu.r, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(palette.accent, pu.alpha);
      ctx.lineWidth = 1.4;
      ctx.stroke();

      if (pu.r > 24) {
        ctx.beginPath();
        ctx.arc(pu.x, pu.y, pu.r * 0.65, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(posRgb, pu.alpha * 0.65);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    /* 3. Interactive Vector-Needle Lattice in margins */
    var step = 36;
    var needleHalf = 6;
    for (var gx = step * 0.5; gx < width; gx += step) {
      if (wide && gx > m + 12 && gx < width - m - 12) continue;
      for (var gy = step * 0.5; gy < height; gy += step) {
        var fVec = evalCoulombField(gx, gy);
        var mag = Math.hypot(fVec.ex, fVec.ey);
        if (mag < 1e-8) continue;
        var ux = fVec.ex / mag;
        var uy = fVec.ey / mag;

        var nearCursor = pointer.active ? Math.max(0, 1 - Math.hypot(gx - pointer.x, gy - pointer.y) / 200) : 0;
        var strengthAlpha = clamp(mag * 42000, 0.09, 0.24) + nearCursor * 0.18;
        var needleCol = pointer.down && nearCursor > 0.1 ? posRgb : palette.muted;

        ctx.beginPath();
        ctx.moveTo(gx - ux * needleHalf, gy - uy * needleHalf);
        ctx.lineTo(gx + ux * needleHalf, gy + uy * needleHalf);
        ctx.strokeStyle = rgba(needleCol, strengthAlpha);
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(gx + ux * needleHalf, gy + uy * needleHalf, 1.15, 0, Math.PI * 2);
        ctx.fillStyle = rgba(nearCursor > 0.2 ? palette.accent : palette.fg, strengthAlpha * 1.15);
        ctx.fill();
      }
    }

    /* 4. Dynamic RK2 Field Streamlines from positive poles */
    var streamCount = 8;
    var stepSize = 10;
    var maxSteps = 34;
    ctx.lineWidth = 1.15;
    for (var pIdx = 0; pIdx < fieldState.poles.length; pIdx++) {
      var src = fieldState.poles[pIdx];
      if (src.q <= 0) continue;
      for (var k = 0; k < streamCount; k++) {
        var ang = (k / streamCount) * Math.PI * 2 + 0.2;
        var sx = src.x + Math.cos(ang) * 14;
        var sy = src.y + Math.sin(ang) * 14;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        for (var st = 0; st < maxSteps; st++) {
          var k1 = evalCoulombField(sx, sy);
          var m1 = Math.hypot(k1.ex, k1.ey);
          if (m1 < 1e-8) break;
          var mx = sx + (k1.ex / m1) * (stepSize * 0.5);
          var my = sy + (k1.ey / m1) * (stepSize * 0.5);
          var k2 = evalCoulombField(mx, my);
          var m2 = Math.hypot(k2.ex, k2.ey);
          if (m2 < 1e-8) break;
          sx += (k2.ex / m2) * stepSize;
          sy += (k2.ey / m2) * stepSize;
          ctx.lineTo(sx, sy);

          if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) break;
          var hitSink = false;
          for (var s2 = 0; s2 < fieldState.poles.length; s2++) {
            var sink = fieldState.poles[s2];
            if (sink.q < 0 && Math.hypot(sx - sink.x, sy - sink.y) < 14) {
              hitSink = true;
              break;
            }
          }
          if (hitSink) break;
        }
        ctx.strokeStyle = rgba(palette.accent, dark ? 0.17 : 0.15);
        ctx.stroke();
      }
    }

    /* 5. Soft glowing pole halos (+ coral/amber, - accent) */
    for (var hIdx = 0; hIdx < fieldState.poles.length; hIdx++) {
      var hp = fieldState.poles[hIdx];
      var poleRgb = hp.q > 0 ? posRgb : negRgb;
      var halo = ctx.createRadialGradient(hp.x, hp.y, 0, hp.x, hp.y, 34);
      halo.addColorStop(0, rgba(poleRgb, dark ? 0.28 : 0.24));
      halo.addColorStop(1, rgba(poleRgb, 0));
      ctx.beginPath();
      ctx.arc(hp.x, hp.y, 34, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(hp.x, hp.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = rgba(poleRgb, 0.52);
      ctx.fill();
    }

    /* 6. Flowing charge carriers with tapered trails */
    for (var cIdx = 0; cIdx < fieldState.carriers.length; cIdx++) {
      var c = fieldState.carriers[cIdx];
      c.age += 1;
      var cf = evalCoulombField(c.x, c.y);
      var cmag = Math.hypot(cf.ex, cf.ey);
      if (cmag > 1e-8) {
        var speedBoost = clamp(cmag * 90000, 0.65, 2.4);
        c.vx = (cf.ex / cmag) * speedBoost;
        c.vy = (cf.ey / cmag) * speedBoost;
      }

      for (var puIdx2 = 0; puIdx2 < fieldState.pulses.length; puIdx2++) {
        var pulse = fieldState.pulses[puIdx2];
        var qx = c.x - pulse.x;
        var qy = c.y - pulse.y;
        var qd = Math.hypot(qx, qy);
        if (Math.abs(qd - pulse.r) < 40 && qd > 1) {
          c.vx += (qx / qd) * 2.2;
          c.vy += (qy / qd) * 2.2;
        }
      }

      c.x += c.vx;
      c.y += c.vy;
      c.trail.push({ x: c.x, y: c.y });
      if (c.trail.length > 7) c.trail.shift();

      var dead = c.age > c.maxAge || c.x < -30 || c.x > width + 30 || c.y < -30 || c.y > height + 30;
      if (!dead) {
        for (var sp = 0; sp < fieldState.poles.length; sp++) {
          if (fieldState.poles[sp].q < 0 && Math.hypot(c.x - fieldState.poles[sp].x, c.y - fieldState.poles[sp].y) < 12) {
            dead = true;
            break;
          }
        }
      }
      if (dead) {
        spawnCarrier(c);
        continue;
      }

      var col = c.accent ? palette.accent : posRgb;
      if (c.trail.length > 1) {
        for (var tr = 1; tr < c.trail.length; tr++) {
          var frac = tr / c.trail.length;
          ctx.beginPath();
          ctx.moveTo(c.trail[tr - 1].x, c.trail[tr - 1].y);
          ctx.lineTo(c.trail[tr].x, c.trail[tr].y);
          ctx.strokeStyle = rgba(col, frac * 0.28);
          ctx.lineWidth = c.r * frac * 0.9;
          ctx.stroke();
        }
      }

      var cGrad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r * 3.2);
      cGrad.addColorStop(0, rgba(col, 0.36));
      cGrad.addColorStop(1, rgba(col, 0));
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r * 3.2, 0, Math.PI * 2);
      ctx.fillStyle = cGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = rgba(col, 0.65);
      ctx.fill();
    }
  }

  /* =========================================================
     Renderer: Lattice (Interactive Hexagonal Crystal / Phonon Lattice)
     ========================================================= */
  var latticeState = {
    atoms: [],
    bonds: [],
    waves: [],
    initialized: false,
    lastW: 0,
    lastH: 0
  };

  function initLattice() {
    if (latticeState.initialized && Math.abs(latticeState.lastW - width) < 4 && Math.abs(latticeState.lastH - height) < 4) {
      return;
    }
    latticeState.initialized = true;
    latticeState.lastW = width;
    latticeState.lastH = height;
    latticeState.atoms = [];
    latticeState.bonds = [];

    var a = 36;
    var rowStep = a * Math.sqrt(3);
    var colStep = a * 1.5;
    var colsCount = Math.ceil(width / colStep) + 3;
    var rowsCount = Math.ceil(height / rowStep) + 3;
    var indexByKey = {};

    function addAtom(gx, gy, sub, key) {
      var idx = latticeState.atoms.length;
      latticeState.atoms.push({
        bx: gx,
        by: gy,
        x: gx,
        y: gy,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
        sub: sub,
        phase: (gx * 0.025 + gy * 0.03)
      });
      indexByKey[key] = idx;
      return idx;
    }

    for (var c = -1; c < colsCount; c++) {
      var x = c * colStep;
      var yOffset = (c & 1) ? rowStep * 0.5 : 0;
      for (var r = -1; r < rowsCount; r++) {
        var y = r * rowStep + yOffset;
        addAtom(x, y, 0, c + ':' + r + ':A');
        addAtom(x + a * 0.5, y + rowStep * 0.5, 1, c + ':' + r + ':B');
      }
    }

    /* Connect nearest honeycomb neighbors (distance ~ a) */
    var maxDist2 = (a * 1.18) * (a * 1.18);
    for (var i = 0; i < latticeState.atoms.length; i++) {
      var a1 = latticeState.atoms[i];
      if (a1.sub !== 0) continue;
      for (var j = 0; j < latticeState.atoms.length; j++) {
        var a2 = latticeState.atoms[j];
        if (a2.sub !== 1) continue;
        var dx = a1.bx - a2.bx;
        var dy = a1.by - a2.by;
        if (dx * dx + dy * dy <= maxDist2) {
          latticeState.bonds.push([i, j]);
        }
      }
    }
  }

  function drawLatticeMode(t) {
    initLattice();
    var dark = isDarkScheme();
    var atoms = latticeState.atoms;
    var bonds = latticeState.bonds;

    /* 1. Step radial phonon wave packets */
    for (var w = latticeState.waves.length - 1; w >= 0; w--) {
      var wv = latticeState.waves[w];
      wv.r += 5.4;
      wv.alpha *= 0.962;
      if (wv.r > wv.maxR || wv.alpha < 0.01) {
        latticeState.waves.splice(w, 1);
      }
    }

    /* 2. Step spring-damped atom physics + thermal breathing */
    for (var i = 0; i < atoms.length; i++) {
      var at = atoms[i];
      var breathX = Math.sin(t * 0.0011 + at.phase) * 1.1;
      var breathY = Math.cos(t * 0.0009 + at.phase * 1.3) * 1.1;

      /* Spring restoring force toward equilibrium */
      at.vx += -at.ox * 0.09;
      at.vy += -at.oy * 0.09;

      /* Pointer elastic perturbation */
      if (pointer.active) {
        var pdx = at.bx - pointer.x;
        var pdy = at.by - pointer.y;
        var pdist = Math.hypot(pdx, pdy);
        if (pdist > 1 && pdist < 155) {
          var force = (1 - pdist / 155) * (pointer.down ? 1.8 : 0.72);
          at.vx += (pdx / pdist) * force;
          at.vy += (pdy / pdist) * force;
        }
      }

      /* Radial phonon wave packet impulse */
      for (var w2 = 0; w2 < latticeState.waves.length; w2++) {
        var wv2 = latticeState.waves[w2];
        var wdx = at.bx - wv2.x;
        var wdy = at.by - wv2.y;
        var wdist = Math.hypot(wdx, wdy);
        var band = Math.abs(wdist - wv2.r);
        if (band < 36 && wdist > 1) {
          var wf = (1 - band / 36) * 1.45 * wv2.alpha * 2.1;
          at.vx += (wdx / wdist) * wf;
          at.vy += (wdy / wdist) * wf;
        }
      }

      at.vx *= 0.84;
      at.vy *= 0.84;
      at.ox = clamp(at.ox + at.vx, -18, 18);
      at.oy = clamp(at.oy + at.vy, -18, 18);
      at.x = at.bx + breathX + at.ox;
      at.y = at.by + breathY + at.oy;
    }

    /* 3. Draw honeycomb bonds (illuminated in --accent when strained) */
    for (var b = 0; b < bonds.length; b++) {
      var p1 = atoms[bonds[b][0]];
      var p2 = atoms[bonds[b][1]];
      var strain = (Math.hypot(p1.ox, p1.oy) + Math.hypot(p2.ox, p2.oy)) * 0.5;
      var hot = clamp(strain / 9, 0, 1);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      if (hot > 0.08) {
        ctx.strokeStyle = rgba(palette.accent, (dark ? 0.20 : 0.18) + hot * 0.36);
        ctx.lineWidth = 1.0 + hot * 0.9;
      } else {
        ctx.strokeStyle = rgba(palette.muted, dark ? 0.17 : 0.16);
        ctx.lineWidth = 0.95;
      }
      ctx.stroke();
    }

    /* 4. Draw two-sublattice atomic nodes */
    for (var n = 0; n < atoms.length; n++) {
      var node = atoms[n];
      var disp = Math.hypot(node.ox, node.oy);
      var glow = clamp(disp / 8, 0, 1);
      var nodeCol = (glow > 0.18 || node.sub === 1) ? palette.accent : palette.fg;
      var baseAlpha = node.sub === 1 ? (dark ? 0.30 : 0.28) : (dark ? 0.22 : 0.20);
      var radius = (node.sub === 1 ? 2.2 : 1.75) + glow * 1.4;

      if (glow > 0.15) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = rgba(palette.accent, glow * 0.18);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = rgba(nodeCol, baseAlpha + glow * 0.38);
      ctx.fill();
    }

    /* 5. Draw subtle expanding phonon wave ring */
    for (var w3 = 0; w3 < latticeState.waves.length; w3++) {
      var wv3 = latticeState.waves[w3];
      ctx.beginPath();
      ctx.arc(wv3.x, wv3.y, wv3.r, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(palette.accent, wv3.alpha * 0.45);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  var RENDERERS = {
    off: null,
    koi: drawKoiMode,
    field: drawFieldMode,
    lattice: drawLatticeMode
  };

  function syncButtons(mode) {
    bgButtons.forEach(function (btn) {
      var isMatch = btn.getAttribute('data-bg-pick') === mode;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function frame(t) {
    var draw = RENDERERS[activeMode];
    if (!draw || document.hidden) {
      rafId = 0;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    draw(t);
    rafId = requestAnimationFrame(frame);
  }

  function startLoop() {
    stopLoop();
    if (activeMode === 'off' || document.hidden) {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    rafId = requestAnimationFrame(frame);
  }

  function setMode(mode) {
    activeMode = Object.prototype.hasOwnProperty.call(RENDERERS, mode) ? mode : 'off';
    root.setAttribute('data-bg-ambient', activeMode);
    try { localStorage.setItem('bg-ambient', activeMode); } catch (e) {}
    syncButtons(activeMode);
    startLoop();
  }

  window.addEventListener('resize', resize, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  document.addEventListener('site:themechange', function () {
    readPalette();
  });

  window.addEventListener('pointerdown', function (e) {
    var cx = e.clientX;
    var cy = e.clientY;
    pointer.down = true;
    pointer.x = cx;
    pointer.y = cy;
    pointer.active = true;
    if (activeMode === 'koi') {
      dropWave(cx, cy, 70, 4);
      koiState.splashes.push({ x: cx, y: cy, r: 5, alpha: 0.42 });
      for (var i = 0; i < koiState.fish.length; i++) {
        var f = koiState.fish[i];
        var dist = Math.hypot(f.x - cx, f.y - cy);
        if (dist < 280) {
          f.angle = Math.atan2(f.y - cy, f.x - cx);
          f.flick = 0.9;
          f.burst = 1.0;
          koiState.splashes.push({ x: f.x, y: f.y, r: 6, alpha: 0.36 });
        }
      }
    } else if (activeMode === 'field') {
      fieldState.pulses.push({ x: cx, y: cy, r: 8, maxR: 280, alpha: 0.48 });
    } else if (activeMode === 'lattice') {
      latticeState.waves.push({ x: cx, y: cy, r: 6, maxR: 460, alpha: 0.48 });
    }
  }, { passive: true });

  window.addEventListener('pointerup', function () {
    pointer.down = false;
  }, { passive: true });

  window.addEventListener('pointercancel', function () {
    pointer.down = false;
  }, { passive: true });

  window.addEventListener('pointermove', function (e) {
    pointer.prevX = pointer.active ? pointer.x : e.clientX;
    pointer.prevY = pointer.active ? pointer.y : e.clientY;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;

    if (activeMode === 'koi') {
      wakeLine(pointer.prevX, pointer.prevY, pointer.x, pointer.y, 18, 2);
      for (var i = 0; i < koiState.fish.length; i++) {
        var f = koiState.fish[i];
        var dist = Math.hypot(f.x - pointer.x, f.y - pointer.y);
        if (dist < 160 && dist > 1) {
          var away = Math.atan2(f.y - pointer.y, f.x - pointer.x);
          f.angle += Math.sin(away - f.angle) * 0.08;
          f.flick = Math.max(f.flick, 0.45);
        }
      }
    }
  }, { passive: true });

  window.addEventListener('scroll', function () {
    var nowY = window.scrollY || 0;
    var delta = Math.abs(nowY - lastScrollY);
    lastScrollY = nowY;
    var now = performance.now();
    if (activeMode === 'koi' && delta > 6 && now - lastScrollSpawn > 90) {
      lastScrollSpawn = now;
      dropWave(pickMarginX(), (0.15 + Math.random() * 0.7) * height, clamp(delta * 0.55, 14, 34), 2);
    }
  }, { passive: true });

  bgButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setMode(btn.getAttribute('data-bg-pick'));
    });
  });

  resize();
  readPalette();
  var initial = root.getAttribute('data-bg-ambient') || 'koi';
  if (initial === 'ripples') initial = 'koi';
  activeMode = Object.prototype.hasOwnProperty.call(RENDERERS, initial) ? initial : 'koi';
  syncButtons(activeMode);
  startLoop();
})();
