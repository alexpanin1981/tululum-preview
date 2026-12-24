/* ==========================================================================
   TULULUM — Client Presentation Hub Controller
   Renders Concept A & Concept B across all 11 sitemap pages + Design Systems
   ========================================================================== */

(function () {
  'use strict';

  var CACHE_V = '?v=20261211-6';
  var FINAL_V = '?v=20261224-5';
  var BEIGE_V = '?v=20261221-1';
  var CAMEL_V = '?v=20261224-1';
  var TERRA_V = '?v=20261218-6';

  var ROUTES = {
    final: {
      name: 'Final Beige · Production Winner',
      site: './tululum-final/index.html' + FINAL_V,
      ds: './tululum-final/components.html' + FINAL_V
    },
    beige: {
      name: 'Beige Suede · Flagship',
      site: './tululum-beige/index.html' + BEIGE_V,
      ds: './tululum-beige/components.html' + BEIGE_V
    },
    camel: {
      name: 'Suede Flagship · Beige / Cappuccino / Caramel',
      site: './tululum-camel/index.html' + CAMEL_V,
      ds: './tululum-camel/components.html' + CAMEL_V
    },
    terracotta: {
      name: 'Terracotta Suede · Edge-to-Edge Editorial',
      site: './tululum-terracotta/index.html' + TERRA_V,
      ds: './tululum-terracotta/components.html' + TERRA_V
    },
    a: {
      name: 'Concept A · Editorial Atelier',
      site: './concept-a/index.html' + CACHE_V,
      ds: './concept-a/design-system.html' + CACHE_V
    },
    b: {
      name: 'Concept B · Mediterranean Minimalist',
      site: './concept-b/index.html' + CACHE_V,
      ds: './concept-b/design-system.html' + CACHE_V
    },
    c: {
      name: 'Concept C · Embroidered Atelier',
      site: './concept-c/index.html' + CACHE_V,
      ds: './concept-c/design-system.html' + CACHE_V
    }
  };

  var VALID_PAGES = [
    '#home',
    '#collection',
    '#collection/dresses',
    '#collection/trousers',
    '#collection/skirts',
    '#collection/shirts',
    '#collection/tops',
    '#product/maris-draped-cupro-column-dress',
    '#product/talia-embroidered-silk-chiffon-midi-dress',
    '#cart',
    '#bag',
    '#checkout',
    '#payment-failed',
    '#order-confirmed',
    '#about',
    '#shipping-returns',
    '#shipping',
    '#faq',
    '#contact',
    '#legal'
  ];

  var state = {
    concept: 'beige',
    mode: 'site',         // 'site' | 'ds' | 'compare'
    viewport: 'desktop',  // 'wide' | 'desktop' | 'mobile' | 'dual'
    pageHash: '#home'
  };

  var stageEl = document.getElementById('hub-stage');
  var metaScaleEl = document.getElementById('hub-meta-scale');
  var openNewTabEl = document.getElementById('hub-open-tab');
  var notesDrawerEl = document.getElementById('notes-drawer');
  var notesBackdropEl = document.getElementById('notes-backdrop');

  // Inject real client bird logo mark (monochrome cream) in top dark bar
  var markEl = document.getElementById('hub-brand-mark');
  if (markEl && window.TULULUM_DATA) {
    markEl.innerHTML = window.TULULUM_DATA.brandLogo('bird-mono-light', 'TULULUM');
  }

  function updateHash() {
    var encodedPage = encodeURIComponent(state.pageHash);
    var hash = '#' + state.concept + '/' + state.mode + '/' + state.viewport + '/' + encodedPage;
    if (window.location.hash !== hash) {
      history.replaceState(null, '', hash);
    }
  }

  function parseHash() {
    var raw = (window.location.hash || '').replace('#', '');
    if (!raw) return;
    var parts = raw.split('/');
    if (parts[0] === 'final' || parts[0] === 'beige' || parts[0] === 'camel' || parts[0] === 'terracotta' || parts[0] === 'a' || parts[0] === 'b' || parts[0] === 'c') state.concept = parts[0];
    if (parts[1] === 'site' || parts[1] === 'ds' || parts[1] === 'compare') state.mode = parts[1];
    if (parts[2] === 'wide' || parts[2] === 'desktop' || parts[2] === 'mobile' || parts[2] === 'dual') state.viewport = parts[2];
    if (parts[3]) {
      var decoded = decodeURIComponent(parts.slice(3).join('/'));
      if (VALID_PAGES.indexOf(decoded) !== -1) state.pageHash = decoded;
    }
  }

  function syncButtons() {
    document.querySelectorAll('[data-concept]').forEach(function (btn) {
      var active = state.mode !== 'compare' && btn.dataset.concept === state.concept;
      btn.classList.toggle('is-active', active);
    });
    document.querySelectorAll('[data-mode]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.mode === state.mode);
    });
    document.querySelectorAll('[data-viewport]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.viewport === state.viewport);
    });
    document.querySelectorAll('[data-page-hash]').forEach(function (btn) {
      btn.classList.toggle('is-active', state.mode !== 'ds' && btn.dataset.pageHash === state.pageHash);
      btn.classList.toggle('is-disabled', state.mode === 'ds');
    });
  }

  function buildTargetUrl(baseUrl) {
    if (state.mode === 'ds') return baseUrl;
    return baseUrl + (state.pageHash || '#home');
  }

  function buildSlots() {
    var slots = [];
    if (state.mode === 'compare') {
      var isMobCmp = state.viewport === 'mobile';
      var isWideCmp = state.viewport === 'wide';
      var w = isMobCmp ? 390 : (isWideCmp ? 1920 : 1440);
      var h = isMobCmp ? 844 : (isWideCmp ? 1080 : 900);
      slots.push({
        label: 'Concept A · Editorial Atelier (' + state.pageHash + ')',
        badge: w + '×' + h,
        src: ROUTES.a.site + state.pageHash,
        width: w,
        height: h,
        isMobile: isMobCmp
      });
      slots.push({
        label: 'Concept C · Embroidered Atelier (' + state.pageHash + ')',
        badge: w + '×' + h,
        src: ROUTES.c.site + state.pageHash,
        width: w,
        height: h,
        isMobile: isMobCmp
      });
    } else {
      var route = ROUTES[state.concept] || ROUTES.beige;
      var base = state.mode === 'ds' ? route.ds : route.site;
      var url = buildTargetUrl(base);
      var labelPrefix = route.name + (state.mode === 'ds' ? ' — Components & Design System' : ' · ' + state.pageHash);
      if (state.viewport === 'wide') {
        slots.push({ label: labelPrefix, badge: 'Desktop 1920×1080', src: url, width: 1920, height: 1080, isMobile: false });
      } else if (state.viewport === 'desktop') {
        slots.push({ label: labelPrefix, badge: 'Desktop 1440×900', src: url, width: 1440, height: 900, isMobile: false });
      } else if (state.viewport === 'mobile') {
        slots.push({ label: labelPrefix, badge: 'Mobile 390×844', src: url, width: 390, height: 844, isMobile: true });
      } else {
        slots.push({ label: labelPrefix, badge: 'Desktop 1440×900', src: url, width: 1440, height: 900, isMobile: false });
        slots.push({ label: 'Mobile', badge: '390×844', src: url, width: 390, height: 844, isMobile: true });
      }
    }
    return slots;
  }

  function renderStage() {
    var slots = buildSlots();
    stageEl.innerHTML = '';

    slots.forEach(function (slot, idx) {
      var wrap = document.createElement('div');
      wrap.className = 'frame-slot';

      var lbl = document.createElement('div');
      lbl.className = 'frame-slot__label';
      lbl.innerHTML = '<span>' + slot.label + '</span><span class="frame-slot__badge">' + slot.badge + '</span>';

      var scaler = document.createElement('div');
      scaler.className = 'frame-scaler' + (slot.isMobile ? ' frame-scaler--mobile' : '');
      scaler.dataset.targetW = String(slot.width);
      scaler.dataset.targetH = String(slot.height);
      scaler.dataset.isMobile = slot.isMobile ? '1' : '0';

      var iframe = document.createElement('iframe');
      iframe.src = slot.src;
      iframe.title = slot.label + ' (' + slot.badge + ')';
      iframe.style.width = slot.width + 'px';
      iframe.style.height = slot.height + 'px';
      iframe.id = 'preview-frame-' + idx;

      scaler.appendChild(iframe);
      wrap.appendChild(lbl);
      wrap.appendChild(scaler);
      stageEl.appendChild(wrap);
    });

    if (state.mode === 'compare') {
      openNewTabEl.href = (ROUTES[state.concept] || ROUTES.beige).site + state.pageHash;
    } else {
      var activeRoute = ROUTES[state.concept] || ROUTES.beige;
      openNewTabEl.href = state.mode === 'ds' ? activeRoute.ds : (activeRoute.site + state.pageHash);
    }

    fitFrames();
  }

  function navigateFramesInPlace() {
    var iframes = stageEl.querySelectorAll('iframe');
    if (!iframes.length || state.mode === 'ds') {
      renderStage();
      return;
    }
    var slots = buildSlots();
    var labels = stageEl.querySelectorAll('.frame-slot__label span:first-child');
    var updatedAll = true;
    iframes.forEach(function (fr, idx) {
      if (labels[idx] && slots[idx]) {
        labels[idx].textContent = slots[idx].label;
      }
      try {
        var path = fr.contentWindow && fr.contentWindow.location && fr.contentWindow.location.pathname;
        if (path && (path.indexOf('/concept-') !== -1 || path.indexOf('/tululum-final') !== -1 || path.indexOf('/tululum-beige') !== -1 || path.indexOf('/tululum-camel') !== -1 || path.indexOf('/tululum-terracotta') !== -1)) {
          fr.contentWindow.location.hash = state.pageHash;
          return;
        }
      } catch (e) {
        // cross-origin fallback below
      }
      if (slots[idx]) {
        fr.src = slots[idx].src;
      } else {
        updatedAll = false;
      }
    });
    openNewTabEl.href = (ROUTES[state.concept] || ROUTES.beige).site + state.pageHash;
    if (!updatedAll) {
      renderStage();
    }
  }

  function fitFrames() {
    var scalers = stageEl.querySelectorAll('.frame-scaler');
    if (!scalers.length) return;

    var stageRect = stageEl.getBoundingClientRect();
    var padX = 64;
    var padY = 66;
    var gap = (scalers.length - 1) * 20;
    var frameChromeW = scalers.length * 16;
    var availW = Math.max(280, stageRect.width - padX - gap - frameChromeW);
    var availH = Math.max(320, stageRect.height - padY);

    var totalTargetW = 0;
    scalers.forEach(function (s) {
      totalTargetW += Number(s.dataset.targetW);
    });

    var scalesReport = [];
    scalers.forEach(function (s) {
      var tw = Number(s.dataset.targetW);
      var th = Number(s.dataset.targetH);
      var isMob = s.dataset.isMobile === '1';
      var shareW = scalers.length === 1 ? availW : availW * (tw / totalTargetW);
      var scale = Math.min(shareW / tw, availH / th, 1);
      if (isMob && scalers.length === 1) {
        scale = Math.min(availH / th, availW / tw, 1);
      }
      scale = Math.max(0.24, Math.round(scale * 1000) / 1000);

      var renderedW = Math.round(tw * scale);
      var renderedH = Math.round(th * scale);
      s.style.width = renderedW + (isMob ? 12 : 2) + 'px';
      s.style.height = renderedH + (isMob ? 16 : 2) + 'px';
      if (s.parentElement) {
        s.parentElement.style.width = s.style.width;
      }

      var iframe = s.querySelector('iframe');
      if (iframe) {
        iframe.style.transform = 'scale(' + scale + ')';
      }
      scalesReport.push(tw + 'px @ ' + Math.round(scale * 100) + '%');
    });

    metaScaleEl.textContent = 'Scale: ' + scalesReport.join(' · ');
  }

  // Controls
  document.querySelectorAll('[data-concept]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.concept = btn.dataset.concept;
      if (state.mode === 'compare') state.mode = 'site';
      syncButtons();
      updateHash();
      renderStage();
    });
  });

  document.querySelectorAll('[data-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.mode = btn.dataset.mode;
      syncButtons();
      updateHash();
      renderStage();
    });
  });

  document.querySelectorAll('[data-viewport]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.viewport = btn.dataset.viewport;
      syncButtons();
      updateHash();
      renderStage();
    });
  });

  document.querySelectorAll('[data-page-hash]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.pageHash = btn.dataset.pageHash;
      if (state.mode === 'ds') state.mode = 'site';
      syncButtons();
      updateHash();
      navigateFramesInPlace();
    });
  });

  // Notes Drawer
  function toggleNotes(open) {
    notesDrawerEl.classList.toggle('is-open', open);
    notesBackdropEl.classList.toggle('is-open', open);
    notesDrawerEl.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  document.getElementById('hub-notes-btn').addEventListener('click', function () { toggleNotes(true); });
  document.getElementById('notes-close').addEventListener('click', function () { toggleNotes(false); });
  notesBackdropEl.addEventListener('click', function () { toggleNotes(false); });

  if (window.ResizeObserver) {
    var ro = new ResizeObserver(fitFrames);
    ro.observe(stageEl);
  } else {
    window.addEventListener('resize', fitFrames);
  }

  window.addEventListener('hashchange', function () {
    parseHash();
    syncButtons();
    renderStage();
  });

  parseHash();
  syncButtons();
  renderStage();
})();
