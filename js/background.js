(function () {
  var canvas = document.getElementById('ambient-canvas');
  var root = document.documentElement;
  var bgButtons = document.querySelectorAll('[data-bg-pick]');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var width = 0;
  var height = 0;
  var dpr = 1;
  var rafId = 0;
  var activeMode = 'off';
  var palette = null;
  var pointer = { x: -9999, y: -9999, active: false };
  var lastMoveSpawn = 0;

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

  function readPalette() {
    var cs = getComputedStyle(root);
    palette = {
      fg: parseColor(cs.getPropertyValue('--fg'), [27, 25, 23]),
      accent: parseColor(cs.getPropertyValue('--accent'), [37, 70, 122]),
      muted: parseColor(cs.getPropertyValue('--muted'), [120, 113, 108])
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function pickMarginX() {
    var margin = Math.max(0, (width - 900) / 2);
    if (margin < 60) return Math.random() * width;
    return Math.random() < 0.5
      ? Math.random() * margin
      : width - Math.random() * margin;
  }

  /* Renderer: Koi (sumi-e ink koi in margins + soft ripples) */
  var koiState = { fish: [], ripples: [], initialized: false };

  function initKoi() {
    if (koiState.initialized) return;
    koiState.initialized = true;
    koiState.fish = [];
    for (var i = 0; i < 5; i++) {
      var side = i % 2 === 0 ? 1 : -1;
      var x = side > 0 ? Math.max(40, width * 0.12) : Math.min(width - 40, width * 0.88);
      koiState.fish.push({
        x: x + (Math.random() - 0.5) * 60,
        y: (0.15 + Math.random() * 0.7) * height,
        angle: Math.random() * Math.PI * 2,
        speed: 0.32 + Math.random() * 0.18,
        scale: 0.8 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        turnBias: (Math.random() - 0.5) * 0.008,
        useAccent: i === 1 || i === 3
      });
    }
  }

  function drawKoi(t) {
    initKoi();
    var margin = Math.max(80, (width - 880) / 2);

    for (var r = koiState.ripples.length - 1; r >= 0; r--) {
      var rp = koiState.ripples[r];
      rp.radius += 0.45;
      rp.alpha *= 0.985;
      if (rp.alpha < 0.01) {
        koiState.ripples.splice(r, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(palette.accent, rp.alpha);
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    for (var i = 0; i < koiState.fish.length; i++) {
      var f = koiState.fish[i];
      f.phase += 0.055;
      f.angle += f.turnBias + Math.sin(t * 0.0005 + i * 2) * 0.004;

      if (f.x > margin && f.x < width - margin && width > 980) {
        var targetX = f.x < width / 2 ? margin * 0.5 : width - margin * 0.5;
        var steer = Math.atan2(0, targetX - f.x);
        f.angle += Math.sin(steer - f.angle) * 0.015;
      }

      f.x += Math.cos(f.angle) * f.speed;
      f.y += Math.sin(f.angle) * f.speed;

      if (f.x < -60) f.x = width + 50;
      if (f.x > width + 60) f.x = -50;
      if (f.y < -60) f.y = height + 50;
      if (f.y > height + 60) f.y = -50;

      var rgb = f.useAccent ? palette.accent : palette.fg;
      var segments = 9;
      var segLen = 5.5 * f.scale;
      var widths = [4.2, 6.2, 6.6, 5.6, 4.4, 3.2, 2.2, 1.3, 0.7];
      var pts = [];

      var px = f.x;
      var py = f.y;
      var a = f.angle;
      for (var s = 0; s < segments; s++) {
        var wag = Math.sin(f.phase - s * 0.55) * (0.06 + s * 0.025);
        pts.push({ x: px, y: py, r: widths[s] * f.scale });
        px -= Math.cos(a + wag) * segLen;
        py -= Math.sin(a + wag) * segLen;
      }

      /* Soft ink shadow */
      for (var s2 = 0; s2 < pts.length; s2++) {
        ctx.beginPath();
        ctx.arc(pts[s2].x + 3, pts[s2].y + 5, pts[s2].r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(palette.muted, 0.05);
        ctx.fill();
      }

      /* Tapered koi body */
      for (var s3 = pts.length - 1; s3 >= 0; s3--) {
        ctx.beginPath();
        ctx.arc(pts[s3].x, pts[s3].y, pts[s3].r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(rgb, 0.16 - s3 * 0.008);
        ctx.fill();
      }

      /* Tail fin */
      var tail = pts[pts.length - 1];
      var tailWag = Math.sin(f.phase - 4.2) * 0.45;
      ctx.beginPath();
      ctx.moveTo(tail.x, tail.y);
      ctx.lineTo(
        tail.x - Math.cos(f.angle + tailWag + 0.45) * 12 * f.scale,
        tail.y - Math.sin(f.angle + tailWag + 0.45) * 12 * f.scale
      );
      ctx.lineTo(
        tail.x - Math.cos(f.angle + tailWag - 0.45) * 12 * f.scale,
        tail.y - Math.sin(f.angle + tailWag - 0.45) * 12 * f.scale
      );
      ctx.closePath();
      ctx.fillStyle = rgba(rgb, 0.14);
      ctx.fill();
    }
  }

  /* Renderer: Ripples (calm wave / plasmonic interference rings) */
  var rippleState = { rings: [], lastSpawn: 0 };

  function spawnRipple(x, y, maxR) {
    rippleState.rings.push({
      x: x,
      y: y,
      r: 4,
      maxR: maxR || (90 + Math.random() * 80),
      alpha: 0.22
    });
    if (rippleState.rings.length > 18) rippleState.rings.shift();
  }

  function drawRipples(t) {
    if (t - rippleState.lastSpawn > 2400) {
      rippleState.lastSpawn = t;
      spawnRipple(pickMarginX(), (0.1 + Math.random() * 0.8) * height);
    }

    for (var i = rippleState.rings.length - 1; i >= 0; i--) {
      var rg = rippleState.rings[i];
      rg.r += 0.48;
      var progress = rg.r / rg.maxR;
      var a = rg.alpha * (1 - progress);
      if (progress >= 1 || a <= 0.005) {
        rippleState.rings.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(palette.accent, a);
      ctx.lineWidth = 1;
      ctx.stroke();

      if (rg.r > 22) {
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r - 16, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(palette.fg, a * 0.55);
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
  }

  /* Renderer: Field (charge-transport field lines and drifting carriers) */
  var fieldState = { carriers: [], initialized: false };

  function initField() {
    if (fieldState.initialized) return;
    fieldState.initialized = true;
    fieldState.carriers = [];
    for (var i = 0; i < 18; i++) {
      fieldState.carriers.push({
        x: pickMarginX(),
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.22 - Math.random() * 0.22,
        r: 1.8 + Math.random() * 1.4,
        accent: i % 3 === 0
      });
    }
  }

  function drawField(t) {
    initField();
    var margin = Math.max(0, (width - 900) / 2);

    /* Equipotential / field arcs along margins */
    ctx.lineWidth = 1;
    for (var side = 0; side < 2; side++) {
      var baseX = side === 0 ? Math.max(40, margin * 0.45) : width - Math.max(40, margin * 0.45);
      for (var k = 0; k < 3; k++) {
        ctx.beginPath();
        var offset = (k - 1) * 28;
        for (var y = 0; y <= height; y += 32) {
          var wave = Math.sin(y * 0.006 + t * 0.0004 + k) * 16;
          var x = baseX + offset + wave;
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = rgba(palette.muted, 0.14);
        ctx.stroke();
      }
    }

    /* Drifting carriers */
    for (var i = 0; i < fieldState.carriers.length; i++) {
      var c = fieldState.carriers[i];
      if (pointer.active) {
        var dx = c.x - pointer.x;
        var dy = c.y - pointer.y;
        var dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 130) {
          var push = (130 - dist) / 130 * 0.35;
          c.x += (dx / dist) * push;
          c.y += (dy / dist) * push;
        }
      }
      c.x += c.vx + Math.sin(t * 0.0007 + i) * 0.08;
      c.y += c.vy;

      if (c.y < -20) {
        c.y = height + 20;
        c.x = pickMarginX();
      }
      if (c.x < -20) c.x = width + 20;
      if (c.x > width + 20) c.x = -20;

      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = rgba(c.accent ? palette.accent : palette.fg, 0.24);
      ctx.fill();
    }
  }

  var RENDERERS = {
    off: null,
    koi: drawKoi,
    ripples: drawRipples,
    field: drawField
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
    if (activeMode === 'koi') {
      koiState.ripples.push({ x: e.clientX, y: e.clientY, radius: 4, alpha: 0.24 });
    } else if (activeMode === 'ripples') {
      spawnRipple(e.clientX, e.clientY, 130);
    }
  }, { passive: true });

  window.addEventListener('pointermove', function (e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    var now = performance.now();
    if (activeMode === 'ripples' && now - lastMoveSpawn > 650) {
      lastMoveSpawn = now;
      spawnRipple(e.clientX, e.clientY, 75);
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
  activeMode = Object.prototype.hasOwnProperty.call(RENDERERS, initial) ? initial : 'koi';
  syncButtons(activeMode);
  startLoop();
})();
