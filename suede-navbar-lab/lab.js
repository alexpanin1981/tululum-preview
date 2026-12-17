/* ==========================================================================
   TULULUM — Suede Navbar Lab UI & Presentation Controls
   ========================================================================== */
(function () {
  'use strict';

  var headerEl = document.getElementById('suede-lab-header');
  var canvasEl = document.getElementById('suede-canvas');
  var logoImgEl = document.getElementById('suede-logo-img');
  var stageWrap = document.getElementById('lab-stage-wrap');

  var masterBtn = document.getElementById('master-effect-toggle');
  var masterLabel = document.getElementById('master-effect-label');
  var gpuPill = document.getElementById('gpu-status-pill');
  var interactionToast = document.getElementById('lab-interaction-toast');

  var suedeLayerBtn = document.getElementById('toggle-suede');
  var embLayerBtn = document.getElementById('toggle-embroidery');
  var demoBtn = document.getElementById('btn-demo-stroke');
  var resetBtn = document.getElementById('btn-reset-nap');

  var shopTrigger = document.getElementById('shop-dropdown-trigger');
  var shopDropdown = document.getElementById('shop-dropdown');

  var PRESETS = {
    subtle: {
      radiusPx: 46,
      brightnessShift: 0.05,
      holdSec: 3.5,
      recoverSec: 7.0,
      lightAngleDeg: 7.0,
      anisoStrength: 0.48,
      shadowStrength: 0.38
    },
    balanced: {
      radiusPx: 48,
      brightnessShift: 0.065,
      holdSec: 4.0,
      recoverSec: 8.0,
      lightAngleDeg: 8.0,
      anisoStrength: 0.58,
      shadowStrength: 0.45
    },
    strong: {
      radiusPx: 58,
      brightnessShift: 0.13,
      holdSec: 5.0,
      recoverSec: 10.0,
      lightAngleDeg: 13.0,
      anisoStrength: 0.88,
      shadowStrength: 0.70
    }
  };

  var engine = window.TulumSuedeNavbar.create({
    headerEl: headerEl,
    canvasEl: canvasEl,
    logoImgEl: logoImgEl,
    mapsBase: './maps/',
    onStateChange: syncStatsUi
  });

  window.TULULUM_SUEDE_LAB_ENGINE = engine;

  function syncStatsUi(st) {
    if (!st) return;
    var on = st.enabled && !st.fallback;
    masterBtn.setAttribute('aria-pressed', String(on));
    masterLabel.textContent = st.fallback
      ? 'WebGL недоступен (Статика)'
      : (on ? 'Эффект: ВКЛ (Интерактив)' : 'Эффект: ВЫКЛ (Статика)');

    suedeLayerBtn.setAttribute('aria-pressed', String(st.suedeEnabled));
    embLayerBtn.setAttribute('aria-pressed', String(st.embroideryEnabled));

    if (st.fallback) {
      gpuPill.textContent = 'Режим фолбэка (' + st.rendererName + ')';
    } else if (!st.enabled) {
      gpuPill.textContent = 'Отключено для сравнения с текущим сайтом';
    } else if (!st.ready) {
      gpuPill.textContent = 'Загрузка 8 PBR-карт…';
    } else if (st.sleeping) {
      gpuPill.textContent = st.webglVersion + ' · ' + st.fboFormat + ' · Сон GPU (0%)';
    } else {
      gpuPill.textContent = st.webglVersion + ' · ' + st.fboFormat + ' · ' + (st.fps || 60) + ' fps' + (st.hasTrace ? ' · Ворс активен' : '');
    }
  }

  function syncSliderInputs(cfg) {
    document.querySelectorAll('[data-slider]').forEach(function (inp) {
      var key = inp.getAttribute('data-slider');
      if (Object.prototype.hasOwnProperty.call(cfg, key)) {
        var raw = key === 'brightnessShift'
          ? (cfg[key] * 100).toFixed(1)
          : (key === 'anisoStrength' || key === 'shadowStrength' ? Math.round(cfg[key] * 100) : cfg[key]);
        inp.value = String(raw);
        updateSliderReadout(key, Number(raw));
      }
    });
  }

  function updateSliderReadout(key, numVal) {
    var out = document.querySelector('[data-val="' + key + '"]');
    if (!out) return;
    if (key === 'radiusPx') out.textContent = Math.round(numVal) + ' px';
    else if (key === 'brightnessShift') out.textContent = numVal.toFixed(1) + '%';
    else if (key === 'holdSec' || key === 'recoverSec') out.textContent = numVal.toFixed(1) + ' сек';
    else if (key === 'lightAngleDeg') out.textContent = '±' + Math.round(numVal) + '°';
    else if (key === 'anisoStrength' || key === 'shadowStrength') out.textContent = Math.round(numVal) + '%';
  }

  // Master ON / OFF toggle for client presentation
  function toggleMaster() {
    var curr = engine.getStats();
    engine.setEnabled(!curr.enabled);
  }

  masterBtn.addEventListener('click', toggleMaster);

  document.addEventListener('keydown', function (e) {
    if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === 'e' || e.key === 'E' || e.key === 'у' || e.key === 'У') {
      e.preventDefault();
      toggleMaster();
    }
  });

  suedeLayerBtn.addEventListener('click', function () {
    var curr = engine.getStats();
    engine.setConfig({ suedeEnabled: !curr.suedeEnabled });
  });

  embLayerBtn.addEventListener('click', function () {
    var curr = engine.getStats();
    engine.setConfig({ embroideryEnabled: !curr.embroideryEnabled });
  });

  demoBtn.addEventListener('click', function () {
    engine.simulateDemoStroke(false);
    interactionToast.textContent = 'Демо-жест: слева пригладили вправо (+X), справа подняли влево (-X), центр — блик стежков.';
  });

  resetBtn.addEventListener('click', function () {
    engine.resetNap();
    interactionToast.textContent = 'Ворс замши возвращён в нейтральное состояние.';
  });

  // Presets
  document.querySelectorAll('[data-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pKey = btn.getAttribute('data-preset');
      var preset = PRESETS[pKey];
      if (!preset) return;
      document.querySelectorAll('[data-preset]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      engine.setConfig(preset);
      syncSliderInputs(preset);
      if (engine.getStats().ready) {
        engine.simulateDemoStroke(true);
      }
      interactionToast.textContent = 'Применён пресет: ' + btn.textContent.trim();
    });
  });

  // View Modes (Final / FBO Nap / Normal / Roughness / Direction)
  document.querySelectorAll('[data-view-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = Number(btn.getAttribute('data-view-mode'));
      document.querySelectorAll('[data-view-mode]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      engine.setConfig({ viewMode: mode });
      if (mode === 1 && !engine.getStats().hasTrace) {
        engine.simulateDemoStroke(true);
      }
    });
  });

  // Viewport Preview Switcher (1440 / 1920 / 390 Mobile)
  document.querySelectorAll('[data-preview-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var w = btn.getAttribute('data-preview-btn');
      stageWrap.setAttribute('data-preview-width', w);
      document.querySelectorAll('[data-preview-btn]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      window.setTimeout(function () { engine.refreshMetrics(); }, 60);
      window.setTimeout(function () { engine.refreshMetrics(); }, 300);
    });
  });

  // Tuning Sliders
  document.querySelectorAll('[data-slider]').forEach(function (inp) {
    inp.addEventListener('input', function () {
      var key = inp.getAttribute('data-slider');
      var raw = Number(inp.value);
      updateSliderReadout(key, raw);
      var patch = {};
      if (key === 'brightnessShift') patch[key] = raw / 100.0;
      else if (key === 'anisoStrength' || key === 'shadowStrength') patch[key] = raw / 100.0;
      else patch[key] = raw;
      engine.setConfig(patch);
      document.querySelectorAll('[data-preset]').forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
    });
  });

  // Accordion toggle
  var tuningAccBtn = document.getElementById('tuning-acc-trigger');
  var tuningAccItem = document.getElementById('tuning-acc-item');
  if (tuningAccBtn && tuningAccItem) {
    tuningAccBtn.addEventListener('click', function () {
      var open = tuningAccItem.classList.toggle('is-open');
      tuningAccBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Real interactive HTML navbar elements over WebGL layer
  if (shopTrigger && shopDropdown) {
    shopTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      var open = shopDropdown.classList.toggle('is-open');
      shopTrigger.classList.toggle('is-open', open);
      shopTrigger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (!shopDropdown.contains(e.target) && !shopTrigger.contains(e.target)) {
        shopDropdown.classList.remove('is-open');
        shopTrigger.classList.remove('is-open');
        shopTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.querySelectorAll('[data-nav-msg]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      interactionToast.textContent = el.getAttribute('data-nav-msg');
      if (shopDropdown) {
        shopDropdown.classList.remove('is-open');
        shopTrigger.classList.remove('is-open');
        shopTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  });
})();
