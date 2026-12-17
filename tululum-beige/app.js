/* ==========================================================================
   TULULUM — Flagship Beige Suede Storefront Application
   Futura PT Text Headings + TULULUM Display Hero/Footer + Cygre 14-16px UI
   Items 1-4, 6-15 & Brief-Aligned 16-17
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.TULULUM_DATA;
  if (!DATA) return;

  if (window.location.search.indexOf('embed=mobile') !== -1) {
    document.body.classList.add('is-mobile-embed');
  }

  var STORAGE_KEY = 'tululum_beige_storefront_v2';

  var CATEGORY_DEFS = [
    { key: 'all', labelKey: 'nav.viewAll', slug: '' },
    { key: 'Dresses', labelKey: 'cat.Dresses', slug: 'dresses' },
    { key: 'Pants', labelKey: 'cat.Pants', slug: 'pants' },
    { key: 'Tops', labelKey: 'cat.Tops', slug: 'tops' },
    { key: 'Skirts', labelKey: 'cat.Skirts', slug: 'skirts' }
  ];

  var SIZE_LIST = ['XS', 'S', 'M', 'L', 'XL'];

  var COUNTRY_DEFS = [
    { name: 'Spain', currency: 'EUR' },
    { name: 'Italy', currency: 'EUR' },
    { name: 'France', currency: 'EUR' },
    { name: 'Germany', currency: 'EUR' },
    { name: 'Bulgaria', currency: 'EUR' },
    { name: 'Netherlands', currency: 'EUR' },
    { name: 'Portugal', currency: 'EUR' },
    { name: 'United Kingdom', currency: 'GBP' },
    { name: 'United States', currency: 'USD' }
  ];

  var UI_I18N = {
    en: {
      'nav.home': 'Home',
      'nav.shop': 'Shop',
      'nav.about': 'About Us',
      'nav.bag': 'Bag',
      'nav.shopByCat': 'Shop by Category',
      'nav.collections': 'Collections',
      'nav.viewAll': 'View All',
      'nav.comingSoon': 'Coming Soon',
      'nav.account': 'Account',
      'nav.search': 'Search',
      'cat.Dresses': 'Dresses',
      'cat.Pants': 'Pants',
      'cat.Tops': 'Tops',
      'cat.Skirts': 'Skirts',
      'hero.cta': 'Shop the Collection',
      'col.onModel': 'On Model',
      'col.garmentOnly': 'Garment Only',
      'col.filters': 'Filters',
      'col.piece': 'piece',
      'col.pieces': 'pieces',
      'sort.featured': 'Featured',
      'sort.asc': 'Price: Low to High',
      'sort.desc': 'Price: High to Low',
      'filter.category': 'Category',
      'filter.size': 'Size',
      'filter.clear': 'Clear All',
      'filter.show': 'Show',
      'pdp.color': 'Color',
      'pdp.size': 'Size',
      'pdp.sizeGuide': 'Size Guide (cm)',
      'pdp.sizeGuideShort': 'Size Guide',
      'pdp.addToBag': 'Add to Bag',
      'pdp.notifyMe': 'Notify Me',
      'pdp.inspect': 'Zoom 1×/2×/3×',
      'pdp.deliveryNote': 'Tracked EU, UK & US dispatch · Complimentary 30-day returns covered by TULULUM',
      'pdp.shippingLink': 'Shipping & Returns',
      'pdp.fabricCraft': 'Fabric & Craftsmanship',
      'pdp.fitMeas': 'Fit & Measurements (cm)',
      'pdp.care': 'Care Instructions',
      'pdp.pairWith': 'Pair With',
      'pdp.pairSub': 'Complete the Silhouette',
      'bag.title': 'Shopping Bag',
      'bag.empty': 'Your shopping bag is currently empty.',
      'bag.explore': 'Explore Between Places SS27',
      'bag.subtotal': 'Subtotal',
      'bag.shippingNote': 'Shipping confirmed at checkout · Complimentary 30-day returns',
      'bag.checkout': 'Proceed to Checkout',
      'bag.viewFull': 'View Full Bag',
      'bag.continue': 'Continue Exploring',
      'bag.remove': 'Remove',
      'checkout.title': 'Order Checkout',
      'checkout.backBag': 'Back to Bag',
      'checkout.step1': '1. Contact & Shipping Address',
      'checkout.step2': '2. Delivery Method',
      'checkout.step3': '3. Payment',
      'checkout.summary': 'Order Summary',
      'checkout.complete': 'Complete Order',
      'checkout.simFail': 'Simulate payment decline',
      'about.title': 'Not a Woman in Boho — A Woman With Bohemian Spirit',
      'about.lead': 'Designed in Europe and crafted in small batches in Istanbul: washed European flax, silk chiffon, and tonal needlework built for calm everyday movement.',
      'about.cta': 'Shop Between Places SS27',
      'about.quote': '“Between places, form becomes memory — thread, natural fiber, and light held in quiet balance.”',
      'care.title': 'Client Care',
      'care.contact': 'Contact',
      'care.shipping': 'Shipping',
      'care.returns': 'Returns',
      'care.faq': 'FAQ',
      'legal.title': 'Legal',
      'legal.heading': 'Legal Information',
      'legal.privacy': 'Privacy Policy',
      'legal.terms': 'Terms of Use',
      'legal.cookies': 'Cookie Policy',
      'search.title': 'Search Between Places SS27',
      'search.label': 'Search dresses, trousers, tops, skirts, or fabrics',
      'locale.title': 'Country, Language & Currency',
      'locale.countryLabel': 'Shipping Country / Region',
      'locale.langLabel': 'Language',
      'locale.currLabel': 'Currency',
      'account.title': 'Customer Account'
    },
    es: {
      'nav.home': 'Inicio',
      'nav.shop': 'Tienda',
      'nav.about': 'Sobre Nosotros',
      'nav.bag': 'Bolsa',
      'nav.shopByCat': 'Por Categoría',
      'nav.collections': 'Colecciones',
      'nav.viewAll': 'Ver Todo',
      'nav.comingSoon': 'Próximamente',
      'nav.account': 'Cuenta',
      'nav.search': 'Buscar',
      'cat.Dresses': 'Vestidos',
      'cat.Pants': 'Pantalones',
      'cat.Tops': 'Tops y Camisas',
      'cat.Skirts': 'Faldas',
      'hero.cta': 'Ver la Colección',
      'col.onModel': 'En Modelo',
      'col.garmentOnly': 'Solo Prenda',
      'col.filters': 'Filtros',
      'col.piece': 'prenda',
      'col.pieces': 'prendas',
      'sort.featured': 'Destacados',
      'sort.asc': 'Precio: Menor a Mayor',
      'sort.desc': 'Precio: Mayor a Menor',
      'filter.category': 'Categoría',
      'filter.size': 'Talla',
      'filter.clear': 'Limpiar Todo',
      'filter.show': 'Mostrar',
      'pdp.color': 'Color',
      'pdp.size': 'Talla',
      'pdp.sizeGuide': 'Guía de Tallas (cm)',
      'pdp.sizeGuideShort': 'Guía de Tallas',
      'pdp.addToBag': 'Añadir a la Bolsa',
      'pdp.notifyMe': 'Avisarme',
      'pdp.inspect': 'Ver Tejido 1×/2×/3×',
      'pdp.deliveryNote': 'Envío con seguimiento a UE, UK y EE. UU. · Devoluciones gratuitas 30 días',
      'pdp.shippingLink': 'Envíos y Devoluciones',
      'pdp.fabricCraft': 'Tejido y Confección',
      'pdp.fitMeas': 'Medidas y Corte (cm)',
      'pdp.care': 'Cuidado de la Prenda',
      'pdp.pairWith': 'Combina Con',
      'pdp.pairSub': 'Completa el Look',
      'bag.title': 'Bolsa de Compra',
      'bag.empty': 'Tu bolsa está vacía en este momento.',
      'bag.explore': 'Explorar Between Places SS27',
      'bag.subtotal': 'Subtotal',
      'bag.shippingNote': 'Envío calculado al finalizar · Devoluciones gratuitas',
      'bag.checkout': 'Finalizar Compra',
      'bag.viewFull': 'Ver Bolsa Completa',
      'bag.continue': 'Seguir Explorando',
      'bag.remove': 'Eliminar',
      'checkout.title': 'Finalizar Pedido',
      'checkout.backBag': 'Volver a la Bolsa',
      'checkout.step1': '1. Contacto y Dirección',
      'checkout.step2': '2. Método de Envío',
      'checkout.step3': '3. Pago',
      'checkout.summary': 'Resumen del Pedido',
      'checkout.complete': 'Completar Pedido',
      'checkout.simFail': 'Simular rechazo de pago',
      'about.title': 'No Una Mujer en Boho — Una Mujer Con Espíritu Bohemio',
      'about.lead': 'Diseñado en Europa y confeccionado en pequeñas series en Estambul: lino europeo lavado, gasa de seda y bordado artesanal.',
      'about.cta': 'Comprar Between Places SS27',
      'about.quote': '“Entre lugares, la forma se vuelve memoria: hilo, fibra natural y luz en calma.”',
      'care.title': 'Atención al Cliente',
      'care.contact': 'Contacto',
      'care.shipping': 'Envíos',
      'care.returns': 'Devoluciones',
      'care.faq': 'Preguntas Frecuentes',
      'legal.title': 'Legal',
      'legal.heading': 'Información Legal',
      'legal.privacy': 'Política de Privacidad',
      'legal.terms': 'Términos de Uso',
      'legal.cookies': 'Política de Cookies',
      'search.title': 'Buscar en Between Places SS27',
      'search.label': 'Buscar vestidos, pantalones, tops, faldas o tejidos',
      'locale.title': 'País, Idioma y Moneda',
      'locale.countryLabel': 'País / Región de Envío',
      'locale.langLabel': 'Idioma',
      'locale.currLabel': 'Moneda',
      'account.title': 'Cuenta de Cliente'
    },
    ru: {
      'nav.home': 'Главная',
      'nav.shop': 'Каталог',
      'nav.about': 'О бренде',
      'nav.bag': 'Корзина',
      'nav.shopByCat': 'Категории',
      'nav.collections': 'Коллекции',
      'nav.viewAll': 'Смотреть все',
      'nav.comingSoon': 'Скоро',
      'nav.account': 'Аккаунт',
      'nav.search': 'Поиск',
      'cat.Dresses': 'Платья',
      'cat.Pants': 'Брюки',
      'cat.Tops': 'Топы и рубашки',
      'cat.Skirts': 'Юбки',
      'hero.cta': 'Смотреть коллекцию',
      'col.onModel': 'На модели',
      'col.garmentOnly': 'Только изделие',
      'col.filters': 'Фильтры',
      'col.piece': 'модель',
      'col.pieces': 'моделей',
      'sort.featured': 'Рекомендуемые',
      'sort.asc': 'Цена: по возрастанию',
      'sort.desc': 'Цена: по убыванию',
      'filter.category': 'Категория',
      'filter.size': 'Размер',
      'filter.clear': 'Сбросить',
      'filter.show': 'Показать',
      'pdp.color': 'Цвет',
      'pdp.size': 'Размер',
      'pdp.sizeGuide': 'Размерная сетка (см)',
      'pdp.sizeGuideShort': 'Размеры',
      'pdp.addToBag': 'Добавить в корзину',
      'pdp.notifyMe': 'Уведомить',
      'pdp.inspect': 'Фактура ткани 1×/2×/3×',
      'pdp.deliveryNote': 'Доставка с отслеживанием ЕС, UK и США · Бесплатный возврат за счёт TULULUM',
      'pdp.shippingLink': 'Доставка и возврат',
      'pdp.fabricCraft': 'Ткань и отделка',
      'pdp.fitMeas': 'Посадка и замеры (см)',
      'pdp.care': 'Уход за изделием',
      'pdp.pairWith': 'С чем носить',
      'pdp.pairSub': 'Дополните образ',
      'bag.title': 'Корзина',
      'bag.empty': 'Ваша корзина пока пуста.',
      'bag.explore': 'Перейти к Between Places SS27',
      'bag.subtotal': 'Подытог',
      'bag.shippingNote': 'Доставка рассчитывается при оформлении · Бесплатный возврат',
      'bag.checkout': 'Оформить заказ',
      'bag.viewFull': 'Открыть корзину',
      'bag.continue': 'Продолжить покупки',
      'bag.remove': 'Удалить',
      'checkout.title': 'Оформление заказа',
      'checkout.backBag': 'Назад в корзину',
      'checkout.step1': '1. Контакты и адрес доставки',
      'checkout.step2': '2. Способ доставки',
      'checkout.step3': '3. Оплата',
      'checkout.summary': 'Ваш заказ',
      'checkout.complete': 'Подтвердить заказ',
      'checkout.simFail': 'Симулировать ошибку оплаты',
      'about.title': 'Не женщина в стиле бохо — женщина со свободным духом',
      'about.lead': 'Создаётся в Европе и отшивается малыми партиями в Стамбуле: промытый европейский лён, шёлковый шифон и тактильная вышивка.',
      'about.cta': 'Смотреть Between Places SS27',
      'about.quote': '«Между местами форма становится памятью — нить, натуральное волокно и свет в спокойном равновесии».',
      'care.title': 'Забота о клиентах',
      'care.contact': 'Контакты',
      'care.shipping': 'Доставка',
      'care.returns': 'Возврат',
      'care.faq': 'Вопросы и ответы',
      'legal.title': 'Правовая информация',
      'legal.heading': 'Правовая информация',
      'legal.privacy': 'Политика конфиденциальности',
      'legal.terms': 'Условия использования',
      'legal.cookies': 'Политика Cookie',
      'search.title': 'Поиск по Between Places SS27',
      'search.label': 'Поиск платьев, брюк, топов, юбок и тканей',
      'locale.title': 'Страна, язык и валюта',
      'locale.countryLabel': 'Страна / регион доставки',
      'locale.langLabel': 'Язык сайта',
      'locale.currLabel': 'Валюта',
      'account.title': 'Личный кабинет'
    }
  };

  function t(key) {
    var dict = UI_I18N[state.lang] || UI_I18N.en;
    return dict[key] || UI_I18N.en[key] || key;
  }

  var DEFAULT_STATE = {
    country: 'Spain',
    lang: 'en',
    currency: 'EUR',
    gridCols: 3,
    bag: [],
    account: { signedIn: false, name: 'Elena Petrova', email: 'elena@tululum-client.eu' },
    filters: { category: 'all', sizes: [] },
    sort: 'featured',
    cardMode: 'model',
    lastOrder: null
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      var parsed = JSON.parse(raw);
      return {
        country: parsed.country || 'Spain',
        lang: UI_I18N[parsed.lang] ? parsed.lang : 'en',
        currency: DATA.currencies[parsed.currency] ? parsed.currency : 'EUR',
        gridCols: parsed.gridCols === 4 ? 4 : 3,
        bag: Array.isArray(parsed.bag) ? parsed.bag : [],
        account: parsed.account || cloneDefault().account,
        filters: parsed.filters || { category: 'all', sizes: [] },
        sort: parsed.sort || 'featured',
        cardMode: parsed.cardMode === 'product' ? 'product' : 'model',
        lastOrder: parsed.lastOrder || null
      };
    } catch (e) {
      return cloneDefault();
    }
  }

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  var state = loadState();
  var cardColors = {};
  var cardSlideIdx = {};
  var pdpState = { skuId: DATA.skus[0].id, colorName: DATA.skus[0].colorway, size: null, slideIdx: 0 };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota issues
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getSkuById(id) {
    for (var i = 0; i < DATA.skus.length; i++) {
      if (DATA.skus[i].id === id) return DATA.skus[i];
    }
    return null;
  }

  function getCategoryFromSku(sku) {
    if (!sku) return 'Dresses';
    if (sku.category === 'Trousers') return 'Pants';
    if (sku.category === 'Shirts' || sku.category === 'Tops') return 'Tops';
    if (sku.category === 'Skirts') return 'Skirts';
    return 'Dresses';
  }

  function getDisplayCategoryLabel(catKey) {
    for (var i = 0; i < CATEGORY_DEFS.length; i++) {
      if (CATEGORY_DEFS[i].key === catKey) return t(CATEGORY_DEFS[i].labelKey);
    }
    return t('nav.viewAll');
  }

  function matchesCategory(sku, catKey) {
    if (!catKey || catKey === 'all') return true;
    return getCategoryFromSku(sku) === catKey;
  }

  function matchesSizeList(sku, selectedSizes) {
    if (!selectedSizes || !selectedSizes.length) return true;
    if (!sku || !Array.isArray(sku.sizes)) return false;
    for (var i = 0; i < selectedSizes.length; i++) {
      var target = selectedSizes[i];
      for (var j = 0; j < sku.sizes.length; j++) {
        var entry = sku.sizes[j];
        if (entry.status === 'out-of-stock') continue;
        var tokens = entry.size.split('/');
        if (entry.size === target || tokens.indexOf(target) !== -1) {
          return true;
        }
      }
    }
    return false;
  }

  function getFilteredSkus(catOverride, sizesOverride) {
    var cat = catOverride !== undefined ? catOverride : state.filters.category;
    var sizes = sizesOverride !== undefined ? sizesOverride : state.filters.sizes;
    var list = DATA.skus.filter(function (sku) {
      return matchesCategory(sku, cat) && matchesSizeList(sku, sizes);
    });
    if (state.sort === 'price-asc') {
      list.sort(function (a, b) { return a.priceEur - b.priceEur; });
    } else if (state.sort === 'price-desc') {
      list.sort(function (a, b) { return b.priceEur - a.priceEur; });
    }
    return list;
  }

  function showToast(msg) {
    var el = document.getElementById('suede-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2600);
  }

  /* ========================================================================
     HEADER, DROPDOWN & GLOBAL OVERLAYS
     ======================================================================== */
  var shopTrigger = document.getElementById('shop-dropdown-trigger');
  var shopDropdown = document.getElementById('shop-dropdown');
  var closeTimer = null;

  function openShopDropdown() {
    if (!shopDropdown || !shopTrigger) return;
    clearTimeout(closeTimer);
    shopDropdown.classList.add('is-open');
    shopTrigger.classList.add('is-open');
    shopTrigger.setAttribute('aria-expanded', 'true');
  }

  function closeShopDropdown() {
    if (!shopDropdown || !shopTrigger) return;
    shopDropdown.classList.remove('is-open');
    shopTrigger.classList.remove('is-open');
    shopTrigger.setAttribute('aria-expanded', 'false');
  }

  function scheduleCloseShop() {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(closeShopDropdown, 150);
  }

  if (shopTrigger && shopDropdown) {
    shopTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (shopDropdown.classList.contains('is-open')) closeShopDropdown();
      else openShopDropdown();
    });
    shopTrigger.addEventListener('mouseenter', openShopDropdown);
    shopTrigger.addEventListener('mouseleave', scheduleCloseShop);
    shopDropdown.addEventListener('mouseenter', openShopDropdown);
    shopDropdown.addEventListener('mouseleave', scheduleCloseShop);
    document.addEventListener('click', function (e) {
      if (!e.target.closest('#shop-dropdown') && !e.target.closest('#shop-dropdown-trigger')) {
        closeShopDropdown();
      }
    });
  }

  var backdrop = document.getElementById('drawer-backdrop');
  var mobDrawer = document.getElementById('mobile-drawer');
  var filterDrawer = document.getElementById('filter-drawer');
  var bagDrawer = document.getElementById('bag-drawer');

  function syncBackdropLock() {
    var anyOpen =
      (mobDrawer && mobDrawer.classList.contains('is-open')) ||
      (filterDrawer && filterDrawer.classList.contains('is-open')) ||
      (bagDrawer && bagDrawer.classList.contains('is-open')) ||
      document.querySelector('.suede-modal.is-open');
    if (backdrop) backdrop.classList.toggle('is-open', Boolean(anyOpen));
    document.body.style.overflow = anyOpen ? 'hidden' : '';
  }

  function closeAllOverlays() {
    closeShopDropdown();
    if (mobDrawer) mobDrawer.classList.remove('is-open');
    if (filterDrawer) filterDrawer.classList.remove('is-open');
    if (bagDrawer) bagDrawer.classList.remove('is-open');
    document.querySelectorAll('.suede-modal.is-open').forEach(function (m) {
      m.classList.remove('is-open');
    });
    var mobOpenBtn = document.getElementById('mobile-menu-open');
    if (mobOpenBtn) mobOpenBtn.setAttribute('aria-expanded', 'false');
    syncBackdropLock();
  }

  function openDrawer(drawerEl) {
    closeAllOverlays();
    if (!drawerEl) return;
    drawerEl.classList.add('is-open');
    syncBackdropLock();
  }

  function openModal(modalId) {
    closeAllOverlays();
    var m = document.getElementById(modalId);
    if (!m) return;
    m.classList.add('is-open');
    syncBackdropLock();
  }

  if (backdrop) backdrop.addEventListener('click', closeAllOverlays);

  document.querySelectorAll('.suede-modal').forEach(function (m) {
    m.addEventListener('click', function (e) {
      if (e.target === m) closeAllOverlays();
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeAllOverlays);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllOverlays();
  });

  // Mobile Menu Drawer triggers
  var mobOpenBtn = document.getElementById('mobile-menu-open');
  var mobCloseBtn = document.getElementById('mobile-menu-close');
  if (mobOpenBtn) {
    mobOpenBtn.addEventListener('click', function () {
      openDrawer(mobDrawer);
      mobOpenBtn.setAttribute('aria-expanded', 'true');
    });
  }
  if (mobCloseBtn) mobCloseBtn.addEventListener('click', closeAllOverlays);

  document.querySelectorAll('[data-mob-close-link]').forEach(function (a) {
    a.addEventListener('click', closeAllOverlays);
  });

  // Direct category & View All navigation (Item 1)
  document.querySelectorAll('[data-cat-link]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var cat = link.getAttribute('data-cat-link') || 'all';
      state.filters.category = cat;
      if (cat === 'all') {
        state.filters.sizes = [];
      }
      saveState();
      closeAllOverlays();
      var def = CATEGORY_DEFS.filter(function (c) { return c.key === cat; })[0];
      var targetHash = def && def.slug ? '#collection/' + def.slug : '#collection';
      if (window.location.hash === targetHash) {
        e.preventDefault();
        renderCollection();
        showView('view-collection');
      }
    });
  });

  // Mobile Drawer Accordions (Handles separate toggle button next to View All + trigger for Collections)
  document.querySelectorAll('[data-mob-acc]').forEach(function (acc) {
    var toggle = acc.querySelector('.mob-acc__toggle, .mob-acc__trigger');
    var sym = acc.querySelector('.mob-acc__sym');
    if (!toggle) return;
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var isOpen = acc.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      if (sym) sym.textContent = isOpen ? '−' : '+';
    });
  });

  // Mobile Footer Accordions
  document.querySelectorAll('[data-footer-acc]').forEach(function (acc) {
    var btn = acc.querySelector('.footer-acc__trigger');
    var sym = acc.querySelector('.footer-acc__sym');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var isOpen = acc.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      if (sym) sym.textContent = isOpen ? '−' : '+';
    });
  });

  /* ========================================================================
     COUNTRY, LANGUAGE & CURRENCY LOCALIZATION (Item 3)
     ======================================================================== */
  function applyI18nToDom() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
  }

  function syncLocaleUi() {
    var cur = DATA.currencies[state.currency] || DATA.currencies.EUR;
    var label = cur.regionLabel + ' ' + cur.symbol + ' · ' + state.lang.toUpperCase();
    document.querySelectorAll('[data-locale-label]').forEach(function (el) {
      el.textContent = label;
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-set-lang') === state.lang);
    });
    document.querySelectorAll('[data-set-currency]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-set-currency') === state.currency);
    });
    var countrySel = document.getElementById('locale-country-select');
    if (countrySel) {
      if (!countrySel.options.length) {
        countrySel.innerHTML = COUNTRY_DEFS.map(function (c) {
          var sym = DATA.currencies[c.currency].symbol;
          return '<option value="' + esc(c.name) + '">' + esc(c.name) + ' (' + esc(c.currency + ' ' + sym) + ')</option>';
        }).join('');
      }
      countrySel.value = state.country;
    }
    applyI18nToDom();
  }

  function refreshActiveViewsAfterLocale() {
    syncLocaleUi();
    renderBagDrawer();
    if (isViewActive('view-collection')) renderCollection();
    if (isViewActive('view-product')) renderProductPage(pdpState.skuId);
    if (isViewActive('view-bag')) renderBagPage();
    if (isViewActive('view-checkout')) renderCheckout();
    if (isViewActive('view-order-confirmed')) renderOrderConfirmed();
  }

  var countrySelect = document.getElementById('locale-country-select');
  if (countrySelect) {
    countrySelect.addEventListener('change', function () {
      var chosen = countrySelect.value;
      state.country = chosen;
      var def = COUNTRY_DEFS.filter(function (c) { return c.name === chosen; })[0];
      if (def && DATA.currencies[def.currency]) {
        state.currency = def.currency;
      }
      saveState();
      refreshActiveViewsAfterLocale();
      showToast(chosen + ' · ' + state.currency);
    });
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-set-lang');
      if (!UI_I18N[lang]) return;
      state.lang = lang;
      saveState();
      refreshActiveViewsAfterLocale();
    });
  });

  document.querySelectorAll('[data-set-currency]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cur = btn.getAttribute('data-set-currency');
      if (!DATA.currencies[cur]) return;
      state.currency = cur;
      saveState();
      refreshActiveViewsAfterLocale();
    });
  });

  document.getElementById('header-locale-btn')?.addEventListener('click', function () {
    syncLocaleUi();
    openModal('locale-modal');
  });
  document.getElementById('footer-locale-btn')?.addEventListener('click', function () {
    syncLocaleUi();
    openModal('locale-modal');
  });
  document.getElementById('mob-locale-btn')?.addEventListener('click', function () {
    syncLocaleUi();
    openModal('locale-modal');
  });

  /* ========================================================================
     BAG & CHECKOUT STATE HELPERS
     ======================================================================== */
  function getBagCount() {
    return state.bag.reduce(function (sum, item) { return sum + (item.qty || 1); }, 0);
  }

  function getBagSubtotalEur() {
    return state.bag.reduce(function (sum, item) {
      var sku = getSkuById(item.skuId);
      return sum + (sku ? sku.priceEur * (item.qty || 1) : 0);
    }, 0);
  }

  function syncBagCountUi() {
    var count = getBagCount();
    document.querySelectorAll('[data-bag-count]').forEach(function (el) {
      el.textContent = String(count);
    });
    document.querySelectorAll('[data-bag-badge]').forEach(function (el) {
      el.textContent = String(count);
      el.hidden = count === 0;
    });
  }

  function addToBag(skuId, size, colorName, openBagAfter) {
    var sku = getSkuById(skuId);
    if (!sku) return;
    var col = colorName || sku.colorway;
    var sz = size;
    if (!sz && sku.sizes && sku.sizes.length) {
      for (var i = 0; i < sku.sizes.length; i++) {
        if (sku.sizes[i].status !== 'out-of-stock') {
          sz = sku.sizes[i].size;
          break;
        }
      }
    }
    if (!sz) return;

    var found = null;
    for (var j = 0; j < state.bag.length; j++) {
      var it = state.bag[j];
      if (it.skuId === sku.id && it.size === sz && it.colorName === col) {
        found = it;
        break;
      }
    }
    if (found) {
      found.qty += 1;
    } else {
      state.bag.push({ skuId: sku.id, size: sz, colorName: col, qty: 1 });
    }
    saveState();
    syncBagCountUi();
    renderBagDrawer();
    if (isViewActive('view-bag')) renderBagPage();
    if (isViewActive('view-checkout')) renderCheckout();
    if (openBagAfter !== false) {
      openDrawer(bagDrawer);
    } else {
      showToast(sku.name + ' (' + sz + ')');
    }
  }

  function updateBagQty(index, delta) {
    if (!state.bag[index]) return;
    state.bag[index].qty += delta;
    if (state.bag[index].qty <= 0) {
      state.bag.splice(index, 1);
    }
    saveState();
    syncBagCountUi();
    renderBagDrawer();
    if (isViewActive('view-bag')) renderBagPage();
    if (isViewActive('view-checkout')) renderCheckout();
  }

  function removeBagItem(index) {
    state.bag.splice(index, 1);
    saveState();
    syncBagCountUi();
    renderBagDrawer();
    if (isViewActive('view-bag')) renderBagPage();
    if (isViewActive('view-checkout')) renderCheckout();
  }

  function buildBagItemsMarkup() {
    if (!state.bag.length) {
      return (
        '<div class="clean-panel" style="text-align:center; padding: 36px 20px;">' +
          '<p style="margin:0 0 18px; color: var(--ink-muted); font-size: 15px;">' + esc(t('bag.empty')) + '</p>' +
          '<a href="#collection" class="btn-square btn-buy-primary" data-close-bag-nav data-cat-link="all">' + esc(t('bag.explore')) + '</a>' +
        '</div>'
      );
    }
    var html = '<div class="bag-items-list">';
    state.bag.forEach(function (item, idx) {
      var sku = getSkuById(item.skuId);
      if (!sku) return;
      var gal = DATA.getCardGalleryForColor(sku, item.colorName);
      var thumb = gal && gal.length ? gal[0].src : sku.image;
      var lineEur = sku.priceEur * item.qty;
      html +=
        '<div class="bag-item">' +
          '<a href="#product/' + esc(sku.id) + '" data-close-bag-nav><img class="bag-item__img" src="' + esc(thumb) + '" alt="' + esc(sku.name) + '" /></a>' +
          '<div>' +
            '<a href="#product/' + esc(sku.id) + '" class="bag-item__title" data-close-bag-nav>' + esc(sku.name) + '</a>' +
            '<div class="bag-item__meta">' + esc(item.colorName) + ' &middot; ' + esc(t('pdp.size')) + ' ' + esc(item.size) + '</div>' +
            '<div class="bag-qty">' +
              '<button type="button" data-bag-dec="' + idx + '" aria-label="Decrease quantity">&minus;</button>' +
              '<span>' + item.qty + '</span>' +
              '<button type="button" data-bag-inc="' + idx + '" aria-label="Increase quantity">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="bag-item__right">' +
            '<strong>' + esc(DATA.formatAmount(lineEur, state.currency)) + '</strong>' +
            '<button type="button" class="bag-remove" data-bag-remove="' + idx + '">' + esc(t('bag.remove')) + '</button>' +
          '</div>' +
        '</div>';
    });
    html += '</div>';
    return html;
  }

  function wireBagItemEvents(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('[data-bag-dec]').forEach(function (b) {
      b.addEventListener('click', function () { updateBagQty(Number(b.getAttribute('data-bag-dec')), -1); });
    });
    rootEl.querySelectorAll('[data-bag-inc]').forEach(function (b) {
      b.addEventListener('click', function () { updateBagQty(Number(b.getAttribute('data-bag-inc')), 1); });
    });
    rootEl.querySelectorAll('[data-bag-remove]').forEach(function (b) {
      b.addEventListener('click', function () { removeBagItem(Number(b.getAttribute('data-bag-remove'))); });
    });
    rootEl.querySelectorAll('[data-close-bag-nav]').forEach(function (el) {
      el.addEventListener('click', closeAllOverlays);
    });
    rootEl.querySelectorAll('[data-cat-link="all"]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.filters.category = 'all';
        state.filters.sizes = [];
        saveState();
      });
    });
  }

  function renderBagDrawer() {
    var body = document.getElementById('bag-drawer-body');
    var foot = document.getElementById('bag-drawer-foot');
    if (!body || !foot) return;

    body.innerHTML = buildBagItemsMarkup();
    wireBagItemEvents(body);

    if (!state.bag.length) {
      foot.innerHTML = '';
      return;
    }

    var subtotalEur = getBagSubtotalEur();
    foot.innerHTML =
      '<div class="summary-row" style="padding-top:0;">' +
        '<span>' + esc(t('bag.subtotal')) + '</span>' +
        '<strong>' + esc(DATA.formatAmount(subtotalEur, state.currency)) + '</strong>' +
      '</div>' +
      '<p style="margin:4px 0 16px; font-size:13px; color:var(--ink-muted);">' + esc(t('bag.shippingNote')) + '</p>' +
      '<div style="display:flex; flex-direction:column; gap:10px;">' +
        '<a href="#checkout" class="btn-square btn-buy-primary btn-square--full" data-close-bag-nav>' + esc(t('bag.checkout')) + '</a>' +
        '<a href="#bag" class="btn-square btn-square--outline btn-square--full" data-close-bag-nav>' + esc(t('bag.viewFull')) + '</a>' +
      '</div>';
    wireBagItemEvents(foot);
  }

  /* ========================================================================
     RIGHT-SIDE FILTER DRAWER (Product Categories & Sizes ONLY)
     ======================================================================== */
  function renderFilterDrawer() {
    var catWrap = document.getElementById('filter-categories-list');
    var sizeWrap = document.getElementById('filter-sizes-list');
    var applyBtn = document.getElementById('filter-apply-btn');
    if (!catWrap || !sizeWrap) return;

    catWrap.innerHTML = CATEGORY_DEFS.map(function (c) {
      var cnt = getFilteredSkus(c.key, state.filters.sizes).length;
      var active = state.filters.category === c.key ? ' is-active' : '';
      return (
        '<button type="button" class="filter-cat-btn' + active + '" data-filter-cat="' + esc(c.key) + '">' +
          '<span>' + esc(t(c.labelKey)) + '</span>' +
          '<span>(' + cnt + ')</span>' +
        '</button>'
      );
    }).join('');

    sizeWrap.innerHTML = SIZE_LIST.map(function (sz) {
      var active = state.filters.sizes.indexOf(sz) !== -1 ? ' is-active' : '';
      return '<button type="button" class="filter-size-btn' + active + '" data-filter-size="' + esc(sz) + '">' + esc(sz) + '</button>';
    }).join('');

    var matching = getFilteredSkus().length;
    if (applyBtn) {
      applyBtn.textContent = t('filter.show') + ' (' + matching + ')';
    }

    catWrap.querySelectorAll('[data-filter-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.filters.category = btn.getAttribute('data-filter-cat');
        saveState();
        renderFilterDrawer();
        renderCollection();
      });
    });

    sizeWrap.querySelectorAll('[data-filter-size]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sz = btn.getAttribute('data-filter-size');
        var idx = state.filters.sizes.indexOf(sz);
        if (idx === -1) state.filters.sizes.push(sz);
        else state.filters.sizes.splice(idx, 1);
        saveState();
        renderFilterDrawer();
        renderCollection();
      });
    });
  }

  var openFilterBtn = document.getElementById('open-filter-drawer');
  var closeFilterBtn = document.getElementById('close-filter-drawer');
  var filterClearBtn = document.getElementById('filter-clear-btn');
  var filterApplyBtn = document.getElementById('filter-apply-btn');

  if (openFilterBtn) {
    openFilterBtn.addEventListener('click', function () {
      renderFilterDrawer();
      openDrawer(filterDrawer);
    });
  }
  if (closeFilterBtn) closeFilterBtn.addEventListener('click', closeAllOverlays);
  if (filterApplyBtn) filterApplyBtn.addEventListener('click', closeAllOverlays);
  if (filterClearBtn) {
    filterClearBtn.addEventListener('click', function () {
      state.filters.category = 'all';
      state.filters.sizes = [];
      saveState();
      renderFilterDrawer();
      renderCollection();
    });
  }

  /* ========================================================================
     VIEW 2: SHOP / COLLECTION RENDERER (With 3 | 4 Col Desktop Switch)
     ======================================================================== */
  function buildProductCardHtml(sku) {
    var activeColor = cardColors[sku.id] || sku.colorway;
    var gallery = DATA.getCardGalleryForColor(sku, activeColor);
    var slideIdx = cardSlideIdx[sku.id];
    if (slideIdx === undefined || slideIdx >= gallery.length) {
      slideIdx = DATA.getDefaultSlideIdx(sku, state.cardMode, gallery);
      cardSlideIdx[sku.id] = slideIdx;
    }
    var currentSlide = gallery[slideIdx] || gallery[0];
    var swatchesHtml = (sku.colors || []).map(function (c) {
      var act = c.name === activeColor ? ' is-active' : '';
      return '<button type="button" class="swatch-dot' + act + '" data-card-swatch="' + esc(sku.id) + '" data-color="' + esc(c.name) + '" title="' + esc(c.name) + '" aria-label="Color ' + esc(c.name) + '"><span style="display:block;width:100%;height:100%;background:' + esc(c.hex) + ';"></span></button>';
    }).join('');

    var quickSizesHtml = (sku.sizes || []).map(function (sz) {
      var dis = sz.status === 'out-of-stock' ? ' disabled' : '';
      return '<button type="button" class="quick-size-btn" data-quick-add="' + esc(sku.id) + '" data-size="' + esc(sz.size) + '"' + dis + '>' + esc(sz.size) + '</button>';
    }).join('');

    return (
      '<article class="product-card" data-sku-card="' + esc(sku.id) + '">' +
        '<div class="product-card__media" data-open-pdp="' + esc(sku.id) + '">' +
          '<img class="product-card__img" src="' + esc(currentSlide.src) + '" alt="' + esc(sku.name) + '" loading="lazy" />' +
          (gallery.length > 1
            ? '<button type="button" class="product-card__arrow product-card__arrow--prev" data-slide-step="-1" data-sku="' + esc(sku.id) + '" aria-label="Previous photo">&lsaquo;</button>' +
              '<button type="button" class="product-card__arrow product-card__arrow--next" data-slide-step="1" data-sku="' + esc(sku.id) + '" aria-label="Next photo">&rsaquo;</button>'
            : '') +
          '<div class="product-card__quickbar" aria-label="Quick Add Size">' + quickSizesHtml + '</div>' +
        '</div>' +
        '<div class="product-card__meta">' +
          '<div class="product-card__row">' +
            '<a href="#product/' + esc(sku.id) + '" class="product-card__title">' + esc(sku.name) + '</a>' +
            '<span class="product-card__price">' + esc(DATA.formatPrice(sku, state.currency)) + '</span>' +
          '</div>' +
          '<div class="product-card__sub">' + esc(sku.subtitle) + '</div>' +
          '<div class="product-card__swatches">' + swatchesHtml + '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function wireCardGridEvents(gridEl) {
    if (!gridEl) return;

    gridEl.querySelectorAll('[data-open-pdp]').forEach(function (media) {
      media.addEventListener('click', function (e) {
        if (e.target.closest('[data-slide-step]') || e.target.closest('[data-quick-add]')) return;
        window.location.hash = '#product/' + media.getAttribute('data-open-pdp');
      });
    });

    gridEl.querySelectorAll('[data-slide-step]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = btn.getAttribute('data-sku');
        var step = Number(btn.getAttribute('data-slide-step'));
        var sku = getSkuById(id);
        if (!sku) return;
        var gal = DATA.getCardGalleryForColor(sku, cardColors[id] || sku.colorway);
        if (gal.length < 2) return;
        var cur = cardSlideIdx[id] || 0;
        cardSlideIdx[id] = (cur + step + gal.length) % gal.length;
        var img = gridEl.querySelector('[data-sku-card="' + id + '"] .product-card__img');
        if (img) img.src = gal[cardSlideIdx[id]].src;
      });
    });

    gridEl.querySelectorAll('[data-card-swatch]').forEach(function (sw) {
      sw.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = sw.getAttribute('data-card-swatch');
        var col = sw.getAttribute('data-color');
        cardColors[id] = col;
        var sku = getSkuById(id);
        if (!sku) return;
        var gal = DATA.getCardGalleryForColor(sku, col);
        cardSlideIdx[id] = DATA.getDefaultSlideIdx(sku, state.cardMode, gal);
        var card = gridEl.querySelector('[data-sku-card="' + id + '"]');
        if (card) {
          var img = card.querySelector('.product-card__img');
          if (img && gal[cardSlideIdx[id]]) img.src = gal[cardSlideIdx[id]].src;
          card.querySelectorAll('.swatch-dot').forEach(function (d) {
            d.classList.toggle('is-active', d.getAttribute('data-color') === col);
          });
        }
      });
    });

    gridEl.querySelectorAll('[data-quick-add]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        addToBag(btn.getAttribute('data-quick-add'), btn.getAttribute('data-size'), cardColors[btn.getAttribute('data-quick-add')]);
      });
    });
  }

  function renderCollection() {
    var grid = document.getElementById('collection-grid');
    var titleEl = document.getElementById('collection-title');
    var crumbEl = document.getElementById('collection-breadcrumb');
    var countEl = document.getElementById('collection-count');
    var chipsEl = document.getElementById('active-filter-chips');
    var badgeEl = document.getElementById('filter-count-badge');
    if (!grid) return;

    var cat = state.filters.category || 'all';
    var catLabel = cat === 'all' ? 'Between Places SS27' : getDisplayCategoryLabel(cat);
    if (titleEl) titleEl.textContent = catLabel;
    if (crumbEl) crumbEl.textContent = cat === 'all' ? 'Between Places SS27' : 'Between Places SS27 / ' + catLabel;

    var items = getFilteredSkus();
    if (countEl) {
      countEl.textContent = items.length + ' ' + (items.length === 1 ? t('col.piece') : t('col.pieces'));
    }

    var activeCount = (cat !== 'all' ? 1 : 0) + state.filters.sizes.length;
    if (badgeEl) {
      badgeEl.hidden = activeCount === 0;
      badgeEl.textContent = String(activeCount);
    }

    if (chipsEl) {
      if (activeCount === 0) {
        chipsEl.hidden = true;
        chipsEl.innerHTML = '';
      } else {
        chipsEl.hidden = false;
        var chips = '';
        if (cat !== 'all') {
          chips += '<button type="button" class="filter-chip" data-clear-cat>' + esc(t('filter.category')) + ': ' + esc(catLabel) + ' &times;</button>';
        }
        state.filters.sizes.forEach(function (sz) {
          chips += '<button type="button" class="filter-chip" data-clear-size="' + esc(sz) + '">' + esc(t('filter.size')) + ': ' + esc(sz) + ' &times;</button>';
        });
        chips += '<button type="button" class="link-underlined" id="chips-reset-all" style="font-size:12px;">' + esc(t('filter.clear')) + '</button>';
        chipsEl.innerHTML = chips;

        var clearCat = chipsEl.querySelector('[data-clear-cat]');
        if (clearCat) {
          clearCat.addEventListener('click', function () {
            state.filters.category = 'all';
            saveState();
            renderCollection();
          });
        }
        chipsEl.querySelectorAll('[data-clear-size]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var s = btn.getAttribute('data-clear-size');
            state.filters.sizes = state.filters.sizes.filter(function (x) { return x !== s; });
            saveState();
            renderCollection();
          });
        });
        var resetAll = document.getElementById('chips-reset-all');
        if (resetAll) {
          resetAll.addEventListener('click', function () {
            state.filters.category = 'all';
            state.filters.sizes = [];
            saveState();
            renderCollection();
          });
        }
      }
    }

    document.querySelectorAll('[data-card-mode]').forEach(function (b) {
      var act = b.getAttribute('data-card-mode') === state.cardMode;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-pressed', String(act));
    });

    grid.classList.toggle('catalog-grid--4', state.gridCols === 4);
    document.querySelectorAll('[data-grid-cols]').forEach(function (b) {
      var cols = Number(b.getAttribute('data-grid-cols'));
      var act = cols === state.gridCols;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-pressed', String(act));
    });

    var sortSel = document.getElementById('collection-sort');
    if (sortSel) sortSel.value = state.sort;

    if (!items.length) {
      grid.innerHTML =
        '<div class="empty-catalog">' +
          '<p style="margin:0 0 18px; color: var(--ink-muted); font-size:15px;">No pieces match the selected filters.</p>' +
          '<button type="button" id="empty-reset-btn" class="btn-square btn-buy-primary">' + esc(t('filter.clear')) + '</button>' +
        '</div>';
      var emptyBtn = document.getElementById('empty-reset-btn');
      if (emptyBtn) {
        emptyBtn.addEventListener('click', function () {
          state.filters.category = 'all';
          state.filters.sizes = [];
          saveState();
          renderCollection();
        });
      }
      return;
    }

    grid.innerHTML = items.map(buildProductCardHtml).join('');
    wireCardGridEvents(grid);
  }

  document.querySelectorAll('[data-card-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.cardMode = btn.getAttribute('data-card-mode') === 'product' ? 'product' : 'model';
      cardSlideIdx = {};
      saveState();
      renderCollection();
    });
  });

  document.querySelectorAll('[data-grid-cols]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.gridCols = Number(btn.getAttribute('data-grid-cols')) === 4 ? 4 : 3;
      saveState();
      renderCollection();
    });
  });

  var sortSelect = document.getElementById('collection-sort');
  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      saveState();
      renderCollection();
    });
  }

  /* ========================================================================
     VIEW 3: PRODUCT DETAIL PAGE (Photo-Dominant 65% + Strong Buy Button)
     ======================================================================== */
  function renderProductPage(skuId) {
    var wrap = document.getElementById('pdp-container');
    if (!wrap) return;
    var sku = getSkuById(skuId) || DATA.skus[0];

    if (pdpState.skuId !== sku.id) {
      pdpState = {
        skuId: sku.id,
        colorName: cardColors[sku.id] || sku.colorway,
        size: null,
        slideIdx: 0
      };
    }

    var catKey = getCategoryFromSku(sku);
    var catLabel = getDisplayCategoryLabel(catKey);
    var catDef = CATEGORY_DEFS.filter(function (c) { return c.key === catKey; })[0];
    var catHref = catDef && catDef.slug ? '#collection/' + catDef.slug : '#collection';
    var gallery = DATA.getCardGalleryForColor(sku, pdpState.colorName);
    if (pdpState.slideIdx >= gallery.length) pdpState.slideIdx = 0;
    var mainSlide = gallery[pdpState.slideIdx] || gallery[0];

    var editorialShotsHtml = gallery.map(function (g, i) {
      return (
        '<button type="button" class="pdp-editorial-shot' + (i === pdpState.slideIdx ? ' is-active' : '') + '" data-pdp-shot="' + i + '" aria-label="' + esc(g.label || ('Photo ' + (i + 1))) + '">' +
          '<img src="' + esc(g.src) + '" alt="' + esc(sku.name) + ' angle ' + (i + 1) + '" loading="lazy" />' +
        '</button>'
      );
    }).join('');

    var thumbsHtml = gallery.map(function (g, i) {
      return '<button type="button" class="pdp-thumb' + (i === pdpState.slideIdx ? ' is-active' : '') + '" data-pdp-thumb="' + i + '" aria-label="' + esc(g.label || ('Photo ' + (i + 1))) + '"><img src="' + esc(g.src) + '" alt="' + esc(sku.name) + ' view ' + (i + 1) + '" /></button>';
    }).join('');

    var swatchesHtml = (sku.colors || []).map(function (c) {
      var act = c.name === pdpState.colorName ? ' is-active' : '';
      return '<button type="button" class="pdp-swatch' + act + '" data-pdp-color="' + esc(c.name) + '" title="' + esc(c.name) + '" aria-label="Color ' + esc(c.name) + '"><span class="pdp-swatch__chip" style="background:' + esc(c.hex) + ';"></span></button>';
    }).join('');

    var sizesHtml = (sku.sizes || []).map(function (sz) {
      var isOut = sz.status === 'out-of-stock';
      var sel = pdpState.size === sz.size ? ' is-selected' : '';
      return (
        '<button type="button" class="pdp-size-btn' + (isOut ? ' is-out' : '') + sel + '" data-pdp-size="' + esc(sz.size) + '" data-size-status="' + esc(sz.status) + '">' +
          '<span>' + esc(sz.size) + '</span>' +
          (sz.note ? '<span class="pdp-size-note">' + esc(sz.note) + '</span>' : '') +
        '</button>'
      );
    }).join('');

    var selectedSizeObj = (sku.sizes || []).filter(function (s) { return s.size === pdpState.size; })[0];
    var isOutSelected = selectedSizeObj && selectedSizeObj.status === 'out-of-stock';
    var stockHint = '';
    if (selectedSizeObj) {
      if (selectedSizeObj.status === 'low-stock') stockHint = selectedSizeObj.note + ' in ' + pdpState.size + ' · Small-batch Istanbul atelier piece';
      else if (selectedSizeObj.status === 'out-of-stock') stockHint = pdpState.size + ' is currently sold out — enter your email for restock notification.';
      else stockHint = t('pdp.size') + ' ' + pdpState.size + ' · In stock · Tracked EU / UK / US dispatch';
    } else {
      stockHint = 'Select a size to add to bag.';
    }

    var meas = sku.measurementsCm || {};
    var measRows = Object.keys(meas).map(function (k) {
      var row = meas[k];
      return '<tr><td><strong>' + esc(k) + '</strong></td><td>' + Object.keys(row).map(function (mKey) { return esc(mKey + ': ' + row[mKey] + ' cm'); }).join(' &middot; ') + '</td></tr>';
    }).join('');

    var pairSkus = (sku.pairWith || []).map(getSkuById).filter(Boolean);
    var pairHtml = pairSkus.length
      ? '<div class="pair-section">' +
          '<p class="section-eyebrow">' + esc(t('pdp.pairSub')) + '</p>' +
          '<h2 class="display-heading" style="font-size: clamp(22px, 2.2vw, 30px);">' + esc(t('pdp.pairWith')) + '</h2>' +
          '<div class="catalog-grid" id="pdp-pair-grid">' + pairSkus.map(buildProductCardHtml).join('') + '</div>' +
        '</div>'
      : '';

    wrap.innerHTML =
      '<nav class="breadcrumbs" aria-label="Breadcrumbs">' +
        '<a href="#home">' + esc(t('nav.home')) + '</a><span>/</span>' +
        '<a href="#collection">Between Places SS27</a><span>/</span>' +
        '<a href="' + esc(catHref) + '" data-pdp-cat-crumb="' + esc(catKey) + '">' + esc(catLabel) + '</a><span>/</span>' +
        '<span>' + esc(sku.name) + '</span>' +
      '</nav>' +

      '<div class="pdp-layout">' +
        '<div class="pdp-gallery">' +
          '<div class="pdp-main-frame">' +
            '<img id="pdp-main-img" class="pdp-main-img" src="' + esc(mainSlide.src) + '" alt="' + esc(sku.name) + '" />' +
            '<button type="button" id="pdp-zoom-btn" class="pdp-zoom-trigger">' +
              '<svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.25"/><path d="M12.2 12.2L16 16" stroke="currentColor" stroke-width="1.25"/></svg>' +
              '<span>' + esc(t('pdp.inspect')) + '</span>' +
            '</button>' +
          '</div>' +
          '<div class="pdp-thumbs">' + thumbsHtml + '</div>' +
          (gallery.length > 1 ? '<div class="pdp-editorial-grid">' + editorialShotsHtml + '</div>' : '') +
        '</div>' +

        '<div class="pdp-info">' +
          '<p class="section-eyebrow">Between Places SS27 &middot; ' + esc(catLabel) + '</p>' +
          '<h1 class="pdp-title">' + esc(sku.name) + '</h1>' +
          '<div class="pdp-price-row">' +
            '<span class="pdp-price">' + esc(DATA.formatPrice(sku, state.currency)) + '</span>' +
            '<span class="pdp-subtitle">' + esc(sku.subtitle) + '</span>' +
          '</div>' +

          '<div class="pdp-block">' +
            '<div class="pdp-label-row"><span>' + esc(t('pdp.color')) + ': <strong>' + esc(pdpState.colorName) + '</strong></span></div>' +
            '<div class="pdp-swatches">' + swatchesHtml + '</div>' +
          '</div>' +

          '<div class="pdp-block">' +
            '<div class="pdp-label-row">' +
              '<span>' + esc(t('pdp.size')) + (pdpState.size ? ': <strong>' + esc(pdpState.size) + '</strong>' : '') + '</span>' +
              '<button type="button" class="link-underlined" data-open-size-guide>' + esc(t('pdp.sizeGuide')) + '</button>' +
            '</div>' +
            '<div class="pdp-sizes">' + sizesHtml + '</div>' +
            '<div class="pdp-stock-hint">' + esc(stockHint) + '</div>' +
          '</div>' +

          (isOutSelected
            ? '<form id="pdp-notify-form" class="pdp-notify-box">' +
                '<input id="pdp-notify-email" type="email" required placeholder="Email (' + esc(pdpState.size) + ')" />' +
                '<button type="submit" class="btn-square btn-buy-primary" style="min-height:46px;padding:0 18px;">' + esc(t('pdp.notifyMe')) + '</button>' +
              '</form>'
            : '<button type="button" id="pdp-add-btn" class="btn-square btn-buy-primary btn-square--full">' + esc(t('pdp.addToBag')) + ' &mdash; ' + esc(DATA.formatPrice(sku, state.currency)) + '</button>') +

          '<div class="pdp-delivery-note">' +
            '<span>' + esc(t('pdp.deliveryNote')) + '</span>' +
            '<a href="#shipping" class="link-underlined">' + esc(t('pdp.shippingLink')) + '</a>' +
          '</div>' +

          '<div class="acc-group">' +
            '<div class="acc-item is-open" data-acc>' +
              '<button type="button" class="acc-trigger" aria-expanded="true"><span>' + esc(t('pdp.fabricCraft')) + '</span><span>&minus;</span></button>' +
              '<div class="acc-panel">' +
                '<p style="margin:0 0 6px;"><strong>' + esc(sku.fabricComposition) + '</strong></p>' +
                '<p style="margin:0;color:var(--ink-muted);">' + esc(sku.fabricWeight) + '</p>' +
                '<ul>' + (sku.craftDetails || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
              '</div>' +
            '</div>' +
            '<div class="acc-item" data-acc>' +
              '<button type="button" class="acc-trigger" aria-expanded="false"><span>' + esc(t('pdp.fitMeas')) + '</span><span>+</span></button>' +
              '<div class="acc-panel">' +
                '<p style="margin:0 0 10px;">' + esc(sku.modelInfo) + '</p>' +
                '<table class="data-table"><tbody>' + measRows + '</tbody></table>' +
              '</div>' +
            '</div>' +
            '<div class="acc-item" data-acc>' +
              '<button type="button" class="acc-trigger" aria-expanded="false"><span>' + esc(t('pdp.care')) + '</span><span>+</span></button>' +
              '<div class="acc-panel">' + esc(sku.careInstructions) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      pairHtml;

    var catCrumb = wrap.querySelector('[data-pdp-cat-crumb]');
    if (catCrumb) {
      catCrumb.addEventListener('click', function () {
        state.filters.category = catCrumb.getAttribute('data-pdp-cat-crumb');
        saveState();
      });
    }

    wrap.querySelectorAll('[data-pdp-thumb], [data-pdp-shot]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-pdp-thumb') || btn.getAttribute('data-pdp-shot'));
        pdpState.slideIdx = idx;
        renderProductPage(sku.id);
        var mainFrame = document.querySelector('.pdp-main-frame');
        if (mainFrame && btn.hasAttribute('data-pdp-shot')) {
          mainFrame.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });

    wrap.querySelectorAll('[data-pdp-color]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pdpState.colorName = btn.getAttribute('data-pdp-color');
        cardColors[sku.id] = pdpState.colorName;
        pdpState.slideIdx = 0;
        renderProductPage(sku.id);
      });
    });

    wrap.querySelectorAll('[data-pdp-size]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pdpState.size = btn.getAttribute('data-pdp-size');
        renderProductPage(sku.id);
      });
    });

    var addBtn = document.getElementById('pdp-add-btn');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        if (!pdpState.size) {
          showToast('Please select a size first');
          var sizeWrap = wrap.querySelector('.pdp-sizes');
          if (sizeWrap) sizeWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        addToBag(sku.id, pdpState.size, pdpState.colorName, true);
      });
    }

    var notifyForm = document.getElementById('pdp-notify-form');
    if (notifyForm) {
      notifyForm.addEventListener('submit', function (e) {
        e.preventDefault();
        showToast('Restock alert saved for ' + sku.name + ' (' + pdpState.size + ')');
        notifyForm.reset();
      });
    }

    var zoomBtn = document.getElementById('pdp-zoom-btn');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', function () {
        openZoomModal(sku.name + ' — ' + sku.subtitle, sku.macroImage || mainSlide.src, sku.fabricComposition);
      });
    }

    wireSizeGuideButtons(wrap);
    wireAccordions(wrap);
    var pairGrid = document.getElementById('pdp-pair-grid');
    if (pairGrid) wireCardGridEvents(pairGrid);
  }

  /* ========================================================================
     VIEWS 4, 5, 6: CALM BAG, CHECKOUT & ORDER CONFIRMATION (Items 9-10)
     ======================================================================== */
  function renderBagPage() {
    var wrap = document.getElementById('bag-page-container');
    if (!wrap) return;
    var count = getBagCount();
    var subtotalEur = getBagSubtotalEur();

    wrap.innerHTML =
      '<nav class="breadcrumbs" aria-label="Breadcrumbs"><a href="#home">' + esc(t('nav.home')) + '</a><span>/</span><span>' + esc(t('bag.title')) + '</span></nav>' +
      '<div class="collection-head"><h1 class="display-heading">' + esc(t('bag.title')) + ' (' + count + ')</h1></div>' +
      (!state.bag.length
        ? buildBagItemsMarkup()
        : '<div class="bag-page-grid">' +
            '<div class="clean-bag-sheet">' + buildBagItemsMarkup() + '</div>' +
            '<aside class="summary-box">' +
              '<h2 class="checkout-step__title">' + esc(t('checkout.summary')) + '</h2>' +
              '<div class="summary-row"><span>' + esc(t('bag.subtotal')) + '</span><strong>' + esc(DATA.formatAmount(subtotalEur, state.currency)) + '</strong></div>' +
              '<div class="summary-row"><span>' + esc(t('care.shipping')) + '</span><span>Confirmed at checkout</span></div>' +
              '<div class="summary-row summary-row--total"><span>' + esc(t('bag.subtotal')) + '</span><span>' + esc(DATA.formatAmount(subtotalEur, state.currency)) + '</span></div>' +
              '<p style="margin:12px 0 20px;font-size:13.5px;color:var(--ink-muted);">' + esc(t('bag.shippingNote')) + '</p>' +
              '<a href="#checkout" class="btn-square btn-buy-primary btn-square--full" style="margin-bottom:10px;">' + esc(t('bag.checkout')) + '</a>' +
              '<a href="#collection" class="btn-square btn-square--outline btn-square--full" data-cat-link="all">' + esc(t('bag.continue')) + '</a>' +
            '</aside>' +
          '</div>');

    wireBagItemEvents(wrap);
  }

  function renderCheckout() {
    var wrap = document.getElementById('checkout-container');
    if (!wrap) return;

    if (!state.bag.length) {
      wrap.innerHTML =
        '<nav class="breadcrumbs"><a href="#home">' + esc(t('nav.home')) + '</a><span>/</span><span>' + esc(t('checkout.title')) + '</span></nav>' +
        '<div class="order-status-card">' +
          '<h1 class="display-heading">' + esc(t('bag.empty')) + '</h1>' +
          '<p style="margin:16px 0 24px;color:var(--ink-muted);font-size:15.5px;">Select a garment from Between Places SS27 to preview checkout.</p>' +
          '<a href="#collection" class="btn-square btn-buy-primary" data-cat-link="all">' + esc(t('bag.explore')) + '</a>' +
        '</div>';
      wireBagItemEvents(wrap);
      return;
    }

    var subtotalEur = getBagSubtotalEur();
    var countryOptions = COUNTRY_DEFS.map(function (c) {
      var selected = c.name === state.country ? ' selected' : '';
      return '<option value="' + esc(c.name) + '"' + selected + '>' + esc(c.name) + '</option>';
    }).join('');

    var summaryItems = state.bag.map(function (it) {
      var sku = getSkuById(it.skuId);
      if (!sku) return '';
      return '<div class="summary-row" style="font-size:14.5px;"><span>' + esc(sku.name) + ' &times;' + it.qty + ' (' + esc(it.size) + ')</span><span>' + esc(DATA.formatAmount(sku.priceEur * it.qty, state.currency)) + '</span></div>';
    }).join('');

    wrap.innerHTML =
      '<nav class="breadcrumbs" aria-label="Breadcrumbs"><a href="#home">' + esc(t('nav.home')) + '</a><span>/</span><a href="#bag">' + esc(t('nav.bag')) + '</a><span>/</span><span>' + esc(t('checkout.title')) + '</span></nav>' +
      '<div class="collection-head"><h1 class="display-heading">' + esc(t('checkout.title')) + '</h1><a href="#bag" class="link-underlined">' + esc(t('checkout.backBag')) + '</a></div>' +

      '<form id="checkout-form" class="checkout-grid" novalidate>' +
        '<div>' +
          '<div class="checkout-step">' +
            '<h2 class="checkout-step__title">' + esc(t('checkout.step1')) + '</h2>' +
            '<div class="form-grid-2">' +
              '<div class="field"><label for="co-email">Email</label><input id="co-email" type="email" required value="' + esc(state.account.email) + '" /></div>' +
              '<div class="field"><label for="co-name">Full Name</label><input id="co-name" type="text" required value="' + esc(state.account.name) + '" /></div>' +
            '</div>' +
            '<div class="form-grid-2">' +
              '<div class="field"><label for="co-country">Country / Region</label><select id="co-country">' + countryOptions + '</select></div>' +
              '<div class="field"><label for="co-city">City</label><input id="co-city" type="text" required value="Madrid" /></div>' +
            '</div>' +
            '<div class="field" style="margin-bottom:0;"><label for="co-address">Street Address &amp; Postal Code</label><input id="co-address" type="text" required value="Calle de Claudio Coello 48, 28001" /></div>' +
          '</div>' +

          '<div class="checkout-step">' +
            '<h2 class="checkout-step__title">' + esc(t('checkout.step2')) + '</h2>' +
            '<label class="radio-card"><span><input type="radio" name="co-delivery" value="standard" checked /> Tracked Courier (EU, UK &amp; US)</span><strong>' + esc(DATA.formatAmount(12, state.currency)) + '</strong></label>' +
            '<label class="radio-card" style="margin-bottom:0;"><span><input type="radio" name="co-delivery" value="express" /> Priority Express Courier</span><strong>' + esc(DATA.formatAmount(24, state.currency)) + '</strong></label>' +
          '</div>' +

          '<div class="checkout-step">' +
            '<h2 class="checkout-step__title">' + esc(t('checkout.step3')) + '</h2>' +
            '<label class="radio-card"><span><input type="radio" name="co-payment" value="card" checked /> Card / Apple Pay / Shop Pay</span><span>Encrypted</span></label>' +
            '<label class="radio-card" style="margin-bottom:0;"><span><input type="radio" name="co-payment" value="klarna" /> EU Instant Transfer / Klarna</span><span>Available</span></label>' +
          '</div>' +
        '</div>' +

        '<aside class="summary-box">' +
          '<h2 class="checkout-step__title">' + esc(t('checkout.summary')) + '</h2>' +
          summaryItems +
          '<div class="summary-row" style="border-top:1px solid var(--hairline);margin-top:8px;padding-top:12px;"><span>' + esc(t('bag.subtotal')) + '</span><span>' + esc(DATA.formatAmount(subtotalEur, state.currency)) + '</span></div>' +
          '<div class="summary-row"><span>' + esc(t('care.shipping')) + '</span><span id="co-ship-label">' + esc(DATA.formatAmount(12, state.currency)) + '</span></div>' +
          '<div class="summary-row summary-row--total"><span>Total</span><span id="co-total-label">' + esc(DATA.formatAmount(subtotalEur + 12, state.currency)) + '</span></div>' +
          '<button type="submit" class="btn-square btn-buy-primary btn-square--full" style="margin-top:20px;">' + esc(t('checkout.complete')) + '</button>' +
          '<button type="button" id="co-sim-fail" class="checkout-sim-link">' + esc(t('checkout.simFail')) + '</button>' +
          '<p style="margin:16px 0 0;font-size:13px;color:var(--ink-muted);">Complimentary 30-day returns covered by TULULUM.</p>' +
        '</aside>' +
      '</form>';

    var form = document.getElementById('checkout-form');
    var shipLabel = document.getElementById('co-ship-label');
    var totalLabel = document.getElementById('co-total-label');
    var coCountry = document.getElementById('co-country');

    if (coCountry) {
      coCountry.addEventListener('change', function () {
        state.country = coCountry.value;
        var def = COUNTRY_DEFS.filter(function (c) { return c.name === coCountry.value; })[0];
        if (def) state.currency = def.currency;
        saveState();
        syncLocaleUi();
        renderCheckout();
      });
    }

    function getShippingEur() {
      var checked = form.querySelector('input[name="co-delivery"]:checked');
      return checked && checked.value === 'express' ? 24 : 12;
    }

    form.querySelectorAll('input[name="co-delivery"]').forEach(function (r) {
      r.addEventListener('change', function () {
        var s = getShippingEur();
        if (shipLabel) shipLabel.textContent = DATA.formatAmount(s, state.currency);
        if (totalLabel) totalLabel.textContent = DATA.formatAmount(subtotalEur + s, state.currency);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (document.getElementById('co-email').value || '').trim();
      var name = (document.getElementById('co-name').value || '').trim();
      var country = document.getElementById('co-country').value;
      var city = (document.getElementById('co-city').value || '').trim();
      var address = (document.getElementById('co-address').value || '').trim();
      if (email.indexOf('@') === -1 || name.length < 2) {
        showToast('Please enter valid email and full name.');
        return;
      }
      var shipEur = getShippingEur();
      state.lastOrder = {
        ref: 'TUL-2027-0148',
        email: email,
        name: name,
        address: address + ', ' + city + ', ' + country,
        items: state.bag.slice(),
        subtotalEur: subtotalEur,
        shippingEur: shipEur,
        totalEur: subtotalEur + shipEur,
        currency: state.currency
      };
      state.bag = [];
      saveState();
      syncBagCountUi();
      renderBagDrawer();
      window.location.hash = '#order-confirmed';
    });

    document.getElementById('co-sim-fail')?.addEventListener('click', function () {
      window.location.hash = '#payment-failed';
    });
  }

  function renderOrderConfirmed() {
    var wrap = document.getElementById('order-confirmed-container');
    if (!wrap) return;
    var order = state.lastOrder || {
      ref: 'TUL-2027-0148',
      email: state.account.email,
      name: state.account.name,
      address: 'Calle de Claudio Coello 48, Madrid, Spain',
      items: [],
      totalEur: 0,
      currency: state.currency
    };

    var lines = (order.items || []).map(function (it) {
      var sku = getSkuById(it.skuId);
      if (!sku) return '';
      return '<div class="summary-row"><span>' + esc(sku.name) + ' &middot; ' + esc(it.colorName) + ' &middot; ' + esc(t('pdp.size')) + ' ' + esc(it.size) + ' &times;' + it.qty + '</span><strong>' + esc(DATA.formatAmount(sku.priceEur * it.qty, order.currency)) + '</strong></div>';
    }).join('');

    wrap.innerHTML =
      '<div class="order-status-card">' +
        '<p class="section-eyebrow">Order Confirmed &middot; Thank You</p>' +
        '<h1 class="display-heading">Between Places SS27 Is On Its Way</h1>' +
        '<div class="order-ref-pill">Order #' + esc(order.ref) + '</div>' +
        '<p style="margin:0 auto 22px;max-width:520px;color:var(--ink-muted);font-size:15.5px;line-height:1.68;">' +
          'Confirmation and courier tracking details have been sent to <strong>' + esc(order.email) + '</strong>.' +
        '</p>' +
        (lines
          ? '<div class="info-panel" style="text-align:left;margin-bottom:24px;">' +
              lines +
              '<div class="summary-row summary-row--total"><span>Total Paid</span><span>' + esc(DATA.formatAmount(order.totalEur, order.currency)) + '</span></div>' +
              '<div style="font-size:13.5px;color:var(--ink-muted);margin-top:8px;">Destination: ' + esc(order.name) + ' &middot; ' + esc(order.address) + '</div>' +
            '</div>'
          : '') +
        '<a href="#collection" class="btn-square btn-buy-primary" data-cat-link="all">' + esc(t('bag.explore')) + '</a>' +
      '</div>';

    wireBagItemEvents(wrap);
  }

  /* ========================================================================
     SHARED MODALS (Search, Account, Size Guide, Zoom, Accordions)
     ======================================================================== */
  function renderSearchResults(query) {
    var box = document.getElementById('search-results');
    if (!box) return;
    var q = (query || '').trim().toLowerCase();
    var matches = DATA.skus.filter(function (s) {
      if (!q) return true;
      return (
        s.name.toLowerCase().indexOf(q) !== -1 ||
        s.subtitle.toLowerCase().indexOf(q) !== -1 ||
        getCategoryFromSku(s).toLowerCase().indexOf(q) !== -1 ||
        s.fabricComposition.toLowerCase().indexOf(q) !== -1
      );
    });
    if (!matches.length) {
      box.innerHTML = '<p style="color:var(--ink-muted);grid-column:1/-1;font-size:15px;">No matching garments found.</p>';
      return;
    }
    box.innerHTML = matches.map(function (s) {
      return (
        '<a href="#product/' + esc(s.id) + '" class="search-result-card" data-search-pick>' +
          '<img src="' + esc(s.image) + '" alt="' + esc(s.name) + '" />' +
          '<div style="font-size:14px;font-weight:500;color:var(--ink-strong);">' + esc(s.name) + '</div>' +
          '<div style="font-size:13.5px;color:var(--ink-muted);margin-top:3px;">' + esc(DATA.formatPrice(s, state.currency)) + '</div>' +
        '</a>'
      );
    }).join('');
    box.querySelectorAll('[data-search-pick]').forEach(function (a) {
      a.addEventListener('click', closeAllOverlays);
    });
  }

  var searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderSearchResults(searchInput.value);
    });
  }

  function openSearch() {
    renderSearchResults(searchInput ? searchInput.value : '');
    openModal('search-modal');
    if (searchInput) setTimeout(function () { searchInput.focus(); }, 60);
  }

  document.getElementById('header-search-btn')?.addEventListener('click', openSearch);
  document.getElementById('mob-search-btn')?.addEventListener('click', openSearch);

  function renderAccountModal() {
    var body = document.getElementById('account-modal-body');
    if (!body) return;
    if (state.account.signedIn) {
      body.innerHTML =
        '<p class="section-eyebrow">Atelier Member</p>' +
        '<p style="margin:0 0 6px;font-size:17px;font-weight:500;">' + esc(state.account.name) + '</p>' +
        '<p style="margin:0 0 20px;color:var(--ink-muted);font-size:14.5px;">' + esc(state.account.email) + '</p>' +
        (state.lastOrder
          ? '<div class="info-panel" style="margin-bottom:18px;font-size:14.5px;">Recent Order: <strong>#' + esc(state.lastOrder.ref) + '</strong> &middot; ' + esc(DATA.formatAmount(state.lastOrder.totalEur, state.lastOrder.currency)) + '</div>'
          : '<div class="info-panel" style="margin-bottom:18px;font-size:14.5px;">Saved Region: ' + esc(state.country) + ' (' + esc(state.currency) + ')</div>') +
        '<button type="button" id="account-signout-btn" class="btn-square btn-square--outline btn-square--full">Sign Out</button>';
      document.getElementById('account-signout-btn').addEventListener('click', function () {
        state.account.signedIn = false;
        saveState();
        renderAccountModal();
      });
      return;
    }

    body.innerHTML =
      '<form id="account-signin-form" novalidate>' +
        '<div class="field"><label for="acc-email">Email</label><input id="acc-email" type="email" required value="' + esc(state.account.email) + '" /></div>' +
        '<div class="field"><label for="acc-name">Full Name</label><input id="acc-name" type="text" required value="' + esc(state.account.name) + '" /></div>' +
        '<div class="field"><label for="acc-pass">Password</label><input id="acc-pass" type="password" required value="••••••••" /></div>' +
        '<button type="submit" class="btn-square btn-buy-primary btn-square--full">Sign In</button>' +
      '</form>';

    document.getElementById('account-signin-form').addEventListener('submit', function (e) {
      e.preventDefault();
      state.account.email = (document.getElementById('acc-email').value || '').trim() || state.account.email;
      state.account.name = (document.getElementById('acc-name').value || '').trim() || state.account.name;
      state.account.signedIn = true;
      saveState();
      renderAccountModal();
      showToast('Signed in as ' + state.account.name);
    });
  }

  function openAccount() {
    renderAccountModal();
    openModal('account-modal');
  }

  document.getElementById('header-account-btn')?.addEventListener('click', openAccount);
  document.getElementById('mob-account-btn')?.addEventListener('click', openAccount);

  document.getElementById('header-bag-btn')?.addEventListener('click', function () {
    renderBagDrawer();
    openDrawer(bagDrawer);
  });

  function wireSizeGuideButtons(scope) {
    (scope || document).querySelectorAll('[data-open-size-guide]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openModal('size-guide-modal');
      });
    });
  }

  function openZoomModal(title, imgSrc, composition) {
    var imgEl = document.getElementById('zoom-modal-img');
    var titleEl = document.getElementById('zoom-modal-title');
    var metaEl = document.getElementById('zoom-modal-meta');
    if (titleEl) titleEl.textContent = title;
    if (imgEl) {
      imgEl.src = imgSrc;
      imgEl.style.transform = 'scale(1)';
    }
    if (metaEl) metaEl.textContent = composition || '';
    document.querySelectorAll('[data-zoom-scale]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-zoom-scale') === '1');
    });
    openModal('zoom-modal');
  }

  document.querySelectorAll('[data-zoom-scale]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var scale = btn.getAttribute('data-zoom-scale') || '1';
      var imgEl = document.getElementById('zoom-modal-img');
      if (imgEl) imgEl.style.transform = 'scale(' + scale + ')';
      document.querySelectorAll('[data-zoom-scale]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
    });
  });

  function wireAccordions(scope) {
    (scope || document).querySelectorAll('[data-acc]').forEach(function (acc) {
      var btn = acc.querySelector('.acc-trigger');
      if (!btn || btn._bound) return;
      btn._bound = true;
      btn.addEventListener('click', function () {
        var open = acc.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
        var icon = btn.querySelectorAll('span')[1];
        if (icon) icon.textContent = open ? '−' : '+';
      });
    });
  }

  var stayForm = document.getElementById('stay-in-touch-form');
  var stayEmail = document.getElementById('stay-in-touch-email');
  var stayFeedback = document.getElementById('stay-in-touch-feedback');
  if (stayForm && stayEmail && stayFeedback) {
    stayForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = (stayEmail.value || '').trim();
      if (val.indexOf('@') === -1 || val.indexOf('.') === -1) {
        stayFeedback.textContent = 'Please enter a valid email address.';
        return;
      }
      stayFeedback.textContent = 'Welcome to TULULUM — you are on the Between Places SS27 list.';
      stayEmail.value = '';
    });
  }

  var contactForm = document.getElementById('contact-care-form');
  var contactFeedback = document.getElementById('contact-care-feedback');
  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactFeedback.textContent = 'Message received — our concierge team replies within 1 business day.';
      contactForm.reset();
    });
  }

  document.getElementById('spotify-footer-btn')?.addEventListener('click', function () {
    showToast('TULULUM · Between Places SS27 Spotify playlist — launching with the season');
  });

  /* ========================================================================
     HASH ROUTER (All 11 Screens of Approved Sitemap)
     ======================================================================== */
  function isViewActive(viewId) {
    var el = document.getElementById(viewId);
    return el && el.classList.contains('is-active');
  }

  function showView(viewId) {
    document.querySelectorAll('.view-section').forEach(function (sec) {
      sec.classList.toggle('is-active', sec.id === viewId);
    });
    document.querySelectorAll('.suede-nav-left [data-route]').forEach(function (a) {
      a.classList.toggle('is-active', viewId === 'view-' + a.getAttribute('data-route'));
    });
  }

  function setCareTab(tabKey) {
    document.querySelectorAll('[data-care-tab]').forEach(function (tEl) {
      tEl.classList.toggle('is-active', tEl.getAttribute('data-care-tab') === tabKey);
    });
    document.querySelectorAll('[data-care-panel]').forEach(function (p) {
      p.hidden = p.getAttribute('data-care-panel') !== tabKey;
    });
  }

  function setLegalTab(tabKey) {
    document.querySelectorAll('[data-legal-tab]').forEach(function (tEl) {
      tEl.classList.toggle('is-active', tEl.getAttribute('data-legal-tab') === tabKey);
    });
    document.querySelectorAll('[data-legal-panel]').forEach(function (p) {
      p.hidden = p.getAttribute('data-legal-panel') !== tabKey;
    });
  }

  function handleRoute() {
    closeAllOverlays();
    var raw = (window.location.hash || '#home').replace(/^#/, '');
    var parts = raw.split('/');
    var base = (parts[0] || 'home').toLowerCase();
    var sub = (parts[1] || '').toLowerCase();

    if (base === 'home' || base === '') {
      showView('view-home');
    } else if (base === 'collection') {
      if (sub) {
        var matched = CATEGORY_DEFS.filter(function (c) { return c.slug === sub; })[0];
        state.filters.category = matched ? matched.key : 'all';
        saveState();
      }
      renderCollection();
      showView('view-collection');
    } else if (base === 'product') {
      renderProductPage(parts[1] || DATA.skus[0].id);
      showView('view-product');
    } else if (base === 'bag') {
      renderBagPage();
      showView('view-bag');
    } else if (base === 'checkout') {
      renderCheckout();
      showView('view-checkout');
    } else if (base === 'order-confirmed') {
      renderOrderConfirmed();
      showView('view-order-confirmed');
    } else if (base === 'payment-failed') {
      showView('view-payment-failed');
    } else if (base === 'about') {
      showView('view-about');
    } else if (base === 'contact' || base === 'shipping' || base === 'returns' || base === 'faq') {
      setCareTab(base);
      showView('view-client-care');
    } else if (base === 'legal') {
      setLegalTab(sub === 'terms' || sub === 'cookies' ? sub : 'privacy');
      showView('view-legal');
    } else {
      showView('view-home');
    }

    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  window.addEventListener('hashchange', handleRoute);

  // Initial Boot
  syncLocaleUi();
  syncBagCountUi();
  renderBagDrawer();
  wireSizeGuideButtons(document);
  wireAccordions(document);
  handleRoute();
})();
