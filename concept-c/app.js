/* ==========================================================================
   TULULUM — Concept A: Editorial Atelier (Storefront + Interactive Logic)
   Consumes window.TULULUM_DATA from ../shared/catalog-data.js
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.TULULUM_DATA;
  if (!DATA) return;

  var STORAGE_KEY = 'tululum_concept_c_state_v1';

  var UI = {
    en: {
      homeLabel: 'Home',
      discoveryLabel: 'Discovery',
      scrollCue: 'Scroll',
      fabricLinen: 'Flax Linen',
      fabricSuede: 'Terracotta Suede',
      filtersLabel: 'Filters',
      colorFilterLabel: 'Color',
      sizeFilterLabel: 'Size',
      resetLabel: 'Reset',
      showResultsLabel: 'Show Results',
      allProductsLabel: 'All Pieces',
      emptyFilterMsg: 'No pieces match the selected color and size filters.',
      allTiers: 'All',
      entryTier: 'Entry',
      coreTier: 'Core',
      signatureTier: 'Signature',
      silhouettesCount: 'pieces',
      silhouetteCount: 'piece',
      quickAdd: 'Quick Add',
      viewDetails: 'View Garment',
      inStockReady: 'Available for immediate atelier dispatch.',
      lowStockPrefix: 'Low availability —',
      lowStockSuffix: 'in Istanbul small-batch stock.',
      oosNote: 'This size is resting between batches — request prioritized restock alert below.',
      removeItem: 'Remove',
      moveToBag: 'Move to Bag',
      emptyWishlist: 'No garments saved yet. Tap ♥ on any piece.',
      emptyBagPage: 'Your bag is currently empty. Add pieces to preview complimentary EU, UK & US returns.',
      viewFullBag: 'Open Full Bag Screen',
      demoBagBanner: 'Showing sample bag items so you can test the checkout flow right away.',
      cardDigits: 'Card Number',
      cardExpiry: 'Expiry (MM/YY)',
      cardCvc: 'CVC',
      orderNumberCode: 'TUL-2027-0148',
      itemsSummaryTitle: 'Order Summary',
      preservedBagTitle: 'Preserved Garments in Bag',
      shippingZonesThRegion: 'Destination Region',
      shippingZonesThStandard: 'Standard Tracked',
      shippingZonesThExpress: 'Express (DHL)',
      contactTopics: ['Order & Sizing Advice', 'Pre-Order Inquiry', 'Complimentary Return Pickup', 'Press & Wholesale'],
      contactInvalid: 'Please provide your name, a valid email address, and your message.',
      consentRequired: 'Please check monthly email consent before subscribing.',
      invalidEmail: 'Please enter a valid email address.',
      macroBtn: 'Inspect Weave · Macro Zoom (1× / 2× / 3×)',
      zoomBtn: 'Macro Zoom',
      addedToast: 'Added to Bag'
    },
    es: {
      homeLabel: 'Inicio',
      discoveryLabel: 'Descubrir',
      scrollCue: 'Explorar',
      fabricLinen: 'Lino Natural',
      fabricSuede: 'Ante Terracota',
      filtersLabel: 'Filtros',
      colorFilterLabel: 'Color',
      sizeFilterLabel: 'Talla',
      resetLabel: 'Restablecer',
      showResultsLabel: 'Ver resultados',
      allProductsLabel: 'Todas las prendas',
      emptyFilterMsg: 'Ninguna prenda coincide con los filtros seleccionados.',
      allTiers: 'Todo',
      entryTier: 'Esenciales',
      coreTier: 'Sastrería',
      signatureTier: 'Signature',
      silhouettesCount: 'prendas',
      silhouetteCount: 'prenda',
      quickAdd: 'Añadir',
      viewDetails: 'Ver Prenda',
      inStockReady: 'Disponible para envío inmediato desde taller.',
      lowStockPrefix: 'Pocas unidades —',
      lowStockSuffix: 'en lote artesanal de Estambul.',
      oosNote: 'Esta talla está en reposición — únete a la alerta prioritaria.',
      removeItem: 'Eliminar',
      moveToBag: 'Pasar a la Bolsa',
      emptyWishlist: 'Sin prendas guardadas aún.',
      emptyBagPage: 'Tu bolsa está vacía. Explora nuestras prendas con devoluciones gratuitas.',
      viewFullBag: 'Abrir Pantalla de Bolsa',
      demoBagBanner: 'Mostrando prendas de muestra para probar el proceso de pago.',
      cardDigits: 'Número de Tarjeta',
      cardExpiry: 'Caducidad (MM/AA)',
      cardCvc: 'CVC',
      orderNumberCode: 'TUL-2027-0148',
      itemsSummaryTitle: 'Resumen del Pedido',
      preservedBagTitle: 'Prendas Conservadas en tu Bolsa',
      shippingZonesThRegion: 'Región de Destino',
      shippingZonesThStandard: 'Estándar con Seguimiento',
      shippingZonesThExpress: 'Express (DHL)',
      contactTopics: ['Talla y Asesoramiento', 'Pre-Order', 'Devolución Gratuita', 'Prensa y Mayoristas'],
      contactInvalid: 'Indica tu nombre, un correo válido y tu mensaje.',
      consentRequired: 'Marca el consentimiento antes de suscribirte.',
      invalidEmail: 'Introduce un correo válido.',
      macroBtn: 'Inspeccionar Tejido · Zoom Macro (1× / 2× / 3×)',
      zoomBtn: 'Zoom Macro',
      addedToast: 'Añadido a tu Bolsa'
    },
    ru: {
      homeLabel: 'Главная',
      discoveryLabel: 'О нас',
      scrollCue: 'Листать',
      fabricLinen: 'Натуральный лён',
      fabricSuede: 'Терракотовая замша',
      filtersLabel: 'Фильтры',
      colorFilterLabel: 'Цвет',
      sizeFilterLabel: 'Размер',
      resetLabel: 'Сбросить',
      showResultsLabel: 'Показать',
      allProductsLabel: 'Все изделия',
      emptyFilterMsg: 'Нет изделий с выбранным сочетанием цвета и размера.',
      allTiers: 'Все',
      entryTier: 'Базовые',
      coreTier: 'Лён и крой',
      signatureTier: 'Signature',
      silhouettesCount: 'изделий',
      silhouetteCount: 'изделие',
      quickAdd: 'В корзину',
      viewDetails: 'Подробнее',
      inStockReady: 'В наличии — отправка из ателье в течение 24 часов.',
      lowStockPrefix: 'Малый тираж —',
      lowStockSuffix: 'в коллекции Стамбула.',
      oosNote: 'Размер временно распродан — оставьте почту для приоритетного уведомления.',
      removeItem: 'Удалить',
      moveToBag: 'В корзину',
      emptyWishlist: 'Список избранного пока пуст.',
      emptyBagPage: 'Ваша корзина пуста. Добавьте изделия для оформления заказа с бесплатным возвратом.',
      viewFullBag: 'Открыть экран корзины',
      demoBagBanner: 'Показан демонстрационный состав заказа для проверки шагов оформления.',
      cardDigits: 'Номер карты',
      cardExpiry: 'Срок (ММ/ГГ)',
      cardCvc: 'CVC',
      orderNumberCode: 'TUL-2027-0148',
      itemsSummaryTitle: 'Состав заказа',
      preservedBagTitle: 'Сохранённые товары в корзине',
      shippingZonesThRegion: 'Регион доставки',
      shippingZonesThStandard: 'Стандартная с трекингом',
      shippingZonesThExpress: 'Экспресс (DHL)',
      contactTopics: ['Подбор размера и ткани', 'Предзаказ', 'Бесплатный возврат', 'Пресса и шоурумы'],
      contactInvalid: 'Укажите имя, корректный e-mail и текст обращения.',
      consentRequired: 'Подтвердите согласие на ежемесячную рассылку.',
      invalidEmail: 'Введите корректный адрес e-mail.',
      macroBtn: 'Макро-фактура ткани · Лупа (1× / 2× / 3×)',
      zoomBtn: 'Макро-зум',
      addedToast: 'Добавлено в корзину'
    }
  };

  function resolveCrossConceptLinks() {
    var path = window.location.pathname || '';
    var isBuildStructure = path.indexOf('/concept-a/') !== -1 && path.indexOf('concept-a-ulla') === -1;
    var links = document.querySelectorAll('[data-concept-b-link]');
    for (var i = 0; i < links.length; i++) {
      if (isBuildStructure) {
        links[i].setAttribute('href', '../concept-b/design-system.html');
      }
    }
  }

  function injectBrandMarks() {
    var headerMarks = document.querySelectorAll('.js-header-wordmark');
    for (var i = 0; i < headerMarks.length; i++) {
      headerMarks[i].innerHTML =
        DATA.brandLogo('wordmark-light', 'TULULUM', 'logo-wordmark-light') +
        DATA.brandLogo('wordmark-clay', 'TULULUM', 'logo-wordmark-dark');
    }

    var mobDrawerMark = document.getElementById('mobile-drawer-wordmark');
    if (mobDrawerMark) {
      mobDrawerMark.innerHTML = DATA.brandLogo('wordmark-clay', 'TULULUM', 'header-logo-img');
      var mImg = mobDrawerMark.querySelector('img');
      if (mImg) mImg.style.height = '18px';
    }

    var heroCrest = document.getElementById('hero-crest-mount');
    if (heroCrest) {
      heroCrest.innerHTML = DATA.brandLogo('bird-mono-light', 'TULULUM', 'hero-crest');
    }

    var aboutLockup = document.getElementById('about-lockup-mount');
    if (aboutLockup) {
      aboutLockup.innerHTML = DATA.brandLogo('lockup-color', 'TULULUM', 'about-brand-lockup');
    }

    var footerBird = document.getElementById('footer-subscribe-bird');
    if (footerBird) {
      footerBird.innerHTML = DATA.brandLogo('bird-mono-light', 'TULULUM', 'subscribe-bird-seal');
    }

    var footerLockup = document.getElementById('footer-lockup-mount');
    if (footerLockup) {
      footerLockup.innerHTML = DATA.brandLogo('wordmark-cream', 'TULULUM', 'footer-wordmark-img');
    }

    var modalBird = document.getElementById('modal-newsletter-bird');
    if (modalBird) {
      modalBird.innerHTML = DATA.brandLogo('bird-mono-clay', 'TULULUM', 'subscribe-bird-seal');
    }
  }

  window.TULULUM_CONCEPT_A = {
    injectBrandMarks: injectBrandMarks,
    resolveCrossConceptLinks: resolveCrossConceptLinks
  };

  resolveCrossConceptLinks();
  injectBrandMarks();

  if (!document.getElementById('view-home')) {
    return;
  }

  // ------------------------------------------------------------------------
  // State Initialization
  // ------------------------------------------------------------------------
  function defaultState() {
    return {
      lang: 'en',
      currency: 'EUR',
      country: 'Spain',
      view: 'home',
      heroFabric: 'linen',
      tierFilter: 'All',
      categoryFilter: 'All',
      colorFilters: [],
      sizeFilters: [],
      sortBy: 'featured',
      density: '2x',
      cardDisplayMode: 'model',
      activeSkuId: 'talia-embroidered-silk-chiffon-midi-dress',
      pdpColorIdx: 0,
      pdpSelectedSize: 'S',
      pdpActiveTab: 'fabric',
      pdpOpenAccordions: { fabric: true, details: false, sizeFit: false, shipping: false },
      cardColorIdx: {},
      wishlist: [],
      bag: [],
      deliveryMethod: 'standard',
      paymentMethod: 'card',
      lastOrder: null,
      activeLegalTab: 'terms',
      announcementIdx: 0,
      announcementDismissed: false,
      lightbox: {
        open: false,
        frames: [],
        frameIdx: 0,
        zoom: 1,
        panX: 0,
        panY: 0,
        dragging: false,
        startX: 0,
        startY: 0,
        title: '',
        fabricMeta: '',
        gsmMeta: ''
      }
    };
  }

  var state = (function loadState() {
    var base = defaultState();
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      return Object.assign(base, parsed, { lightbox: base.lightbox });
    } catch (e) {
      return base;
    }
  })();

  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        currency: state.currency,
        country: state.country,
        heroFabric: state.heroFabric,
        tierFilter: state.tierFilter,
        categoryFilter: state.categoryFilter,
        colorFilters: state.colorFilters,
        sizeFilters: state.sizeFilters,
        sortBy: state.sortBy,
        density: state.density,
        activeSkuId: state.activeSkuId,
        wishlist: state.wishlist,
        bag: state.bag,
        deliveryMethod: state.deliveryMethod,
        paymentMethod: state.paymentMethod,
        lastOrder: state.lastOrder,
        activeLegalTab: state.activeLegalTab
      }));
    } catch (e) {
      // ignore storage restrictions
    }
  }

  var toastTimer = null;
  var announcementTimer = null;
  var megaCloseTimer = null;

  // ------------------------------------------------------------------------
  // Helpers
  // ------------------------------------------------------------------------
  function ui() {
    return UI[state.lang] || UI.en;
  }

  function getCopy(path) {
    var root = DATA.copy[state.lang] || DATA.copy.en;
    var parts = path.split('.');
    var cur = root;
    for (var i = 0; i < parts.length; i++) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, parts[i])) {
        cur = cur[parts[i]];
      } else {
        return '';
      }
    }
    return cur;
  }

  function findSku(id) {
    for (var i = 0; i < DATA.skus.length; i++) {
      if (DATA.skus[i].id === id) return DATA.skus[i];
    }
    return DATA.skus[0];
  }

  function getFirstAvailableSize(sku) {
    for (var i = 0; i < sku.sizes.length; i++) {
      if (sku.sizes[i].status !== 'out-of-stock') return sku.sizes[i].size;
    }
    return sku.sizes[0].size;
  }

  function showToast(msg) {
    var el = document.getElementById('toast-notice');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 3000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getLocalizedCategory(catKey) {
    var map = {
      es: {
        'Dresses': 'Vestidos',
        'Trousers': 'Pantalones',
        'Skirts': 'Faldas',
        'Shirts': 'Camisas',
        'Tops': 'Tops'
      },
      ru: {
        'Dresses': 'Платья',
        'Trousers': 'Брюки',
        'Skirts': 'Юбки',
        'Shirts': 'Рубашки',
        'Tops': 'Топы'
      }
    };
    return (map[state.lang] && map[state.lang][catKey]) || catKey;
  }

  function getEffectiveOrderItems() {
    if (state.bag && state.bag.length > 0) {
      return { items: state.bag.slice(), isDemo: false };
    }
    return {
      items: [
        { skuId: 'talia-embroidered-silk-chiffon-midi-dress', size: 'S', colorName: 'Warm Cream', qty: 1 },
        { skuId: 'alba-relaxed-poplin-atelier-shirt', size: 'S', colorName: 'Warm Cream', qty: 1 }
      ],
      isDemo: true
    };
  }

  // ------------------------------------------------------------------------
  // Announcement Bar & Header
  // ------------------------------------------------------------------------
  function renderAnnouncement() {
    var textEl = document.getElementById('announcement-text');
    var list = getCopy('announcement');
    if (!textEl || !list || !list.length) return;
    textEl.textContent = list[state.announcementIdx % list.length];
  }

  function startAnnouncementRotation() {
    renderAnnouncement();
    if (announcementTimer) clearInterval(announcementTimer);
    announcementTimer = setInterval(function () {
      if (state.announcementDismissed) return;
      state.announcementIdx = (state.announcementIdx + 1) % 3;
      renderAnnouncement();
    }, 5200);
  }

  function updateHeaderState() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var isHomeView = state.view === 'home';
    var isAboutView = state.view === 'about';
    var isHeroView = isHomeView || isAboutView;
    var isTop = window.scrollY < 48;
    var isSuedeHome = isHomeView && state.heroFabric === 'suede';

    header.classList.toggle('is-transparent-light', isHomeView && !isSuedeHome && isTop);
    header.classList.toggle('is-transparent', (isAboutView || isSuedeHome) && isTop);
    document.body.classList.toggle('is-home', isHeroView);

    var navLinks = document.querySelectorAll('.header-nav__link[data-nav]');
    for (var i = 0; i < navLinks.length; i++) {
      var target = navLinks[i].getAttribute('data-nav');
      var active = state.view === target;
      navLinks[i].classList.toggle('is-active', active);
    }
    var colTrigger = document.getElementById('nav-collection-trigger');
    if (colTrigger) {
      colTrigger.classList.toggle('is-active', state.view === 'collection');
    }
  }

  function openCollectionDropdown() {
    var wrap = document.getElementById('nav-collection-wrap');
    var trigger = document.getElementById('nav-collection-trigger');
    var header = document.getElementById('site-header');
    if (!wrap || !trigger) return;
    if (megaCloseTimer) clearTimeout(megaCloseTimer);
    wrap.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    if (header) header.classList.add('is-mega-open');
  }

  function closeCollectionDropdown() {
    var wrap = document.getElementById('nav-collection-wrap');
    var trigger = document.getElementById('nav-collection-trigger');
    var header = document.getElementById('site-header');
    if (megaCloseTimer) clearTimeout(megaCloseTimer);
    if (wrap) wrap.classList.remove('is-open');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (header) header.classList.remove('is-mega-open');
  }

  function toggleCollectionDropdown() {
    var wrap = document.getElementById('nav-collection-wrap');
    if (!wrap) return;
    if (wrap.classList.contains('is-open')) closeCollectionDropdown();
    else openCollectionDropdown();
  }

  function scheduleCloseCollectionDropdown() {
    if (megaCloseTimer) clearTimeout(megaCloseTimer);
    megaCloseTimer = setTimeout(closeCollectionDropdown, 150);
  }

  function populateCollectionDropdown() {
    var groups = ['Dresses', 'Trousers', 'Skirts', 'Shirts', 'Tops'];
    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      var cnt = DATA.skus.filter(function (s) { return s.category === g; }).length;
      var cntEls = document.querySelectorAll('[data-group-count="' + g + '"]');
      for (var c = 0; c < cntEls.length; c++) {
        cntEls[c].textContent = String(cnt);
      }
      var lblEls = document.querySelectorAll('[data-group-label="' + g + '"]');
      for (var l = 0; l < lblEls.length; l++) {
        lblEls[l].textContent = getLocalizedCategory(g);
      }
    }
    var groupBtns = document.querySelectorAll('[data-group-nav]');
    for (var b = 0; b < groupBtns.length; b++) {
      var gVal = groupBtns[b].getAttribute('data-group-nav');
      groupBtns[b].classList.toggle('is-active', state.view === 'collection' && state.categoryFilter === gVal);
    }
  }

  // ------------------------------------------------------------------------
  // Localization & Currency
  // ------------------------------------------------------------------------
  function updateCountrySelects() {
    var selects = ['footer-country', 'modal-country-select', 'modal-sub-country'];
    for (var s = 0; s < selects.length; s++) {
      var sel = document.getElementById(selects[s]);
      if (!sel) continue;
      var html = '';
      for (var c = 0; c < DATA.countries.length; c++) {
        var cObj = DATA.countries[c];
        var selected = cObj.name === state.country ? ' selected' : '';
        html += '<option value="' + escapeHtml(cObj.name) + '"' + selected + '>' + escapeHtml(cObj.name) + ' (' + cObj.currency + ')</option>';
      }
      sel.innerHTML = html;
    }
  }

  function applyLocalization() {
    var copyNodes = document.querySelectorAll('[data-copy]');
    for (var i = 0; i < copyNodes.length; i++) {
      var key = copyNodes[i].getAttribute('data-copy');
      var txt = getCopy(key);
      if (txt) copyNodes[i].textContent = txt;
    }

    var uiNodes = document.querySelectorAll('[data-ui]');
    for (var u = 0; u < uiNodes.length; u++) {
      var uKey = uiNodes[u].getAttribute('data-ui');
      if (ui()[uKey]) uiNodes[u].textContent = ui()[uKey];
    }

    var footerEmail = document.getElementById('footer-email');
    if (footerEmail) footerEmail.placeholder = getCopy('newsletter.emailPlaceholder');
    var modalEmail = document.getElementById('modal-email');
    if (modalEmail) modalEmail.placeholder = getCopy('newsletter.emailPlaceholder');

    var cur = DATA.currencies[state.currency] || DATA.currencies.EUR;
    var headerCur = document.getElementById('header-currency-label');
    if (headerCur) headerCur.textContent = cur.regionLabel + ' ' + cur.symbol;
    var footerCur = document.getElementById('footer-currency-trigger');
    if (footerCur) footerCur.textContent = state.country + ' · ' + cur.regionLabel + ' (' + cur.code + ' ' + cur.symbol + ')';
    var mobCur = document.getElementById('mobile-currency-btn');
    if (mobCur) mobCur.textContent = cur.regionLabel + ' / ' + cur.code + ' ' + cur.symbol;

    var langBtns = document.querySelectorAll('.lang-btn');
    for (var j = 0; j < langBtns.length; j++) {
      langBtns[j].classList.toggle('is-active', langBtns[j].getAttribute('data-lang') === state.lang);
    }
    var langCurrentLabels = document.querySelectorAll('.js-lang-current');
    for (var lc = 0; lc < langCurrentLabels.length; lc++) {
      langCurrentLabels[lc].textContent = String(state.lang || 'en').toUpperCase();
    }

    var cleanNewsletterDesc = {
      en: 'Early access to Between Places SS27 drops, atelier notes & private European salons — sent at most once monthly.',
      es: 'Acceso anticipado a los lanzamientos de Between Places SS27 y eventos privados del atelier — como máximo una vez al mes.',
      ru: 'Ранний доступ к дропам Between Places SS27, заметкам ателье и закрытым показам — не чаще одного раза в месяц.'
    };
    var nlDescText = cleanNewsletterDesc[state.lang] || cleanNewsletterDesc.en;
    var footerNlDesc = document.getElementById('footer-newsletter-desc');
    if (footerNlDesc) footerNlDesc.textContent = nlDescText;
    var modalNlDesc = document.querySelector('#newsletter-modal [data-copy="newsletter.desc"]');
    if (modalNlDesc) modalNlDesc.textContent = nlDescText;

    var curBtns = document.querySelectorAll('#currency-option-buttons .currency-option-btn');
    for (var b = 0; b < curBtns.length; b++) {
      curBtns[b].classList.toggle('is-active', curBtns[b].getAttribute('data-currency') === state.currency);
    }

    populateCollectionDropdown();
    updateCountrySelects();
    syncCatalogControls();
    renderTrustBars();
  }

  // ------------------------------------------------------------------------
  // View Router (11 Sitemap Views + 5 Group Routes)
  // ------------------------------------------------------------------------
  var ROUTE_TO_DOM = {
    home: 'view-home',
    collection: 'view-catalog',
    pdp: 'view-pdp',
    cart: 'view-cart',
    checkout: 'view-checkout',
    'payment-failed': 'view-payment-failed',
    'order-confirmed': 'view-order-confirmed',
    about: 'view-about',
    'shipping-returns': 'view-shipping-returns',
    contact: 'view-contact',
    legal: 'view-legal'
  };

  var VALID_GROUPS = ['Dresses', 'Trousers', 'Skirts', 'Shirts', 'Tops'];

  function normalizeGroupName(raw) {
    if (!raw) return 'All';
    var lower = String(raw).toLowerCase();
    for (var i = 0; i < VALID_GROUPS.length; i++) {
      if (VALID_GROUPS[i].toLowerCase() === lower) return VALID_GROUPS[i];
    }
    return 'All';
  }

  function setView(viewName, opts) {
    opts = opts || {};
    if (viewName === 'catalog') viewName = 'collection';
    if (!ROUTE_TO_DOM[viewName]) viewName = 'home';
    state.view = viewName;

    var allSections = document.querySelectorAll('.view-section');
    for (var i = 0; i < allSections.length; i++) {
      allSections[i].classList.remove('is-active');
    }
    var targetSection = document.getElementById(ROUTE_TO_DOM[viewName]);
    if (targetSection) targetSection.classList.add('is-active');

    closeCollectionDropdown();

    if (viewName === 'collection') {
      if (opts.tier) state.tierFilter = opts.tier;
      if (opts.category) {
        if (state.categoryFilter !== opts.category) {
          state.colorFilters = [];
          state.sizeFilters = [];
        }
        state.categoryFilter = opts.category;
      }
      populateCollectionDropdown();
      syncCatalogControls();
      renderCatalog();
      if (!opts.skipHash) {
        var colHash = state.categoryFilter && state.categoryFilter !== 'All'
          ? '#collection/' + state.categoryFilter.toLowerCase()
          : '#collection';
        syncHash(colHash);
      }
    } else if (viewName === 'pdp') {
      if (opts.skuId) {
        state.activeSkuId = opts.skuId;
        state.pdpColorIdx = 0;
        state.pdpSelectedSize = getFirstAvailableSize(findSku(opts.skuId));
      }
      renderPdp();
      if (!opts.skipHash) syncHash('#product/' + state.activeSkuId);
    } else if (viewName === 'cart') {
      renderCartPage();
      if (!opts.skipHash) syncHash('#cart');
    } else if (viewName === 'checkout') {
      renderCheckoutPage();
      if (!opts.skipHash) syncHash('#checkout');
    } else if (viewName === 'payment-failed') {
      renderPaymentFailedPage();
      if (!opts.skipHash) syncHash('#payment-failed');
    } else if (viewName === 'order-confirmed') {
      renderOrderConfirmedPage();
      if (!opts.skipHash) syncHash('#order-confirmed');
    } else if (viewName === 'about') {
      renderAboutPage();
      if (!opts.skipHash) syncHash('#about');
    } else if (viewName === 'shipping-returns') {
      renderShippingPage();
      if (!opts.skipHash) syncHash('#shipping-returns');
    } else if (viewName === 'contact') {
      renderContactPage();
      if (!opts.skipHash) syncHash('#contact');
    } else if (viewName === 'legal') {
      if (opts.legalTab) state.activeLegalTab = opts.legalTab;
      renderLegalPage();
      if (!opts.skipHash) syncHash('#legal');
    } else {
      renderHome();
      if (!opts.skipHash) syncHash('#home');
    }

    closeAllOverlays();
    saveState();
    updateHeaderState();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function syncHash(hashStr) {
    if (window.location.hash !== hashStr && history && history.replaceState) {
      history.replaceState(null, '', hashStr);
    }
  }

  function applyHashRoute() {
    var h = (window.location.hash || '#home').replace(/^#/, '');
    if (!h || h === 'home' || h === 'top') {
      setView('home', { skipHash: true });
    } else if (h === 'collection' || h === 'catalog') {
      state.tierFilter = 'All';
      state.categoryFilter = 'Dresses';
      state.colorFilters = [];
      state.sizeFilters = [];
      setView('collection', { skipHash: true });
    } else if (h.indexOf('collection/') === 0) {
      var grp = normalizeGroupName(h.slice('collection/'.length));
      state.tierFilter = 'All';
      state.categoryFilter = grp;
      state.colorFilters = [];
      state.sizeFilters = [];
      setView('collection', { skipHash: true });
    } else if (h.indexOf('product/') === 0) {
      setView('pdp', { skuId: h.slice('product/'.length), skipHash: true });
    } else if (h.indexOf('legal/') === 0) {
      setView('legal', { legalTab: h.slice('legal/'.length), skipHash: true });
    } else if (ROUTE_TO_DOM[h]) {
      setView(h, { skipHash: true });
    } else {
      setView('home', { skipHash: true });
    }
  }

  // ------------------------------------------------------------------------
  // Product Card Builder (Shared Across View 1 Showcase, View 2 Grid, View 3 Pair With)
  // ------------------------------------------------------------------------
  function badgeClassFor(badgeText) {
    var b = String(badgeText || '').toUpperCase();
    if (b.indexOf('NEW') !== -1) return 'product-card__badge--new';
    if (b.indexOf('SIG') !== -1) return 'product-card__badge--signature';
    if (b.indexOf('PRE') !== -1) return 'product-card__badge--preorder';
    if (b.indexOf('SALE') !== -1 || b.indexOf('LIM') !== -1) return 'product-card__badge--sale';
    return '';
  }

  function getCardUiCopy() {
    return (DATA.cardUiCopy && DATA.cardUiCopy[state.lang]) || DATA.cardUiCopy.en;
  }

  function formatSlideTag(gallery, idx) {
    var uiCopy = getCardUiCopy();
    var item = gallery[idx] || gallery[0];
    if (!item) return '';
    if (item.type === 'product') return uiCopy.tagProduct;
    if (item.type === 'fabric') return uiCopy.tagFabric;
    var modelIndices = [];
    for (var i = 0; i < gallery.length; i++) {
      if (gallery[i].type === 'model') modelIndices.push(i);
    }
    var pos = modelIndices.indexOf(idx);
    if (modelIndices.length > 1 && pos !== -1) {
      return uiCopy.tagModel + ' ' + (pos + 1) + '/' + modelIndices.length;
    }
    return uiCopy.tagModel;
  }

  function getActiveColorGallery(sku, colorName) {
    if (DATA.getCardGalleryForColor) {
      return DATA.getCardGalleryForColor(sku, colorName);
    }
    return DATA.getCardGallery(sku);
  }

  function buildCardGalleryHtml(sku, mode, colorName) {
    var gallery = getActiveColorGallery(sku, colorName);
    var defIdx = DATA.getDefaultSlideIdx(sku, mode, gallery);
    var slidesHtml = '';
    var barsHtml = '';
    for (var i = 0; i < gallery.length; i++) {
      var g = gallery[i];
      slidesHtml +=
        '<img class="card-gallery__slide' + (i === defIdx ? ' is-active' : '') + '" ' +
        'src="' + escapeHtml(g.src) + '" alt="' + escapeHtml(sku.name + ' — ' + g.label) + '" ' +
        'data-slide-idx="' + i + '" data-slide-type="' + escapeHtml(g.type) + '" loading="lazy">';
      barsHtml +=
        '<button type="button" class="card-gallery__bar' + (i === defIdx ? ' is-active' : '') + '" ' +
        'data-card-slide-to="' + i + '" data-stop-pdp="1" aria-label="View ' + escapeHtml(g.label) + '"></button>';
    }
    var navHtml = gallery.length > 1
      ? '<button type="button" class="card-gallery__nav card-gallery__nav--prev" data-card-slide-dir="-1" data-stop-pdp="1" aria-label="Previous photo">&lsaquo;</button>' +
        '<button type="button" class="card-gallery__nav card-gallery__nav--next" data-card-slide-dir="1" data-stop-pdp="1" aria-label="Next photo">&rsaquo;</button>' +
        '<span class="card-gallery__tag" data-card-slide-tag>' + escapeHtml(formatSlideTag(gallery, defIdx)) + '</span>' +
        '<div class="card-gallery__bars" data-stop-pdp="1" role="group" aria-label="Product angles">' + barsHtml + '</div>'
      : '';
    return slidesHtml + navHtml;
  }

  function setCardSlide(cardEl, sku, nextIdx, colorName) {
    var gallery = getActiveColorGallery(sku, colorName);
    if (!gallery.length) return;
    var total = gallery.length;
    var idx = ((nextIdx % total) + total) % total;
    cardEl.setAttribute('data-active-slide', String(idx));
    var slides = cardEl.querySelectorAll('.card-gallery__slide');
    for (var s = 0; s < slides.length; s++) {
      slides[s].classList.toggle('is-active', s === idx);
    }
    var bars = cardEl.querySelectorAll('.card-gallery__bar');
    for (var b = 0; b < bars.length; b++) {
      bars[b].classList.toggle('is-active', b === idx);
    }
    var tag = cardEl.querySelector('[data-card-slide-tag]');
    if (tag) tag.textContent = formatSlideTag(gallery, idx);
  }

  function bindCardGalleryInteractions(container) {
    if (!container) return;
    var mode = state.cardDisplayMode || 'model';
    var cards = container.querySelectorAll('[data-sku-card]');
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        var skuId = card.getAttribute('data-sku-card');
        var sku = findSku(skuId);
        if (!sku) return;
        var cIdx = state.cardColorIdx[sku.id] || 0;
        var colName = (sku.colors[cIdx] || sku.colors[0]).name;
        var gallery = getActiveColorGallery(sku, colName);
        var defIdx = DATA.getDefaultSlideIdx(sku, mode, gallery);
        var hovIdx = DATA.getHoverSlideIdx(sku, mode, gallery);
        card.setAttribute('data-active-slide', String(defIdx));
        var manualBrowse = false;

        card.addEventListener('mouseenter', function () {
          if (!manualBrowse && hovIdx !== defIdx) {
            setCardSlide(card, sku, hovIdx, colName);
          }
        });
        card.addEventListener('mouseleave', function () {
          manualBrowse = false;
          card.classList.remove('is-browsing');
          setCardSlide(card, sku, defIdx, colName);
        });

        var navBtns = card.querySelectorAll('[data-card-slide-dir]');
        for (var n = 0; n < navBtns.length; n++) {
          navBtns[n].addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            manualBrowse = true;
            card.classList.add('is-browsing');
            var dir = parseInt(this.getAttribute('data-card-slide-dir'), 10);
            var cur = parseInt(card.getAttribute('data-active-slide') || String(defIdx), 10);
            setCardSlide(card, sku, cur + dir, colName);
          });
        }

        var barBtns = card.querySelectorAll('[data-card-slide-to]');
        for (var k = 0; k < barBtns.length; k++) {
          barBtns[k].addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            manualBrowse = true;
            card.classList.add('is-browsing');
            var targetIdx = parseInt(this.getAttribute('data-card-slide-to'), 10);
            setCardSlide(card, sku, targetIdx, colName);
          });
        }
      })(cards[i]);
    }
  }

  function syncCardModeUi() {
    var uiCopy = getCardUiCopy();
    var hintEl = document.getElementById('showcase-card-hint');
    if (hintEl) hintEl.textContent = uiCopy.hint;
    var mode = state.cardDisplayMode || 'model';
    var btns = document.querySelectorAll('[data-card-mode]');
    for (var i = 0; i < btns.length; i++) {
      var val = btns[i].getAttribute('data-card-mode');
      btns[i].textContent = val === 'model' ? uiCopy.modeModel : uiCopy.modeProduct;
      var active = val === mode;
      btns[i].classList.toggle('is-active', active);
      btns[i].setAttribute('aria-pressed', String(active));
    }
  }

  function buildProductCardHtml(sku, opts) {
    var isHomeCard = Boolean(opts && opts.isHome);
    var cIdx = state.cardColorIdx[sku.id] || 0;
    var activeColor = sku.colors[cIdx] || sku.colors[0];
    var isWished = state.wishlist.indexOf(sku.id) !== -1;

    var badgeHtml = '';
    if (!isHomeCard && sku.tier === 'Signature') {
      badgeHtml = '<span class="product-card__badge product-card__badge--quiet">SIGNATURE</span>';
    }

    var swatchesHtml = '';
    if (!isHomeCard) {
      swatchesHtml = '<div class="swatch-row">';
      for (var c = 0; c < sku.colors.length; c++) {
        var col = sku.colors[c];
        swatchesHtml +=
          '<button type="button" class="swatch-sq' + (c === cIdx ? ' is-active' : '') + '"' +
          ' data-action="swatch" data-sku="' + sku.id + '" data-cidx="' + c + '"' +
          ' style="background-color:' + col.hex + ';" title="' + escapeHtml(col.name) + '"></button>';
      }
      swatchesHtml += '</div>';
    }

    var quickAddOverlayHtml = '';
    if (!isHomeCard) {
      var sizeBtnsHtml = '<div class="quickadd-sizes">';
      for (var s = 0; s < sku.sizes.length; s++) {
        var sz = sku.sizes[s];
        var isOos = sz.status === 'out-of-stock';
        sizeBtnsHtml +=
          '<button type="button" class="quickadd-size-btn' + (isOos ? ' is-oos' : '') + '"' +
          ' data-action="quicksize" data-sku="' + sku.id + '" data-size="' + sz.size + '"' +
          (isOos ? ' disabled title="Notify Me"' : '') + '>' + sz.size + '</button>';
      }
      sizeBtnsHtml += '</div>';
      quickAddOverlayHtml =
        '<div class="product-card__quickadd" data-stop-pdp="1">' +
          '<span class="quickadd-label">' + escapeHtml(getCopy('catalog.quickAddHint')) + '</span>' +
          sizeBtnsHtml +
        '</div>';
    }

    return (
      '<article class="product-card' + (isHomeCard ? ' product-card--home' : '') + '" data-sku-card="' + sku.id + '">' +
        '<div class="product-card__media" data-action="open-pdp" data-sku="' + sku.id + '">' +
          buildCardGalleryHtml(sku, state.cardDisplayMode || 'model', activeColor.name) +
          badgeHtml +
          '<button type="button" class="product-card__wish' + (isWished ? ' is-wished' : '') + '" data-action="wish" data-sku="' + sku.id + '" data-stop-pdp="1" aria-label="Save to Wishlist" aria-pressed="' + (isWished ? 'true' : 'false') + '">' + (isWished ? '&hearts;' : '&#9825;') + '</button>' +
          quickAddOverlayHtml +
        '</div>' +
        '<div class="product-card__body">' +
          swatchesHtml +
          '<div class="product-card__title-row">' +
            '<h3 class="product-card__title" data-action="open-pdp" data-sku="' + sku.id + '">' + escapeHtml(sku.name) + '</h3>' +
            '<span class="product-card__price">' + DATA.formatPrice(sku, state.currency) + '</span>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  // ------------------------------------------------------------------------
  // View 1: #home (Embroidered Logo Hero [Linen / Suede] → Big Collection Vibe Photo → Footer)
  // ------------------------------------------------------------------------
  function renderHome() {
    var fabric = state.heroFabric === 'suede' ? 'suede' : 'linen';
    var heroBlock = document.getElementById('hero-embroidered-block');
    if (heroBlock) {
      heroBlock.classList.toggle('is-fabric-linen', fabric === 'linen');
      heroBlock.classList.toggle('is-fabric-suede', fabric === 'suede');
    }
    var heroMobSrc = document.getElementById('home-hero-source-mobile');
    if (heroMobSrc) {
      heroMobSrc.setAttribute('srcset', fabric === 'suede'
        ? DATA.photo('hero-embroidered-suede-c-mobile.jpg')
        : DATA.photo('hero-embroidered-logo-c-mobile.jpg'));
    }
    var heroImg = document.getElementById('home-hero-img');
    if (heroImg) {
      heroImg.src = fabric === 'suede'
        ? DATA.photo('hero-embroidered-suede-c.jpg')
        : DATA.photo('hero-embroidered-logo-c.jpg');
    }
    var fabricBtns = document.querySelectorAll('[data-hero-fabric]');
    for (var f = 0; f < fabricBtns.length; f++) {
      var active = fabricBtns[f].getAttribute('data-hero-fabric') === fabric;
      fabricBtns[f].classList.toggle('is-active', active);
      fabricBtns[f].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    var manifestoBg = document.getElementById('manifesto-bg-img');
    if (manifestoBg) manifestoBg.src = DATA.photo('manifesto-rooftop-v2.jpg');
  }

  // ------------------------------------------------------------------------
  // View 2: #collection/<group> (Pure Group Grid + Right-Side Color & Size Filters)
  // ------------------------------------------------------------------------
  function getGroupSkus() {
    return DATA.skus.filter(function (sku) {
      return state.categoryFilter === 'All' || sku.category === state.categoryFilter;
    });
  }

  function renderFilterDrawerOptions() {
    var baseSkus = getGroupSkus();
    var colorMap = {};
    var colorOrder = [];
    var sizeOrder = ['XS', 'S', 'M', 'L', 'XL', 'XS/S', 'M/L'];
    var availableSizes = {};

    for (var i = 0; i < baseSkus.length; i++) {
      var sku = baseSkus[i];
      for (var c = 0; c < sku.colors.length; c++) {
        var col = sku.colors[c];
        if (!colorMap[col.name]) {
          colorMap[col.name] = col.hex;
          colorOrder.push(col.name);
        }
      }
      for (var s = 0; s < sku.sizes.length; s++) {
        if (sku.sizes[s].status !== 'out-of-stock') {
          availableSizes[sku.sizes[s].size] = true;
        }
      }
    }

    var colorContainer = document.getElementById('filter-drawer-colors');
    if (colorContainer) {
      var cHtml = '';
      for (var ci = 0; ci < colorOrder.length; ci++) {
        var cName = colorOrder[ci];
        var cHex = colorMap[cName];
        var isSel = (state.colorFilters || []).indexOf(cName) !== -1;
        cHtml +=
          '<button type="button" class="filter-color-item' + (isSel ? ' is-active' : '') + '" data-filter-color="' + escapeHtml(cName) + '" aria-pressed="' + (isSel ? 'true' : 'false') + '">' +
            '<span class="filter-color-item__swatch" style="background-color:' + escapeHtml(cHex) + ';"></span>' +
            '<span class="filter-color-item__name">' + escapeHtml(cName) + '</span>' +
          '</button>';
      }
      colorContainer.innerHTML = cHtml;
    }

    var sizeContainer = document.getElementById('filter-drawer-sizes');
    if (sizeContainer) {
      var sHtml = '';
      for (var si = 0; si < sizeOrder.length; si++) {
        var sz = sizeOrder[si];
        if (!availableSizes[sz]) continue;
        var isSzSel = (state.sizeFilters || []).indexOf(sz) !== -1;
        sHtml +=
          '<button type="button" class="filter-size-tile' + (isSzSel ? ' is-active' : '') + '" data-filter-size="' + escapeHtml(sz) + '" aria-pressed="' + (isSzSel ? 'true' : 'false') + '">' +
            escapeHtml(sz) +
          '</button>';
      }
      sizeContainer.innerHTML = sHtml;
    }
  }

  function syncCatalogControls() {
    var titleEl = document.getElementById('catalog-page-title');
    if (titleEl) {
      titleEl.textContent = state.categoryFilter && state.categoryFilter !== 'All'
        ? getLocalizedCategory(state.categoryFilter)
        : ui().allProductsLabel;
    }

    renderFilterDrawerOptions();

    var activeFilters = (state.colorFilters ? state.colorFilters.length : 0) + (state.sizeFilters ? state.sizeFilters.length : 0);
    var badgeEl = document.getElementById('filter-active-badge');
    if (badgeEl) {
      badgeEl.hidden = activeFilters === 0;
      badgeEl.textContent = String(activeFilters);
    }
    var clearInline = document.getElementById('catalog-clear-inline');
    if (clearInline) {
      clearInline.style.display = activeFilters > 0 ? 'inline-block' : 'none';
    }
    var applyCount = document.getElementById('filter-apply-count');
    if (applyCount) {
      applyCount.textContent = String(getFilteredSkus().length);
    }

    var grid = document.getElementById('catalog-grid');
    if (grid) grid.classList.toggle('is-density-1x', state.density === '1x');
    var densBtns = document.querySelectorAll('.density-toggle__btn');
    for (var d = 0; d < densBtns.length; d++) {
      densBtns[d].classList.toggle('is-active', densBtns[d].getAttribute('data-density') === state.density);
    }
  }

  function getFilteredSkus() {
    var selColors = state.colorFilters || [];
    var selSizes = state.sizeFilters || [];

    var list = DATA.skus.filter(function (sku) {
      var catOk = state.categoryFilter === 'All' || sku.category === state.categoryFilter;
      if (!catOk) return false;

      if (selColors.length > 0) {
        var hasColor = false;
        for (var c = 0; c < sku.colors.length; c++) {
          if (selColors.indexOf(sku.colors[c].name) !== -1) {
            hasColor = true;
            break;
          }
        }
        if (!hasColor) return false;
      }

      if (selSizes.length > 0) {
        var hasSize = false;
        for (var s = 0; s < sku.sizes.length; s++) {
          if (sku.sizes[s].status !== 'out-of-stock' && selSizes.indexOf(sku.sizes[s].size) !== -1) {
            hasSize = true;
            break;
          }
        }
        if (!hasSize) return false;
      }

      return true;
    });

    list.sort(function (a, b) {
      var an = a.id === 'nysa-whipstitch-linen-tank' ? 1 : 0;
      var bn = b.id === 'nysa-whipstitch-linen-tank' ? 1 : 0;
      return an - bn;
    });

    return list;
  }

  function renderCatalog() {
    var grid = document.getElementById('catalog-grid');
    var countEl = document.getElementById('catalog-count');
    if (!grid) return;

    var list = getFilteredSkus();
    if (countEl) {
      countEl.textContent = list.length + ' ' + (list.length === 1 ? ui().silhouetteCount : ui().silhouettesCount);
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="catalog-empty">' +
          '<p class="catalog-empty__msg">' + escapeHtml(ui().emptyFilterMsg) + '</p>' +
          '<button type="button" class="btn-secondary" id="catalog-empty-reset">' + escapeHtml(ui().resetLabel) + '</button>' +
        '</div>';
      var emptyBtn = document.getElementById('catalog-empty-reset');
      if (emptyBtn) {
        emptyBtn.addEventListener('click', function () {
          state.colorFilters = [];
          state.sizeFilters = [];
          syncCatalogControls();
          renderCatalog();
          saveState();
        });
      }
      return;
    }

    var html = '';
    for (var i = 0; i < list.length; i++) {
      html += buildProductCardHtml(list[i]);
    }
    grid.innerHTML = html;
    bindCardGalleryInteractions(grid);
  }

  // ------------------------------------------------------------------------
  // View 3: #product/<id> (PDP 50/50 Sticky Split + 4 Blocks)
  // ------------------------------------------------------------------------
  function renderPdp() {
    var sku = findSku(state.activeSkuId);
    var galleryDesktop = document.getElementById('pdp-gallery-desktop');
    var galleryMobile = document.getElementById('pdp-gallery-mobile');
    var buyBox = document.getElementById('pdp-buy-box');
    if (!galleryDesktop || !galleryMobile || !buyBox) return;

    var activeColor = sku.colors[state.pdpColorIdx] || sku.colors[0];
    var rawGallery = getActiveColorGallery(sku, activeColor.name);
    var frames = [];
    for (var gf = 0; gf < rawGallery.length; gf++) {
      var item = rawGallery[gf];
      var isMacro = item.type === 'fabric';
      frames.push({
        src: item.src,
        caption: isMacro ? ('Macro Fabric Proof · ' + sku.fabricComposition) : (sku.name + ' · ' + item.label),
        isMacro: isMacro
      });
    }

    var loupeSvg =
      '<svg width="15" height="15" viewBox="0 0 18 18" fill="none" aria-hidden="true">' +
        '<circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.35"/>' +
        '<path d="M12.2 12.2L16 16" stroke="currentColor" stroke-width="1.35" stroke-linecap="square"/>' +
        '<path d="M8 5.5V10.5M5.5 8H10.5" stroke="currentColor" stroke-width="1.2"/>' +
      '</svg>';

    var dHtml = '';
    for (var f = 0; f < frames.length; f++) {
      dHtml +=
        '<div class="pdp-frame' + (frames[f].isMacro ? ' pdp-frame--macro' : '') + '" data-open-lightbox="' + f + '">' +
          '<img class="pdp-frame__img" src="' + frames[f].src + '" alt="' + escapeHtml(sku.name) + '">' +
          '<div class="pdp-loupe" data-loupe-img="' + frames[f].src + '"></div>' +
          '<button type="button" class="pdp-zoom-btn" data-open-lightbox="' + f + '" aria-label="' + escapeHtml(ui().zoomBtn) + '" title="' + escapeHtml(ui().zoomBtn) + '">' + loupeSvg + '</button>' +
        '</div>';
    }
    galleryDesktop.innerHTML = dHtml;

    var mSlides = '';
    var mDots = '';
    for (var mf = 0; mf < frames.length; mf++) {
      mSlides +=
        '<div class="pdp-mobile-slide" data-open-lightbox="' + mf + '">' +
          '<img src="' + frames[mf].src + '" alt="' + escapeHtml(sku.name) + '">' +
          '<button type="button" class="pdp-zoom-btn" data-open-lightbox="' + mf + '" aria-label="' + escapeHtml(ui().zoomBtn) + '">' + loupeSvg + '</button>' +
        '</div>';
      mDots += '<span class="pdp-mobile-dot' + (mf === 0 ? ' is-active' : '') + '"></span>';
    }
    galleryMobile.innerHTML =
      '<div id="pdp-mobile-track" class="pdp-mobile-track">' + mSlides + '</div>' +
      '<div class="pdp-mobile-dots">' + mDots + '</div>';

    var isWished = state.wishlist.indexOf(sku.id) !== -1;

    var selectedSizeObj = sku.sizes[0];
    for (var si = 0; si < sku.sizes.length; si++) {
      if (sku.sizes[si].size === state.pdpSelectedSize) {
        selectedSizeObj = sku.sizes[si];
        break;
      }
    }
    if (!selectedSizeObj) selectedSizeObj = sku.sizes[0];
    state.pdpSelectedSize = selectedSizeObj.size;

    var isOos = selectedSizeObj.status === 'out-of-stock';
    var isLow = selectedSizeObj.status === 'low-stock';

    var colorHtml = '<div class="swatch-row">';
    for (var c = 0; c < sku.colors.length; c++) {
      var col = sku.colors[c];
      colorHtml +=
        '<button type="button" class="swatch-sq swatch-sq--md' + (c === state.pdpColorIdx ? ' is-active' : '') + '"' +
        ' data-pdp-color="' + c + '" style="background-color:' + col.hex + ';" title="' + escapeHtml(col.name) + '"></button>';
    }
    colorHtml += '</div>';

    var sizesHtml = '<div class="size-grid">';
    for (var s = 0; s < sku.sizes.length; s++) {
      var sz = sku.sizes[s];
      var cls = 'size-box';
      if (sz.size === state.pdpSelectedSize) cls += ' is-selected';
      if (sz.status === 'low-stock') cls += ' is-low';
      if (sz.status === 'out-of-stock') cls += ' is-oos';
      sizesHtml += '<button type="button" class="' + cls + '" data-pdp-size="' + sz.size + '">' + sz.size + '</button>';
    }
    sizesHtml += '</div>';

    var stockNoteHtml = '';
    if (isOos) {
      stockNoteHtml = '<div class="pdp-stock-note">' + escapeHtml(ui().oosNote) + '</div>';
    } else if (isLow) {
      stockNoteHtml = '<div class="pdp-stock-note">' + escapeHtml(ui().lowStockPrefix) + ' ' + escapeHtml(selectedSizeObj.note || '1 Left') + ' ' + escapeHtml(ui().lowStockSuffix) + '</div>';
    } else {
      stockNoteHtml = '<div class="pdp-stock-note pdp-stock-note--neutral">' + escapeHtml(ui().inStockReady) + '</div>';
    }

    var notifyHtml = '';
    if (isOos) {
      notifyHtml =
        '<div class="notify-box">' +
          '<h3 class="notify-box__title">' + escapeHtml(getCopy('pdp.notifyMe')) + ' (' + escapeHtml(selectedSizeObj.size) + ')</h3>' +
          '<form id="pdp-notify-form" class="notify-box__row" novalidate>' +
            '<input id="pdp-notify-email" type="email" class="notify-box__input" required placeholder="' + escapeHtml(getCopy('newsletter.emailPlaceholder')) + '">' +
            '<button type="submit" class="btn-primary">' + escapeHtml(getCopy('newsletter.submit')) + '</button>' +
          '</form>' +
          '<div id="pdp-notify-feedback" class="ecru-form__feedback" style="margin-top:6px;"></div>' +
        '</div>';
    }

    var tabs = getCopy('pdp.tabs');
    var infoTriggersHtml =
      '<div class="pdp-info-triggers" role="region" aria-label="Product Details">' +
        '<button type="button" class="pdp-info-trigger" data-open-pdp-panel="fabric"><span>' + escapeHtml(tabs.fabric) + '</span><span class="pdp-info-trigger__arrow">&rarr;</span></button>' +
        '<button type="button" class="pdp-info-trigger" data-open-pdp-panel="details"><span>' + escapeHtml(tabs.details) + '</span><span class="pdp-info-trigger__arrow">&rarr;</span></button>' +
        '<button type="button" class="pdp-info-trigger" data-open-pdp-panel="sizeFit"><span>' + escapeHtml(tabs.sizeFit) + '</span><span class="pdp-info-trigger__arrow">&rarr;</span></button>' +
        '<button type="button" class="pdp-info-trigger" data-open-pdp-panel="shipping"><span>' + escapeHtml(tabs.shipping) + '</span><span class="pdp-info-trigger__arrow">&rarr;</span></button>' +
      '</div>';

    buyBox.innerHTML =
      '<nav class="pdp-breadcrumb" aria-label="Product breadcrumb">' +
        '<button type="button" data-nav="home">' + escapeHtml(ui().homeLabel) + '</button>' +
        '<span>/</span>' +
        '<button type="button" data-nav="collection">' + escapeHtml(getCopy('collectionName')) + '</button>' +
        '<span>/</span>' +
        '<span>' + escapeHtml(getLocalizedCategory(sku.category)) + '</span>' +
      '</nav>' +
      '<div class="pdp-title-row">' +
        '<h1 class="pdp-title">' + escapeHtml(sku.name) + '</h1>' +
        '<div class="pdp-price-actions">' +
          '<span class="pdp-price">' + DATA.formatPrice(sku, state.currency) + '</span>' +
          '<button type="button" id="pdp-wish-btn" class="pdp-icon-action' + (isWished ? ' is-active' : '') + '" aria-label="Toggle Wishlist">' + (isWished ? '&hearts;' : '&#9825;') + '</button>' +
        '</div>' +
      '</div>' +
      '<p class="pdp-subtitle">' + escapeHtml(sku.subtitle) + '</p>' +
      '<div class="pdp-field-block">' +
        '<div class="pdp-field-head">' +
          '<span class="pdp-field-label">' + escapeHtml(getCopy('pdp.colorLabel')) + ': ' + escapeHtml(activeColor.name) + '</span>' +
        '</div>' +
        colorHtml +
      '</div>' +
      '<div class="pdp-field-block">' +
        '<div class="pdp-field-head">' +
          '<span class="pdp-field-label">' + escapeHtml(getCopy('pdp.sizeLabel')) + ': ' + escapeHtml(selectedSizeObj.size) + '</span>' +
          '<button type="button" id="pdp-size-guide-trigger" class="link-underlined">' + escapeHtml(getCopy('pdp.sizeGuide')) + '</button>' +
        '</div>' +
        sizesHtml +
        stockNoteHtml +
      '</div>' +
      notifyHtml +
      '<button type="button" id="pdp-add-to-bag" class="btn-primary btn-primary--full"' + (isOos ? ' disabled' : '') + '>' +
        (isOos ? escapeHtml(getCopy('pdp.notifyMe')) : escapeHtml(getCopy('pdp.addToBag')) + ' &middot; ' + DATA.formatPrice(sku, state.currency)) +
      '</button>' +
      infoTriggersHtml +
      '<p class="pdp-shipping-note">' +
        '<span>24h EU dispatch &middot; Complimentary 30-day returns.</span> ' +
        '<button type="button" class="link-underlined" data-nav="shipping-returns">' + escapeHtml(getCopy('nav.shipping') || 'Shipping & Returns') + '</button>' +
      '</p>';

    bindPdpEvents(sku, frames);

    // Block 4 — Pair With (Hidden automatically when sku.pairWith.length === 0)
    var pairSection = document.getElementById('pair-with-section');
    var pairGrid = document.getElementById('pair-with-grid');
    if (pairSection && pairGrid) {
      var pairSkus = (sku.pairWith || []).map(findSku).filter(Boolean);
      if (pairSkus.length === 0) {
        pairSection.classList.add('is-hidden');
        pairGrid.innerHTML = '';
      } else {
        pairSection.classList.remove('is-hidden');
        var pHtml = '';
        for (var ps = 0; ps < pairSkus.length; ps++) {
          pHtml += buildProductCardHtml(pairSkus[ps]);
        }
        pairGrid.innerHTML = pHtml;
        bindCardGalleryInteractions(pairGrid);
      }
    }
  }

  function closePdpInfoPanel() {
    var panel = document.getElementById('pdp-info-panel');
    var bd = document.getElementById('pdp-info-backdrop');
    if (panel) panel.classList.remove('is-open');
    if (bd) bd.classList.remove('is-open');
  }

  function openPdpInfoPanel(sku, tabKey) {
    state.pdpActiveTab = tabKey || 'fabric';
    var panel = document.getElementById('pdp-info-panel');
    var bd = document.getElementById('pdp-info-backdrop');
    var tabsMount = document.getElementById('pdp-info-panel-tabs');
    var bodyMount = document.getElementById('pdp-info-panel-body');
    if (!panel || !tabsMount || !bodyMount) return;

    var tabs = getCopy('pdp.tabs');
    var keys = ['fabric', 'details', 'sizeFit', 'shipping'];
    var tHtml = '';
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      tHtml +=
        '<button type="button" class="pdp-info-panel__tab' + (k === state.pdpActiveTab ? ' is-active' : '') + '" data-panel-tab="' + k + '">' +
          escapeHtml(tabs[k]) +
        '</button>';
    }
    tabsMount.innerHTML = tHtml;
    bodyMount.innerHTML =
      '<div class="eyebrow" style="color:var(--tll-text-secondary); margin-bottom:6px;">' + escapeHtml(sku.name) + '</div>' +
      '<h3>' + escapeHtml(tabs[state.pdpActiveTab]) + '</h3>' +
      buildPdpTabContent(sku, state.pdpActiveTab);

    tabsMount.querySelectorAll('[data-panel-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openPdpInfoPanel(sku, this.getAttribute('data-panel-tab'));
      });
    });

    if (bd) bd.classList.add('is-open');
    panel.classList.add('is-open');
  }

  function buildPdpTabContent(sku, tabKey) {
    if (tabKey === 'fabric') {
      return (
        '<p><strong>' + escapeHtml(sku.fabricComposition) + '</strong></p>' +
        '<p style="color:var(--tll-text-secondary);">' + escapeHtml(sku.fabricWeight) + ' &middot; ' + escapeHtml(sku.careInstructions) + '</p>'
      );
    }
    if (tabKey === 'details') {
      var lis = sku.craftDetails.map(function (d) { return '<li>' + escapeHtml(d) + '</li>'; }).join('');
      return (
        '<ul class="pdp-craft-list">' + lis + '</ul>' +
        '<div class="pdp-movement-thumbs">' +
          '<div class="pdp-movement-thumb"><img src="' + (sku.altImage || sku.image) + '" alt="Drape"><span>Fluid Movement</span></div>' +
          '<div class="pdp-movement-thumb"><img src="' + sku.macroImage + '" alt="Macro Weave"><span>Macro Fiber Proof</span></div>' +
        '</div>'
      );
    }
    if (tabKey === 'sizeFit') {
      var rows = '';
      for (var k in sku.measurementsCm) {
        if (Object.prototype.hasOwnProperty.call(sku.measurementsCm, k)) {
          var m = sku.measurementsCm[k];
          rows += '<tr><td>' + escapeHtml(k) + '</td><td>' + escapeHtml(m.bust) + '</td><td>' + escapeHtml(m.waist) + '</td><td>' + escapeHtml(m.length) + '</td></tr>';
        }
      }
      return (
        '<p style="margin-top:0; color:var(--tll-text-secondary);">' + escapeHtml(sku.modelInfo) + '</p>' +
        '<table class="cm-table"><thead><tr><th>Size</th><th>Bust (cm)</th><th>Waist (cm)</th><th>Length (cm)</th></tr></thead><tbody>' + rows + '</tbody></table>'
      );
    }
    return '<p>' + escapeHtml(getCopy('pdp.shippingText')) + '</p>';
  }

  function bindPdpEvents(sku, frames) {
    var colBtns = document.querySelectorAll('#pdp-buy-box [data-pdp-color]');
    for (var i = 0; i < colBtns.length; i++) {
      colBtns[i].addEventListener('click', function () {
        state.pdpColorIdx = parseInt(this.getAttribute('data-pdp-color'), 10) || 0;
        renderPdp();
      });
    }

    var szBtns = document.querySelectorAll('#pdp-buy-box [data-pdp-size]');
    for (var s = 0; s < szBtns.length; s++) {
      szBtns[s].addEventListener('click', function () {
        state.pdpSelectedSize = this.getAttribute('data-pdp-size');
        renderPdp();
      });
    }

    var addBtn = document.getElementById('pdp-add-to-bag');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        var col = (sku.colors[state.pdpColorIdx] || sku.colors[0]).name;
        addToBag(sku.id, col, state.pdpSelectedSize, 1);
      });
    }

    var wishBtn = document.getElementById('pdp-wish-btn');
    if (wishBtn) {
      wishBtn.addEventListener('click', function () {
        toggleWishlist(sku.id);
        renderPdp();
      });
    }

    var sgBtn = document.getElementById('pdp-size-guide-trigger');
    if (sgBtn) {
      sgBtn.addEventListener('click', function () {
        openModal('size-guide-modal');
      });
    }

    var macroBtn = document.getElementById('pdp-macro-lightbox-trigger');
    if (macroBtn) {
      macroBtn.addEventListener('click', function () {
        openLightbox(sku, frames, Math.min(2, frames.length - 1));
      });
    }

    var infoTriggers = document.querySelectorAll('#pdp-buy-box [data-open-pdp-panel]');
    for (var t = 0; t < infoTriggers.length; t++) {
      infoTriggers[t].addEventListener('click', function () {
        openPdpInfoPanel(sku, this.getAttribute('data-open-pdp-panel'));
      });
    }

    var accToggles = document.querySelectorAll('#pdp-buy-box [data-acc-toggle]');
    for (var a = 0; a < accToggles.length; a++) {
      accToggles[a].addEventListener('click', function () {
        var k = this.getAttribute('data-acc-toggle');
        state.pdpOpenAccordions[k] = !state.pdpOpenAccordions[k];
        renderPdp();
      });
    }

    var notifyForm = document.getElementById('pdp-notify-form');
    if (notifyForm) {
      notifyForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var em = (document.getElementById('pdp-notify-email').value || '').trim();
        var fb = document.getElementById('pdp-notify-feedback');
        if (em.indexOf('@') === -1 || em.indexOf('.') === -1) {
          fb.className = 'ecru-form__feedback is-error';
          fb.textContent = ui().invalidEmail;
          return;
        }
        fb.className = 'ecru-form__feedback is-success';
        fb.textContent = getCopy('pdp.notifySuccess');
        showToast(getCopy('pdp.notifySuccess'));
      });
    }

    // Lightbox click triggers + desktop hover loupe
    var zoomNodes = document.querySelectorAll('[data-open-lightbox]');
    for (var z = 0; z < zoomNodes.length; z++) {
      zoomNodes[z].addEventListener('click', function (e) {
        e.stopPropagation();
        var idx = parseInt(this.getAttribute('data-open-lightbox'), 10) || 0;
        openLightbox(sku, frames, idx);
      });
    }

    var desktopFrames = document.querySelectorAll('#pdp-gallery-desktop .pdp-frame');
    for (var df = 0; df < desktopFrames.length; df++) {
      (function (frameEl) {
        var loupe = frameEl.querySelector('.pdp-loupe');
        var src = loupe ? loupe.getAttribute('data-loupe-img') : '';
        if (!loupe || !src) return;
        loupe.style.backgroundImage = 'url("' + src + '")';
        frameEl.addEventListener('mousemove', function (e) {
          var rect = frameEl.getBoundingClientRect();
          var rx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          var ry = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
          loupe.style.left = (rx * rect.width - 80) + 'px';
          loupe.style.top = (ry * rect.height - 80) + 'px';
          loupe.style.backgroundPosition = (rx * 100) + '% ' + (ry * 100) + '%';
          loupe.classList.add('is-active');
        });
        frameEl.addEventListener('mouseleave', function () {
          loupe.classList.remove('is-active');
        });
      })(desktopFrames[df]);
    }

    var mTrack = document.getElementById('pdp-mobile-track');
    if (mTrack) {
      mTrack.addEventListener('scroll', function () {
        var idx = Math.round(mTrack.scrollLeft / Math.max(1, mTrack.clientWidth));
        var dots = document.querySelectorAll('#pdp-gallery-mobile .pdp-mobile-dot');
        for (var di = 0; di < dots.length; di++) {
          dots[di].classList.toggle('is-active', di === idx);
        }
      }, { passive: true });
    }
  }

  // ------------------------------------------------------------------------
  // Shopping Bag Operations (Desktop Slide-Over Drawer + Mobile/Dedicated #cart View)
  // ------------------------------------------------------------------------
  function addToBag(skuId, colorName, size, qty) {
    qty = qty || 1;
    var existing = null;
    for (var i = 0; i < state.bag.length; i++) {
      var item = state.bag[i];
      if (item.skuId === skuId && item.colorName === colorName && item.size === size) {
        existing = item;
        break;
      }
    }
    if (existing) {
      existing.qty += qty;
    } else {
      state.bag.push({ skuId: skuId, colorName: colorName, size: size, qty: qty });
    }
    saveState();
    updateBagCounts();
    renderBagDrawer();
    if (state.view === 'cart') renderCartPage();
    if (state.view === 'checkout') renderCheckoutPage();

    if (window.innerWidth < 768) {
      setView('cart');
    } else {
      openDrawer('bag-drawer');
    }
    showToast(ui().addedToast);
  }

  function updateBagItemQty(idx, delta) {
    if (!state.bag[idx]) return;
    state.bag[idx].qty += delta;
    if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
    saveState();
    updateBagCounts();
    renderBagDrawer();
    if (state.view === 'cart') renderCartPage();
    if (state.view === 'checkout') renderCheckoutPage();
  }

  function removeBagItem(idx) {
    state.bag.splice(idx, 1);
    saveState();
    updateBagCounts();
    renderBagDrawer();
    if (state.view === 'cart') renderCartPage();
    if (state.view === 'checkout') renderCheckoutPage();
  }

  function updateBagCounts() {
    var total = 0;
    for (var i = 0; i < state.bag.length; i++) total += state.bag[i].qty;
    var dCount = document.getElementById('bag-count');
    var mCount = document.getElementById('bag-count-mobile');
    if (dCount) dCount.textContent = String(total);
    if (mCount) mCount.textContent = String(total);

    var wCount = document.getElementById('wishlist-count');
    var wMob = document.getElementById('wishlist-count-mobile');
    if (wCount) wCount.textContent = String(state.wishlist.length);
    if (wMob) wMob.textContent = String(state.wishlist.length);
  }

  function computeBagTotals(items, shippingCostEur) {
    var subtotalEur = 0;
    for (var i = 0; i < items.length; i++) {
      var sku = findSku(items[i].skuId);
      subtotalEur += sku.priceEur * items[i].qty;
    }
    var discountEur = 0;
    var shipEur = shippingCostEur || 0;
    var finalEur = Math.max(0, subtotalEur + shipEur);
    return {
      subtotalEur: subtotalEur,
      discountEur: discountEur,
      shipEur: shipEur,
      finalEur: finalEur
    };
  }

  function buildBagItemsHtml(items, interactive) {
    var html = '';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var sku = findSku(it.skuId);
      var lineEur = sku.priceEur * it.qty;
      html +=
        '<div class="bag-item">' +
          '<img class="bag-item__img" src="' + sku.image + '" alt="' + escapeHtml(sku.name) + '">' +
          '<div>' +
            '<h3 class="bag-item__title">' + escapeHtml(sku.name) + '</h3>' +
            '<div class="bag-item__meta">' + escapeHtml(it.colorName) + ' &middot; Size ' + escapeHtml(it.size) + '</div>' +
            '<div class="bag-item__controls">' +
              (interactive
                ? '<div class="qty-stepper">' +
                    '<button type="button" data-bag-dec="' + i + '" aria-label="Decrease">&minus;</button>' +
                    '<span>' + it.qty + '</span>' +
                    '<button type="button" data-bag-inc="' + i + '" aria-label="Increase">+</button>' +
                  '</div>' +
                  '<button type="button" class="link-underlined" style="font-size:10px;" data-bag-rem="' + i + '">' + escapeHtml(ui().removeItem) + '</button>'
                : '<span class="eyebrow" style="color:var(--tll-text-secondary);">Qty: ' + it.qty + '</span>') +
            '</div>' +
          '</div>' +
          '<div style="font-weight:500; font-size:13px; white-space:nowrap;">' + DATA.formatAmount(lineEur, state.currency) + '</div>' +
        '</div>';
    }
    return html;
  }

  function bindBagItemButtons(containerEl) {
    if (!containerEl) return;
    containerEl.querySelectorAll('[data-bag-dec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateBagItemQty(parseInt(this.getAttribute('data-bag-dec'), 10), -1);
      });
    });
    containerEl.querySelectorAll('[data-bag-inc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateBagItemQty(parseInt(this.getAttribute('data-bag-inc'), 10), 1);
      });
    });
    containerEl.querySelectorAll('[data-bag-rem]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeBagItem(parseInt(this.getAttribute('data-bag-rem'), 10));
      });
    });
  }

  function renderBagDrawer() {
    var body = document.getElementById('bag-items-container');
    var footer = document.getElementById('bag-footer');
    if (!body || !footer) return;

    if (state.bag.length === 0) {
      var quickRecs = [DATA.skus[7], DATA.skus[2]];
      var recHtml = '<div class="bag-curated-grid">';
      for (var r = 0; r < quickRecs.length; r++) {
        var qs = quickRecs[r];
        recHtml +=
          '<div class="bag-curated-card" data-open-bag-sku="' + qs.id + '" style="cursor:pointer;">' +
            '<img src="' + qs.image + '" alt="' + escapeHtml(qs.name) + '">' +
            '<div class="bag-curated-card__meta">' +
              '<div>' + escapeHtml(qs.name) + '</div>' +
              '<div style="color:var(--tll-text-secondary);">' + DATA.formatPrice(qs, state.currency) + '</div>' +
            '</div>' +
          '</div>';
      }
      recHtml += '</div>';

      body.innerHTML =
        '<p style="font-size:13.5px; color:var(--tll-text-secondary); margin-top:0;">' + escapeHtml(getCopy('bag.empty')) + '</p>' +
        '<div class="eyebrow" style="margin:24px 0 8px;">Between Places SS27 Highlights</div>' + recHtml;

      body.querySelectorAll('[data-open-bag-sku]').forEach(function (card) {
        card.addEventListener('click', function () {
          setView('pdp', { skuId: this.getAttribute('data-open-bag-sku') });
        });
      });

      footer.innerHTML =
        '<button type="button" id="bag-empty-shop-btn" class="btn-primary btn-primary--full">' + escapeHtml(getCopy('bag.continueShopping')) + '</button>';
      document.getElementById('bag-empty-shop-btn').addEventListener('click', function () {
        setView('collection');
      });
      return;
    }

    var totals = computeBagTotals(state.bag, 0);
    body.innerHTML = buildBagItemsHtml(state.bag, true);
    bindBagItemButtons(body);

    footer.innerHTML =
      '<div class="bag-summary-row"><span>' + escapeHtml(getCopy('bag.subtotal')) + '</span><span>' + DATA.formatAmount(totals.subtotalEur, state.currency) + '</span></div>' +
      '<div class="bag-summary-row bag-summary-row--total"><span>' + escapeHtml(getCopy('bag.total')) + '</span><span>' + DATA.formatAmount(totals.finalEur, state.currency) + '</span></div>' +
      '<p class="bag-returns-note">' + escapeHtml(getCopy('bag.freeReturns')) + ' &middot; ' +
        '<button type="button" class="link-underlined" style="font-size:10px;" data-nav="shipping-returns">' + escapeHtml(getCopy('bag.shippingPolicyLink')) + '</button>' +
      '</p>' +
      '<div style="display:flex; flex-direction:column; gap:8px;">' +
        '<button type="button" id="bag-checkout-btn" class="btn-primary btn-primary--full">' + escapeHtml(getCopy('bag.checkout')) + '</button>' +
        '<button type="button" id="bag-fullpage-btn" class="btn-secondary btn-primary--full">' + escapeHtml(ui().viewFullBag) + '</button>' +
      '</div>';

    document.getElementById('bag-checkout-btn').addEventListener('click', function () {
      setView('checkout');
    });
    document.getElementById('bag-fullpage-btn').addEventListener('click', function () {
      setView('cart');
    });
  }

  // ------------------------------------------------------------------------
  // View 4: #cart Dedicated Page (Mobile default + Desktop full route)
  // ------------------------------------------------------------------------
  function renderCartPage() {
    var mount = document.getElementById('cart-page-mount');
    if (!mount) return;

    if (state.bag.length === 0) {
      var showcase = [findSku(DATA.editorial.showcaseIds[0]), findSku(DATA.editorial.showcaseIds[1])];
      mount.innerHTML =
        '<div class="cart-summary-card" style="margin-bottom:32px;">' +
          '<p style="margin:0 0 18px; font-size:15px;">' + escapeHtml(ui().emptyBagPage) + '</p>' +
          '<button type="button" class="btn-primary" data-nav="collection">' + escapeHtml(getCopy('bag.continueShopping')) + '</button>' +
        '</div>' +
        '<div class="eyebrow" style="margin-bottom:14px; color:var(--tll-text-secondary);">Between Places SS27 &middot; Quick Add</div>' +
        '<div class="pair-with-grid">' + buildProductCardHtml(showcase[0]) + buildProductCardHtml(showcase[1]) + '</div>';
      return;
    }

    var totals = computeBagTotals(state.bag, 0);
    mount.innerHTML =
      '<div class="cart-page-grid">' +
        '<div>' + buildBagItemsHtml(state.bag, true) + '</div>' +
        '<aside class="cart-summary-card">' +
          '<div class="eyebrow" style="margin-bottom:14px;">' + escapeHtml(ui().itemsSummaryTitle) + '</div>' +
          '<div class="bag-summary-row"><span>' + escapeHtml(getCopy('bag.subtotal')) + '</span><span>' + DATA.formatAmount(totals.subtotalEur, state.currency) + '</span></div>' +
              '<div class="bag-summary-row"><span>' + escapeHtml(getCopy('bag.shippingLine')) + '</span><span>' + escapeHtml(getCopy('bag.shippingFreeLabel')) + '</span></div>' +
          '<div class="bag-summary-row bag-summary-row--total"><span>' + escapeHtml(getCopy('bag.total')) + '</span><span>' + DATA.formatAmount(totals.finalEur, state.currency) + '</span></div>' +
          '<p class="bag-returns-note">' + escapeHtml(getCopy('bag.freeReturns')) + ' &middot; ' +
            '<button type="button" class="link-underlined" style="font-size:10px;" data-nav="shipping-returns">' + escapeHtml(getCopy('bag.shippingPolicyLink')) + '</button>' +
          '</p>' +
          '<button type="button" id="cart-proceed-checkout" class="btn-primary btn-primary--full">' + escapeHtml(getCopy('bag.checkout')) + '</button>' +
        '</aside>' +
      '</div>';

    bindBagItemButtons(mount);
    document.getElementById('cart-proceed-checkout').addEventListener('click', function () {
      setView('checkout');
    });
  }

  // ------------------------------------------------------------------------
  // View 5: #checkout (3 Steps + Complete Payment / Simulate Payment Error)
  // ------------------------------------------------------------------------
  function renderCheckoutPage() {
    var mount = document.getElementById('checkout-page-mount');
    if (!mount) return;
    var effective = getEffectiveOrderItems();
    var shipEur = state.deliveryMethod === 'express' ? 24 : 0;
    var totals = computeBagTotals(effective.items, shipEur);

    var demoNote = effective.isDemo
      ? '<div class="pdp-welcome-whisper" style="margin-bottom:20px;">' + escapeHtml(ui().demoBagBanner) + '</div>'
      : '';

    mount.innerHTML =
      demoNote +
      '<div class="checkout-grid">' +
        '<div>' +
          '<div class="checkout-step-card">' +
            '<h2 class="checkout-step-title">' + escapeHtml(getCopy('checkout.step1Title')) + '</h2>' +
            '<div class="form-grid-2">' +
              '<div class="field-group"><label class="field-label">' + escapeHtml(getCopy('checkout.nameLabel')) + '</label><input id="chk-name" class="field-input" type="text" value="Elena Petrova"></div>' +
              '<div class="field-group"><label class="field-label">' + escapeHtml(getCopy('checkout.emailLabel')) + '</label><input id="chk-email" class="field-input" type="email" value="elena@example.eu"></div>' +
            '</div>' +
            '<div class="form-grid-2">' +
              '<div class="field-group"><label class="field-label">' + escapeHtml(getCopy('checkout.countryLabel')) + '</label><input id="chk-country" class="field-input" type="text" value="' + escapeHtml(state.country) + '"></div>' +
              '<div class="field-group"><label class="field-label">' + escapeHtml(getCopy('checkout.cityLabel')) + '</label><input id="chk-city" class="field-input" type="text" value="Barcelona"></div>' +
            '</div>' +
            '<div class="field-group" style="margin-bottom:0;"><label class="field-label">' + escapeHtml(getCopy('checkout.addressLabel')) + '</label><input id="chk-address" class="field-input" type="text" value="Carrer de Mallorca 214, 3-1"></div>' +
          '</div>' +
          '<div class="checkout-step-card">' +
            '<h2 class="checkout-step-title">' + escapeHtml(getCopy('checkout.step2Title')) + '</h2>' +
            '<label class="radio-card' + (state.deliveryMethod === 'standard' ? ' is-selected' : '') + '">' +
              '<span class="radio-card__left"><input type="radio" name="chk-delivery" value="standard"' + (state.deliveryMethod === 'standard' ? ' checked' : '') + '> <span>' + escapeHtml(getCopy('checkout.shippingStandard')) + '</span></span>' +
              '<strong>' + escapeHtml(getCopy('bag.shippingFreeLabel')) + '</strong>' +
            '</label>' +
            '<label class="radio-card' + (state.deliveryMethod === 'express' ? ' is-selected' : '') + '">' +
              '<span class="radio-card__left"><input type="radio" name="chk-delivery" value="express"' + (state.deliveryMethod === 'express' ? ' checked' : '') + '> <span>' + escapeHtml(getCopy('checkout.shippingExpress')) + '</span></span>' +
              '<strong>' + DATA.formatAmount(24, state.currency) + '</strong>' +
            '</label>' +
          '</div>' +
          '<div class="checkout-step-card">' +
            '<h2 class="checkout-step-title">' + escapeHtml(getCopy('checkout.step3Title')) + '</h2>' +
            '<label class="radio-card' + (state.paymentMethod === 'card' ? ' is-selected' : '') + '">' +
              '<span class="radio-card__left"><input type="radio" name="chk-payment" value="card"' + (state.paymentMethod === 'card' ? ' checked' : '') + '> <span>' + escapeHtml(getCopy('checkout.paymentMethodCard')) + '</span></span>' +
            '</label>' +
            '<label class="radio-card' + (state.paymentMethod === 'klarna' ? ' is-selected' : '') + '">' +
              '<span class="radio-card__left"><input type="radio" name="chk-payment" value="klarna"' + (state.paymentMethod === 'klarna' ? ' checked' : '') + '> <span>' + escapeHtml(getCopy('checkout.paymentMethodKlarna')) + '</span></span>' +
            '</label>' +
            '<div class="form-grid-2" style="margin-top:16px;">' +
              '<div class="field-group"><label class="field-label">' + escapeHtml(ui().cardDigits) + '</label><input class="field-input" type="text" value="4242 •••• •••• 4242"></div>' +
              '<div class="form-grid-2"><div class="field-group"><label class="field-label">' + escapeHtml(ui().cardExpiry) + '</label><input class="field-input" type="text" value="08/29"></div><div class="field-group"><label class="field-label">' + escapeHtml(ui().cardCvc) + '</label><input class="field-input" type="text" value="842"></div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<aside class="cart-summary-card">' +
          '<div class="eyebrow" style="margin-bottom:12px;">' + escapeHtml(ui().itemsSummaryTitle) + '</div>' +
          buildBagItemsHtml(effective.items, false) +
          '<div class="bag-summary-row" style="margin-top:14px;"><span>' + escapeHtml(getCopy('bag.subtotal')) + '</span><span>' + DATA.formatAmount(totals.subtotalEur, state.currency) + '</span></div>' +
              '<div class="bag-summary-row"><span>' + escapeHtml(getCopy('bag.shippingLine')) + '</span><span>' + (shipEur === 0 ? escapeHtml(getCopy('bag.shippingFreeLabel')) : DATA.formatAmount(shipEur, state.currency)) + '</span></div>' +
          '<div class="bag-summary-row bag-summary-row--total"><span>' + escapeHtml(getCopy('bag.total')) + '</span><span>' + DATA.formatAmount(totals.finalEur, state.currency) + '</span></div>' +
          '<p class="bag-returns-note">' + escapeHtml(getCopy('bag.freeReturns')) + ' &middot; ' +
            '<button type="button" class="link-underlined" style="font-size:10px;" data-nav="shipping-returns">' + escapeHtml(getCopy('bag.shippingPolicyLink')) + '</button>' +
          '</p>' +
          '<div style="display:flex; flex-direction:column; gap:10px;">' +
            '<button type="button" id="chk-complete-btn" class="btn-primary btn-primary--full">' + escapeHtml(getCopy('checkout.payNow')) + ' &middot; ' + DATA.formatAmount(totals.finalEur, state.currency) + '</button>' +
            '<button type="button" id="chk-simulate-fail-btn" class="btn-secondary btn-primary--full">' + escapeHtml(getCopy('checkout.simulateFail')) + '</button>' +
          '</div>' +
        '</aside>' +
      '</div>';

    mount.querySelectorAll('input[name="chk-delivery"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        state.deliveryMethod = this.value;
        saveState();
        renderCheckoutPage();
      });
    });

    mount.querySelectorAll('input[name="chk-payment"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        state.paymentMethod = this.value;
        saveState();
        renderCheckoutPage();
      });
    });

    document.getElementById('chk-complete-btn').addEventListener('click', function () {
      var emailEl = document.getElementById('chk-email');
      var nameEl = document.getElementById('chk-name');
      state.lastOrder = {
        orderId: ui().orderNumberCode,
        email: emailEl ? emailEl.value : 'elena@example.eu',
        name: nameEl ? nameEl.value : 'Elena Petrova',
        items: effective.items,
        totals: totals,
        currency: state.currency
      };
      if (!effective.isDemo) {
        state.bag = [];
      }
      saveState();
      updateBagCounts();
      renderBagDrawer();
      setView('order-confirmed');
    });

    document.getElementById('chk-simulate-fail-btn').addEventListener('click', function () {
      setView('payment-failed');
    });
  }

  // ------------------------------------------------------------------------
  // View 6: #payment-failed (Terracotta Alert Preserving Bag Items)
  // ------------------------------------------------------------------------
  function renderPaymentFailedPage() {
    var mount = document.getElementById('payment-failed-mount');
    if (!mount) return;
    var effective = getEffectiveOrderItems();

    mount.innerHTML =
      '<div class="status-panel status-panel--error">' +
        '<span class="status-badge-error">' + escapeHtml(getCopy('paymentFailed.eyebrow')) + '</span>' +
        '<h1 class="page-title" style="margin-top:4px;">' + escapeHtml(getCopy('paymentFailed.title')) + '</h1>' +
        '<p class="page-subtitle" style="margin-bottom:18px;">' + escapeHtml(getCopy('paymentFailed.message')) + '</p>' +
        '<div style="background:var(--tll-white); border:1px solid var(--tll-border-strong); padding:14px 16px; margin-bottom:24px; font-size:12.5px;">' +
          escapeHtml(getCopy('paymentFailed.reasonLabel')) +
        '</div>' +
        '<div class="eyebrow" style="margin-bottom:10px;">' + escapeHtml(ui().preservedBagTitle) + ' (' + effective.items.length + ')</div>' +
        '<div style="background:var(--tll-white); padding:0 16px; border:1px solid var(--tll-border-subtle); margin-bottom:24px;">' +
          buildBagItemsHtml(effective.items, false) +
        '</div>' +
        '<div style="display:flex; gap:12px; flex-wrap:wrap;">' +
          '<button type="button" id="pf-retry-btn" class="btn-accent">' + escapeHtml(getCopy('paymentFailed.retryBtn')) + '</button>' +
          '<button type="button" id="pf-bag-btn" class="btn-secondary">' + escapeHtml(getCopy('paymentFailed.backBagBtn')) + '</button>' +
        '</div>' +
      '</div>';

    document.getElementById('pf-retry-btn').addEventListener('click', function () {
      setView('checkout');
    });
    document.getElementById('pf-bag-btn').addEventListener('click', function () {
      setView('cart');
    });
  }

  // ------------------------------------------------------------------------
  // View 7: #order-confirmed (#TUL-2027-0148)
  // ------------------------------------------------------------------------
  function renderOrderConfirmedPage() {
    var mount = document.getElementById('order-confirmed-mount');
    if (!mount) return;
    var order = state.lastOrder;
    if (!order) {
      var effective = getEffectiveOrderItems();
      order = {
        orderId: ui().orderNumberCode,
        email: 'elena@example.eu',
        name: 'Elena Petrova',
        items: effective.items,
        totals: computeBagTotals(effective.items, 0),
        currency: state.currency
      };
    }

    mount.innerHTML =
      '<div class="status-panel status-panel--confirmed">' +
        '<span class="status-badge-ok">' + escapeHtml(getCopy('orderConfirmed.eyebrow')) + '</span>' +
        '<h1 class="page-title" style="margin-top:4px;">' + escapeHtml(getCopy('orderConfirmed.title')) + '</h1>' +
        '<p class="page-subtitle" style="margin-bottom:18px;">' + escapeHtml(getCopy('orderConfirmed.subtitle')) + ' <strong>' + escapeHtml(order.email) + '</strong>.</p>' +
        '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; background:var(--tll-white); border:1px solid var(--tll-border-strong); padding:14px 16px; margin-bottom:22px;">' +
          '<div><span class="eyebrow" style="color:var(--tll-text-secondary); display:block;">' + escapeHtml(getCopy('orderConfirmed.orderNumberLabel')) + '</span><strong>' + escapeHtml(order.orderId) + '</strong></div>' +
          '<div><span class="eyebrow" style="color:var(--tll-text-secondary); display:block;">' + escapeHtml(getCopy('bag.total')) + '</span><strong>' + DATA.formatAmount(order.totals.finalEur, state.currency) + '</strong></div>' +
        '</div>' +
        '<div style="background:var(--tll-white); padding:0 16px; border:1px solid var(--tll-border-subtle); margin-bottom:22px;">' +
          buildBagItemsHtml(order.items, false) +
        '</div>' +
        '<div style="margin-bottom:24px;">' +
          '<h3 class="eyebrow" style="margin:0 0 6px;">' + escapeHtml(getCopy('orderConfirmed.nextStepTitle')) + '</h3>' +
          '<p style="margin:0; font-size:13px; color:var(--tll-text-secondary); line-height:1.55;">' + escapeHtml(getCopy('orderConfirmed.nextStepBody')) + '</p>' +
        '</div>' +
        '<button type="button" id="oc-return-btn" class="btn-primary">' + escapeHtml(getCopy('orderConfirmed.returnCollection')) + '</button>' +
      '</div>';

    document.getElementById('oc-return-btn').addEventListener('click', function () {
      setView('collection');
    });
  }

  // ------------------------------------------------------------------------
  // Trust Bar (Catalog & PDP — 3 Client Promises with Generous Air)
  // ------------------------------------------------------------------------
  var TRUST_COPY = {
    en: [
      { id: 'returns', title: 'Easy Returns', sub: 'Return guarantee' },
      { id: 'delivery', title: '24h Delivery', sub: 'Fast delivery within 24 hours' },
      { id: 'shopping', title: 'Easy Shopping', sub: 'Simple and effortless checkout' }
    ],
    es: [
      { id: 'returns', title: 'Devoluciones Fáciles', sub: 'Garantía de devolución' },
      { id: 'delivery', title: 'Entrega en 24h', sub: 'Envío rápido en 24 horas' },
      { id: 'shopping', title: 'Compra Sencilla', sub: 'Pago ágil y sin esfuerzo' }
    ],
    ru: [
      { id: 'returns', title: 'Лёгкий возврат', sub: 'Гарантия бесплатного возврата' },
      { id: 'delivery', title: 'Доставка 24 часа', sub: 'Быстрая отправка в течение 24 часов' },
      { id: 'shopping', title: 'Удобная покупка', sub: 'Простое и быстрое оформление' }
    ]
  };

  function trustIconSvg(id) {
    if (id === 'returns') {
      return (
        '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M9 14L4 9l5-5"/>' +
          '<path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/>' +
        '</svg>'
      );
    }
    if (id === 'delivery') {
      return (
        '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="13" cy="12" r="8"/>' +
          '<path d="M13 8v4l2.8 1.8"/>' +
          '<path d="M2 10h3M1.5 14h3.5"/>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M6 8h12l1 12H5L6 8z"/>' +
        '<path d="M9 8V6a3 3 0 0 1 6 0v2"/>' +
      '</svg>'
    );
  }

  function renderTrustBars() {
    var items = TRUST_COPY[state.lang] || TRUST_COPY.en;
    var html = items.map(function (item) {
      return (
        '<div class="trust-bar__item">' +
          '<span class="trust-bar__icon" aria-hidden="true">' + trustIconSvg(item.id) + '</span>' +
          '<div class="trust-bar__copy">' +
            '<span class="trust-bar__title">' + escapeHtml(item.title) + '</span>' +
            '<span class="trust-bar__sub">' + escapeHtml(item.sub) + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');
    document.querySelectorAll('.trust-bar').forEach(function (bar) {
      bar.innerHTML = html;
    });
  }

  // ------------------------------------------------------------------------
  // View 8: #about (6-Chapter Editorial Journal + Interactive Material Ledger)
  // ------------------------------------------------------------------------
  var ABOUT_EDITORIAL = {
    en: {
      eyebrow: 'Our House · Modern Bohemian',
      title: 'Born Between Places',
      lead: 'A Modern Bohemian house shaped by movement, natural fibre, and unhurried craft.',
      scrollLabel: 'Scroll to read',
      quote: 'Not a woman in boho — a woman with bohemian spirit.',
      prose: [
        'TULULUM was built for the space between city mornings and coastal evenings. We left behind costume ethnicity, heavy ornament, and fleeting resort clichés to focus on proportion, breathability, and quiet poise.',
        'Every silhouette is cut in small batches with our partner atelier in Istanbul — designed to pack lightly, drape freely without clinging, and age gracefully across seasons.'
      ],
      spreadCap1: 'Hand-embroidered bird emblem · Tonal threadwork',
      spreadQuote: 'The bird is not a badge — it is a stitch, a silhouette, a direction of movement.',
      spreadCap2: 'Istanbul Partner Atelier · Small-Batch Seamwork',
      materialsEyebrow: 'Material Intelligence · Istanbul Atelier',
      materialsTitle: 'Built From Natural Yarn & Honest Seamwork',
      zoomLabel: 'Inspect Weave',
      materials: [
        {
          num: '01',
          name: 'European Stonewashed Flax',
          meta: '155–185 gsm · OEKO-TEX® Certified Linen',
          body: 'Enzyme-washed in small batches for an immediate soft handfeel and airy open weave. Designed to move through warm climates without demanding rigid pressing.',
          img: 'macro-linen-embroidery.jpg'
        },
        {
          num: '02',
          name: 'Sandwashed Mulberry Silk & Chiffon',
          meta: 'Matte Lustre · Fluid Wind Drape',
          body: 'Fine sandwashed silk and breathable chiffon selected for weightless movement, subtle depth of colour, and natural cooling against the skin.',
          img: 'macro-sandwashed-silk.jpg'
        },
        {
          num: '03',
          name: 'Hand-Knotted Cotton Crochet & Corozo',
          meta: 'Artisan Edgework · Zero Plastic Hardware',
          body: 'Tonal blanket whipstitching, hand-knotted fringe hems, and matte buttons carved from natural corozo nut — tactile details you recognise without a visible logo.',
          img: 'card-crochet-fabric.jpg'
        }
      ],
      filmLabel: 'Watch Atelier Film · Istanbul Workshop',
      provenance: [
        { label: 'Origin', value: 'Designed for Europe · Crafted in Istanbul' },
        { label: 'Production', value: 'Small-batch atelier runs — zero overproduction' },
        { label: 'Traceability', value: 'EU Digital Product Passport ready (2027)' },
        { label: 'Client Care', value: 'Complimentary 30-day EU, UK & US returns' }
      ],
      exitEyebrow: 'Debut Collection · SS27',
      exitTitle: 'Between Places — Ten Silhouettes',
      exitDesc: 'A focused capsule of washed linen, mulberry silk, and hand-finished crochet designed to move effortlessly between city mornings and coastal evenings.',
      exitCta: 'Explore the Collection'
    },
    es: {
      eyebrow: 'Nuestra Casa · Modern Bohemian',
      title: 'Nacida Entre Lugares',
      lead: 'Una casa Modern Bohemian definida por el movimiento, las fibras naturales y el oficio sin prisas.',
      scrollLabel: 'Desliza para leer',
      quote: 'No una mujer vestida de boho — una mujer con espíritu bohemio.',
      prose: [
        'TULULUM nace para el espacio entre las mañanas de ciudad y las tardes junto al mar. Dejamos atrás el disfraz étnico y los clichés vacacionales para centrarnos en la proporción, la ligereza y la naturalidad.',
        'Cada silueta se confecciona en series pequeñas junto a nuestro atelier asociado en Estambul — pensada para viajar ligero, caer con libertad y acompañarte temporada tras temporada.'
      ],
      spreadCap1: 'Emblema del pájaro bordado a mano · Hilo tonal',
      spreadQuote: 'El pájaro no es un logotipo: es una puntada, una silueta, una dirección de movimiento.',
      spreadCap2: 'Atelier Asociado en Estambul · Series Pequeñas',
      materialsEyebrow: 'Inteligencia Material · Atelier de Estambul',
      materialsTitle: 'Tejido con Fibras Naturales y Costura Honesta',
      zoomLabel: 'Ver Tejido',
      materials: [
        {
          num: '01',
          name: 'Lino Europeo Lavado a la Piedra',
          meta: '155–185 g/m² · Certificado OEKO-TEX®',
          body: 'Lavado enzimático en lotes pequeños para un tacto suave desde el primer día y un tejido abierto que respira en climas cálidos.',
          img: 'macro-linen-embroidery.jpg'
        },
        {
          num: '02',
          name: 'Seda Mulberry y Gasa Sandwashed',
          meta: 'Brillo Mate · Caída Fluida',
          body: 'Seda lavada a la arena y gasa ligera elegidas por su caída etérea, profundidad de color y frescura natural sobre la piel.',
          img: 'macro-sandwashed-silk.jpg'
        },
        {
          num: '03',
          name: 'Crochet de Algodón y Botones de Corozo',
          meta: 'Acabado Artesanal · Cero Plástico',
          body: 'Puntadas festón tonales, flecos anudados a mano y botones mate tallados en nuez de corozo natural: detalles reconocibles sin necesidad de logo.',
          img: 'card-crochet-fabric.jpg'
        }
      ],
      filmLabel: 'Ver Película del Atelier · Taller de Estambul',
      provenance: [
        { label: 'Origen', value: 'Diseñado para Europa · Confeccionado en Estambul' },
        { label: 'Producción', value: 'Series limitadas sin sobreproducción' },
        { label: 'Trazabilidad', value: 'Preparado para EU Digital Product Passport (2027)' },
        { label: 'Servicio', value: 'Devoluciones gratuitas en 30 días (UE, UK y EE. UU.)' }
      ],
      exitEyebrow: 'Colección Debut · SS27',
      exitTitle: 'Between Places — Diez Siluetas',
      exitDesc: 'Una cápsula precisa de lino lavado, seda mulberry y crochet artesanal diseñada para transitar sin esfuerzo entre la ciudad y la costa.',
      exitCta: 'Explorar la Colección'
    },
    ru: {
      eyebrow: 'Наш Дом · Modern Bohemian',
      title: 'Рождённые между пространствами',
      lead: 'Дом Modern Bohemian, в основе которого — свобода движения, натуральные волокна и неспешное ремесло.',
      scrollLabel: 'Читать дальше',
      quote: 'Не женщина в стиле бохо — женщина с богемным духом.',
      prose: [
        'TULULUM создан для ритма между утренним городом и вечерним побережьем. Мы отказались от буквальной этники, избыточного декора и курортных клише в пользу чистых пропорций, воздуха и тактильности.',
        'Каждая модель отшивается малыми партиями в партнёрском ателье в Стамбуле — с расчётом на лёгкость в поездках, свободную посадку и долгую жизнь в гардеробе.'
      ],
      spreadCap1: 'Ручная вышивка птицы TULULUM · Тональная нить',
      spreadQuote: 'Птица — это не просто логотип, а стежок, линия силуэта и направление движения.',
      spreadCap2: 'Партнёрское ателье в Стамбуле · Малые партии',
      materialsEyebrow: 'Материальный интеллект · Ателье в Стамбуле',
      materialsTitle: 'Натуральная пряжа и честная архитектура шва',
      zoomLabel: 'Увеличить ткань',
      materials: [
        {
          num: '01',
          name: 'Европейский варёный лён',
          meta: '155–185 г/м² · Сертификация OEKO-TEX®',
          body: 'Ферментная стирка в малых партиях даёт мягкость с первого прикосновения и дышащее плетение, которое красиво живёт в поездках без жёсткой глажки.',
          img: 'macro-linen-embroidery.jpg'
        },
        {
          num: '02',
          name: 'Шёлк малбери и шифон Sandwashed',
          meta: 'Матовый блеск · Живая пластика',
          body: 'Шёлк деликатной обработки и невесомый шифон выбраны ради благородного матового оттенка, прохлады на коже и плавного движения при шаге.',
          img: 'macro-sandwashed-silk.jpg'
        },
        {
          num: '03',
          name: 'Хлопковое кроше и фурнитура из корозо',
          meta: 'Ручная отделка · Ноль пластика',
          body: 'Тональные декоративные строчки, ручная бахрома и матовые пуговицы из натурального ореха корозо — детали, по которым марку узнают без логотипа.',
          img: 'card-crochet-fabric.jpg'
        }
      ],
      filmLabel: 'Смотреть фильм об ателье · Стамбул',
      provenance: [
        { label: 'Происхождение', value: 'Для европейского рынка · Отшито в Стамбуле' },
        { label: 'Производство', value: 'Малые партии без перепроизводства' },
        { label: 'Прозрачность', value: 'Готовность к EU Digital Product Passport (2027)' },
        { label: 'Сервис', value: 'Бесплатный возврат 30 дней в ЕС, UK и США' }
      ],
      exitEyebrow: 'Дебютная коллекция · SS27',
      exitTitle: 'Between Places — Десять силуэтов',
      exitDesc: 'Собранная капсула из варёного льна, шёлка малбери и ручного кроше — для естественного перехода между городом и путешествием.',
      exitCta: 'Смотреть коллекцию'
    }
  };

  var aboutActiveMaterialIdx = 0;

  function renderAboutPage() {
    var ed = ABOUT_EDITORIAL[state.lang] || ABOUT_EDITORIAL.en;

    var heroImg = document.getElementById('about-hero-img');
    if (heroImg) heroImg.src = DATA.photo('about-story-doorway.jpg');

    var storyImg = document.getElementById('about-story-img');
    if (storyImg) storyImg.src = DATA.photo('about-bird-embroidery.jpg');

    var atelierDetailImg = document.getElementById('about-atelier-detail-img');
    if (atelierDetailImg) atelierDetailImg.src = DATA.photo('editorial-craft-atelier.jpg');

    var videoPoster = document.getElementById('about-video-poster');
    if (videoPoster) videoPoster.src = DATA.photo('atelier-editorial-hero.jpg');
    var videoModalPoster = document.getElementById('about-video-modal-poster');
    if (videoModalPoster) videoModalPoster.src = DATA.photo('atelier-editorial-hero.jpg');

    var exitImg = document.getElementById('about-exit-img');
    if (exitImg) exitImg.src = DATA.photo('campaign-sofa-duo.jpg');

    var setText = function (id, val) {
      var el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('about-hero-eyebrow', ed.eyebrow);
    setText('about-hero-title', ed.title);
    setText('about-hero-lead', ed.lead);
    setText('about-scroll-label', ed.scrollLabel);
    setText('about-letter-quote', ed.quote);
    setText('about-spread-cap-1', ed.spreadCap1);
    setText('about-spread-quote', ed.spreadQuote);
    setText('about-spread-cap-2', ed.spreadCap2);
    setText('about-materials-eyebrow', ed.materialsEyebrow);
    setText('about-materials-title', ed.materialsTitle);
    setText('about-material-zoom-label', ed.zoomLabel);
    setText('about-film-label', ed.filmLabel);
    setText('about-exit-eyebrow', ed.exitEyebrow);
    setText('about-exit-title', ed.exitTitle);
    setText('about-exit-desc', ed.exitDesc);
    setText('about-exit-cta', ed.exitCta);

    var proseEl = document.getElementById('about-letter-prose');
    if (proseEl) {
      proseEl.innerHTML = ed.prose.map(function (p) {
        return '<p>' + escapeHtml(p) + '</p>';
      }).join('');
    }

    // Smooth scroll for Chapter 1 scroll cue
    var scrollCue = document.getElementById('about-scroll-cue');
    if (scrollCue && !scrollCue.dataset.bound) {
      scrollCue.dataset.bound = '1';
      scrollCue.addEventListener('click', function (e) {
        e.preventDefault();
        var target = document.getElementById('about-letter');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Chapter 4: Interactive Material Ledger
    var matList = document.getElementById('about-materials-list');
    var matPreview = document.getElementById('about-material-preview-img');
    var matMeta = document.getElementById('about-material-meta');
    var matZoomBtn = document.getElementById('about-material-zoom-btn');

    function activateMaterial(idx) {
      aboutActiveMaterialIdx = idx;
      var item = ed.materials[idx] || ed.materials[0];
      if (matPreview) {
        matPreview.src = DATA.photo(item.img);
        matPreview.alt = item.name;
      }
      if (matMeta) matMeta.textContent = item.meta;
      if (matList) {
        matList.querySelectorAll('.about-material-row').forEach(function (row, rIdx) {
          var isAct = rIdx === idx;
          row.classList.toggle('is-active', isAct);
          row.setAttribute('aria-selected', String(isAct));
        });
      }
    }

    if (matList) {
      matList.innerHTML = ed.materials.map(function (m, idx) {
        return (
          '<button type="button" class="about-material-row' + (idx === aboutActiveMaterialIdx ? ' is-active' : '') + '" role="tab" aria-selected="' + (idx === aboutActiveMaterialIdx ? 'true' : 'false') + '" data-mat-idx="' + idx + '">' +
            '<span class="about-material-row__head">' +
              '<span class="about-material-row__num">' + escapeHtml(m.num) + '</span>' +
              '<span class="about-material-row__name">' + escapeHtml(m.name) + '</span>' +
              '<span class="about-material-row__arrow" aria-hidden="true">&rarr;</span>' +
            '</span>' +
            '<span class="about-material-row__body">' + escapeHtml(m.body) + '</span>' +
          '</button>'
        );
      }).join('');

      matList.querySelectorAll('.about-material-row').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activateMaterial(parseInt(this.getAttribute('data-mat-idx'), 10) || 0);
        });
      });
      activateMaterial(aboutActiveMaterialIdx);
    }

    if (matZoomBtn && !matZoomBtn.dataset.bound) {
      matZoomBtn.dataset.bound = '1';
      matZoomBtn.addEventListener('click', function () {
        var curEd = ABOUT_EDITORIAL[state.lang] || ABOUT_EDITORIAL.en;
        var activeMat = curEd.materials[aboutActiveMaterialIdx] || curEd.materials[0];
        var frames = curEd.materials.map(function (m) {
          return { src: DATA.photo(m.img), type: 'fabric', label: m.name };
        });
        openLightbox(
          {
            name: activeMat.name,
            fabricComposition: activeMat.meta,
            fabricWeight: 'Istanbul Atelier Proof'
          },
          frames,
          aboutActiveMaterialIdx
        );
      });
    }

    // Chapter 5: Provenance Ledger
    var provEl = document.getElementById('about-provenance-ledger');
    if (provEl) {
      provEl.innerHTML = ed.provenance.map(function (row) {
        return (
          '<div class="about-provenance-cell">' +
            '<span class="about-provenance-cell__label">' + escapeHtml(row.label) + '</span>' +
            '<span class="about-provenance-cell__value">' + escapeHtml(row.value) + '</span>' +
          '</div>'
        );
      }).join('');
    }

    // Chapter 6: Category quick links
    document.querySelectorAll('[data-about-cat]').forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', function () {
        setView('collection', { tier: 'All', category: this.getAttribute('data-about-cat') });
      });
    });
  }

  // ------------------------------------------------------------------------
  // View 9: #shipping-returns
  // ------------------------------------------------------------------------
  function renderShippingPage() {
    var mount = document.getElementById('shipping-page-mount');
    if (!mount) return;
    var rows = getCopy('shippingPage.deliveryRows') || [];
    var tbody = '';
    for (var i = 0; i < rows.length; i++) {
      tbody +=
        '<tr>' +
          '<td><strong>' + escapeHtml(rows[i].region) + '</strong></td>' +
          '<td>' + escapeHtml(rows[i].standard) + '</td>' +
          '<td>' + escapeHtml(rows[i].express) + '</td>' +
        '</tr>';
    }
    mount.innerHTML =
      '<table class="policy-table">' +
        '<thead><tr><th>' + escapeHtml(ui().shippingZonesThRegion) + '</th><th>' + escapeHtml(ui().shippingZonesThStandard) + '</th><th>' + escapeHtml(ui().shippingZonesThExpress) + '</th></tr></thead>' +
        '<tbody>' + tbody + '</tbody>' +
      '</table>' +
      '<div class="returns-card">' +
        '<h2 class="checkout-step-title" style="margin-bottom:12px;">' + escapeHtml(getCopy('shippingPage.returnsTitle')) + '</h2>' +
        '<p class="page-subtitle" style="max-width:none; margin-bottom:20px;">' + escapeHtml(getCopy('shippingPage.returnsBody')) + '</p>' +
        '<div style="display:flex; gap:12px; flex-wrap:wrap;">' +
          '<button type="button" class="btn-primary" data-nav="collection">' + escapeHtml(getCopy('heroA.cta')) + '</button>' +
          '<button type="button" class="btn-secondary" data-nav="contact">' + escapeHtml(getCopy('nav.contact')) + '</button>' +
        '</div>' +
      '</div>';
  }

  // ------------------------------------------------------------------------
  // View 10: #contact
  // ------------------------------------------------------------------------
  function renderContactPage() {
    var mount = document.getElementById('contact-page-mount');
    if (!mount) return;
    var channels = getCopy('contactPage.channels') || [];
    var chanHtml = '';
    for (var i = 0; i < channels.length; i++) {
      chanHtml +=
        '<div class="contact-channel-row">' +
          '<div class="eyebrow" style="color:var(--tll-text-secondary); margin-bottom:4px;">' + escapeHtml(channels[i].label) + '</div>' +
          '<div style="font-size:14px; font-weight:500;">' + escapeHtml(channels[i].value) + '</div>' +
        '</div>';
    }

    var optsHtml = '';
    var topics = ui().contactTopics;
    for (var t = 0; t < topics.length; t++) {
      optsHtml += '<option value="' + escapeHtml(topics[t]) + '">' + escapeHtml(topics[t]) + '</option>';
    }

    mount.innerHTML =
      '<div class="contact-grid">' +
        '<div class="contact-channels-card">' +
          chanHtml +
          '<div style="margin-top:20px;">' +
            '<button type="button" class="link-underlined" data-nav="shipping-returns">' + escapeHtml(getCopy('contactPage.shippingShortcut')) + '</button>' +
          '</div>' +
        '</div>' +
        '<form id="contact-inquiry-form" class="checkout-step-card" novalidate>' +
          '<div class="form-grid-2">' +
            '<div class="field-group"><label class="field-label">' + escapeHtml(getCopy('contactPage.formName')) + '</label><input id="cnt-name" class="field-input" type="text" required></div>' +
            '<div class="field-group"><label class="field-label">' + escapeHtml(getCopy('contactPage.formEmail')) + '</label><input id="cnt-email" class="field-input" type="email" required></div>' +
          '</div>' +
          '<div class="field-group"><label class="field-label">' + escapeHtml(getCopy('contactPage.formTopic')) + '</label><select id="cnt-topic" class="field-input">' + optsHtml + '</select></div>' +
          '<div class="field-group"><label class="field-label">' + escapeHtml(getCopy('contactPage.formMessage')) + '</label><textarea id="cnt-msg" class="field-textarea" required></textarea></div>' +
          '<button type="submit" class="btn-primary">' + escapeHtml(getCopy('contactPage.formSubmit')) + '</button>' +
          '<div id="cnt-feedback" class="ecru-form__feedback" style="margin-top:10px;" aria-live="polite"></div>' +
        '</form>' +
      '</div>';

    document.getElementById('contact-inquiry-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var nm = (document.getElementById('cnt-name').value || '').trim();
      var em = (document.getElementById('cnt-email').value || '').trim();
      var ms = (document.getElementById('cnt-msg').value || '').trim();
      var fb = document.getElementById('cnt-feedback');
      if (!nm || em.indexOf('@') === -1 || em.indexOf('.') === -1 || !ms) {
        fb.className = 'ecru-form__feedback is-error';
        fb.textContent = ui().contactInvalid;
        return;
      }
      fb.className = 'ecru-form__feedback is-success';
      fb.textContent = getCopy('contactPage.formSuccess');
      showToast(getCopy('contactPage.formSuccess'));
    });
  }

  // ------------------------------------------------------------------------
  // View 11: #legal (4 Tabs)
  // ------------------------------------------------------------------------
  function renderLegalPage() {
    var mount = document.getElementById('legal-page-mount');
    if (!mount) return;
    var tabs = getCopy('legalPage.tabs') || [];
    var activeTab = tabs[0];
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].id === state.activeLegalTab) {
        activeTab = tabs[i];
        break;
      }
    }
    if (!activeTab) return;
    state.activeLegalTab = activeTab.id;

    var tabBtns = '<div class="legal-tabs" role="tablist">';
    for (var b = 0; b < tabs.length; b++) {
      tabBtns +=
        '<button type="button" class="filter-pill' + (tabs[b].id === state.activeLegalTab ? ' is-active' : '') + '"' +
        ' data-switch-legal="' + tabs[b].id + '">' + escapeHtml(tabs[b].label) + '</button>';
    }
    tabBtns += '</div>';

    var cleanBody = String(activeTab.body || '')
      .replace(/,?\s*with a 10% Welcome Bonus applied automatically on first orders/gi, '')
      .replace(/\s*con 10% Welcome Bonus automático/gi, '')
      .replace(/\s*с применением приветственной скидки 10%/gi, '');

    mount.innerHTML =
      tabBtns +
      '<article class="legal-doc-card">' +
        '<h2 class="checkout-step-title" style="margin-bottom:14px;">' + escapeHtml(activeTab.heading) + '</h2>' +
        '<p style="margin:0; font-size:14px; line-height:1.75; color:var(--tll-text-primary);">' + escapeHtml(cleanBody) + '</p>' +
      '</article>';

    mount.querySelectorAll('[data-switch-legal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeLegalTab = this.getAttribute('data-switch-legal');
        saveState();
        renderLegalPage();
      });
    });
  }

  // ------------------------------------------------------------------------
  // Wishlist & Search
  // ------------------------------------------------------------------------
  function toggleWishlist(skuId) {
    var idx = state.wishlist.indexOf(skuId);
    if (idx === -1) state.wishlist.push(skuId);
    else state.wishlist.splice(idx, 1);
    saveState();
    updateBagCounts();
    renderWishlistDrawer();
    if (state.view === 'home') renderHome();
    if (state.view === 'collection') renderCatalog();
  }

  function renderWishlistDrawer() {
    var container = document.getElementById('wishlist-items-container');
    if (!container) return;
    if (state.wishlist.length === 0) {
      container.innerHTML = '<p style="font-size:13.5px; color:var(--tll-text-secondary);">' + escapeHtml(ui().emptyWishlist) + '</p>';
      return;
    }
    var html = '';
    for (var i = 0; i < state.wishlist.length; i++) {
      var sku = findSku(state.wishlist[i]);
      var defSize = getFirstAvailableSize(sku);
      html +=
        '<div class="bag-item">' +
          '<img class="bag-item__img" src="' + sku.image + '" alt="' + escapeHtml(sku.name) + '">' +
          '<div>' +
            '<h3 class="bag-item__title">' + escapeHtml(sku.name) + '</h3>' +
            '<div class="bag-item__meta">' + escapeHtml(sku.colorway) + ' &middot; ' + escapeHtml(sku.tier) + '</div>' +
            '<div class="bag-item__controls">' +
              '<button type="button" class="link-underlined" style="font-size:10px;" data-wish-bag="' + sku.id + '" data-wish-size="' + defSize + '">' + escapeHtml(ui().moveToBag) + '</button>' +
              '<button type="button" class="link-underlined" style="font-size:10px; opacity:0.65;" data-wish-rem="' + sku.id + '">' + escapeHtml(ui().removeItem) + '</button>' +
            '</div>' +
          '</div>' +
          '<div style="font-weight:500; font-size:13px;">' + DATA.formatPrice(sku, state.currency) + '</div>' +
        '</div>';
    }
    container.innerHTML = html;

    container.querySelectorAll('[data-wish-bag]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sId = this.getAttribute('data-wish-bag');
        var sku = findSku(sId);
        addToBag(sId, sku.colorway, this.getAttribute('data-wish-size') || 'S', 1);
      });
    });
    container.querySelectorAll('[data-wish-rem]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleWishlist(this.getAttribute('data-wish-rem'));
      });
    });
  }

  function renderSearchResults(query) {
    var grid = document.getElementById('search-results');
    if (!grid) return;
    var q = (query || '').trim().toLowerCase();
    var matches = DATA.skus.filter(function (s) {
      if (!q) return true;
      var hay = (s.name + ' ' + s.colorway + ' ' + s.category + ' ' + s.fabricComposition + ' ' + s.tier).toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice(0, 8);

    var html = '';
    for (var i = 0; i < matches.length; i++) {
      var sku = matches[i];
      html +=
        '<button type="button" class="search-result-card" data-search-sku="' + sku.id + '">' +
          '<img src="' + sku.image + '" alt="' + escapeHtml(sku.name) + '">' +
          '<div style="font-family:var(--font-display); font-size:16px;">' + escapeHtml(sku.name) + '</div>' +
          '<div style="font-size:11.5px; color:var(--tll-text-secondary);">' + DATA.formatPrice(sku, state.currency) + ' &middot; ' + escapeHtml(sku.colorway) + '</div>' +
        '</button>';
    }
    grid.innerHTML = html;

    grid.querySelectorAll('[data-search-sku]').forEach(function (card) {
      card.addEventListener('click', function () {
        setView('pdp', { skuId: this.getAttribute('data-search-sku') });
      });
    });
  }

  // ------------------------------------------------------------------------
  // Macro Fabric Zoom Lightbox (1x / 2x / 3x + Pan)
  // ------------------------------------------------------------------------
  function openLightbox(sku, frames, startIdx) {
    state.lightbox.open = true;
    state.lightbox.frames = frames;
    state.lightbox.frameIdx = startIdx || 0;
    state.lightbox.zoom = startIdx === 2 ? 2 : 1;
    state.lightbox.panX = 0;
    state.lightbox.panY = 0;
    state.lightbox.title = sku.name;
    state.lightbox.fabricMeta = sku.fabricComposition + ' · ' + sku.fabricWeight;
    state.lightbox.gsmMeta = sku.fabricWeight;
    renderLightbox();
    var modal = document.getElementById('fabric-lightbox');
    if (modal) modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function renderLightbox() {
    var lb = state.lightbox;
    var activeFrame = lb.frames[lb.frameIdx] || lb.frames[0];
    if (!activeFrame) return;

    document.getElementById('lightbox-title').textContent = lb.title;
    document.getElementById('lightbox-fabric-meta').textContent = lb.fabricMeta;
    document.getElementById('lightbox-gsm-meta').textContent = lb.gsmMeta;

    var img = document.getElementById('lightbox-img');
    img.src = activeFrame.src;
    img.style.transform = 'translate(' + lb.panX + 'px, ' + lb.panY + 'px) scale(' + lb.zoom + ')';
    document.getElementById('lightbox-stage').classList.toggle('is-zoomed', lb.zoom > 1);

    var thumbs = '';
    for (var i = 0; i < lb.frames.length; i++) {
      thumbs +=
        '<button type="button" class="lightbox-thumb' + (i === lb.frameIdx ? ' is-active' : '') + '" data-lb-thumb="' + i + '">' +
          '<img src="' + lb.frames[i].src + '" alt="Frame ' + (i + 1) + '">' +
        '</button>';
    }
    var thumbsWrap = document.getElementById('lightbox-thumbs');
    thumbsWrap.innerHTML = thumbs;
    thumbsWrap.querySelectorAll('[data-lb-thumb]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        lb.frameIdx = parseInt(this.getAttribute('data-lb-thumb'), 10) || 0;
        lb.panX = 0;
        lb.panY = 0;
        renderLightbox();
      });
    });

    document.querySelectorAll('#fabric-lightbox .zoom-pill-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', parseInt(btn.getAttribute('data-zoom'), 10) === lb.zoom);
    });
  }

  function initLightboxEvents() {
    document.getElementById('lightbox-close').addEventListener('click', closeAllOverlays);

    document.querySelectorAll('#fabric-lightbox .zoom-pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        state.lightbox.zoom = parseInt(this.getAttribute('data-zoom'), 10) || 1;
        state.lightbox.panX = 0;
        state.lightbox.panY = 0;
        renderLightbox();
      });
    });

    var stage = document.getElementById('lightbox-stage');
    stage.addEventListener('mousedown', function (e) {
      if (state.lightbox.zoom <= 1) return;
      state.lightbox.dragging = true;
      state.lightbox.startX = e.clientX - state.lightbox.panX;
      state.lightbox.startY = e.clientY - state.lightbox.panY;
    });

    window.addEventListener('mousemove', function (e) {
      if (!state.lightbox.dragging) return;
      state.lightbox.panX = Math.max(-240, Math.min(240, e.clientX - state.lightbox.startX));
      state.lightbox.panY = Math.max(-240, Math.min(240, e.clientY - state.lightbox.startY));
      var img = document.getElementById('lightbox-img');
      if (img) img.style.transform = 'translate(' + state.lightbox.panX + 'px, ' + state.lightbox.panY + 'px) scale(' + state.lightbox.zoom + ')';
    });

    window.addEventListener('mouseup', function () {
      state.lightbox.dragging = false;
    });
  }

  // ------------------------------------------------------------------------
  // Overlays / Drawers / Modals
  // ------------------------------------------------------------------------
  function openDrawer(id) {
    closeAllOverlays(true);
    var backdrop = document.getElementById('global-backdrop');
    var drawer = document.getElementById(id);
    if (backdrop) backdrop.classList.add('is-open');
    if (drawer) drawer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function openModal(id) {
    closeAllOverlays(true);
    var backdrop = document.getElementById('global-backdrop');
    var modal = document.getElementById(id);
    if (backdrop) backdrop.classList.add('is-open');
    if (modal) modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllOverlays(keepScrollLock) {
    var els = document.querySelectorAll('.drawer.is-open, .modal-overlay.is-open, .search-overlay.is-open, .lightbox-modal.is-open');
    for (var i = 0; i < els.length; i++) els[i].classList.remove('is-open');
    closePdpInfoPanel();
    document.querySelectorAll('[data-lang-dropdown].is-open').forEach(function (dd) {
      dd.classList.remove('is-open');
      var tr = dd.querySelector('.lang-dropdown__trigger');
      if (tr) tr.setAttribute('aria-expanded', 'false');
    });
    var backdrop = document.getElementById('global-backdrop');
    if (backdrop) backdrop.classList.remove('is-open');
    state.lightbox.open = false;
    if (!keepScrollLock) document.body.style.overflow = '';
  }

  // ------------------------------------------------------------------------
  // Newsletter Forms
  // ------------------------------------------------------------------------
  function bindNewsletterForm(formId, emailId, countryId, consentId, feedbackId) {
    var form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var em = (document.getElementById(emailId).value || '').trim();
      var cEl = document.getElementById(countryId);
      var consent = document.getElementById(consentId);
      var fb = document.getElementById(feedbackId);
      if (em.indexOf('@') === -1 || em.indexOf('.') === -1) {
        fb.className = 'ecru-form__feedback is-error';
        fb.textContent = ui().invalidEmail;
        return;
      }
      if (!consent.checked) {
        fb.className = 'ecru-form__feedback is-error';
        fb.textContent = ui().consentRequired;
        return;
      }
      fb.className = 'ecru-form__feedback is-success';
      fb.textContent = getCopy('newsletter.success') + ' (' + (cEl ? cEl.value : state.country) + ')';
      showToast(getCopy('newsletter.success'));
    });
  }

  // ------------------------------------------------------------------------
  // Global Event Delegation & Binding
  // ------------------------------------------------------------------------
  function bindEvents() {
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    window.addEventListener('hashchange', applyHashRoute);

    // Language dropdown triggers & outside click close
    document.querySelectorAll('[data-lang-dropdown]').forEach(function (dd) {
      var trig = dd.querySelector('.lang-dropdown__trigger');
      if (!trig) return;
      trig.addEventListener('click', function (e) {
        e.stopPropagation();
        var wasOpen = dd.classList.contains('is-open');
        document.querySelectorAll('[data-lang-dropdown].is-open').forEach(function (other) {
          other.classList.remove('is-open');
          var otr = other.querySelector('.lang-dropdown__trigger');
          if (otr) otr.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          dd.classList.add('is-open');
          trig.setAttribute('aria-expanded', 'true');
        }
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-lang-dropdown]')) {
        document.querySelectorAll('[data-lang-dropdown].is-open').forEach(function (dd) {
          dd.classList.remove('is-open');
          var tr = dd.querySelector('.lang-dropdown__trigger');
          if (tr) tr.setAttribute('aria-expanded', 'false');
        });
      }
    });

    // PDP Info Panel close & backdrop
    var pdpInfoClose = document.getElementById('pdp-info-panel-close');
    if (pdpInfoClose) pdpInfoClose.addEventListener('click', closePdpInfoPanel);
    var pdpInfoBackdrop = document.getElementById('pdp-info-backdrop');
    if (pdpInfoBackdrop) pdpInfoBackdrop.addEventListener('click', closePdpInfoPanel);

    // About Atelier Video Block trigger
    var aboutVidTrigger = document.getElementById('about-video-trigger');
    if (aboutVidTrigger) {
      aboutVidTrigger.addEventListener('click', function () {
        openModal('about-video-modal');
      });
    }

    // Collection 5-Group Dropdown (Immediate click toggle + outside click close)
    var colWrap = document.getElementById('nav-collection-wrap');
    var colTrigger = document.getElementById('nav-collection-trigger');
    if (colTrigger && colWrap) {
      colTrigger.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleCollectionDropdown();
      });
    }

    // Hero scroll cue smooth scroll
    var heroScrollCue = document.getElementById('hero-scroll-cue');
    if (heroScrollCue) {
      heroScrollCue.addEventListener('click', function (e) {
        e.preventDefault();
        var vibeEl = document.getElementById('home-vibe');
        if (vibeEl) vibeEl.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Global delegated clicks ([data-group-nav], [data-nav], Color/Size filters, product cards)
    document.addEventListener('click', function (e) {
      var target = e.target;

      // Close Collection dropdown when clicking outside
      if (colWrap && colWrap.classList.contains('is-open') && !target.closest('#nav-collection-wrap')) {
        closeCollectionDropdown();
      }

      // Hero Embroidery Texture Switcher (Flax Linen vs Terracotta Suede)
      var heroFabBtn = target.closest('[data-hero-fabric]');
      if (heroFabBtn) {
        e.preventDefault();
        var nextFab = heroFabBtn.getAttribute('data-hero-fabric') === 'suede' ? 'suede' : 'linen';
        if (state.heroFabric !== nextFab) {
          state.heroFabric = nextFab;
          renderHome();
          updateHeaderState();
          saveState();
        }
        return;
      }

      // Color filter toggle inside right-side Filter Drawer
      var colorBtn = target.closest('[data-filter-color]');
      if (colorBtn) {
        e.preventDefault();
        var cVal = colorBtn.getAttribute('data-filter-color');
        if (!Array.isArray(state.colorFilters)) state.colorFilters = [];
        var cPos = state.colorFilters.indexOf(cVal);
        if (cPos === -1) state.colorFilters.push(cVal);
        else state.colorFilters.splice(cPos, 1);
        syncCatalogControls();
        renderCatalog();
        saveState();
        return;
      }

      // Size filter toggle inside right-side Filter Drawer
      var sizeBtn = target.closest('[data-filter-size]');
      if (sizeBtn) {
        e.preventDefault();
        var sVal = sizeBtn.getAttribute('data-filter-size');
        if (!Array.isArray(state.sizeFilters)) state.sizeFilters = [];
        var sPos = state.sizeFilters.indexOf(sVal);
        if (sPos === -1) state.sizeFilters.push(sVal);
        else state.sizeFilters.splice(sPos, 1);
        syncCatalogControls();
        renderCatalog();
        saveState();
        return;
      }

      // Direct 5-group navigation from Collection dropdown, mobile drawer, or vibe CTA
      var grpNav = target.closest('[data-group-nav]');
      if (grpNav) {
        e.preventDefault();
        var grpName = grpNav.getAttribute('data-group-nav') || 'Dresses';
        state.colorFilters = [];
        state.sizeFilters = [];
        closeCollectionDropdown();
        setView('collection', { category: grpName, tier: 'All' });
        return;
      }

      // Legal tab link shortcut
      var legalShortcut = target.closest('[data-legal-tab]');
      if (legalShortcut) {
        e.preventDefault();
        setView('legal', { legalTab: legalShortcut.getAttribute('data-legal-tab') });
        return;
      }

      // Global [data-nav] router
      var navEl = target.closest('[data-nav]');
      if (navEl) {
        e.preventDefault();
        var dest = navEl.getAttribute('data-nav');
        if (dest === 'catalog-core') setView('collection', { tier: 'Core', category: 'All' });
        else if (dest === 'catalog-signature') setView('collection', { tier: 'Signature', category: 'All' });
        else if (dest === 'catalog-all') setView('collection', { tier: 'All', category: 'All' });
        else setView(dest);
        return;
      }

      // Editorial split PDP direct click
      var splitLink = target.closest('[data-pdp-sku]');
      if (splitLink) {
        e.preventDefault();
        setView('pdp', { skuId: splitLink.getAttribute('data-pdp-sku') });
        return;
      }

      // Product Card delegated actions
      var actionBtn = target.closest('[data-action]');
      if (actionBtn) {
        var act = actionBtn.getAttribute('data-action');
        var sId = actionBtn.getAttribute('data-sku');
        var sku = findSku(sId);

        if (act === 'swatch') {
          e.stopPropagation();
          state.cardColorIdx[sId] = parseInt(actionBtn.getAttribute('data-cidx'), 10) || 0;
          if (state.view === 'home') renderHome();
          else if (state.view === 'collection') renderCatalog();
          else if (state.view === 'pdp') renderPdp();
          return;
        }
        if (act === 'wish') {
          e.stopPropagation();
          toggleWishlist(sId);
          return;
        }
        if (act === 'quicksize') {
          e.stopPropagation();
          var cIdx = state.cardColorIdx[sId] || 0;
          var col = (sku.colors[cIdx] || sku.colors[0]).name;
          addToBag(sId, col, actionBtn.getAttribute('data-size'), 1);
          return;
        }
        if (act === 'quickadd') {
          e.stopPropagation();
          var cI = state.cardColorIdx[sId] || 0;
          var colN = (sku.colors[cI] || sku.colors[0]).name;
          addToBag(sId, colN, getFirstAvailableSize(sku), 1);
          return;
        }
        if (act === 'open-pdp') {
          if (target.closest('[data-stop-pdp]')) return;
          setView('pdp', { skuId: sId });
          return;
        }
      }
    });

    // Right-Side Color & Size Filter Drawer
    var openFilterBtn = document.getElementById('open-filter-drawer');
    if (openFilterBtn) {
      openFilterBtn.addEventListener('click', function () {
        syncCatalogControls();
        openDrawer('filter-drawer');
      });
    }

    var filterResetBtn = document.getElementById('filter-reset-btn');
    if (filterResetBtn) {
      filterResetBtn.addEventListener('click', function () {
        state.colorFilters = [];
        state.sizeFilters = [];
        syncCatalogControls();
        renderCatalog();
        saveState();
      });
    }

    var filterApplyBtn = document.getElementById('filter-apply-btn');
    if (filterApplyBtn) {
      filterApplyBtn.addEventListener('click', function () {
        closeAllOverlays();
      });
    }

    var clearInlineBtn = document.getElementById('catalog-clear-inline');
    if (clearInlineBtn) {
      clearInlineBtn.addEventListener('click', function () {
        state.colorFilters = [];
        state.sizeFilters = [];
        syncCatalogControls();
        renderCatalog();
        saveState();
      });
    }

    document.querySelectorAll('.density-toggle__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.density = this.getAttribute('data-density');
        syncCatalogControls();
        saveState();
      });
    });

    // Language switchers
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.lang = this.getAttribute('data-lang');
        closeAllOverlays();
        saveState();
        applyLocalization();
        setView(state.view, { skipHash: true });
      });
    });

    // Bag triggers (Desktop >=768px opens Slide Drawer; Mobile <768px opens dedicated #cart screen)
    document.getElementById('open-bag-drawer').addEventListener('click', function () {
      if (window.innerWidth < 768) {
        setView('cart');
      } else {
        renderBagDrawer();
        openDrawer('bag-drawer');
      }
    });

    document.getElementById('open-bag-drawer-mobile').addEventListener('click', function () {
      setView('cart');
    });

    // Wishlist, Mobile menu, Search
    ['open-wishlist-drawer', 'mobile-wishlist-btn'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function () {
        renderWishlistDrawer();
        openDrawer('wishlist-drawer');
      });
    });

    document.getElementById('mobile-menu-open').addEventListener('click', function () {
      openDrawer('mobile-nav-drawer');
    });

    ['open-search', 'open-search-mobile'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function () {
        closeAllOverlays(true);
        document.getElementById('global-backdrop').classList.add('is-open');
        document.getElementById('search-overlay').classList.add('is-open');
        document.body.style.overflow = 'hidden';
        renderSearchResults('');
        setTimeout(function () { document.getElementById('search-input').focus(); }, 100);
      });
    });

    document.getElementById('search-input').addEventListener('input', function () {
      renderSearchResults(this.value);
    });

    // Currency & Country Modals
    ['open-country-modal', 'footer-currency-trigger', 'mobile-currency-btn', 'footer-country-link'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function () {
        openModal('country-modal');
      });
    });

    document.querySelectorAll('#currency-option-buttons .currency-option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.currency = this.getAttribute('data-currency');
        applyLocalization();
      });
    });

    document.getElementById('modal-country-select').addEventListener('change', function () {
      state.country = this.value;
      for (var c = 0; c < DATA.countries.length; c++) {
        if (DATA.countries[c].name === state.country) {
          state.currency = DATA.countries[c].currency;
          break;
        }
      }
      applyLocalization();
    });

    document.getElementById('apply-country-btn').addEventListener('click', function () {
      saveState();
      closeAllOverlays();
      setView(state.view, { skipHash: true });
      renderBagDrawer();
      renderWishlistDrawer();
      showToast(state.country + ' · ' + state.currency);
    });

    // Footer sitemap triggers & mobile accordions
    document.querySelectorAll('[data-footer-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setView('collection', { tier: 'All', category: this.getAttribute('data-footer-cat') });
      });
    });

    document.getElementById('footer-size-guide').addEventListener('click', function () {
      openModal('size-guide-modal');
    });

    document.querySelectorAll('#footer-sitemap .footer-col__head').forEach(function (head) {
      head.addEventListener('click', function () {
        if (window.innerWidth > 767) return;
        var col = this.parentElement;
        var isOpen = col.classList.toggle('is-open');
        this.setAttribute('aria-expanded', String(isOpen));
        var plus = this.querySelector('.footer-col__plus');
        if (plus) plus.textContent = isOpen ? '−' : '+';
      });
    });

    // Close triggers & ESC
    document.querySelectorAll('.js-close-all').forEach(function (btn) {
      btn.addEventListener('click', function () { closeAllOverlays(); });
    });
    document.getElementById('global-backdrop').addEventListener('click', function () {
      closeAllOverlays();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAllOverlays();
    });

    bindNewsletterForm('footer-subscribe-form', 'footer-email', 'footer-country', 'footer-consent', 'footer-subscribe-feedback');
    bindNewsletterForm('modal-subscribe-form', 'modal-email', 'modal-sub-country', 'modal-consent', 'modal-subscribe-feedback');
    initLightboxEvents();
  }

  // ------------------------------------------------------------------------
  // Boot
  // ------------------------------------------------------------------------
  applyLocalization();
  updateBagCounts();
  renderBagDrawer();
  renderWishlistDrawer();
  bindEvents();
  startAnnouncementRotation();
  applyHashRoute();
})();
