/* ==========================================================================
   TULULUM — Concept B ("Mediterranean Minimalist") Storefront Engine (v2.0)
   Consumes window.TULULUM_DATA (../shared/catalog-data.js)
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.TULULUM_DATA;
  if (!DATA) {
    console.error('TULULUM_DATA missing. Ensure ../shared/catalog-data.js loads before app.js.');
    return;
  }

  var STORAGE_KEY = 'tululum_concept_b_state_v3';

  var EXTRA_COPY = {
    en: {
      home: 'Home',
      eyebrow: 'SPRING–SUMMER 2027 · BRAND MANIFESTO',
      discoverCollection: 'Read our story',
      viewCollection: 'View Collection',
      announcements: [
        'BETWEEN PLACES SS27 · NEW COLLECTION',
        '24H EXPRESS DELIVERY · EASY RETURNS',
        'NATURAL WEAVE · STONE WEAVE · COROZO HARDWARE'
      ],
      newsletterDesc: 'Early access to Between Places SS27 drops & private atelier salons — max once monthly.',
      legalTermsBody: 'All orders placed on tululum.eu are fulfilled under European Union consumer protection directives. Prices display dynamically in EUR, GBP, or USD based on your shipping country.',
      categories: {
        all: 'All',
        Dresses: 'Dresses',
        Trousers: 'Trousers',
        Skirts: 'Skirts',
        Shirts: 'Shirts',
        Tops: 'Tops'
      },
      atelierPillars: ['Natural Weave', 'Stonewashed Linen', 'Corozo Hardware'],
      atelierTitle: 'Crafted in Istanbul',
      atelierCta: 'Read Our Story',
      heroEyebrow: 'Spring–Summer 2027 · SS27',
      heroTitle: 'Between Places',
      shopPrefix: 'Shop ',
      shippingNote: '24h EU dispatch · Complimentary 30-day returns.',
      narrativeBody: 'Washed European flax linen, airy organic cotton voile, and sandwashed silk — tailored in small Istanbul batches for sunlit days and long evenings.',
      catalogIntro: 'Ten pieces in washed linen, silk chiffon, and hand-crocheted cotton — made in small runs between Sofia and Istanbul.',
      atelierBody: 'Stonewashed European flax linen, airy organic cotton voile, Bemberg cupro, and mulberry silk woven in Istanbul batches with zero synthetic drape.',
      craftBannerBody: 'Stonewashed European flax linen, airy organic cotton voile, Bemberg cupro, and mulberry silk woven in Istanbul batches with zero synthetic drape.',
      trustPromises: [
        { id: 'returns', title: 'Easy Returns', sub: 'Return guarantee' },
        { id: 'delivery', title: '24h Delivery', sub: 'Fast delivery within 24 hours' },
        { id: 'shopping', title: 'Easy Shopping', sub: 'Simple and effortless checkout' }
      ],
      archiveTitle: 'Between Places SS27 Showcase',
      showcaseTitle: 'Ten Silhouettes in Motion',
      modelsLabel: 'models',
      modelLabel: 'model',
      viewModel: 'Model',
      viewGarment: 'Garment',
      filterBtn: 'FILTER',
      clearFilters: 'Clear Filters',
      categoryLabel: 'Category',
      tierLabel: 'Tier',
      colorwayLabel: 'Colorway',
      allLabel: 'All',
      pairWith: 'PAIR WITH',
      saveWish: '♡ Save',
      savedWish: '♥ Saved',
      sizePrefix: 'SIZE:',
      inStock: 'In Stock',
      onlyLeft: '1 Left',
      outOfStock: 'Waitlist · Notify Me',
      notifyHeading: 'This size is resting between batches — join priority restock alert',
      searchTitle: 'SEARCH BETWEEN PLACES SS27',
      wishlistTitle: 'WISHLIST',
      emptyWishlist: 'No garments saved yet. Tap ♡ on any Between Places SS27 silhouette.',
      moveToBag: 'Move to Bag',
      remove: 'Remove',
      consentRequired: 'Please confirm monthly email consent above before subscribing.',
      invalidEmail: 'Please enter a valid email address.',
      emptyBagPage: 'Your bag is currently empty. Explore Between Places SS27 silhouettes in European flax and silk.',
      viewFullBag: 'Open Full Bag Screen',
      demoBagBanner: 'Sample piece pre-loaded for checkout preview.',
      cardNumber: 'Card Number',
      cardExpiry: 'Expiry (MM/YY)',
      cardCvc: 'CVC',
      summaryTitle: 'Order Summary',
      preservedTitle: 'Preserved Items in Bag',
      orderNumberCode: 'TUL-2027-0148',
      thRegion: 'Destination Region',
      thStandard: 'Standard Tracked',
      thExpress: 'Express (DHL)',
      contactTopics: ['Order & Fit Concierge', 'Pre-Order SS27 Question', 'Complimentary Returns', 'Press & Wholesale'],
      contactInvalid: 'Please enter your name, a valid email address, and your message.'
    },
    es: {
      home: 'Inicio',
      eyebrow: 'PRIMAVERA–VERANO 2027 · MANIFIESTO',
      discoverCollection: 'Nuestra historia',
      viewCollection: 'Ver Colección',
      announcements: [
        'BETWEEN PLACES SS27 · NUEVA COLECCIÓN',
        'ENTREGA EN 24H · DEVOLUCIONES FÁCILES',
        'TEJIDO NATURAL · LINO LAVADO · COROZO'
      ],
      newsletterDesc: 'Acceso anticipado a los lanzamientos de Between Places SS27 — máximo una vez al mes.',
      legalTermsBody: 'Pedidos regulados por la normativa de consumo de la UE. Divisas EUR, GBP y USD según país de envío.',
      categories: {
        all: 'Todo',
        Dresses: 'Vestidos',
        Trousers: 'Pantalones',
        Skirts: 'Faldas',
        Shirts: 'Camisas',
        Tops: 'Tops'
      },
      atelierPillars: ['Natural Weave', 'Stonewashed Linen', 'Corozo Hardware'],
      atelierTitle: 'Hecho en Estambul',
      atelierCta: 'Nuestra Historia',
      heroEyebrow: 'Primavera–Verano 2027 · SS27',
      heroTitle: 'Between Places',
      shopPrefix: 'Ver ',
      shippingNote: 'Envío en 24h en la UE · Devoluciones gratuitas 30 días.',
      narrativeBody: 'Lino europeo lavado, voile de algodón orgánico y seda lavada a la arena: confeccionados en pequeños lotes en Estambul para días de sol y tardes largas.',
      catalogIntro: 'Diez prendas en lino lavado, gasa de seda y algodón tejido a mano — confeccionadas en pequeños lotes entre Sofía y Estambul.',
      atelierBody: 'Lino europeo lavado a la piedra, voile de algodón orgánico, cupro Bemberg y seda morera confeccionados en Estambul en pequeños lotes.',
      craftBannerBody: 'Lino europeo lavado a la piedra, voile de algodón orgánico, cupro Bemberg y seda morera confeccionados en Estambul en pequeños lotes.',
      trustPromises: [
        { id: 'returns', title: 'Easy Returns', sub: 'Garantía de devolución' },
        { id: 'delivery', title: '24h Delivery', sub: 'Entrega rápida en 24 horas' },
        { id: 'shopping', title: 'Easy Shopping', sub: 'Proceso de compra sencillo y cómodo' }
      ],
      archiveTitle: 'Vitrina Between Places SS27',
      showcaseTitle: 'Diez Siluetas en Movimiento',
      modelsLabel: 'modelos',
      modelLabel: 'modelo',
      viewModel: 'Modelo',
      viewGarment: 'Prenda',
      filterBtn: 'FILTRAR',
      clearFilters: 'Limpiar Filtros',
      categoryLabel: 'Categoría',
      tierLabel: 'Línea',
      colorwayLabel: 'Color',
      allLabel: 'Todo',
      pairWith: 'COMBINAR CON',
      saveWish: '♡ Guardar',
      savedWish: '♥ Guardado',
      sizePrefix: 'TALLA:',
      inStock: 'Disponible',
      onlyLeft: 'Queda 1',
      outOfStock: 'Lista de espera',
      notifyHeading: 'Talla temporalmente agotada — únete a la lista prioritaria',
      searchTitle: 'BUSCAR EN BETWEEN PLACES SS27',
      wishlistTitle: 'FAVORITOS',
      emptyWishlist: 'Aún no hay prendas guardadas.',
      moveToBag: 'Pasar a la Bolsa',
      remove: 'Eliminar',
      consentRequired: 'Por favor marca el consentimiento de correo antes de suscribirte.',
      invalidEmail: 'Introduce un correo válido.',
      emptyBagPage: 'Tu bolsa está vacía. Descubre las siluetas de Between Places SS27 en lino europeo y seda natural.',
      viewFullBag: 'Abrir Pantalla de Bolsa',
      demoBagBanner: 'Prenda de muestra cargada para revisar el proceso de pago.',
      cardNumber: 'Número de Tarjeta',
      cardExpiry: 'Caducidad (MM/AA)',
      cardCvc: 'CVC',
      summaryTitle: 'Resumen del Pedido',
      preservedTitle: 'Prendas Conservadas en tu Bolsa',
      orderNumberCode: 'TUL-2027-0148',
      thRegion: 'Región de Destino',
      thStandard: 'Estándar',
      thExpress: 'Express (DHL)',
      contactTopics: ['Asesoría de Talla', 'Pre-Order SS27', 'Devolución Gratuita', 'Prensa y Tiendas'],
      contactInvalid: 'Indica tu nombre, un correo válido y tu consulta.'
    },
    ru: {
      home: 'Главная',
      eyebrow: 'ВЕСНА–ЛЕТО 2027 · МАНИФЕСТ ДОМА',
      discoverCollection: 'Читать историю бренда',
      viewCollection: 'Смотреть коллекцию',
      announcements: [
        'BETWEEN PLACES SS27 · НОВАЯ КОЛЛЕКЦИЯ',
        'ДОСТАВКА ЗА 24 ЧАСА · ПРОСТОЙ ВОЗВРАТ',
        'НАТУРАЛЬНЫЙ ЛЁН · РУЧНАЯ ОТДЕЛКА · КОРОЗО'
      ],
      newsletterDesc: 'Ранний доступ к дропам Between Places SS27 и камерным показам ателье — не чаще одного раза в месяц.',
      legalTermsBody: 'Заказы на tululum.eu регулируются директивами защиты прав потребителей ЕС. Цены автоматически адаптируются к стране доставки (EUR/GBP/USD).',
      categories: {
        all: 'Все',
        Dresses: 'Платья',
        Trousers: 'Брюки',
        Skirts: 'Юбки',
        Shirts: 'Рубашки',
        Tops: 'Топы'
      },
      atelierPillars: ['Natural Weave', 'Stonewashed Linen', 'Corozo Hardware'],
      atelierTitle: 'Создано в Стамбуле',
      atelierCta: 'История ателье',
      heroEyebrow: 'Весна–Лето 2027 · SS27',
      heroTitle: 'Between Places',
      shopPrefix: 'Смотреть: ',
      shippingNote: 'Отправка по ЕС за 24 часа · Бесплатный возврат 30 дней.',
      narrativeBody: 'Европейский лён деликатной стирки, лёгкий органический хлопок и матовый шёлк — малые партии в Стамбуле для солнечных дней и долгих вечеров.',
      catalogIntro: 'Десять моделей из мытого льна, шёлкового шифона и хлопка ручной вязки — малые тиражи между Софией и Стамбулом.',
      atelierBody: 'Европейский лён деликатной стирки, органический хлопковый вуаль, купра Бемберг и шёлк малберри: малые тиражи в Стамбуле без синтетики.',
      craftBannerBody: 'Европейский лён деликатной стирки, органический хлопковый вуаль, купра Бемберг и шёлк малберри: малые тиражи в Стамбуле без синтетики.',
      trustPromises: [
        { id: 'returns', title: 'Easy Returns', sub: 'Гарантия возврата' },
        { id: 'delivery', title: '24h Delivery', sub: 'Быстрая доставка в течение 24 часов' },
        { id: 'shopping', title: 'Easy Shopping', sub: 'Простой и удобный процесс покупки' }
      ],
      archiveTitle: 'Витрина Between Places SS27',
      showcaseTitle: 'Десять силуэтов в движении',
      modelsLabel: 'моделей',
      modelLabel: 'модель',
      viewModel: 'На модели',
      viewGarment: 'Изделие',
      filterBtn: 'ФИЛЬТР',
      clearFilters: 'Сбросить',
      categoryLabel: 'Категория',
      tierLabel: 'Линия',
      colorwayLabel: 'Оттенок',
      allLabel: 'Все',
      pairWith: 'С ЧЕМ НОСИТЬ',
      saveWish: '♡ В избранное',
      savedWish: '♥ Сохранено',
      sizePrefix: 'РАЗМЕР:',
      inStock: 'В наличии',
      onlyLeft: 'Осталась 1 шт.',
      outOfStock: 'Лист ожидания',
      notifyHeading: 'Размер раскуплен — оставьте e-mail для уведомления',
      searchTitle: 'ПОИСК · BETWEEN PLACES SS27',
      wishlistTitle: 'ИЗБРАННОЕ',
      emptyWishlist: 'Список избранного пуст.',
      moveToBag: 'В корзину',
      remove: 'Удалить',
      consentRequired: 'Подтвердите согласие на ежемесячную рассылку.',
      invalidEmail: 'Введите корректный e-mail.',
      emptyBagPage: 'Корзина пока пуста. Откройте силуэты Between Places SS27 из европейского льна и натурального шёлка.',
      viewFullBag: 'Открыть экран корзины',
      demoBagBanner: 'Показан пример заказа для проверки всех шагов оформления.',
      cardNumber: 'Номер карты',
      cardExpiry: 'Срок (ММ/ГГ)',
      cardCvc: 'CVC',
      summaryTitle: 'Состав заказа',
      preservedTitle: 'Сохранённые вещи в корзине',
      orderNumberCode: 'TUL-2027-0148',
      thRegion: 'Регион доставки',
      thStandard: 'Стандартная (с треком)',
      thExpress: 'Экспресс (DHL)',
      contactTopics: ['Помощь с размером и посадкой', 'Предзаказ SS27', 'Бесплатный возврат', 'Пресса и шоурумы'],
      contactInvalid: 'Укажите имя, корректный e-mail и сообщение.'
    }
  };

  var VALID_VIEWS = [
    'home', 'catalog', 'pdp', 'cart', 'checkout',
    'payment-failed', 'order-confirmed', 'about',
    'shipping-returns', 'contact', 'legal'
  ];

  function defaultState() {
    return {
      view: 'home',
      activeSkuId: DATA.skus[5].id, // Lina Olive Botanical Halter Dress default
      selectedSize: 'S',
      selectedColor: DATA.skus[5].colors[0].name,
      pdpTab: 'fabric',
      pdpMobileAcc: 'fabric',
      lang: 'en',
      currency: 'EUR',
      country: 'Spain',
      catalogViewMode: 'model', // 'model' | 'product'
      catalogCols: 3, // Strictly 3-COL default on 1440px desktop per Screen Schema
      filterOpen: false,
      filters: {
        category: 'all',
        tier: 'all',
        color: 'all',
        sort: 'featured'
      },
      cardSelectedColor: {},
      bag: [],
      wishlist: ['talia-embroidered-silk-chiffon-midi-dress'],
      deliveryMethod: 'standard',
      paymentMethod: 'card',
      lastOrder: null,
      activeLegalTab: 'terms',
      announcementDismissed: false,
      subscribedEmail: null,
      accountEmail: null
    };
  }

  function loadState() {
    var base = defaultState();
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      return Object.assign(base, parsed, {
        filters: Object.assign({}, base.filters, parsed.filters || {}),
        catalogCols: parsed.catalogCols === 4 ? 4 : 3
      });
    } catch (e) {
      return base;
    }
  }

  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  var state = loadState();
  var announcementIdx = 0;
  var toastTimer = null;

  function t() { return DATA.copy[state.lang] || DATA.copy.en; }
  function tx() { return EXTRA_COPY[state.lang] || EXTRA_COPY.en; }

  function getSku(id) {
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

  function formatSkuPrice(sku) {
    return DATA.formatPrice(sku, state.currency);
  }

  function hexToRgba(hex, alpha) {
    var clean = String(hex || '#F7F4ED').replace('#', '');
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var n = parseInt(clean, 16);
    if (isNaN(n)) return 'rgba(247, 244, 237, ' + alpha + ')';
    var r = (n >> 16) & 255;
    var g = (n >> 8) & 255;
    var b = n & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  function getSwatchBackground(colorObj) {
    var macroBg = DATA.photo('card-olive-fabric.jpg');
    var hex = colorObj && colorObj.hex ? colorObj.hex : '#F7F4ED';
    return (
      'background-color: ' + hex + '; ' +
      'background-image: linear-gradient(' + hexToRgba(hex, 0.72) + ', ' + hexToRgba(hex, 0.72) + '), url("' + macroBg + '");'
    );
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getEffectiveOrderItems() {
    if (state.bag && state.bag.length > 0) {
      return { items: state.bag.slice(), isDemo: false };
    }
    return {
      items: [
        { skuId: 'talia-embroidered-silk-chiffon-midi-dress', size: 'S', color: 'Warm Sand', qty: 1 },
        { skuId: 'lina-everyday-linen-midi-dress', size: 'S', color: 'Dusty Olive', qty: 1 }
      ],
      isDemo: true
    };
  }

  // ------------------------------------------------------------------------
  // Brand Logo Injection (4-State Client Bird Rules — Deep Clay Terracotta)
  // ------------------------------------------------------------------------
  function injectBrandMarks() {
    // 1. Header: Wordmark ONLY (white over hero -> Deep Clay #783E37 when scrolled/solid)
    var headerLogo = document.getElementById('header-logo');
    if (headerLogo) {
      headerLogo.innerHTML =
        '<span class="logo-slot-light">' + DATA.brandLogo('wordmark-light', 'TULULUM') + '</span>' +
        '<span class="logo-slot-dark">' + DATA.brandLogo('wordmark-clay', 'TULULUM') + '</span>';
    }

    // 2. Block 2 Manifesto Band: 4-Color Client Bird on #F7F4ED Coconut Milk canvas
    var narrativeEmblem = document.getElementById('narrative-emblem');
    if (narrativeEmblem) {
      narrativeEmblem.innerHTML = DATA.brandLogo('bird-color', 'TULULUM Bird Crest');
    }

    // 3. About View (#about): 4-Color Bird Lockup on #F1E8D9 Warm Cream
    var aboutLockup = document.getElementById('about-lockup-mount');
    if (aboutLockup) {
      aboutLockup.innerHTML = DATA.brandLogo('lockup-color', 'TULULUM');
    }

    // 4. Footer & Newsletter Seals: Monochrome Deep Clay Bird + Deep Clay Wordmark
    var footerBird = document.getElementById('footer-bird-seal');
    if (footerBird) {
      footerBird.innerHTML = DATA.brandLogo('bird-mono-clay', 'TULULUM');
    }
    var footerWordmark = document.getElementById('footer-wordmark');
    if (footerWordmark) {
      footerWordmark.innerHTML = DATA.brandLogo('wordmark-cream', 'TULULUM');
    }
    var flyoutBird = document.getElementById('flyout-bird-seal');
    if (flyoutBird) {
      flyoutBird.innerHTML = DATA.brandLogo('bird-mono-clay', 'TULULUM');
    }
  }

  // ------------------------------------------------------------------------
  // Initialization & Hash Routing (11 Views)
  // ------------------------------------------------------------------------
  function init() {
    injectBrandMarks();
    applyHashRoute(window.location.hash, false);
    bindGlobalEvents();
    startAnnouncementRotation();
    renderAll();

    window.addEventListener('scroll', updateChromeState, { passive: true });
    window.addEventListener('hashchange', function () {
      applyHashRoute(window.location.hash, true);
    });
  }

  function applyHashRoute(rawHash, shouldRender) {
    if (shouldRender) closeAllOverlays();
    var h = (rawHash || '#home').replace(/^#/, '');
    if (!h || h === 'home' || h === 'top') {
      state.view = 'home';
    } else if (h.indexOf('collection') === 0 || h.indexOf('catalog') === 0) {
      state.view = 'catalog';
      var parts = h.split('/');
      if (parts[1]) {
        var fKey = decodeURIComponent(parts[1]);
        var lower = fKey.toLowerCase();
        if (lower === 'core') state.filters.tier = 'Core';
        else if (lower === 'signature') state.filters.tier = 'Signature';
        else if (lower === 'product' || lower === 'garment' || lower === 'fabric') state.catalogViewMode = 'product';
        else {
          var catMap = { dresses: 'Dresses', trousers: 'Trousers', skirts: 'Skirts', shirts: 'Shirts', tops: 'Tops', all: 'all' };
          if (catMap[lower]) state.filters.category = catMap[lower];
        }
      }
    } else if (h.indexOf('product/') === 0) {
      var skuId = decodeURIComponent(h.replace('product/', ''));
      var found = getSku(skuId);
      if (found) selectSkuForPdp(found.id, false);
      state.view = 'pdp';
    } else if (h.indexOf('legal/') === 0) {
      state.view = 'legal';
      state.activeLegalTab = h.slice('legal/'.length);
    } else if (VALID_VIEWS.indexOf(h) !== -1) {
      state.view = h;
    } else {
      state.view = 'home';
    }

    if (shouldRender) {
      renderAll();
      window.scrollTo(0, 0);
    }
  }

  function navigateTo(view, opts) {
    opts = opts || {};
    if (view === 'collection') view = 'catalog';
    if (VALID_VIEWS.indexOf(view) === -1) view = 'home';
    state.view = view;

    var hashStr = '#' + view;
    if (view === 'catalog') {
      if (opts.resetFilters) {
        state.filters = { category: 'all', tier: 'all', color: 'all', sort: state.filters.sort || 'featured' };
      }
      if (opts.category) state.filters.category = opts.category;
      if (opts.tier) state.filters.tier = opts.tier;
      if (opts.viewMode) state.catalogViewMode = opts.viewMode === 'product' ? 'product' : 'model';
      hashStr = '#collection';
    } else if (view === 'pdp') {
      if (opts.skuId) selectSkuForPdp(opts.skuId, false);
      hashStr = '#product/' + encodeURIComponent(state.activeSkuId);
    } else if (view === 'legal' && opts.legalTab) {
      state.activeLegalTab = opts.legalTab;
    }

    if (window.location.hash !== hashStr && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', hashStr);
    }

    saveState();
    renderAll();
    window.scrollTo(0, 0);
  }

  function selectSkuForPdp(skuId, shouldNavigate) {
    var sku = getSku(skuId);
    state.activeSkuId = sku.id;
    var preferred = state.cardSelectedColor[sku.id];
    var validPreferred = preferred && sku.colors.some(function (col) { return col.name === preferred; });
    state.selectedColor = validPreferred ? preferred : sku.colors[0].name;
    state.selectedSize = getFirstAvailableSize(sku);
    if (shouldNavigate) navigateTo('pdp', { skuId: sku.id });
  }

  function renderAll() {
    renderViewVisibility();
    renderLocaleAndChromeCopy();
    renderTrustBars();
    if (state.view === 'home') renderHome();
    else if (state.view === 'catalog') renderCatalog();
    else if (state.view === 'pdp') renderPdp();
    else if (state.view === 'cart') renderCartPage();
    else if (state.view === 'checkout') renderCheckoutPage();
    else if (state.view === 'payment-failed') renderPaymentFailedPage();
    else if (state.view === 'order-confirmed') renderOrderConfirmedPage();
    else if (state.view === 'about') renderAboutPage();
    else if (state.view === 'shipping-returns') renderShippingPage();
    else if (state.view === 'contact') renderContactPage();
    else if (state.view === 'legal') renderLegalPage();

    renderBagDrawer();
    renderWishlist();
    updateBagCounts();
    updateWishlistCounts();
    renderCountryOptions();
    updateChromeState();
  }

  function renderViewVisibility() {
    var map = {
      home: 'view-home',
      catalog: 'view-catalog',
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

    Object.keys(map).forEach(function (k) {
      var el = document.getElementById(map[k]);
      if (el) el.hidden = (state.view !== k);
    });

    document.body.classList.toggle('is-home-view', state.view === 'home');
    document.body.classList.toggle('is-pdp-view', state.view === 'pdp');

    var stickyBar = document.getElementById('mobile-pdp-sticky');
    if (stickyBar) stickyBar.hidden = (state.view !== 'pdp');

    var mainEl = document.getElementById('site-main');
    if (mainEl) mainEl.classList.toggle('has-chrome-offset', state.view !== 'home');

    document.querySelectorAll('.site-header .nav-link[data-nav]').forEach(function (btn) {
      var nav = btn.getAttribute('data-nav');
      var tier = btn.getAttribute('data-tier');
      var isAct = false;
      if (state.view === 'catalog') {
        if (!tier && nav === 'collection' && state.filters.tier === 'all') isAct = true;
        if (tier && state.filters.tier === tier) isAct = true;
      } else if (nav === state.view) {
        isAct = true;
      }
      btn.classList.toggle('is-active', isAct);
    });
  }

  function updateChromeState() {
    var chrome = document.getElementById('site-chrome');
    if (!chrome) return;
    if (state.view !== 'home') {
      chrome.classList.add('is-solid');
      chrome.classList.remove('is-scrolled');
    } else {
      chrome.classList.remove('is-solid');
      chrome.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    var bar = document.getElementById('announcement-bar');
    if (bar) bar.classList.toggle('is-dismissed', state.announcementDismissed);
    document.body.classList.toggle('announcement-dismissed', state.announcementDismissed);
  }

  function startAnnouncementRotation() {
    renderAnnouncementText();
    setInterval(function () {
      if (state.announcementDismissed) return;
      var list = tx().announcements || [];
      if (!list.length) return;
      announcementIdx = (announcementIdx + 1) % list.length;
      renderAnnouncementText();
    }, 5200);
  }

  function renderAnnouncementText() {
    var list = tx().announcements || [];
    if (!list.length) return;
    setText('announcement-trigger', list[announcementIdx % list.length]);
  }

  function getNestedCopy(obj, path) {
    var cur = obj;
    var parts = String(path || '').split('.');
    for (var i = 0; i < parts.length; i++) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, parts[i])) cur = cur[parts[i]];
      else return null;
    }
    return cur;
  }

  function renderLocaleAndChromeCopy() {
    var c = t();
    var x = tx();
    var curObj = DATA.currencies[state.currency] || DATA.currencies.EUR;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = getNestedCopy(c, el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang') === state.lang);
    });

    setText('desktop-locale-trigger', curObj.regionLabel + ' ' + curObj.symbol + ' · ' + state.lang.toUpperCase() + ' ⌄');
    setText('desktop-currency-trigger', curObj.regionLabel + ' (' + curObj.code + ' ' + curObj.symbol + ')');
    setText('mobile-nav-currency-btn', 'Shipping: ' + state.country + ' (' + curObj.code + ' ' + curObj.symbol + ')');
    setText('mobile-footer-currency', curObj.regionLabel + ' (' + curObj.code + ' ' + curObj.symbol + ')');

    setText('footer-sub-title', c.newsletter.title);
    setText('footer-sub-desc', x.newsletterDesc);
    setText('footer-consent-label', c.newsletter.consent);
    setPlaceholder('footer-email', c.newsletter.emailPlaceholder);
    setText('flyout-news-title', c.newsletter.title);
    setText('flyout-news-desc', x.newsletterDesc);
    setText('flyout-consent-label', c.newsletter.consent);
    setPlaceholder('flyout-email', c.newsletter.emailPlaceholder);

    setText('search-drawer-title', x.searchTitle);
    setPlaceholder('search-query-input', c.catalog.intro);

    renderAnnouncementText();
  }

  function updateBagCounts() {
    var count = state.bag.reduce(function (sum, item) { return sum + item.qty; }, 0);
    setText('desktop-bag-trigger', t().utilities.bag + ' (' + count + ')');
    setText('mobile-bag-count', String(count));
    setText('bag-drawer-title', t().bag.title.toUpperCase() + ' (' + count + ')');
  }

  function updateWishlistCounts() {
    var n = state.wishlist.length;
    setText('wishlist-drawer-title', tx().wishlistTitle + ' (' + n + ')');
    setText('mobile-nav-wishlist-btn', t().utilities.wishlist + ' (' + n + ')');
    setText('account-wishlist-btn', t().utilities.wishlist + ' (' + n + ')');
  }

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
    var items = tx().trustPromises || [];
    var html = items.map(function (item) {
      return (
        '<div class="trust-bar__item">' +
          '<span class="trust-bar__icon" aria-hidden="true">' + trustIconSvg(item.id) + '</span>' +
          '<div>' +
            '<span class="trust-bar__title">' + escHtml(item.title) + '</span>' +
            '<span class="trust-bar__sub">' + escHtml(item.sub) + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');
    document.querySelectorAll('.trust-bar').forEach(function (bar) {
      bar.innerHTML = html;
    });
  }

  var SHOWCASE_SLIDER_IDS = [
    'solstice-hand-finished-silk-linen-kaftan-kimono',
    'paloma-wide-leg-linen-viscose-trousers',
    'vespera-artisanal-whipstitch-maxi-dress',
    'alba-relaxed-poplin-atelier-shirt',
    'talia-embroidered-silk-chiffon-midi-dress',
    'kira-wrap-waist-silk-viscose-skirt',
    'maris-draped-cupro-column-dress',
    'sora-raw-seam-cotton-voile-top',
    'lina-everyday-linen-midi-dress',
    'nysa-whipstitch-linen-tank'
  ];
  var showcaseSliderState = { index: 0, total: 10, wheelLock: 0 };

  function getShowcaseSkus() {
    var seen = {};
    var list = [];
    SHOWCASE_SLIDER_IDS.forEach(function (id) {
      var sku = getSku(id);
      if (sku && !seen[sku.id]) {
        seen[sku.id] = true;
        list.push(sku);
      }
    });
    (DATA.skus || []).forEach(function (sku) {
      if (sku && !seen[sku.id]) {
        seen[sku.id] = true;
        list.push(sku);
      }
    });
    return list;
  }

  function getShowcaseVisibleCount() {
    return window.innerWidth <= 1024 ? 2 : 4;
  }

  function getShowcaseStepCount() {
    return window.innerWidth <= 1024 ? 2 : 1;
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function updateShowcaseSlider() {
    var total = showcaseSliderState.total || 10;
    var vis = getShowcaseVisibleCount();
    var maxIdx = Math.max(0, total - vis);
    if (showcaseSliderState.index > maxIdx) showcaseSliderState.index = maxIdx;
    if (showcaseSliderState.index < 0) showcaseSliderState.index = 0;
    var idx = showcaseSliderState.index;

    var gridEl = document.getElementById('home-showcase-grid');
    if (gridEl) {
      gridEl.style.transform = 'translate3d(-' + ((idx * 100) / vis) + '%, 0, 0)';
    }

    var countText = pad2(idx + 1) + '–' + pad2(Math.min(total, idx + vis)) + ' / ' + pad2(total);
    setText('showcase-slider-count', countText);
    setText('showcase-slider-count-bottom', countText);

    ['showcase-prev', 'showcase-prev-bottom'].forEach(function (btnId) {
      var btn = document.getElementById(btnId);
      if (btn) btn.disabled = idx <= 0;
    });
    ['showcase-next', 'showcase-next-bottom'].forEach(function (btnId) {
      var btn = document.getElementById(btnId);
      if (btn) btn.disabled = idx >= maxIdx;
    });

    var thumbWidth = (vis / total) * 100;
    var thumbLeft = maxIdx > 0 ? (idx / maxIdx) * (100 - thumbWidth) : 0;
    var thumbEl = document.getElementById('showcase-progress-thumb');
    if (thumbEl) {
      thumbEl.style.width = thumbWidth + '%';
      thumbEl.style.left = thumbLeft + '%';
    }
    var trackEl = document.getElementById('showcase-progress-track');
    if (trackEl) {
      trackEl.setAttribute('aria-valuemax', String(Math.max(1, maxIdx + 1)));
      trackEl.setAttribute('aria-valuenow', String(idx + 1));
    }
  }

  function stepShowcaseSlider(dir) {
    showcaseSliderState.index += dir * getShowcaseStepCount();
    updateShowcaseSlider();
  }

  // ------------------------------------------------------------------------
  // View 1: #home (Hero -> Manifesto -> 10-Item Slider -> Categories -> Fullscreen Atelier)
  // ------------------------------------------------------------------------
  function renderHome() {
    var c = t();
    var x = tx();
    var ed = DATA.editorial;

    // Block 1: Option B1 Hero (Clean SangBleu Sunrise Title + View Collection CTA)
    setImg('home-hero-img', ed.heroB);
    setText('home-hero-eyebrow', x.heroEyebrow || c.heroB.eyebrow);
    setText('home-hero-title', x.heroTitle || c.heroB.title);
    setText('home-hero-cta', x.viewCollection);

    // Block 2A: Brand Manifesto on Continuous #F7F4ED Coconut Milk Canvas + 4-Color Client Bird
    setText('narrative-eyebrow', c.narrative.eyebrow);
    setText('narrative-heading', c.narrative.heading);
    setText('narrative-body', x.narrativeBody || c.narrative.body);
    setText('narrative-cta', c.narrative.cta);

    // Block 2B: Showcase (All 10 Interactive Model/Garment Cards in Horizontal Slider)
    setText('showcase-heading', x.showcaseTitle || c.showcase.title);
    setText('showcase-view-all-bottom', x.viewCollection);

    var showcaseWrap = document.getElementById('home-showcase-grid');
    if (showcaseWrap) {
      var skus = getShowcaseSkus();
      showcaseWrap.innerHTML = skus.map(function (sku) {
        return renderProductCardHtml(sku, 'home');
      }).join('');
      bindCardGalleryInteractions(showcaseWrap, 'model', 'home');
      showcaseSliderState.total = skus.length;
      updateShowcaseSlider();
    }

    // Block 3A: Two Standalone Category Cards (Skirts & Dresses)
    var catCards = ed.homeCategoryCards || [];
    for (var i = 0; i < 2; i++) {
      var cardData = catCards[i];
      if (!cardData) continue;
      var cardBtn = document.getElementById('home-cat-card-' + i);
      if (cardBtn) cardBtn.setAttribute('data-category', cardData.category);
      setImg('home-cat-img-' + i, cardData.image);
      var catTitle = (x.categories && x.categories[cardData.category]) || cardData.title;
      setText('home-cat-title-' + i, catTitle);
      setText('home-cat-cta-' + i, (x.shopPrefix || 'Shop ') + catTitle);
    }

    // Block 3B: Full-Screen Editorial Brand Block ("Crafted in Istanbul")
    setImg('atelier-hero-bg', ed.atelierEditorialHero || ed.heroA);
    var pillarsEl = document.getElementById('atelier-hero-pillars');
    if (pillarsEl && x.atelierPillars) {
      pillarsEl.innerHTML = x.atelierPillars.map(function (p) {
        return '<span>' + escHtml(p) + '</span>';
      }).join('<span aria-hidden="true">·</span>');
    }
    setText('atelier-hero-title', x.atelierTitle);
    setText('atelier-hero-cta', x.atelierCta || x.discoverCollection);
  }

  // ------------------------------------------------------------------------
  // View 2: #collection (3-Col Desktop Default / 2-Col Mobile + MODEL/FABRIC)
  // ------------------------------------------------------------------------
  function getFilteredSkus() {
    var list = DATA.skus.filter(function (sku) {
      if (state.filters.category !== 'all' && sku.category !== state.filters.category) return false;
      if (state.filters.tier !== 'all' && sku.tier !== state.filters.tier) return false;
      if (state.filters.color !== 'all') {
        var hasCol = sku.colors.some(function (col) { return col.name === state.filters.color; });
        if (!hasCol) return false;
      }
      return true;
    });

    if (state.filters.sort === 'price-asc') {
      list.sort(function (a, b) { return a.priceEur - b.priceEur; });
    } else if (state.filters.sort === 'price-desc') {
      list.sort(function (a, b) { return b.priceEur - a.priceEur; });
    } else {
      // Keep cohesive studio white-background SKUs first (Nysa last until Feb studio shoot)
      list.sort(function (a, b) {
        var ia = SHOWCASE_SLIDER_IDS.indexOf(a.id);
        var ib = SHOWCASE_SLIDER_IDS.indexOf(b.id);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
    }
    return list;
  }

  function renderCatalog() {
    var c = t();
    var x = tx();
    var items = getFilteredSkus();

    var crumbs = document.getElementById('catalog-breadcrumbs');
    if (crumbs) {
      crumbs.innerHTML =
        '<button type="button" data-nav="home">' + escHtml(x.home) + '</button>' +
        '<span class="breadcrumbs-sep">/</span>' +
        '<span>' + escHtml(c.collectionName) + '</span>';
    }

    setText('catalog-heading', c.catalog.title);
    setText('catalog-intro', x.catalogIntro || c.catalog.intro);
    setText('catalog-toolbar-label', c.collectionName.toUpperCase());
    setText('catalog-count', items.length + ' ' + (items.length === 1 ? x.modelLabel : x.modelsLabel));

    var catBar = document.getElementById('catalog-categories-bar');
    var catKeys = ['all', 'Dresses', 'Trousers', 'Skirts', 'Shirts', 'Tops'];
    if (catBar) {
      catBar.innerHTML =
        '<div class="catalog-categories-bar__inner">' +
        catKeys.map(function (cat) {
          var lbl = (x.categories && x.categories[cat]) || cat;
          var isAct = state.filters.category === cat ? ' is-active' : '';
          return '<button type="button" class="catalog-cat-btn' + isAct + '" data-filter-cat="' + escHtml(cat) + '">' + escHtml(lbl) + '</button>';
        }).join('') +
        '</div>';
    }

    document.querySelectorAll('.col-toggle__btn').forEach(function (btn) {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-cols')) === state.catalogCols);
    });

    var isProductMode = state.catalogViewMode === 'product';
    var cardMode = isProductMode ? 'product' : 'model';

    var grid = document.getElementById('catalog-grid');
    if (grid) {
      grid.classList.toggle('is-cols-4', state.catalogCols === 4);
      if (items.length === 0) {
        grid.innerHTML =
          '<div class="catalog-empty">' +
            '<p class="t-h2" style="margin-bottom:12px;">No garments match the active filter.</p>' +
            '<button type="button" class="btn-outlined" id="empty-reset-btn">' + escHtml(x.clearFilters) + '</button>' +
          '</div>';
        var resetBtn = document.getElementById('empty-reset-btn');
        if (resetBtn) resetBtn.addEventListener('click', clearAllFilters);
      } else {
        grid.innerHTML = items.map(function (sku) {
          return renderProductCardHtml(sku, 'catalog');
        }).join('');
        bindCardGalleryInteractions(grid, cardMode, 'catalog');
      }
    }

    var modeBtn = document.getElementById('catalog-mode-toggle');
    if (modeBtn) {
      modeBtn.classList.toggle('is-fabric', isProductMode);
      modeBtn.setAttribute('aria-pressed', String(isProductMode));
    }
    setText('catalog-mode-label', isProductMode ? x.viewGarment : x.viewModel);

    var sortEl = document.getElementById('catalog-sort-select');
    if (sortEl) {
      sortEl.value = state.filters.sort;
      if (sortEl.options.length === 3) {
        sortEl.options[0].textContent = c.catalog.sortFeatured;
        sortEl.options[1].textContent = c.catalog.sortPriceAsc;
        sortEl.options[2].textContent = c.catalog.sortPriceDesc;
      }
    }

    var filterToggle = document.getElementById('catalog-filter-toggle');
    var filterBar = document.getElementById('catalog-filter-bar');
    if (filterToggle) {
      filterToggle.classList.toggle('is-open', state.filterOpen);
      filterToggle.setAttribute('aria-expanded', String(state.filterOpen));
    }
    if (filterBar) filterBar.hidden = !state.filterOpen;

    renderFilterOptions();
    renderActiveFilterChips();
  }

  function renderFilterOptions() {
    var x = tx();
    setText('filter-btn-label', x.filterBtn);
    setText('filter-cat-heading', x.categoryLabel);
    setText('filter-tier-heading', x.tierLabel);
    setText('filter-color-heading', x.colorwayLabel);
    setText('filter-clear-btn', x.clearFilters);

    var cats = ['all', 'Dresses', 'Trousers', 'Skirts', 'Shirts', 'Tops'];
    var catWrap = document.getElementById('filter-category-pills');
    if (catWrap) {
      catWrap.innerHTML = cats.map(function (cat) {
        var lbl = (x.categories && x.categories[cat]) || (cat === 'all' ? x.allLabel : cat);
        return '<button type="button" class="filter-pill' + (state.filters.category === cat ? ' is-active' : '') + '" data-filter-cat="' + escHtml(cat) + '">' + escHtml(lbl) + '</button>';
      }).join('');
    }

    var tiers = ['all', 'Entry', 'Core', 'Signature'];
    var tierWrap = document.getElementById('filter-tier-pills');
    if (tierWrap) {
      tierWrap.innerHTML = tiers.map(function (tr) {
        var lbl = tr === 'all' ? x.allLabel : tr;
        return '<button type="button" class="filter-pill' + (state.filters.tier === tr ? ' is-active' : '') + '" data-filter-tier="' + escHtml(tr) + '">' + escHtml(lbl) + '</button>';
      }).join('');
    }

    var uniqueColors = [];
    var seen = {};
    DATA.skus.forEach(function (sku) {
      sku.colors.forEach(function (col) {
        if (!seen[col.name]) {
          seen[col.name] = true;
          uniqueColors.push(col);
        }
      });
    });
    var colorWrap = document.getElementById('filter-color-pills');
    if (colorWrap) {
      colorWrap.innerHTML =
        '<button type="button" class="filter-pill' + (state.filters.color === 'all' ? ' is-active' : '') + '" data-filter-color="all">' + escHtml(x.allLabel) + '</button>' +
        uniqueColors.map(function (col) {
          var isAct = state.filters.color === col.name ? ' is-active' : '';
          return '<button type="button" class="filter-swatch-btn' + isAct + '" style="' + escHtml(getSwatchBackground(col)) + '" data-filter-color="' + escHtml(col.name) + '" title="' + escHtml(col.name) + '" aria-label="Filter ' + escHtml(col.name) + '"></button>';
        }).join('');
    }
  }

  function renderActiveFilterChips() {
    var wrap = document.getElementById('catalog-active-filters');
    if (!wrap) return;
    var chips = [];
    if (state.filters.category !== 'all') chips.push('<button type="button" class="filter-pill is-active" data-clear-filter="category">' + escHtml(state.filters.category) + ' ×</button>');
    if (state.filters.tier !== 'all') chips.push('<button type="button" class="filter-pill is-active" data-clear-filter="tier">' + escHtml(state.filters.tier) + ' ×</button>');
    if (state.filters.color !== 'all') chips.push('<button type="button" class="filter-pill is-active" data-clear-filter="color">' + escHtml(state.filters.color) + ' ×</button>');
    wrap.hidden = chips.length === 0;
    wrap.innerHTML = chips.join('');
  }

  function clearAllFilters() {
    state.filters = { category: 'all', tier: 'all', color: 'all', sort: state.filters.sort };
    saveState();
    renderCatalog();
  }

  function badgeModifier(badgeText) {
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

  function heartSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.4l-1.35-1.23C5.4 14.42 2 11.34 2 7.5 2 4.42 4.42 2 7.5 2c1.74 0 3.41.81 4.5 2.09C13.09 2.81 14.76 2 16.5 2 19.58 2 22 4.42 22 7.5c0 3.84-3.4 6.92-8.65 11.67L12 20.4z"/></svg>';
  }

  function chevronSvg(dir) {
    var d = dir < 0 ? 'M14.5 5.5L8 12l6.5 6.5' : 'M9.5 5.5L16 12l-6.5 6.5';
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }

  function buildCardSlidesHtml(sku, mode, gallery) {
    var list = gallery || DATA.getCardGallery(sku);
    var defIdx = DATA.getDefaultSlideIdx(sku, mode, list);
    var slidesHtml = '';
    for (var i = 0; i < list.length; i++) {
      var g = list[i];
      slidesHtml +=
        '<img class="card-gallery__slide' + (i === defIdx ? ' is-active' : '') + '" ' +
        'src="' + escHtml(g.src) + '" alt="' + escHtml(sku.name + ' — ' + g.label) + '" ' +
        'data-slide-idx="' + i + '" data-slide-type="' + escHtml(g.type) + '" loading="lazy">';
    }
    return slidesHtml;
  }

  function buildCardControlsHtml(sku, mode, gallery) {
    var list = gallery || DATA.getCardGallery(sku);
    if (list.length <= 1) return '';
    var defIdx = DATA.getDefaultSlideIdx(sku, mode, list);
    var barsHtml = '';
    for (var i = 0; i < list.length; i++) {
      var g = list[i];
      barsHtml +=
        '<button type="button" class="card-gallery__bar' + (i === defIdx ? ' is-active' : '') + '" ' +
        'data-card-slide-to="' + i + '" aria-label="View ' + escHtml(g.label) + '"></button>';
    }
    return (
      '<button type="button" class="card-gallery__nav card-gallery__nav--prev" data-card-slide-dir="-1" aria-label="Previous photo">' + chevronSvg(-1) + '</button>' +
      '<button type="button" class="card-gallery__nav card-gallery__nav--next" data-card-slide-dir="1" aria-label="Next photo">' + chevronSvg(1) + '</button>' +
      '<div class="card-gallery__bars" role="group" aria-label="Product angles">' + barsHtml + '</div>'
    );
  }

  function setCardSlide(cardEl, gallery, nextIdx) {
    var list = Array.isArray(gallery) ? gallery : [];
    if (!list.length) return;
    var total = list.length;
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
  }

  function bindCardGalleryInteractions(container, mode, context) {
    if (!container) return;
    var isHome = context === 'home';
    var cards = container.querySelectorAll('[data-sku-id]');
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        var skuId = card.getAttribute('data-sku-id');
        var sku = getSku(skuId);
        if (!sku) return;
        var activeColor = state.cardSelectedColor[skuId] || sku.colors[0].name;
        var gallery = DATA.getCardGalleryForColor(sku, activeColor);
        var defIdx = DATA.getDefaultSlideIdx(sku, mode, gallery);
        var hovIdx = DATA.getHoverSlideIdx(sku, mode, gallery);
        var garmentIdx = DATA.getDefaultSlideIdx(sku, 'product', gallery);
        card.setAttribute('data-active-slide', String(defIdx));
        var manualBrowse = false;
        var justSwiped = false;
        var swipeTimer = null;

        var mediaEl = card.querySelector('.product-card__media');
        if (mediaEl) {
          var startX = 0;
          var startY = 0;
          var tracking = false;

          mediaEl.addEventListener('click', function (e) {
            if (justSwiped) {
              e.preventDefault();
              e.stopPropagation();
            }
          }, true);

          mediaEl.addEventListener('touchstart', function (e) {
            if (!e.touches || e.touches.length !== 1) return;
            if (e.target.closest('.product-card__quickadd, .card-gallery__bars, .product-card__wish')) {
              tracking = false;
              return;
            }
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            tracking = true;
          }, { passive: true });

          mediaEl.addEventListener('touchend', function (e) {
            if (!tracking || !e.changedTouches || !e.changedTouches.length) return;
            tracking = false;
            var dx = e.changedTouches[0].clientX - startX;
            var dy = e.changedTouches[0].clientY - startY;
            if (Math.abs(dx) >= 34 && Math.abs(dx) > Math.abs(dy) * 1.2) {
              manualBrowse = true;
              card.classList.add('is-browsing');
              var cur = parseInt(card.getAttribute('data-active-slide') || String(defIdx), 10);
              setCardSlide(card, gallery, cur + (dx < 0 ? 1 : -1));
              justSwiped = true;
              if (swipeTimer) clearTimeout(swipeTimer);
              swipeTimer = setTimeout(function () { justSwiped = false; }, 350);
            }
          }, { passive: true });
        }

        if (isHome) {
          var stageEl = card.querySelector('[data-home-card-stage]');
          if (stageEl) {
            var toggleHomeStage = function () {
              if (justSwiped) return;
              var isOpen = card.classList.toggle('is-size-open');
              stageEl.setAttribute('aria-expanded', String(isOpen));
              manualBrowse = false;
              setCardSlide(card, gallery, isOpen ? garmentIdx : defIdx);
            };
            stageEl.addEventListener('click', function (e) {
              e.preventDefault();
              e.stopPropagation();
              toggleHomeStage();
            });
            stageEl.addEventListener('keydown', function (e) {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleHomeStage();
              }
            });
          }
        } else {
          card.addEventListener('mouseenter', function () {
            if (!manualBrowse && hovIdx !== defIdx) {
              setCardSlide(card, gallery, hovIdx);
            }
          });
          card.addEventListener('mouseleave', function () {
            manualBrowse = false;
            card.classList.remove('is-browsing');
            setCardSlide(card, gallery, defIdx);
          });
        }

        var navBtns = card.querySelectorAll('[data-card-slide-dir]');
        for (var n = 0; n < navBtns.length; n++) {
          navBtns[n].addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            manualBrowse = true;
            card.classList.add('is-browsing');
            var dir = parseInt(this.getAttribute('data-card-slide-dir'), 10);
            var cur = parseInt(card.getAttribute('data-active-slide') || String(defIdx), 10);
            setCardSlide(card, gallery, cur + dir);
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
            setCardSlide(card, gallery, targetIdx);
          });
        }
      })(cards[i]);
    }
  }

  function renderProductCardHtml(sku, context) {
    var ctx = context || 'catalog';
    var isHome = ctx === 'home';
    var isProductMode = ctx === 'catalog' && state.catalogViewMode === 'product';
    var effectiveMode = isProductMode ? 'product' : 'model';
    var activeColorName = state.cardSelectedColor[sku.id] || sku.colors[0].name;
    var gallery = DATA.getCardGalleryForColor(sku, activeColorName);
    var isSaved = state.wishlist.indexOf(sku.id) !== -1;

    var sizesBar = sku.sizes.map(function (sz) {
      var oosCls = sz.status === 'out-of-stock' ? ' is-oos' : '';
      return (
        '<button type="button" class="quickadd-size-btn' + oosCls + '" ' +
        'data-quickadd-sku="' + escHtml(sku.id) + '" data-quickadd-size="' + escHtml(sz.size) + '" ' +
        'title="' + escHtml(sz.size) + '">' + escHtml(sz.size) + '</button>'
      );
    }).join('');

    var wishBtnHtml =
      '<button type="button" class="product-card__wish' + (isSaved ? ' is-saved' : '') + '" ' +
        'data-toggle-wish="' + escHtml(sku.id) + '" aria-label="Save ' + escHtml(sku.name) + ' to wishlist" aria-pressed="' + (isSaved ? 'true' : 'false') + '">' +
        heartSvg() +
      '</button>';

    var quickaddHtml =
      '<div class="product-card__quickadd">' +
        '<div class="quickadd-head">' +
          '<span>' + escHtml(t().catalog.addToBag) + '</span>' +
          '<span>' + escHtml(t().catalog.quickAddHint) + '</span>' +
        '</div>' +
        '<div class="quickadd-sizes">' + sizesBar + '</div>' +
      '</div>';

    if (isHome) {
      return (
        '<article class="product-card product-card--home" data-sku-id="' + escHtml(sku.id) + '">' +
          '<div class="product-card__media">' +
            wishBtnHtml +
            '<div class="product-card__stage" data-home-card-stage role="button" tabindex="0" aria-expanded="false" aria-label="Show garment view and sizes for ' + escHtml(sku.name) + '">' +
              buildCardSlidesHtml(sku, 'model', gallery) +
            '</div>' +
            buildCardControlsHtml(sku, 'model', gallery) +
            quickaddHtml +
          '</div>' +
          '<div class="product-card__meta">' +
            '<div class="product-card__info">' +
              '<button type="button" class="product-card__title" data-open-pdp="' + escHtml(sku.id) + '">' + escHtml(sku.name) + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }

    var swatchesHtml = sku.colors.map(function (col, idx) {
      var activeCls = col.name === activeColorName ? ' is-active' : '';
      var mobileHideCls = idx >= 2 ? ' swatch-mobile-hidden' : '';
      return (
        '<button type="button" class="swatch-dot' + activeCls + mobileHideCls + '" ' +
        'style="' + escHtml(getSwatchBackground(col)) + '" ' +
        'data-card-swatch="' + escHtml(sku.id) + '" data-color-name="' + escHtml(col.name) + '" ' +
        'title="' + escHtml(col.name) + '" aria-label="Select color ' + escHtml(col.name) + '"></button>'
      );
    }).join('');

    var overflowCount = sku.colors.length > 2
      ? '<span class="swatch-overflow swatch-mobile-only">+' + (sku.colors.length - 2) + '</span>'
      : '';

    var showBadge = sku.badge && String(sku.badge).toUpperCase().indexOf('SIGNATURE') !== -1;
    var badgeHtml = showBadge
      ? '<span class="product-card__badge ' + badgeModifier(sku.badge) + '">' + escHtml(sku.badge) + '</span>'
      : '';

    return (
      '<article class="product-card" data-sku-id="' + escHtml(sku.id) + '">' +
        '<div class="product-card__media' + (isProductMode ? ' product-card__media--fabric' : '') + '">' +
          wishBtnHtml +
          badgeHtml +
          '<a class="product-card__stage" href="#product/' + escHtml(sku.id) + '" data-open-pdp="' + escHtml(sku.id) + '" aria-label="View ' + escHtml(sku.name) + '">' +
            buildCardSlidesHtml(sku, effectiveMode, gallery) +
          '</a>' +
          buildCardControlsHtml(sku, effectiveMode, gallery) +
          quickaddHtml +
        '</div>' +
        '<div class="product-card__meta">' +
          '<div class="product-card__info">' +
            '<button type="button" class="product-card__title" data-open-pdp="' + escHtml(sku.id) + '">' + escHtml(sku.name) + '</button>' +
            '<div class="product-card__subrow">' +
              '<span>' + escHtml(formatSkuPrice(sku)) + '</span>' +
              '<span class="product-card__colorway" data-card-color-label="' + escHtml(sku.id) + '">' + escHtml(activeColorName) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="swatch-group" role="group" aria-label="Colorways">' +
            swatchesHtml + overflowCount +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  // ------------------------------------------------------------------------
  // View 3: #product/<id> (PDP 4 Blocks + Conditional Pair With)
  // ------------------------------------------------------------------------
  function renderPdp() {
    var sku = getSku(state.activeSkuId);
    var c = t();
    var x = tx();

    var validSize = sku.sizes.some(function (s) { return s.size === state.selectedSize; });
    if (!validSize) state.selectedSize = sku.sizes[0].size;
    var colorObj = sku.colors[0];
    for (var i = 0; i < sku.colors.length; i++) {
      if (sku.colors[i].name === state.selectedColor) {
        colorObj = sku.colors[i];
        break;
      }
    }
    state.selectedColor = colorObj.name;

    var gallery = DATA.getCardGalleryForColor(sku, state.selectedColor);
    var frames = gallery.map(function (g) {
      return {
        src: g.src,
        label: sku.name + ' — ' + g.label,
        type: g.type === 'fabric' ? 'macro' : g.type
      };
    });

    var thumbRail = document.getElementById('pdp-thumb-rail');
    var stackEl = document.getElementById('pdp-stack');
    var dotsEl = document.getElementById('pdp-mobile-dots');

    if (thumbRail) {
      thumbRail.innerHTML = frames.map(function (fr, idx) {
        return '<button type="button" class="pdp-thumb-btn' + (idx === 0 ? ' is-active' : '') + '" data-pdp-thumb="' + idx + '" aria-label="View frame ' + (idx + 1) + '"><img src="' + escHtml(fr.src) + '" alt=""></button>';
      }).join('');
    }

    if (stackEl) {
      stackEl.innerHTML = frames.map(function (fr, idx) {
        return (
          '<div class="pdp-frame" data-frame-idx="' + idx + '" data-frame-type="' + escHtml(fr.type) + '">' +
            '<img src="' + escHtml(fr.src) + '" alt="' + escHtml(fr.label) + '">' +
            '<button type="button" class="pdp-zoom-trigger" data-open-zoom="' + idx + '">' +
              '<span>+</span><span>' + (fr.type === 'macro' ? 'MACRO 3X' : 'ZOOM') + '</span>' +
            '</button>' +
          '</div>'
        );
      }).join('');
      stackEl.scrollLeft = 0;
      stackEl.onscroll = function () {
        if (window.innerWidth > 767) return;
        var activeIdx = Math.round(stackEl.scrollLeft / Math.max(1, stackEl.clientWidth));
        document.querySelectorAll('.pdp-pager-dot').forEach(function (dot, idxDot) {
          dot.classList.toggle('is-active', idxDot === activeIdx);
        });
      };
    }

    if (dotsEl) {
      dotsEl.innerHTML = frames.map(function (_fr, idx) {
        return '<button type="button" class="pdp-pager-dot' + (idx === 0 ? ' is-active' : '') + '" data-pdp-dot="' + idx + '" aria-label="Slide ' + (idx + 1) + '"></button>';
      }).join('');
    }

    var crumbEl = document.getElementById('pdp-breadcrumb');
    if (crumbEl) {
      crumbEl.innerHTML =
        '<button type="button" data-nav="home">' + escHtml(x.home.toUpperCase()) + '</button>' +
        '<span>/</span>' +
        '<button type="button" data-nav="collection" data-filter-reset="true">' + escHtml(c.collectionName.toUpperCase()) + '</button>' +
        '<span>/</span>' +
        '<span>' + escHtml(sku.sku) + '</span>';
    }

    setText('pdp-title', sku.name);
    var wishBtn = document.getElementById('pdp-wish-btn');
    var isSaved = state.wishlist.indexOf(sku.id) !== -1;
    if (wishBtn) {
      wishBtn.textContent = isSaved ? '♥' : '♡';
      wishBtn.setAttribute('aria-label', isSaved ? x.savedWish : x.saveWish);
      wishBtn.classList.toggle('is-saved', isSaved);
      wishBtn.setAttribute('aria-pressed', String(isSaved));
    }

    var formattedPrice = formatSkuPrice(sku);
    setText('pdp-price', formattedPrice);
    setText('pdp-sku-meta', sku.tier.toUpperCase() + ' · ' + sku.sku);

    var swatchesBar = document.getElementById('pdp-swatches-bar');
    if (swatchesBar) {
      swatchesBar.innerHTML =
        '<div class="pdp-swatches-bar__label">' + escHtml(c.pdp.colorLabel) + ': <strong>' + escHtml(state.selectedColor) + '</strong></div>' +
        '<div class="pdp-swatches-bar__list">' +
        sku.colors.map(function (col) {
          var isAct = col.name === state.selectedColor ? ' is-active' : '';
          return (
            '<button type="button" class="swatch-dot' + isAct + '" ' +
            'style="' + escHtml(getSwatchBackground(col)) + '" ' +
            'data-select-color="' + escHtml(col.name) + '" ' +
            'title="' + escHtml(col.name) + '" aria-label="Select color ' + escHtml(col.name) + '"></button>'
          );
        }).join('') +
        '</div>';
    }

    setText('pdp-size-val', x.sizePrefix + ' ' + state.selectedSize);
    var colorValEl = document.getElementById('pdp-color-val');
    if (colorValEl) {
      colorValEl.innerHTML =
        '<span class="swatch-dot swatch-dot--sm" style="' + escHtml(getSwatchBackground(colorObj)) + '"></span>' +
        '<span>' + escHtml(colorObj.name) + '</span>';
    }

    var activeSizeObj = sku.sizes[0];
    var sizeMenu = document.getElementById('pdp-size-menu');
    if (sizeMenu) {
      sizeMenu.innerHTML = sku.sizes.map(function (sz) {
        if (sz.size === state.selectedSize) activeSizeObj = sz;
        var selCls = sz.size === state.selectedSize ? ' is-selected' : '';
        var stockLbl = sz.status === 'out-of-stock' ? x.outOfStock : (sz.status === 'low-stock' ? (sz.note || x.onlyLeft) : x.inStock);
        var stockCls = sz.status === 'in-stock' ? ' pdp-stock-note--ok' : '';
        return (
          '<button type="button" class="pdp-dropdown-opt' + selCls + '" role="option" data-select-size="' + escHtml(sz.size) + '">' +
            '<span>' + escHtml(sz.size) + '</span>' +
            '<span class="pdp-stock-note' + stockCls + '">' + escHtml(stockLbl) + '</span>' +
          '</button>'
        );
      }).join('');
    }

    var scarcityEl = document.getElementById('pdp-scarcity-inline');
    if (scarcityEl) {
      if (activeSizeObj && activeSizeObj.status === 'low-stock') {
        scarcityEl.hidden = false;
        scarcityEl.textContent = ' · ' + (activeSizeObj.note || x.onlyLeft);
      } else {
        scarcityEl.hidden = true;
      }
    }

    var colorMenu = document.getElementById('pdp-color-menu');
    if (colorMenu) {
      colorMenu.innerHTML = sku.colors.map(function (col) {
        var selCls = col.name === state.selectedColor ? ' is-selected' : '';
        return (
          '<button type="button" class="pdp-dropdown-opt' + selCls + '" role="option" data-select-color="' + escHtml(col.name) + '">' +
            '<span style="display:flex; align-items:center; gap:8px;">' +
              '<span class="swatch-dot swatch-dot--sm" style="' + escHtml(getSwatchBackground(col)) + '"></span>' +
              '<span>' + escHtml(col.name) + '</span>' +
            '</span>' +
            '<span style="font-size:10px; color:var(--muted);">' + escHtml(col.pantone) + '</span>' +
          '</button>'
        );
      }).join('');
    }

    var isOos = activeSizeObj && activeSizeObj.status === 'out-of-stock';
    setText('pdp-add-label', isOos ? c.pdp.notifyMe.toUpperCase() : c.pdp.addToBag.toUpperCase());
    setText('pdp-add-price', isOos ? x.onlyLeft : formattedPrice);
    setText('pdp-notify-heading', x.notifyHeading);
    setText('pdp-notify-submit', c.newsletter.submit);
    setPlaceholder('pdp-notify-email', c.newsletter.emailPlaceholder);
    var notifyBox = document.getElementById('pdp-notify-box');
    if (notifyBox) notifyBox.hidden = !isOos;
    var notifyFb = document.getElementById('pdp-notify-feedback');
    if (notifyFb) notifyFb.hidden = true;

    setText('pdp-size-guide-btn', c.pdp.sizeGuide);
    setText('pdp-macro-btn', '+ ' + c.pdp.zoomFabric);

    renderPdpInfoTabsAndAccordions(sku);

    // Block 3: Concise 1-line Pre-Purchase Shipping & Returns note
    setText('pdp-ship-box-text', x.shippingNote || c.pdp.shippingBeforePurchaseText);
    setText('pdp-ship-box-link', c.nav.shipping || 'Shipping & Returns');

    // Block 4: Pair With — Hidden automatically when sku.pairWith.length === 0
    var pairSection = document.getElementById('pdp-pair-section');
    var pairGrid = document.getElementById('pdp-curated-grid');
    if (pairSection && pairGrid) {
      var pairSkus = (sku.pairWith || []).map(getSku).filter(Boolean);
      if (pairSkus.length === 0) {
        pairSection.hidden = true;
        pairGrid.innerHTML = '';
      } else {
        pairSection.hidden = false;
        setText('curated-heading', x.pairWith);
        setText('curated-view-all', x.viewCollection);
        pairGrid.classList.toggle('is-cols-1', pairSkus.length === 1);
        pairGrid.classList.toggle('is-cols-2', pairSkus.length === 2);
        pairGrid.innerHTML = pairSkus.map(function (pSku) {
          return renderProductCardHtml(pSku, 'pair');
        }).join('');
        bindCardGalleryInteractions(pairGrid, 'model', 'pair');
      }
    }

    // Mobile bottom sticky bar
    var mobSizeSel = document.getElementById('mobile-sticky-size');
    if (mobSizeSel) {
      mobSizeSel.innerHTML = sku.sizes.map(function (sz) {
        var sel = sz.size === state.selectedSize ? ' selected' : '';
        return '<option value="' + escHtml(sz.size) + '"' + sel + '>' + escHtml(sz.size) + (sz.status === 'out-of-stock' ? ' (OOS)' : '') + '</option>';
      }).join('');
    }
    setText('mobile-sticky-label', isOos ? c.pdp.notifyMe.toUpperCase() : c.pdp.addToBag.toUpperCase());
    setText('mobile-sticky-price', isOos ? 'WAITLIST' : formattedPrice);
  }

  function getTabHtml(sku, key) {
    var c = t();
    if (key === 'fabric') {
      return (
        '<p><strong>' + escHtml(sku.fabricComposition) + '</strong></p>' +
        '<p style="color:var(--muted); margin-top:6px;">Weight: ' + escHtml(sku.fabricWeight) + ' · ' + escHtml(sku.careInstructions) + '</p>'
      );
    }
    if (key === 'details') {
      return '<ul class="pdp-detail-list">' + sku.craftDetails.map(function (line) {
        return '<li>' + escHtml(line) + '</li>';
      }).join('') + '</ul>';
    }
    if (key === 'sizeFit') {
      var rows = Object.keys(sku.measurementsCm || {}).map(function (sz) {
        var m = sku.measurementsCm[sz];
        return '<tr><td>' + escHtml(sz) + '</td><td>' + escHtml(m.bust || '—') + ' cm</td><td>' + escHtml(m.waist || '—') + ' cm</td><td>' + escHtml(m.length || '—') + ' cm</td></tr>';
      }).join('');
      return (
        '<p style="margin-bottom:10px; color:var(--muted);">' + escHtml(sku.modelInfo) + '</p>' +
        '<table class="pdp-cm-table"><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Length</th></tr></thead><tbody>' + rows + '</tbody></table>'
      );
    }
    return '<p>' + escHtml(c.pdp.shippingText) + '</p>';
  }

  function renderPdpInfoTabsAndAccordions(sku) {
    var c = t();
    var keys = ['fabric', 'details', 'sizeFit', 'shipping'];

    document.querySelectorAll('.pdp-tab-btn').forEach(function (btn) {
      var key = btn.getAttribute('data-tab');
      btn.textContent = c.pdp.tabs[key];
      btn.classList.toggle('is-active', state.pdpTab === key);
      btn.setAttribute('aria-selected', String(state.pdpTab === key));
    });
    var tabContent = document.getElementById('pdp-tab-content');
    if (tabContent) tabContent.innerHTML = getTabHtml(sku, state.pdpTab);

    var accWrap = document.getElementById('pdp-accordions');
    if (accWrap) {
      accWrap.innerHTML = keys.map(function (key) {
        var isOpen = state.pdpMobileAcc === key;
        return (
          '<div class="pdp-accordion-item">' +
            '<button type="button" class="pdp-accordion-trigger" data-acc-key="' + key + '" aria-expanded="' + String(isOpen) + '">' +
              '<span>' + escHtml(c.pdp.tabs[key]) + '</span><span>' + (isOpen ? '−' : '+') + '</span>' +
            '</button>' +
            '<div class="pdp-accordion-body"' + (isOpen ? '' : ' hidden') + '>' + getTabHtml(sku, key) + '</div>' +
          '</div>'
        );
      }).join('');
    }
  }

  // ------------------------------------------------------------------------
  // Shopping Bag Operations (Desktop Slide Drawer vs Mobile/Dedicated #cart Page)
  // ------------------------------------------------------------------------
  function computeTotals(items, shipEur) {
    var subtotalEur = items.reduce(function (sum, item) {
      return sum + getSku(item.skuId).priceEur * item.qty;
    }, 0);
    var sEur = shipEur || 0;
    return {
      subtotalEur: subtotalEur,
      discountEur: 0,
      shipEur: sEur,
      finalEur: Math.max(0, subtotalEur + sEur)
    };
  }

  function buildBagItemsHtml(items, interactive) {
    var x = tx();
    return items.map(function (item, idx) {
      var sku = getSku(item.skuId);
      var colObj = sku.colors.find(function (col) { return col.name === (item.color || item.colorName); }) || sku.colors[0];
      var colGallery = DATA.getCardGalleryForColor(sku, colObj.name);
      var thumbSrc = (colGallery[0] && colGallery[0].src) || sku.image;
      return (
        '<div class="bag-item">' +
          '<img src="' + escHtml(thumbSrc) + '" alt="' + escHtml(sku.name) + '" class="bag-item__img">' +
          '<div>' +
            '<div class="bag-item__top">' +
              '<strong style="font-size:12px;">' + escHtml(sku.name) + '</strong>' +
              '<span>' + escHtml(DATA.formatAmount(sku.priceEur * item.qty, state.currency)) + '</span>' +
            '</div>' +
            '<div class="bag-item__meta">' +
              '<span class="swatch-dot swatch-dot--sm" style="' + escHtml(getSwatchBackground(colObj)) + '"></span>' +
              '<span>' + escHtml(colObj.name) + ' · ' + escHtml(item.size) + '</span>' +
            '</div>' +
            '<div class="bag-item__controls">' +
              (interactive
                ? '<div class="qty-box">' +
                    '<button type="button" class="qty-btn" data-qty-delta="-1" data-bag-idx="' + idx + '" aria-label="Decrease">−</button>' +
                    '<span class="qty-val">' + item.qty + '</span>' +
                    '<button type="button" class="qty-btn" data-qty-delta="1" data-bag-idx="' + idx + '" aria-label="Increase">+</button>' +
                  '</div>' +
                  '<button type="button" class="u-link-underline" style="font-size:10px; color:var(--muted);" data-bag-remove="' + idx + '">' + escHtml(x.remove) + '</button>'
                : '<span class="t-micro-sm" style="color:var(--muted);">Qty: ' + item.qty + '</span>') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function addToBag(skuId, size, colorName) {
    var sku = getSku(skuId);
    var szObj = sku.sizes.find(function (s) { return s.size === size; });
    if (szObj && szObj.status === 'out-of-stock') {
      selectSkuForPdp(sku.id, true);
      setTimeout(function () {
        var inp = document.getElementById('pdp-notify-email');
        if (inp) inp.focus();
      }, 60);
      return;
    }

    var chosenColor = colorName || state.cardSelectedColor[sku.id] || sku.colors[0].name;
    var existing = state.bag.find(function (b) {
      return b.skuId === sku.id && b.size === size && b.color === chosenColor;
    });
    if (existing) existing.qty += 1;
    else state.bag.push({ skuId: sku.id, size: size, color: chosenColor, qty: 1 });

    saveState();
    updateBagCounts();
    renderBagDrawer();
    if (state.view === 'cart') renderCartPage();
    if (state.view === 'checkout') renderCheckoutPage();

    if (window.innerWidth < 768) {
      navigateTo('cart');
    } else {
      openOverlay('drawer-bag');
    }
    showToast(t().pdp.addToBag + ': ' + sku.name);
  }

  function renderBagDrawer() {
    var c = t();
    var x = tx();
    var itemsEl = document.getElementById('bag-items-wrap');
    var footerEl = document.getElementById('bag-footer');
    if (!itemsEl || !footerEl) return;

    if (state.bag.length === 0) {
      itemsEl.innerHTML =
        '<div style="padding:36px 0; text-align:center;">' +
          '<p style="color:var(--muted); margin-bottom:20px;">' + escHtml(c.bag.empty) + '</p>' +
          '<button type="button" class="btn-outlined" data-nav="collection" data-filter-reset="true" data-close-overlay>' + escHtml(x.viewCollection) + '</button>' +
        '</div>';
      footerEl.innerHTML = '<p style="font-size:11px; color:var(--muted); text-align:center;">' + escHtml(c.bag.freeReturns) + '</p>';
      return;
    }

    itemsEl.innerHTML = buildBagItemsHtml(state.bag, true);
    var totals = computeTotals(state.bag, 0);

    footerEl.innerHTML =
      '<div class="bag-summary-row"><span>' + escHtml(c.bag.subtotal) + '</span><span>' + escHtml(DATA.formatAmount(totals.subtotalEur, state.currency)) + '</span></div>' +
      '<div class="bag-summary-row"><span>' + escHtml(c.bag.shippingLine) + '</span><span>' + escHtml(c.bag.shippingFreeLabel) + '</span></div>' +
      '<div class="bag-summary-row bag-summary-row--total"><span>' + escHtml(c.bag.total) + '</span><span>' + escHtml(DATA.formatAmount(totals.finalEur, state.currency)) + '</span></div>' +
      '<p style="font-size:10.5px; color:var(--muted); margin-bottom:12px;">' + escHtml(c.bag.freeReturns) + ' · <button type="button" class="u-link-underline" style="font-size:10px;" data-nav="shipping-returns" data-close-overlay>' + escHtml(c.bag.shippingPolicyLink) + '</button></p>' +
      '<div style="display:flex; flex-direction:column; gap:8px;">' +
        '<button type="button" class="btn-solid btn-full" id="drawer-checkout-btn">' + escHtml(c.bag.checkout) + '</button>' +
        '<button type="button" class="btn-outlined btn-full" id="drawer-full-bag-btn">' + escHtml(x.viewFullBag) + '</button>' +
      '</div>';

    var chk = document.getElementById('drawer-checkout-btn');
    if (chk) chk.addEventListener('click', function () {
      closeAllOverlays();
      navigateTo('checkout');
    });
    var fbBtn = document.getElementById('drawer-full-bag-btn');
    if (fbBtn) fbBtn.addEventListener('click', function () {
      closeAllOverlays();
      navigateTo('cart');
    });
  }

  // ------------------------------------------------------------------------
  // View 4: #cart Dedicated Screen
  // ------------------------------------------------------------------------
  function renderCartPage() {
    var c = t();
    var x = tx();
    var crumbs = document.getElementById('cart-breadcrumbs');
    if (crumbs) {
      crumbs.innerHTML =
        '<button type="button" data-nav="home">' + escHtml(x.home) + '</button>' +
        '<span class="breadcrumbs-sep">/</span>' +
        '<button type="button" data-nav="collection" data-filter-reset="true">' + escHtml(c.collectionName) + '</button>' +
        '<span class="breadcrumbs-sep">/</span>' +
        '<span>' + escHtml(c.bag.title) + '</span>';
    }
    setText('cart-page-eyebrow', c.collectionName.toUpperCase() + ' · ' + c.bag.title.toUpperCase());
    setText('cart-page-title', c.bag.title);
    setText('cart-continue-link', x.viewCollection);

    var wrap = document.getElementById('cart-page-content');
    if (!wrap) return;

    if (state.bag.length === 0) {
      var highlights = (DATA.editorial.showcaseIds || []).slice(0, 2).map(getSku);
      wrap.innerHTML =
        '<div class="arch-panel arch-panel--cream" style="margin-bottom:32px;">' +
          '<p style="margin-bottom:18px; font-size:14px;">' + escHtml(x.emptyBagPage) + '</p>' +
          '<button type="button" class="btn-solid" data-nav="collection" data-filter-reset="true">' + escHtml(x.viewCollection) + '</button>' +
        '</div>' +
        '<div class="curated-grid is-cols-2">' + highlights.map(function (s) { return renderProductCardHtml(s, 'pair'); }).join('') + '</div>';
      bindCardGalleryInteractions(wrap, 'model', 'pair');
      return;
    }

    var totals = computeTotals(state.bag, 0);
    wrap.innerHTML =
      '<div class="split-2col">' +
        '<div class="arch-panel">' + buildBagItemsHtml(state.bag, true) + '</div>' +
        '<aside class="arch-panel arch-panel--cream">' +
          '<p class="t-micro-sm" style="margin-bottom:14px;">' + escHtml(x.summaryTitle.toUpperCase()) + '</p>' +
          '<div class="bag-summary-row"><span>' + escHtml(c.bag.subtotal) + '</span><span>' + escHtml(DATA.formatAmount(totals.subtotalEur, state.currency)) + '</span></div>' +
          '<div class="bag-summary-row"><span>' + escHtml(c.bag.shippingLine) + '</span><span>' + escHtml(c.bag.shippingFreeLabel) + '</span></div>' +
          '<div class="bag-summary-row bag-summary-row--total"><span>' + escHtml(c.bag.total) + '</span><span>' + escHtml(DATA.formatAmount(totals.finalEur, state.currency)) + '</span></div>' +
          '<p style="font-size:11px; color:var(--muted); margin-bottom:16px;">' + escHtml(c.bag.freeReturns) + ' · <button type="button" class="u-link-underline" style="font-size:10px;" data-nav="shipping-returns">' + escHtml(c.bag.shippingPolicyLink) + '</button></p>' +
          '<button type="button" class="btn-solid btn-full" id="cart-page-checkout-btn">' + escHtml(c.bag.checkout) + '</button>' +
        '</aside>' +
      '</div>';

    var btn = document.getElementById('cart-page-checkout-btn');
    if (btn) btn.addEventListener('click', function () { navigateTo('checkout'); });
  }

  // ------------------------------------------------------------------------
  // View 5: #checkout (3 Architectural Steps + Pay / Simulate Error)
  // ------------------------------------------------------------------------
  function renderCheckoutPage() {
    var c = t();
    var x = tx();
    setText('chk-eyebrow', c.checkout.eyebrow);
    setText('chk-title', c.checkout.title);
    setText('chk-back-bag', c.checkout.backToBag);

    var mount = document.getElementById('checkout-body-mount');
    if (!mount) return;
    var effective = getEffectiveOrderItems();
    var shipEur = state.deliveryMethod === 'express' ? 24 : 0;
    var totals = computeTotals(effective.items, shipEur);

    var demoBanner = effective.isDemo
      ? '<div class="arch-panel arch-panel--cream" style="margin-bottom:20px; padding:12px 16px;">' + escHtml(x.demoBagBanner) + '</div>'
      : '';

    mount.innerHTML =
      demoBanner +
      '<div class="split-2col">' +
        '<div>' +
          '<div class="checkout-step">' +
            '<div class="checkout-step__head">' + escHtml(c.checkout.step1Title) + '</div>' +
            '<div class="form-grid-2">' +
              '<div class="form-field"><label>' + escHtml(c.checkout.nameLabel) + '</label><input id="b-chk-name" class="underline-input" type="text" value="Elena Petrova"></div>' +
              '<div class="form-field"><label>' + escHtml(c.checkout.emailLabel) + '</label><input id="b-chk-email" class="underline-input" type="email" value="elena@example.eu"></div>' +
            '</div>' +
            '<div class="form-grid-2">' +
              '<div class="form-field"><label>' + escHtml(c.checkout.countryLabel) + '</label><input id="b-chk-country" class="underline-input" type="text" value="' + escHtml(state.country) + '"></div>' +
              '<div class="form-field"><label>' + escHtml(c.checkout.cityLabel) + '</label><input id="b-chk-city" class="underline-input" type="text" value="Barcelona"></div>' +
            '</div>' +
            '<div class="form-field" style="margin-bottom:0;"><label>' + escHtml(c.checkout.addressLabel) + '</label><input id="b-chk-address" class="underline-input" type="text" value="Carrer de Mallorca 214"></div>' +
          '</div>' +
          '<div class="checkout-step">' +
            '<div class="checkout-step__head">' + escHtml(c.checkout.step2Title) + '</div>' +
            '<div class="radio-matrix">' +
              '<label class="radio-option' + (state.deliveryMethod === 'standard' ? ' is-selected' : '') + '">' +
                '<span class="radio-option__left"><input type="radio" name="b-delivery" value="standard"' + (state.deliveryMethod === 'standard' ? ' checked' : '') + '><span>' + escHtml(c.checkout.shippingStandard) + '</span></span>' +
                '<strong>' + escHtml(c.bag.shippingFreeLabel) + '</strong>' +
              '</label>' +
              '<label class="radio-option' + (state.deliveryMethod === 'express' ? ' is-selected' : '') + '">' +
                '<span class="radio-option__left"><input type="radio" name="b-delivery" value="express"' + (state.deliveryMethod === 'express' ? ' checked' : '') + '><span>' + escHtml(c.checkout.shippingExpress) + '</span></span>' +
                '<strong>' + escHtml(DATA.formatAmount(24, state.currency)) + '</strong>' +
              '</label>' +
            '</div>' +
          '</div>' +
          '<div class="checkout-step">' +
            '<div class="checkout-step__head">' + escHtml(c.checkout.step3Title) + '</div>' +
            '<div class="radio-matrix" style="margin-bottom:18px;">' +
              '<label class="radio-option' + (state.paymentMethod === 'card' ? ' is-selected' : '') + '">' +
                '<span class="radio-option__left"><input type="radio" name="b-payment" value="card"' + (state.paymentMethod === 'card' ? ' checked' : '') + '><span>' + escHtml(c.checkout.paymentMethodCard) + '</span></span>' +
              '</label>' +
              '<label class="radio-option' + (state.paymentMethod === 'klarna' ? ' is-selected' : '') + '">' +
                '<span class="radio-option__left"><input type="radio" name="b-payment" value="klarna"' + (state.paymentMethod === 'klarna' ? ' checked' : '') + '><span>' + escHtml(c.checkout.paymentMethodKlarna) + '</span></span>' +
              '</label>' +
            '</div>' +
            '<div class="form-grid-2">' +
              '<div class="form-field"><label>' + escHtml(x.cardNumber) + '</label><input class="underline-input" type="text" value="4242 •••• •••• 4242"></div>' +
              '<div class="form-grid-2"><div class="form-field"><label>' + escHtml(x.cardExpiry) + '</label><input class="underline-input" type="text" value="08/29"></div><div class="form-field"><label>' + escHtml(x.cardCvc) + '</label><input class="underline-input" type="text" value="842"></div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<aside class="arch-panel arch-panel--cream">' +
          '<p class="t-micro-sm" style="margin-bottom:12px;">' + escHtml(x.summaryTitle.toUpperCase()) + '</p>' +
          buildBagItemsHtml(effective.items, false) +
          '<div class="bag-summary-row" style="margin-top:14px;"><span>' + escHtml(c.bag.subtotal) + '</span><span>' + escHtml(DATA.formatAmount(totals.subtotalEur, state.currency)) + '</span></div>' +
          '<div class="bag-summary-row"><span>' + escHtml(c.bag.shippingLine) + '</span><span>' + (shipEur === 0 ? escHtml(c.bag.shippingFreeLabel) : escHtml(DATA.formatAmount(shipEur, state.currency))) + '</span></div>' +
          '<div class="bag-summary-row bag-summary-row--total"><span>' + escHtml(c.bag.total) + '</span><span>' + escHtml(DATA.formatAmount(totals.finalEur, state.currency)) + '</span></div>' +
          '<p style="font-size:11px; color:var(--muted); margin-bottom:16px;">' + escHtml(c.bag.freeReturns) + ' · <button type="button" class="u-link-underline" style="font-size:10px;" data-nav="shipping-returns">' + escHtml(c.bag.shippingPolicyLink) + '</button></p>' +
          '<div style="display:flex; flex-direction:column; gap:10px;">' +
            '<button type="button" id="b-chk-pay-btn" class="btn-solid btn-full">' + escHtml(c.checkout.payNow) + ' · ' + escHtml(DATA.formatAmount(totals.finalEur, state.currency)) + '</button>' +
            '<button type="button" id="b-chk-fail-btn" class="btn-outlined btn-full">' + escHtml(c.checkout.simulateFail) + '</button>' +
          '</div>' +
        '</aside>' +
      '</div>';

    mount.querySelectorAll('input[name="b-delivery"]').forEach(function (r) {
      r.addEventListener('change', function () {
        state.deliveryMethod = this.value;
        saveState();
        renderCheckoutPage();
      });
    });
    mount.querySelectorAll('input[name="b-payment"]').forEach(function (r) {
      r.addEventListener('change', function () {
        state.paymentMethod = this.value;
        saveState();
        renderCheckoutPage();
      });
    });

    document.getElementById('b-chk-pay-btn').addEventListener('click', function () {
      var emailEl = document.getElementById('b-chk-email');
      state.lastOrder = {
        orderId: x.orderNumberCode,
        email: emailEl ? emailEl.value : 'elena@example.eu',
        items: effective.items,
        totals: totals
      };
      if (!effective.isDemo) state.bag = [];
      saveState();
      updateBagCounts();
      renderBagDrawer();
      navigateTo('order-confirmed');
    });

    document.getElementById('b-chk-fail-btn').addEventListener('click', function () {
      navigateTo('payment-failed');
    });
  }

  // ------------------------------------------------------------------------
  // View 6: #payment-failed
  // ------------------------------------------------------------------------
  function renderPaymentFailedPage() {
    var c = t();
    var x = tx();
    var mount = document.getElementById('payment-failed-mount');
    if (!mount) return;
    var effective = getEffectiveOrderItems();

    mount.innerHTML =
      '<div class="alert-banner-terracotta">' + escHtml(c.paymentFailed.eyebrow) + '</div>' +
      '<div class="arch-panel arch-panel--terracotta">' +
        '<h1 class="page-title" style="margin-bottom:12px;">' + escHtml(c.paymentFailed.title) + '</h1>' +
        '<p style="font-size:14px; line-height:1.6; margin-bottom:16px;">' + escHtml(c.paymentFailed.message) + '</p>' +
        '<div class="arch-panel" style="padding:12px 16px; margin-bottom:22px; font-size:12px;">' + escHtml(c.paymentFailed.reasonLabel) + '</div>' +
        '<p class="t-micro-sm" style="margin-bottom:8px;">' + escHtml(x.preservedTitle.toUpperCase()) + ' (' + effective.items.length + ')</p>' +
        '<div class="arch-panel" style="padding:0 16px; margin-bottom:24px;">' + buildBagItemsHtml(effective.items, false) + '</div>' +
        '<div style="display:flex; gap:12px; flex-wrap:wrap;">' +
          '<button type="button" class="btn-terracotta" id="b-pf-retry">' + escHtml(c.paymentFailed.retryBtn) + '</button>' +
          '<button type="button" class="btn-outlined" id="b-pf-bag">' + escHtml(c.paymentFailed.backBagBtn) + '</button>' +
        '</div>' +
      '</div>';

    document.getElementById('b-pf-retry').addEventListener('click', function () { navigateTo('checkout'); });
    document.getElementById('b-pf-bag').addEventListener('click', function () { navigateTo('cart'); });
  }

  // ------------------------------------------------------------------------
  // View 7: #order-confirmed (#TUL-2027-0148)
  // ------------------------------------------------------------------------
  function renderOrderConfirmedPage() {
    var c = t();
    var x = tx();
    var mount = document.getElementById('order-confirmed-mount');
    if (!mount) return;
    var order = state.lastOrder;
    if (!order) {
      var effective = getEffectiveOrderItems();
      order = {
        orderId: x.orderNumberCode,
        email: 'elena@example.eu',
        items: effective.items,
        totals: computeTotals(effective.items, 0)
      };
    }

    mount.innerHTML =
      '<div class="arch-panel">' +
        '<p class="t-micro-sm" style="color:var(--tll-deep-clay); margin-bottom:8px;">' + escHtml(c.orderConfirmed.eyebrow) + '</p>' +
        '<h1 class="page-title" style="margin-bottom:10px;">' + escHtml(c.orderConfirmed.title) + '</h1>' +
        '<p style="font-size:14px; color:var(--muted); margin-bottom:22px;">' + escHtml(c.orderConfirmed.subtitle) + ' <strong style="color:var(--tll-ink);">' + escHtml(order.email) + '</strong></p>' +
        '<div class="order-ref-box">' +
          '<div><span class="t-micro-sm" style="color:var(--muted); display:block;">' + escHtml(c.orderConfirmed.orderNumberLabel) + '</span><span class="order-ref-code">' + escHtml(order.orderId) + '</span></div>' +
          '<div><span class="t-micro-sm" style="color:var(--muted); display:block;">' + escHtml(c.bag.total) + '</span><strong style="font-size:18px;">' + escHtml(DATA.formatAmount(order.totals.finalEur, state.currency)) + '</strong></div>' +
        '</div>' +
        '<div class="arch-panel" style="padding:0 16px; margin-bottom:22px;">' + buildBagItemsHtml(order.items, false) + '</div>' +
        '<div style="margin-bottom:24px;">' +
          '<p class="t-micro-sm" style="margin-bottom:6px;">' + escHtml(c.orderConfirmed.nextStepTitle) + '</p>' +
          '<p style="font-size:13px; color:var(--muted); line-height:1.55;">' + escHtml(c.orderConfirmed.nextStepBody) + '</p>' +
        '</div>' +
        '<button type="button" class="btn-solid" id="b-oc-return">' + escHtml(c.orderConfirmed.returnCollection) + '</button>' +
      '</div>';

    document.getElementById('b-oc-return').addEventListener('click', function () { navigateTo('catalog', { resetFilters: true }); });
  }

  // ------------------------------------------------------------------------
  // View 8: #about (4-Color Lockup on Warm Cream + Dusty Slate Craft Grid)
  // ------------------------------------------------------------------------
  function renderAboutPage() {
    var c = t();
    var x = tx();
    setText('about-eyebrow', c.about.eyebrow);
    setText('about-title', c.about.title);
    setText('about-story-lead', c.about.storyLead);
    setText('about-story-body', c.about.storyBody);
    setImg('about-story-img', DATA.editorial.aboutBirdEmbroidery || DATA.editorial.aboutDoorway || DATA.editorial.craftAtelier);

    setText('about-craft-eyebrow', c.about.craftEyebrow);
    setText('about-craft-title', c.about.craftTitle);
    setText('about-cta-title', c.about.ctaTitle);
    setText('about-cta-btn', x.viewCollection);

    var imgs = [
      DATA.photo('macro-linen-embroidery.jpg'),
      DATA.photo('macro-sandwashed-silk.jpg'),
      DATA.editorial.campaignSofa || DATA.photo('look-studio-ecru.jpg')
    ];
    var grid = document.getElementById('about-craft-grid');
    if (grid) {
      grid.innerHTML = (c.about.craftCards || []).map(function (card, idx) {
        return (
          '<article class="about-craft-card">' +
            '<img src="' + escHtml(imgs[idx] || imgs[0]) + '" alt="' + escHtml(card.title) + '" class="about-craft-card__img">' +
            '<div class="about-craft-card__body">' +
              '<h3 class="t-h2" style="font-size:20px; margin-bottom:8px;">' + escHtml(card.title) + '</h3>' +
              '<p style="font-size:12.5px; color:var(--muted); line-height:1.55;">' + escHtml(card.body) + '</p>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }
  }

  // ------------------------------------------------------------------------
  // View 9: #shipping-returns
  // ------------------------------------------------------------------------
  function renderShippingPage() {
    var c = t();
    var x = tx();
    var mount = document.getElementById('shipping-page-mount');
    if (!mount) return;
    var rows = (c.shippingPage.deliveryRows || []).map(function (r) {
      return '<tr><td><strong>' + escHtml(r.region) + '</strong></td><td>' + escHtml(r.standard) + '</td><td>' + escHtml(r.express) + '</td></tr>';
    }).join('');

    mount.innerHTML =
      '<nav class="breadcrumbs-bar"><button type="button" data-nav="home">' + escHtml(x.home) + '</button><span class="breadcrumbs-sep">/</span><span>' + escHtml(c.nav.shipping) + '</span></nav>' +
      '<div class="page-head"><div><p class="t-micro-sm page-eyebrow">' + escHtml(c.shippingPage.eyebrow) + '</p><h1 class="page-title">' + escHtml(c.shippingPage.title) + '</h1></div></div>' +
      '<div class="shipping-table-wrap">' +
        '<table class="arch-table"><thead><tr><th>' + escHtml(x.thRegion) + '</th><th>' + escHtml(x.thStandard) + '</th><th>' + escHtml(x.thExpress) + '</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '</div>' +
      '<div class="arch-panel arch-panel--cream">' +
        '<h2 class="t-h2" style="margin-bottom:10px;">' + escHtml(c.shippingPage.returnsTitle) + '</h2>' +
        '<p style="font-size:13.5px; color:var(--muted); line-height:1.65; margin-bottom:20px;">' + escHtml(c.shippingPage.returnsBody) + '</p>' +
        '<div style="display:flex; gap:12px; flex-wrap:wrap;">' +
          '<button type="button" class="btn-solid" data-nav="collection" data-filter-reset="true">' + escHtml(x.viewCollection) + '</button>' +
          '<button type="button" class="btn-outlined" data-nav="contact">' + escHtml(c.nav.contact) + '</button>' +
        '</div>' +
      '</div>';
  }

  // ------------------------------------------------------------------------
  // View 10: #contact
  // ------------------------------------------------------------------------
  function renderContactPage() {
    var c = t();
    var x = tx();
    var mount = document.getElementById('contact-page-mount');
    if (!mount) return;

    var chanHtml = (c.contactPage.channels || []).map(function (ch) {
      return '<div class="contact-channel-row"><span class="t-micro-sm" style="color:var(--muted);">' + escHtml(ch.label) + '</span><strong style="font-size:14px;">' + escHtml(ch.value) + '</strong></div>';
    }).join('');

    var topicOpts = x.contactTopics.map(function (tp) {
      return '<option value="' + escHtml(tp) + '">' + escHtml(tp) + '</option>';
    }).join('');

    mount.innerHTML =
      '<nav class="breadcrumbs-bar"><button type="button" data-nav="home">' + escHtml(x.home) + '</button><span class="breadcrumbs-sep">/</span><span>' + escHtml(c.nav.contact) + '</span></nav>' +
      '<div class="page-head"><div><p class="t-micro-sm page-eyebrow">' + escHtml(c.contactPage.eyebrow) + '</p><h1 class="page-title">' + escHtml(c.contactPage.title) + '</h1><p class="page-intro">' + escHtml(c.contactPage.intro) + '</p></div></div>' +
      '<div class="split-2col">' +
        '<div class="arch-panel arch-panel--cream">' +
          '<div class="contact-channels">' + chanHtml + '</div>' +
          '<button type="button" class="u-link-underline" data-nav="shipping-returns">' + escHtml(c.contactPage.shippingShortcut) + '</button>' +
        '</div>' +
        '<form class="arch-panel" id="b-contact-form" novalidate>' +
          '<div class="form-grid-2">' +
            '<div class="form-field"><label>' + escHtml(c.contactPage.formName) + '</label><input id="b-cnt-name" class="underline-input" type="text" required></div>' +
            '<div class="form-field"><label>' + escHtml(c.contactPage.formEmail) + '</label><input id="b-cnt-email" class="underline-input" type="email" required></div>' +
          '</div>' +
          '<div class="form-field"><label>' + escHtml(c.contactPage.formTopic) + '</label><select id="b-cnt-topic" class="underline-select">' + topicOpts + '</select></div>' +
          '<div class="form-field"><label>' + escHtml(c.contactPage.formMessage) + '</label><textarea id="b-cnt-msg" class="underline-textarea" required></textarea></div>' +
          '<button type="submit" class="btn-solid">' + escHtml(c.contactPage.formSubmit) + '</button>' +
          '<p class="form-feedback" id="b-cnt-feedback" hidden></p>' +
        '</form>' +
      '</div>';

    document.getElementById('b-contact-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var nm = (document.getElementById('b-cnt-name').value || '').trim();
      var em = (document.getElementById('b-cnt-email').value || '').trim();
      var ms = (document.getElementById('b-cnt-msg').value || '').trim();
      var fb = document.getElementById('b-cnt-feedback');
      fb.hidden = false;
      if (!nm || em.indexOf('@') === -1 || em.indexOf('.') === -1 || !ms) {
        fb.className = 'form-feedback is-error';
        fb.textContent = x.contactInvalid;
        return;
      }
      fb.className = 'form-feedback';
      fb.textContent = c.contactPage.formSuccess;
      showToast(c.contactPage.formSuccess);
    });
  }

  // ------------------------------------------------------------------------
  // View 11: #legal (4 Tabbed Documents)
  // ------------------------------------------------------------------------
  function renderLegalPage() {
    var c = t();
    var x = tx();
    var mount = document.getElementById('legal-page-mount');
    if (!mount) return;
    var tabs = c.legalPage.tabs || [];
    var active = tabs.find(function (tb) { return tb.id === state.activeLegalTab; }) || tabs[0];
    if (!active) return;
    state.activeLegalTab = active.id;

    var tabBar =
      '<div class="legal-tabs-bar" role="tablist">' +
        tabs.map(function (tb) {
          return '<button type="button" class="legal-tab-btn' + (tb.id === state.activeLegalTab ? ' is-active' : '') + '" data-b-legal="' + escHtml(tb.id) + '">' + escHtml(tb.label) + '</button>';
        }).join('') +
      '</div>';

    var bodyText = active.id === 'terms' ? x.legalTermsBody : active.body;

    mount.innerHTML =
      '<nav class="breadcrumbs-bar"><button type="button" data-nav="home">' + escHtml(x.home) + '</button><span class="breadcrumbs-sep">/</span><span>' + escHtml(c.legalPage.title) + '</span></nav>' +
      '<div class="page-head"><div><p class="t-micro-sm page-eyebrow">' + escHtml(c.legalPage.eyebrow) + '</p><h1 class="page-title">' + escHtml(c.legalPage.title) + '</h1></div></div>' +
      tabBar +
      '<article class="arch-panel arch-panel--cream">' +
        '<h2 class="t-h2" style="margin-bottom:14px;">' + escHtml(active.heading) + '</h2>' +
        '<p style="font-size:14px; line-height:1.75; color:var(--tll-ink);">' + escHtml(bodyText) + '</p>' +
      '</article>';

    mount.querySelectorAll('[data-b-legal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeLegalTab = this.getAttribute('data-b-legal');
        saveState();
        renderLegalPage();
      });
    });
  }

  // ------------------------------------------------------------------------
  // Wishlist, Search, Currency, Macro Zoom Lightbox & Overlays
  // ------------------------------------------------------------------------
  function toggleWishlist(skuId) {
    var idx = state.wishlist.indexOf(skuId);
    if (idx === -1) state.wishlist.push(skuId);
    else state.wishlist.splice(idx, 1);
    saveState();
    updateWishlistCounts();
    renderWishlist();
    if (state.view === 'home') renderHome();
    if (state.view === 'catalog') renderCatalog();
    if (state.view === 'pdp') renderPdp();
  }

  function renderWishlist() {
    var wrap = document.getElementById('wishlist-items-wrap');
    if (!wrap) return;
    if (state.wishlist.length === 0) {
      wrap.innerHTML = '<p style="color:var(--muted); padding:28px 0;">' + escHtml(tx().emptyWishlist) + '</p>';
      return;
    }
    wrap.innerHTML = state.wishlist.map(function (id) {
      var sku = getSku(id);
      var defSize = getFirstAvailableSize(sku);
      return (
        '<div class="bag-item">' +
          '<img src="' + escHtml(sku.image) + '" alt="' + escHtml(sku.name) + '" class="bag-item__img">' +
          '<div>' +
            '<div class="bag-item__top"><button type="button" data-open-pdp="' + escHtml(sku.id) + '" data-close-overlay><strong>' + escHtml(sku.name) + '</strong></button><span>' + escHtml(formatSkuPrice(sku)) + '</span></div>' +
            '<div class="bag-item__meta">' + escHtml(sku.colorway) + ' · ' + escHtml(sku.tier) + '</div>' +
            '<div class="bag-item__controls">' +
              '<button type="button" class="u-link-underline" data-wish-to-bag="' + escHtml(sku.id) + '" data-wish-size="' + escHtml(defSize) + '">' + escHtml(tx().moveToBag) + '</button>' +
              '<button type="button" class="u-link-underline" style="color:var(--muted);" data-toggle-wish="' + escHtml(sku.id) + '">' + escHtml(tx().remove) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderSearchResults(query) {
    var tagsEl = document.getElementById('search-quick-tags');
    if (tagsEl) {
      tagsEl.innerHTML = ['Linen', 'Silk', 'Cupro', 'Dress', 'Kaftan', 'Signature'].map(function (tag) {
        return '<button type="button" class="filter-pill" data-search-tag="' + tag + '">' + tag + '</button>';
      }).join('');
    }
    var wrap = document.getElementById('search-results-wrap');
    if (!wrap) return;
    var q = String(query || '').trim().toLowerCase();
    var matches = DATA.skus.filter(function (s) {
      if (!q) return true;
      return (s.name + ' ' + s.category + ' ' + s.colorway + ' ' + s.fabricComposition).toLowerCase().indexOf(q) !== -1;
    });
    wrap.innerHTML = matches.map(function (sku) {
      return (
        '<button type="button" class="search-result-row" data-open-pdp="' + escHtml(sku.id) + '" data-close-overlay>' +
          '<img src="' + escHtml(sku.image) + '" alt="' + escHtml(sku.name) + '">' +
          '<div><div style="font-size:13px; margin-bottom:2px;">' + escHtml(sku.name) + '</div><div style="font-size:11px; color:var(--muted);">' + escHtml(sku.colorway) + ' · ' + escHtml(sku.fabricWeight) + '</div></div>' +
          '<span style="font-size:12px;">' + escHtml(formatSkuPrice(sku)) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function renderCountryOptions() {
    var c = t();
    setText('country-modal-title', c.countryModal.title);
    setText('country-modal-sub', c.countryModal.subtitle);
    setText('country-modal-apply', c.countryModal.apply);

    var grid = document.getElementById('country-option-grid');
    if (grid) {
      grid.innerHTML = ['EUR', 'GBP', 'USD'].map(function (code) {
        var cur = DATA.currencies[code];
        return '<button type="button" class="country-option' + (state.currency === code ? ' is-selected' : '') + '" data-set-currency="' + code + '"><div class="t-micro-sm">' + cur.regionLabel + '</div><div style="font-size:15px; margin-top:4px;">' + cur.code + ' ' + cur.symbol + '</div></button>';
      }).join('');
    }

    var optsHtml = DATA.countries.map(function (cObj) {
      return '<option value="' + escHtml(cObj.name) + '"' + (cObj.name === state.country ? ' selected' : '') + '>' + escHtml(cObj.name) + ' (' + cObj.currency + ')</option>';
    }).join('');
    ['footer-country', 'flyout-country', 'country-modal-select'].forEach(function (id) {
      var sel = document.getElementById(id);
      if (sel) sel.innerHTML = optsHtml;
    });
  }

  var zoomState = { frameIdx: 0, level: 1, frames: [] };
  function openZoomLightbox(skuId, frameIdx) {
    var sku = getSku(skuId || state.activeSkuId);
    var activeColor = (sku.id === state.activeSkuId ? state.selectedColor : state.cardSelectedColor[sku.id]) || sku.colors[0].name;
    var gallery = DATA.getCardGalleryForColor(sku, activeColor);
    zoomState.frames = gallery.map(function (g, idx) {
      var num = idx + 1;
      var prefix = (num < 10 ? '0' : '') + num;
      return { src: g.src, type: g.type, label: prefix + ' ' + g.label };
    });
    var targetIdx = 0;
    if (frameIdx === 'macro') {
      targetIdx = -1;
      for (var fi = 0; fi < gallery.length; fi++) {
        if (gallery[fi].type === 'fabric') {
          targetIdx = fi;
          break;
        }
      }
      if (targetIdx === -1) targetIdx = Math.max(0, gallery.length - 1);
    } else if (typeof frameIdx === 'number' && frameIdx >= 0 && frameIdx < gallery.length) {
      targetIdx = frameIdx;
    }
    zoomState.frameIdx = targetIdx;
    var chosen = zoomState.frames[targetIdx];
    zoomState.level = chosen && chosen.type === 'fabric' ? 2 : 1;
    renderZoomLightbox(sku);
    openOverlay('modal-zoom');
  }

  function renderZoomLightbox(sku) {
    sku = sku || getSku(state.activeSkuId);
    var fr = zoomState.frames[zoomState.frameIdx] || zoomState.frames[0];
    setText('zoom-title', sku.name.toUpperCase());
    setText('zoom-subtitle', sku.fabricComposition);

    var imgEl = document.getElementById('zoom-img');
    var loupe = document.getElementById('zoom-loupe');
    if (imgEl && fr) {
      imgEl.src = fr.src;
      imgEl.style.transform = 'scale(' + zoomState.level + ')';
    }
    if (loupe && fr) loupe.style.backgroundImage = 'url("' + fr.src + '")';

    document.querySelectorAll('.zoom-level-btn').forEach(function (b) {
      b.classList.toggle('is-active', Number(b.getAttribute('data-zoom')) === zoomState.level);
    });

    var sw = document.getElementById('zoom-frame-switcher');
    if (sw) {
      sw.innerHTML = zoomState.frames.map(function (f, idx) {
        return '<button type="button" class="filter-pill' + (idx === zoomState.frameIdx ? ' is-active' : '') + '" data-zoom-frame="' + idx + '">' + escHtml(f.label) + '</button>';
      }).join('');
    }
  }

  function openOverlay(id) {
    closeAllOverlays(true);
    var backdrop = document.getElementById('overlay-backdrop');
    var target = document.getElementById(id);
    if (!target) return;
    if (id !== 'modal-zoom' && backdrop) backdrop.hidden = false;
    target.hidden = false;
    requestAnimationFrame(function () {
      if (target.classList.contains('drawer')) target.classList.add('is-open');
    });
    if (id === 'drawer-search') renderSearchResults('');
    document.body.style.overflow = 'hidden';
  }

  function closeAllOverlays(keepLock) {
    var backdrop = document.getElementById('overlay-backdrop');
    if (backdrop) backdrop.hidden = true;
    document.querySelectorAll('.drawer, .center-modal, .flyout-newsletter, .zoom-lightbox').forEach(function (el) {
      el.classList.remove('is-open');
      el.hidden = true;
    });
    closePdpDropdowns();
    closeLocalePopover();
    if (!keepLock) document.body.style.overflow = '';
  }

  function closeLocalePopover() {
    var lm = document.getElementById('desktop-locale-menu');
    var lt = document.getElementById('desktop-locale-trigger');
    if (lm) lm.hidden = true;
    if (lt) lt.setAttribute('aria-expanded', 'false');
  }

  function closePdpDropdowns() {
    var sm = document.getElementById('pdp-size-menu');
    var cm = document.getElementById('pdp-color-menu');
    if (sm) sm.hidden = true;
    if (cm) cm.hidden = true;
  }

  function showToast(msg, actionLabel, onAction) {
    var banner = document.getElementById('toast-banner');
    var msgEl = document.getElementById('toast-message');
    var actEl = document.getElementById('toast-action-btn');
    if (!banner || !msgEl) return;
    msgEl.textContent = msg;
    if (actEl) {
      if (actionLabel && typeof onAction === 'function') {
        actEl.hidden = false;
        actEl.textContent = actionLabel;
        actEl.onclick = onAction;
      } else {
        actEl.hidden = true;
      }
    }
    banner.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { banner.hidden = true; }, 3000);
  }

  // ------------------------------------------------------------------------
  // Event Bindings
  // ------------------------------------------------------------------------
  function bindNewsletterForm(formId, emailId, countryId, consentId, feedbackId) {
    var form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var em = (document.getElementById(emailId).value || '').trim();
      var con = document.getElementById(consentId);
      var fb = document.getElementById(feedbackId);
      fb.hidden = false;
      if (em.indexOf('@') === -1 || em.indexOf('.') === -1) {
        fb.className = 'form-feedback is-error';
        fb.textContent = tx().invalidEmail;
        return;
      }
      if (!con.checked) {
        fb.className = 'form-feedback is-error';
        fb.textContent = tx().consentRequired;
        return;
      }
      fb.className = 'form-feedback';
      fb.textContent = t().newsletter.success;
      showToast(t().newsletter.success);
    });
  }

  function bindGlobalEvents() {
    document.addEventListener('click', function (e) {
      var target = e.target;

      // Legal tab link shortcut
      var legalAttr = target.closest('[data-legal-tab]');
      if (legalAttr) {
        e.preventDefault();
        closeAllOverlays();
        navigateTo('legal', { legalTab: legalAttr.getAttribute('data-legal-tab') });
        return;
      }

      // Close overlays
      if (target.closest('[data-close-overlay]')) {
        closeAllOverlays();
      }

      // Global [data-nav] router
      var navBtn = target.closest('[data-nav]');
      if (navBtn) {
        e.preventDefault();
        var dest = navBtn.getAttribute('data-nav');
        var opts = {
          resetFilters: navBtn.getAttribute('data-filter-reset') === 'true',
          tier: navBtn.getAttribute('data-tier') || undefined,
          category: navBtn.getAttribute('data-category') || undefined
        };
        navigateTo(dest, opts);
        return;
      }

      // Open PDP
      var pdpTrigger = target.closest('[data-open-pdp]');
      if (pdpTrigger) {
        e.preventDefault();
        selectSkuForPdp(pdpTrigger.getAttribute('data-open-pdp'), true);
        return;
      }

      // Open modals/drawers via data-action
      var actEl = target.closest('[data-action]');
      if (actEl) {
        var act = actEl.getAttribute('data-action');
        if (act === 'open-bag') {
          if (window.innerWidth < 768) {
            navigateTo('cart');
          } else {
            renderBagDrawer();
            openOverlay('drawer-bag');
          }
          return;
        }
        if (act === 'open-search') { openOverlay('drawer-search'); return; }
        if (act === 'open-wishlist') { renderWishlist(); openOverlay('drawer-wishlist'); return; }
        if (act === 'open-country') { renderCountryOptions(); openOverlay('modal-country'); return; }
        if (act === 'open-account') { openOverlay('modal-account'); return; }
        if (act === 'open-newsletter') { openOverlay('modal-newsletter'); return; }
        if (act === 'open-size-guide') { openOverlay('modal-size-guide'); return; }
      }

      // Catalog Column Toggle (3-COL / 4-COL)
      var colBtn = target.closest('.col-toggle__btn');
      if (colBtn) {
        state.catalogCols = Number(colBtn.getAttribute('data-cols')) === 4 ? 4 : 3;
        saveState();
        renderCatalog();
        return;
      }

      // Product Card swatches, wishlist, quick-add
      var cardSwatch = target.closest('[data-card-swatch]');
      if (cardSwatch) {
        e.stopPropagation();
        var sId = cardSwatch.getAttribute('data-card-swatch');
        state.cardSelectedColor[sId] = cardSwatch.getAttribute('data-color-name');
        saveState();
        if (state.view === 'home') renderHome();
        else if (state.view === 'catalog') renderCatalog();
        else if (state.view === 'pdp') renderPdp();
        return;
      }

      var wishToggle = target.closest('[data-toggle-wish]');
      if (wishToggle) {
        e.stopPropagation();
        toggleWishlist(wishToggle.getAttribute('data-toggle-wish'));
        return;
      }

      var quickBtn = target.closest('[data-quickadd-sku]');
      if (quickBtn) {
        e.stopPropagation();
        addToBag(quickBtn.getAttribute('data-quickadd-sku'), quickBtn.getAttribute('data-quickadd-size'));
        return;
      }

      var wishBagBtn = target.closest('[data-wish-to-bag]');
      if (wishBagBtn) {
        addToBag(wishBagBtn.getAttribute('data-wish-to-bag'), wishBagBtn.getAttribute('data-wish-size') || 'S');
        return;
      }

      // Category Bar & Filter Drawer controls
      var fCat = target.closest('[data-filter-cat]');
      if (fCat) { state.filters.category = fCat.getAttribute('data-filter-cat'); saveState(); renderCatalog(); return; }
      var fTier = target.closest('[data-filter-tier]');
      if (fTier) { state.filters.tier = fTier.getAttribute('data-filter-tier'); saveState(); renderCatalog(); return; }
      var fCol = target.closest('[data-filter-color]');
      if (fCol) { state.filters.color = fCol.getAttribute('data-filter-color'); saveState(); renderCatalog(); return; }
      var clrBtn = target.closest('[data-clear-filter]');
      if (clrBtn) { state.filters[clrBtn.getAttribute('data-clear-filter')] = 'all'; saveState(); renderCatalog(); return; }

      // Bag qty +/- & remove (works inside drawer & dedicated #cart view)
      var qDelta = target.closest('[data-qty-delta]');
      if (qDelta) {
        var idx = Number(qDelta.getAttribute('data-bag-idx'));
        var d = Number(qDelta.getAttribute('data-qty-delta'));
        if (state.bag[idx]) {
          state.bag[idx].qty += d;
          if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
          saveState();
          updateBagCounts();
          renderBagDrawer();
          if (state.view === 'cart') renderCartPage();
        }
        return;
      }
      var bRem = target.closest('[data-bag-remove]');
      if (bRem) {
        state.bag.splice(Number(bRem.getAttribute('data-bag-remove')), 1);
        saveState();
        updateBagCounts();
        renderBagDrawer();
        if (state.view === 'cart') renderCartPage();
        return;
      }

      // PDP controls
      var thumbBtn = target.closest('[data-pdp-thumb]');
      if (thumbBtn) {
        var fIdx = Number(thumbBtn.getAttribute('data-pdp-thumb'));
        document.querySelectorAll('.pdp-thumb-btn').forEach(function (b, i) { b.classList.toggle('is-active', i === fIdx); });
        var targetFrame = document.querySelector('.pdp-frame[data-frame-idx="' + fIdx + '"]');
        if (targetFrame) targetFrame.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      var dotBtn = target.closest('[data-pdp-dot]');
      if (dotBtn) {
        var sIdx = Number(dotBtn.getAttribute('data-pdp-dot'));
        var stack = document.getElementById('pdp-stack');
        if (stack) stack.scrollTo({ left: sIdx * stack.clientWidth, behavior: 'smooth' });
        return;
      }

      var openZoomBtn = target.closest('[data-open-zoom]');
      if (openZoomBtn) {
        openZoomLightbox(state.activeSkuId, Number(openZoomBtn.getAttribute('data-open-zoom')));
        return;
      }

      var selSize = target.closest('[data-select-size]');
      if (selSize) {
        state.selectedSize = selSize.getAttribute('data-select-size');
        closePdpDropdowns();
        saveState();
        renderPdp();
        return;
      }

      var selColor = target.closest('[data-select-color]');
      if (selColor) {
        state.selectedColor = selColor.getAttribute('data-select-color');
        closePdpDropdowns();
        saveState();
        renderPdp();
        return;
      }

      var tabBtn = target.closest('.pdp-tab-btn');
      if (tabBtn) {
        state.pdpTab = tabBtn.getAttribute('data-tab');
        saveState();
        renderPdpInfoTabsAndAccordions(getSku(state.activeSkuId));
        return;
      }

      var accBtn = target.closest('.pdp-accordion-trigger');
      if (accBtn) {
        var k = accBtn.getAttribute('data-acc-key');
        state.pdpMobileAcc = state.pdpMobileAcc === k ? '' : k;
        saveState();
        renderPdpInfoTabsAndAccordions(getSku(state.activeSkuId));
        return;
      }

      // Language switcher
      var langBtn = target.closest('.lang-btn');
      if (langBtn) {
        state.lang = langBtn.getAttribute('data-lang');
        closeLocalePopover();
        saveState();
        renderAll();
        return;
      }

      // Currency & zoom switcher
      var curOpt = target.closest('[data-set-currency]');
      if (curOpt) {
        state.currency = curOpt.getAttribute('data-set-currency');
        saveState();
        renderAll();
        return;
      }

      var zLvl = target.closest('[data-zoom]');
      if (zLvl) {
        zoomState.level = Number(zLvl.getAttribute('data-zoom')) || 1;
        renderZoomLightbox();
        return;
      }

      var zFr = target.closest('[data-zoom-frame]');
      if (zFr) {
        zoomState.frameIdx = Number(zFr.getAttribute('data-zoom-frame')) || 0;
        renderZoomLightbox();
        return;
      }

      var sTag = target.closest('[data-search-tag]');
      if (sTag) {
        var inp = document.getElementById('search-query-input');
        if (inp) {
          inp.value = sTag.getAttribute('data-search-tag');
          renderSearchResults(inp.value);
        }
        return;
      }

      if (!target.closest('.pdp-dropdown-cell')) closePdpDropdowns();
      if (!target.closest('#desktop-locale-wrap')) closeLocalePopover();
    });

    onClick('desktop-locale-trigger', function (e) {
      e.stopPropagation();
      var menu = document.getElementById('desktop-locale-menu');
      var trig = document.getElementById('desktop-locale-trigger');
      if (!menu) return;
      var willOpen = menu.hidden;
      closePdpDropdowns();
      menu.hidden = !willOpen;
      if (trig) trig.setAttribute('aria-expanded', String(willOpen));
    });

    onClick('announcement-close', function () {
      state.announcementDismissed = true;
      saveState();
      updateChromeState();
    });

    onClick('mobile-menu-trigger', function () { openOverlay('drawer-mobile-nav'); });
    onClick('overlay-backdrop', function () { closeAllOverlays(); });
    onClick('catalog-mode-toggle', function () {
      state.catalogViewMode = state.catalogViewMode === 'model' ? 'product' : 'model';
      saveState();
      renderCatalog();
    });

    onClick('catalog-filter-toggle', function () {
      state.filterOpen = !state.filterOpen;
      renderCatalog();
    });
    onClick('filter-clear-btn', clearAllFilters);
    onClick('chk-back-bag', function () { navigateTo('cart'); });

    onClick('pdp-size-trigger', function (e) {
      e.stopPropagation();
      var menu = document.getElementById('pdp-size-menu');
      var other = document.getElementById('pdp-color-menu');
      if (other) other.hidden = true;
      if (menu) menu.hidden = !menu.hidden;
    });

    onClick('pdp-color-trigger', function (e) {
      e.stopPropagation();
      var menu = document.getElementById('pdp-color-menu');
      var other = document.getElementById('pdp-size-menu');
      if (other) other.hidden = true;
      if (menu) menu.hidden = !menu.hidden;
    });

    onClick('pdp-add-btn', function () {
      addToBag(state.activeSkuId, state.selectedSize, state.selectedColor);
    });
    onClick('mobile-sticky-add', function () {
      addToBag(state.activeSkuId, state.selectedSize, state.selectedColor);
    });
    onClick('pdp-wish-btn', function () { toggleWishlist(state.activeSkuId); });
    onClick('pdp-macro-btn', function () { openZoomLightbox(state.activeSkuId, 'macro'); });
    onClick('pdp-mobile-zoom-btn', function () { openZoomLightbox(state.activeSkuId, 'macro'); });

    var mobSizeSel = document.getElementById('mobile-sticky-size');
    if (mobSizeSel) {
      mobSizeSel.addEventListener('change', function () {
        state.selectedSize = this.value;
        saveState();
        renderPdp();
      });
    }

    var sortSel = document.getElementById('catalog-sort-select');
    if (sortSel) {
      sortSel.addEventListener('change', function () {
        state.filters.sort = this.value;
        saveState();
        renderCatalog();
      });
    }

    var searchInput = document.getElementById('search-query-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () { renderSearchResults(this.value); });
    }

    var cSelect = document.getElementById('country-modal-select');
    if (cSelect) {
      cSelect.addEventListener('change', function () {
        state.country = this.value;
        var found = DATA.countries.find(function (cObj) { return cObj.name === state.country; });
        if (found) state.currency = found.currency;
        saveState();
        renderAll();
      });
    }

    onClick('country-modal-apply', function () {
      closeAllOverlays();
      showToast(state.country + ' · ' + state.currency);
    });

    var notifyForm = document.getElementById('pdp-notify-form');
    if (notifyForm) {
      notifyForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var em = (document.getElementById('pdp-notify-email').value || '').trim();
        var fb = document.getElementById('pdp-notify-feedback');
        fb.hidden = false;
        if (em.indexOf('@') === -1 || em.indexOf('.') === -1) {
          fb.className = 'form-feedback is-error';
          fb.textContent = tx().invalidEmail;
          return;
        }
        fb.className = 'form-feedback';
        fb.textContent = t().pdp.notifySuccess;
        showToast(t().pdp.notifySuccess);
      });
    }

    var accForm = document.getElementById('account-signin-form');
    if (accForm) {
      accForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var em = (document.getElementById('account-email-input').value || '').trim();
        var fb = document.getElementById('account-feedback');
        fb.hidden = false;
        if (em.indexOf('@') === -1 || em.indexOf('.') === -1) {
          fb.className = 'form-feedback is-error';
          fb.textContent = tx().invalidEmail;
          return;
        }
        fb.className = 'form-feedback';
        fb.textContent = 'Magic link sent to ' + em + '.';
      });
    }

    // Zoom stage hover loupe
    var zStage = document.getElementById('zoom-stage');
    if (zStage) {
      zStage.addEventListener('mousemove', function (e) {
        var loupe = document.getElementById('zoom-loupe');
        if (!loupe) return;
        var rect = zStage.getBoundingClientRect();
        var rx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        var ry = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        zStage.classList.add('is-loupe-active');
        loupe.style.left = (e.clientX - rect.left - 75) + 'px';
        loupe.style.top = (e.clientY - rect.top - 75) + 'px';
        loupe.style.backgroundSize = (zoomState.level * 220) + '%';
        loupe.style.backgroundPosition = (rx * 100) + '% ' + (ry * 100) + '%';
      });
      zStage.addEventListener('mouseleave', function () {
        zStage.classList.remove('is-loupe-active');
      });
    }

    onClick('showcase-prev', function () { stepShowcaseSlider(-1); });
    onClick('showcase-prev-bottom', function () { stepShowcaseSlider(-1); });
    onClick('showcase-next', function () { stepShowcaseSlider(1); });
    onClick('showcase-next-bottom', function () { stepShowcaseSlider(1); });

    var trackEl = document.getElementById('showcase-progress-track');
    if (trackEl) {
      trackEl.addEventListener('click', function (e) {
        var rect = trackEl.getBoundingClientRect();
        if (!rect.width) return;
        var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        var maxIdx = Math.max(0, (showcaseSliderState.total || 10) - getShowcaseVisibleCount());
        showcaseSliderState.index = Math.round(ratio * maxIdx);
        updateShowcaseSlider();
      });
      trackEl.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepShowcaseSlider(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepShowcaseSlider(1);
        }
      });
    }

    var viewportEl = document.getElementById('showcase-slider-viewport');
    if (viewportEl) {
      viewportEl.addEventListener('wheel', function (e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22) {
          e.preventDefault();
          var now = Date.now();
          if (now - showcaseSliderState.wheelLock > 380) {
            showcaseSliderState.wheelLock = now;
            stepShowcaseSlider(e.deltaX > 0 ? 1 : -1);
          }
        }
      }, { passive: false });
    }

    window.addEventListener('resize', updateShowcaseSlider);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAllOverlays();
    });

    bindNewsletterForm('footer-newsletter-form', 'footer-email', 'footer-country', 'footer-consent', 'footer-newsletter-feedback');
    bindNewsletterForm('flyout-newsletter-form', 'flyout-email', 'flyout-country', 'flyout-consent', 'flyout-feedback');
  }

  function onClick(id, handler) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', handler);
  }
  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val || '';
  }
  function setPlaceholder(id, val) {
    var el = document.getElementById(id);
    if (el) el.placeholder = val || '';
  }
  function setImg(id, src) {
    var el = document.getElementById(id);
    if (el && src) el.src = src;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
