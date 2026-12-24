/* ==========================================================================
   TULULUM — Motion Language ("The Movement of Fabric") Controller
   - 03 Continuous Image (FLIP Catalog <-> PDP + reverse flight)
   - 04 Fabric Inertia (CSS weighted drawer stagger)
   - 05 Thread Line (Single 1px flowing underline on tabs & toolbar)
   - 06 Soft Material Crossfade (On Model <-> Garment Only)
   - 07 Breathing Grid (3 <-> 4 columns FLIP layout breath)
   - 08 Embroidery Signature (1x session stitch highlight + manual replay)
   - Includes unobtrusive Client Presentation Toggle (Motion: ON / OFF, hotkey M)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'tululum_motion_v1';
  var SESSION_GLINT_KEY = 'tululum_logo_glint_v1';
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function loadSettings() {
    var base = {
      master: !reducedMotion,
      rhythm: 'linen',
      flight: true,
      inertia: true,
      grid: true,
      logo: true,
      thread: true,
      hidden: false,
      userOverride: false
    };
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        Object.keys(base).forEach(function (k) {
          if (k === 'rhythm') {
            if (parsed.rhythm === 'silk' || parsed.rhythm === 'linen') base.rhythm = parsed.rhythm;
          } else if (typeof parsed[k] === 'boolean') {
            base[k] = parsed[k];
          }
        });
      }
    } catch (e) { /* ignore storage restrictions */ }

    var search = window.location.search || '';
    if (search.indexOf('motion=off') !== -1) {
      base.master = false;
      base.userOverride = true;
    } else if (search.indexOf('motion=on') !== -1) {
      base.master = true;
      base.userOverride = true;
    }
    return base;
  }

  var cfg = loadSettings();

  function saveSettings() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch (e) { /* ignore */ }
  }

  function applyDomAttributes() {
    var html = document.documentElement;
    html.setAttribute('data-motion', cfg.master ? 'on' : 'off');
    html.setAttribute('data-motion-rhythm', cfg.rhythm === 'silk' ? 'silk' : 'linen');
    html.setAttribute('data-motion-flight', cfg.flight ? 'on' : 'off');
    html.setAttribute('data-motion-inertia', cfg.inertia ? 'on' : 'off');
    html.setAttribute('data-motion-grid', cfg.grid ? 'on' : 'off');
    html.setAttribute('data-motion-logo', cfg.logo ? 'on' : 'off');
    html.setAttribute('data-motion-thread', cfg.thread ? 'on' : 'off');
    if (cfg.userOverride) {
      html.setAttribute('data-motion-override', 'user');
    } else {
      html.removeAttribute('data-motion-override');
    }
  }

  function isSilk() {
    return cfg.rhythm === 'silk';
  }

  function getEasing() {
    return isSilk() ? 'cubic-bezier(0.45, 0, 0.15, 1)' : 'cubic-bezier(0.32, 0.08, 0.24, 1)';
  }

  function isEnabled(key) {
    if (!cfg.master) return false;
    return key ? Boolean(cfg[key]) : true;
  }

  /* ------------------------------------------------------------------------
     Active Flight Overlay Cleanup Safety
     ------------------------------------------------------------------------ */
  var pendingFlight = null;
  var activeFlightOverlay = null;
  var activeFlightAnim = null;
  var activeFlightTimer = 0;

  function clearActiveFlight() {
    if (activeFlightTimer) {
      window.clearTimeout(activeFlightTimer);
      activeFlightTimer = 0;
    }
    if (activeFlightAnim) {
      try { activeFlightAnim.cancel(); } catch (e) { /* ignore */ }
      activeFlightAnim = null;
    }
    if (activeFlightOverlay && activeFlightOverlay.parentNode) {
      activeFlightOverlay.parentNode.removeChild(activeFlightOverlay);
    }
    activeFlightOverlay = null;
    var grid = document.getElementById('collection-grid');
    if (grid) grid.classList.remove('is-motion-leaving');
    var pdpImg = document.getElementById('pdp-main-img');
    if (pdpImg) pdpImg.classList.remove('is-flight-hidden');
  }

  function isRectVisibleInViewport(r) {
    if (!r || r.width < 12 || r.height < 12) return false;
    return r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
  }

  function createOverlayFromRect(src, rect) {
    var layer = document.createElement('div');
    layer.className = 'tll-flight-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.left = rect.left + 'px';
    layer.style.top = rect.top + 'px';
    layer.style.width = rect.width + 'px';
    layer.style.height = rect.height + 'px';
    var img = document.createElement('img');
    img.src = src;
    img.alt = '';
    layer.appendChild(img);
    document.body.appendChild(layer);
    return layer;
  }

  function captureCardFlight(skuId, imgEl) {
    if (!isEnabled('flight') || !imgEl) return;
    clearActiveFlight();
    var rect = imgEl.getBoundingClientRect();
    if (!isRectVisibleInViewport(rect)) return;
    pendingFlight = {
      dir: 'forward',
      skuId: skuId,
      src: imgEl.currentSrc || imgEl.src,
      fromRect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
      createdAt: performance.now()
    };
    var grid = document.getElementById('collection-grid');
    if (grid) grid.classList.add('is-motion-leaving');
  }

  function capturePdpReturn(skuId) {
    if (!isEnabled('flight')) return;
    var pdpImg = document.getElementById('pdp-main-img');
    if (!pdpImg) return;
    var rect = pdpImg.getBoundingClientRect();
    if (!isRectVisibleInViewport(rect)) return;
    clearActiveFlight();
    pendingFlight = {
      dir: 'reverse',
      skuId: skuId,
      src: pdpImg.currentSrc || pdpImg.src,
      fromRect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
      createdAt: performance.now()
    };
  }

  function runForwardFlight(skuId) {
    var pdpWrap = document.getElementById('pdp-container');
    var pdpImg = document.getElementById('pdp-main-img');
    var grid = document.getElementById('collection-grid');
    if (grid) grid.classList.remove('is-motion-leaving');

    if (!pdpWrap || !pdpImg || !isEnabled('flight')) {
      clearActiveFlight();
      pendingFlight = null;
      return;
    }

    var flight = pendingFlight;
    pendingFlight = null;

    if (!flight || flight.dir !== 'forward' || flight.skuId !== skuId || (performance.now() - flight.createdAt) > 1800) {
      pdpWrap.classList.remove('is-pdp-entering', 'is-pdp-entered');
      pdpWrap.classList.add('is-pdp-entering');
      window.requestAnimationFrame(function () {
        pdpWrap.classList.add('is-pdp-entered');
      });
      return;
    }

    pdpWrap.classList.remove('is-pdp-entering', 'is-pdp-entered');
    pdpWrap.classList.add('is-pdp-entering');
    pdpImg.classList.add('is-flight-hidden');

    var toRect = pdpImg.getBoundingClientRect();
    if (!isRectVisibleInViewport(toRect) || !toRect.width || !toRect.height || typeof Element.prototype.animate !== 'function') {
      pdpImg.classList.remove('is-flight-hidden');
      pdpWrap.classList.add('is-pdp-entered');
      return;
    }

    var overlay = createOverlayFromRect(flight.src, toRect);
    activeFlightOverlay = overlay;
    var dx = flight.fromRect.left - toRect.left;
    var dy = flight.fromRect.top - toRect.top;
    var sx = flight.fromRect.width / toRect.width;
    var sy = flight.fromRect.height / toRect.height;

    var done = false;
    function finish() {
      if (done) return;
      done = true;
      pdpImg.classList.remove('is-flight-hidden');
      pdpWrap.classList.add('is-pdp-entered');
      if (activeFlightOverlay) {
        activeFlightOverlay.classList.add('is-settling');
        activeFlightTimer = window.setTimeout(clearActiveFlight, 160);
      } else {
        clearActiveFlight();
      }
    }

    window.requestAnimationFrame(function () {
      pdpWrap.classList.add('is-pdp-entered');
    });

    var dur = isSilk() ? 800 : 640;
    activeFlightAnim = overlay.animate(
      [
        { transform: 'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 0) scale(' + sx.toFixed(4) + ', ' + sy.toFixed(4) + ')' },
        { transform: 'translate3d(0, 0, 0) scale(1, 1)' }
      ],
      {
        duration: dur,
        easing: getEasing(),
        fill: 'forwards'
      }
    );
    activeFlightAnim.onfinish = finish;
    activeFlightAnim.oncancel = finish;
    activeFlightTimer = window.setTimeout(finish, dur + 220);
  }

  function runReverseFlight(skuId, gridEl) {
    var flight = pendingFlight;
    pendingFlight = null;
    if (!flight || flight.dir !== 'reverse' || !isEnabled('flight') || !gridEl) {
      return;
    }
    var cardImg = gridEl.querySelector('[data-sku-card="' + (skuId || flight.skuId) + '"] .product-card__img');
    if (!cardImg) return;

    var toRect = cardImg.getBoundingClientRect();
    if (!isRectVisibleInViewport(toRect) || !toRect.width || !toRect.height || typeof Element.prototype.animate !== 'function') {
      return;
    }

    clearActiveFlight();
    cardImg.style.opacity = '0';
    var overlay = createOverlayFromRect(flight.src, toRect);
    activeFlightOverlay = overlay;
    var dx = flight.fromRect.left - toRect.left;
    var dy = flight.fromRect.top - toRect.top;
    var sx = flight.fromRect.width / toRect.width;
    var sy = flight.fromRect.height / toRect.height;

    var done = false;
    function finish() {
      if (done) return;
      done = true;
      cardImg.style.opacity = '';
      clearActiveFlight();
    }

    var dur = isSilk() ? 700 : 560;
    activeFlightAnim = overlay.animate(
      [
        { transform: 'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 0) scale(' + sx.toFixed(4) + ', ' + sy.toFixed(4) + ')' },
        { transform: 'translate3d(0, 0, 0) scale(1, 1)' }
      ],
      {
        duration: dur,
        easing: getEasing(),
        fill: 'forwards'
      }
    );
    activeFlightAnim.onfinish = finish;
    activeFlightAnim.oncancel = finish;
    activeFlightTimer = window.setTimeout(finish, dur + 200);
  }

  /* ------------------------------------------------------------------------
     07. BREATHING GRID (FLIP Desktop 3 <-> 4 & Mobile 1x <-> 2x)
     ------------------------------------------------------------------------ */
  function animateGridFlip(gridEl, mutateFn) {
    if (!gridEl || typeof mutateFn !== 'function') return;
    if (!isEnabled('grid') || typeof Element.prototype.animate !== 'function') {
      mutateFn();
      return;
    }
    var cards = Array.prototype.slice.call(gridEl.querySelectorAll('.product-card'));
    if (!cards.length) {
      mutateFn();
      return;
    }

    var firstRects = cards.map(function (c) { return c.getBoundingClientRect(); });
    mutateFn();
    var lastRects = cards.map(function (c) { return c.getBoundingClientRect(); });

    var dur = isSilk() ? 760 : 600;
    var step = isSilk() ? 28 : 22;
    var ease = getEasing();

    cards.forEach(function (card, idx) {
      var f = firstRects[idx];
      var l = lastRects[idx];
      if (!f || !l || !l.width || !l.height) return;
      var dx = f.left - l.left;
      var dy = f.top - l.top;
      var sx = f.width / l.width;
      var sy = f.height / l.height;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) {
        return;
      }
      card.style.transformOrigin = 'top left';
      var anim = card.animate(
        [
          { transform: 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(' + sx + ', ' + sy + ')' },
          { transform: 'translate3d(0, 0, 0) scale(1, 1)' }
        ],
        {
          duration: dur,
          delay: Math.min(idx * step, 180),
          easing: ease
        }
      );
      anim.onfinish = function () { card.style.transformOrigin = ''; };
      anim.oncancel = function () { card.style.transformOrigin = ''; };
    });
  }

  /* ------------------------------------------------------------------------
     06. REFINED SOFT CROSSFADE FOR ON MODEL <-> GARMENT ONLY
     ------------------------------------------------------------------------ */
  function animateModeReveal(gridEl, updaterFn) {
    if (!gridEl || typeof updaterFn !== 'function') return;
    if (!isEnabled('thread')) {
      updaterFn();
      return;
    }
    var medias = Array.prototype.slice.call(gridEl.querySelectorAll('.product-card__media'));
    var snapshots = medias.map(function (media) {
      var img = media.querySelector('.product-card__img');
      return { media: media, oldSrc: img ? (img.currentSrc || img.src) : '' };
    });

    updaterFn();

    var veilWait = isSilk() ? 980 : 820;
    var step = isSilk() ? 32 : 24;

    snapshots.forEach(function (snap, idx) {
      var media = snap.media;
      media.querySelectorAll('.product-card__veil').forEach(function (v) { v.remove(); });
      var img = media.querySelector('.product-card__img');
      if (!snap.oldSrc || !img || snap.oldSrc === img.src) {
        return;
      }
      var veil = document.createElement('img');
      veil.className = 'product-card__veil';
      veil.src = snap.oldSrc;
      veil.alt = '';
      veil.setAttribute('aria-hidden', 'true');
      media.appendChild(veil);

      window.requestAnimationFrame(function () {
        window.setTimeout(function () {
          veil.classList.add('is-fading');
        }, Math.min(idx * step, 220));
      });
      window.setTimeout(function () {
        if (veil.parentNode) veil.parentNode.removeChild(veil);
      }, veilWait);
    });
  }

  /* ------------------------------------------------------------------------
     05. THREAD LINE (1px Flowing Underline on Tabs & Toolbar Only)
     ------------------------------------------------------------------------ */
  var threadContainers = [];

  function positionThreadFor(wrap, targetBtn, immediate) {
    var line = wrap.querySelector(':scope > .tll-thread-line');
    if (!line) return;
    if (!isEnabled('thread') || !targetBtn) {
      line.style.opacity = '0';
      return;
    }
    var wrapRect = wrap.getBoundingClientRect();
    var btnRect = targetBtn.getBoundingClientRect();
    if (!wrapRect.width || !btnRect.width) {
      line.style.opacity = '0';
      return;
    }
    var isTab = wrap.classList.contains('tab-strip');
    var x = btnRect.left - wrapRect.left;
    var y = btnRect.bottom - wrapRect.top - (isTab ? 1 : 9);
    var w = btnRect.width;

    if (immediate) line.style.transition = 'none';
    line.style.opacity = '1';
    line.style.transform = 'translate3d(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px, 0) scaleX(' + w.toFixed(1) + ')';
    if (immediate) {
      void line.offsetWidth;
      line.style.transition = '';
    }
  }

  function findActiveChild(wrap) {
    return wrap.querySelector('.is-active, [aria-selected="true"], [aria-pressed="true"]');
  }

  function syncThreadLines(root) {
    var scope = root || document;
    var containers = scope.querySelectorAll('.tab-strip, .mode-switch, .cols-switch');
    containers.forEach(function (wrap) {
      if (wrap.closest('.suede-nav-left') || wrap.closest('.pdp-sizes')) return;
      wrap.classList.add('has-thread');
      var line = wrap.querySelector(':scope > .tll-thread-line');
      if (!line) {
        line = document.createElement('span');
        line.className = 'tll-thread-line';
        line.setAttribute('aria-hidden', 'true');
        wrap.appendChild(line);
      }
      if (!wrap.dataset.threadWired) {
        wrap.dataset.threadWired = '1';
        threadContainers.push(wrap);
        wrap.addEventListener('pointerover', function (e) {
          var btn = e.target.closest('.tab-pill, .mode-switch__btn, .cols-switch__btn');
          if (btn && wrap.contains(btn)) positionThreadFor(wrap, btn, false);
        });
        wrap.addEventListener('pointerleave', function () {
          positionThreadFor(wrap, findActiveChild(wrap), false);
        });
        wrap.addEventListener('focusin', function (e) {
          var btn = e.target.closest('.tab-pill, .mode-switch__btn, .cols-switch__btn');
          if (btn && wrap.contains(btn)) positionThreadFor(wrap, btn, false);
        });
        wrap.addEventListener('focusout', function () {
          positionThreadFor(wrap, findActiveChild(wrap), false);
        });
      }
      positionThreadFor(wrap, findActiveChild(wrap), false);
    });
  }

  window.addEventListener('resize', function () {
    threadContainers.forEach(function (wrap) {
      if (document.body.contains(wrap)) {
        positionThreadFor(wrap, findActiveChild(wrap), true);
      }
    });
  });

  /* ------------------------------------------------------------------------
     08. EMBROIDERY SIGNATURE (1x Per Session Soft Stitch Glint + Replay)
     ------------------------------------------------------------------------ */
  var glintTimer = 0;

  function triggerLogoGlint(force) {
    if (!isEnabled('logo')) return false;
    var logoWrap = document.querySelector('.suede-logo');
    if (!logoWrap) return false;
    if (!force) {
      try {
        if (window.sessionStorage.getItem(SESSION_GLINT_KEY) === '1') return false;
        window.sessionStorage.setItem(SESSION_GLINT_KEY, '1');
      } catch (e) { /* ignore */ }
    }
    if (glintTimer) {
      window.clearTimeout(glintTimer);
      glintTimer = 0;
    }
    logoWrap.classList.remove('is-glinting');
    void logoWrap.offsetWidth;
    logoWrap.classList.add('is-glinting');
    glintTimer = window.setTimeout(function () {
      logoWrap.classList.remove('is-glinting');
    }, isSilk() ? 2450 : 2000);
    return true;
  }

  function setMasterEnabled(on) {
    cfg.master = Boolean(on);
    cfg.userOverride = true;
    if (!cfg.master) clearActiveFlight();
    applyDomAttributes();
    saveSettings();
    syncThreadLines();
  }

  applyDomAttributes();

  window.addEventListener('DOMContentLoaded', function () {
    syncThreadLines();
    window.setTimeout(function () {
      triggerLogoGlint(false);
    }, 360);
  });

  window.TULULUM_MOTION = {
    isEnabled: isEnabled,
    setEnabled: setMasterEnabled,
    getConfig: function () { return Object.assign({}, cfg); },
    captureCardFlight: captureCardFlight,
    runForwardFlight: runForwardFlight,
    capturePdpReturn: capturePdpReturn,
    runReverseFlight: runReverseFlight,
    animateGridFlip: animateGridFlip,
    animateModeReveal: animateModeReveal,
    syncThreadLines: syncThreadLines,
    triggerLogoGlint: triggerLogoGlint
  };
})();
