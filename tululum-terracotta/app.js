/* ==========================================================================
   TULULUM — Terracotta Suede Edge-to-Edge Editorial Storefront Application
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

  var STORAGE_KEY = 'tululum_terracotta_storefront_v1';

  var CATEGORY_DEFS = [
    { key: 'all', labelKey: 'nav.viewAll', slug: '' },
    { key: 'Dresses', labelKey: 'cat.Dresses', slug: 'dresses' },
    { key: 'Pants', labelKey: 'cat.Pants', slug: 'pants' },
    { key: 'Tops', labelKey: 'cat.Tops', slug: 'tops' },
    { key: 'Skirts', labelKey: 'cat.Skirts', slug: 'skirts' }
  ];

  var SIZE_LIST = ['XS', 'S', 'M', 'L', 'XL'];

  var COLOR_DEFS = [
    { key: 'Warm Cream', hex: '#F1E8D9', labels: { en: 'Warm Cream', es: 'Crema cálido', ru: 'Тёплый крем' } },
    { key: 'Warm Sand', hex: '#DCC1A1', labels: { en: 'Warm Sand', es: 'Arena cálida', ru: 'Тёплый песок' } },
    { key: 'Caramel Clay', hex: '#C49B73', labels: { en: 'Caramel Clay', es: 'Arcilla caramelo', ru: 'Карамельная глина' } },
    { key: 'Antique Ochre', hex: '#A78246', labels: { en: 'Antique Ochre', es: 'Ocre antiguo', ru: 'Античная охра' } },
    { key: 'Terracotta', hex: '#A14C3C', labels: { en: 'Terracotta', es: 'Terracota', ru: 'Терракота' } },
    { key: 'Deep Clay', hex: '#783E37', labels: { en: 'Deep Clay', es: 'Arcilla oscura', ru: 'Глубокая глина' } },
    { key: 'Dusty Olive', hex: '#6E6D55', labels: { en: 'Dusty Olive', es: 'Oliva suave', ru: 'Пыльная олива' } },
    { key: 'Dusty Slate', hex: '#A1AABC', labels: { en: 'Dusty Slate', es: 'Pizarra suave', ru: 'Пыльный сланец' } }
  ];

  var COUNTRY_DEFS = Array.isArray(DATA.countries) ? DATA.countries : [
    { name: 'Uruguay', code: 'UY', currency: 'UYU', currencies: ['UYU'] },
    { name: 'Argentina', code: 'AR', currency: 'ARS', currencies: ['ARS'] },
    { name: 'Spain', code: 'ES', currency: 'EUR', currencies: ['EUR'] },
    { name: 'United Kingdom', code: 'UK', currency: 'GBP', currencies: ['GBP'] },
    { name: 'United States', code: 'US', currency: 'USD', currencies: ['USD'] }
  ];

  var UI_I18N = {
    en: {
      'nav.home': 'Home',
      'nav.shop': 'Shop',
      'nav.about': 'About Us',
      'nav.bag': 'Bag',
      'nav.wishlist': 'Wishlist',
      'nav.shopByCat': 'Shop by category',
      'nav.collections': 'Collections',
      'nav.viewAll': 'View All',
      'nav.comingSoon': 'Coming soon',
      'nav.account': 'Account',
      'nav.search': 'Search',
      'cat.Dresses': 'Dresses',
      'cat.Pants': 'Pants',
      'cat.Tops': 'Tops',
      'cat.Skirts': 'Skirts',
      'hero.cta': 'Shop the Collection',
      'col.onModel': 'On model',
      'col.garmentOnly': 'Garment only',
      'col.filters': 'Filters',
      'sort.featured': 'Featured',
      'sort.asc': 'Price: low to high',
      'sort.desc': 'Price: high to low',
      'filter.sortBy': 'Sort by',
      'filter.category': 'Category',
      'filter.color': 'Color',
      'filter.size': 'Size',
      'filter.clear': 'Clear all',
      'filter.show': 'View',
      'pdp.color': 'Color',
      'pdp.size': 'Size',
      'pdp.sizeGuide': 'Size guide (cm)',
      'pdp.sizeGuideShort': 'Size guide',
      'pdp.addToBag': 'Add to bag',
      'pdp.notifyMe': 'Notify me',
      'pdp.inspect': 'Zoom 100%–300%',
      'pdp.deliveryNote': 'Tracked international dispatch · Complimentary 30-day returns covered by TULULUM',
      'pdp.shippingLink': 'Shipping & returns',
      'pdp.fabricCraft': 'Fabric & craftsmanship',
      'pdp.fitMeas': 'Fit & measurements (cm)',
      'pdp.care': 'Care instructions',
      'pdp.pairWith': 'Pair with',
      'pdp.pairSub': 'Complete the silhouette',
      'bag.title': 'Shopping Bag',
      'bag.empty': 'Your shopping bag is currently empty.',
      'bag.explore': 'Explore Between Places SS27',
      'bag.subtotal': 'Subtotal',
      'bag.shippingNote': 'Shipping confirmed at checkout · Complimentary 30-day returns',
      'bag.checkout': 'Proceed to checkout',
      'bag.viewFull': 'View full bag',
      'bag.continue': 'Continue exploring',
      'bag.remove': 'Remove',
      'checkout.title': 'Order Checkout',
      'checkout.backBag': 'Back to bag',
      'checkout.step1': '1. Contact & shipping address',
      'checkout.step2': '2. Delivery method',
      'checkout.step3': '3. Payment',
      'checkout.summary': 'Order summary',
      'checkout.complete': 'Complete order',
      'checkout.simFail': 'Simulate payment decline',
      'about.title': 'Not a Woman in Boho — A Woman With Bohemian Spirit',
      'about.lead': 'Designed in Europe and crafted in small batches in Istanbul: washed European flax, silk chiffon, and tonal needlework built for calm everyday movement.',
      'about.cta': 'Shop Between Places SS27',
      'about.quote': '“Between places, form becomes memory — thread, natural fiber, and light held in quiet balance.”',
      'care.title': 'Client Care',
      'care.customerCare': 'Customer Care',
      'care.contact': 'Contact Us',
      'care.shipping': 'Shipping & Delivery',
      'care.returns': 'Returns & Exchanges',
      'care.startReturn': 'Start a Return',
      'care.faq': 'FAQ',
      'wishlist.title': 'Wishlist',
      'wishlist.empty': 'No pieces saved yet.',
      'return.title': 'Start a Return',
      'legal.title': 'Legal',
      'legal.heading': 'Legal Information',
      'legal.privacy': 'Privacy policy',
      'legal.terms': 'Terms of use',
      'legal.cookies': 'Cookie policy',
      'search.title': 'Search Between Places SS27',
      'search.label': 'Search dresses, trousers, tops, skirts, or fabrics',
      'locale.title': 'Country & Language',
      'locale.countryLabel': 'Shipping destination',
      'locale.langLabel': 'Language',
      'locale.currLabel': 'Currency',
      'locale.save': 'Save preferences',
      'account.title': 'Customer Account'
    },
    es: {
      'nav.home': 'Inicio',
      'nav.shop': 'Tienda',
      'nav.about': 'Sobre nosotros',
      'nav.bag': 'Bolsa',
      'nav.wishlist': 'Favoritos',
      'nav.shopByCat': 'Por categoría',
      'nav.collections': 'Colecciones',
      'nav.viewAll': 'Ver todo',
      'nav.comingSoon': 'Próximamente',
      'nav.account': 'Cuenta',
      'nav.search': 'Buscar',
      'cat.Dresses': 'Vestidos',
      'cat.Pants': 'Pantalones',
      'cat.Tops': 'Tops y camisas',
      'cat.Skirts': 'Faldas',
      'hero.cta': 'Ver la colección',
      'col.onModel': 'En modelo',
      'col.garmentOnly': 'Solo prenda',
      'col.filters': 'Filtros',
      'sort.featured': 'Destacados',
      'sort.asc': 'Precio: menor a mayor',
      'sort.desc': 'Precio: mayor a menor',
      'filter.sortBy': 'Ordenar por',
      'filter.category': 'Categoría',
      'filter.color': 'Color',
      'filter.size': 'Talla',
      'filter.clear': 'Limpiar todo',
      'filter.show': 'Ver',
      'pdp.color': 'Color',
      'pdp.size': 'Talla',
      'pdp.sizeGuide': 'Guía de tallas (cm)',
      'pdp.sizeGuideShort': 'Guía de tallas',
      'pdp.addToBag': 'Añadir a la bolsa',
      'pdp.notifyMe': 'Avisarme',
      'pdp.inspect': 'Zoom 100%–300%',
      'pdp.deliveryNote': 'Envío con seguimiento internacional · Devoluciones gratuitas 30 días',
      'pdp.shippingLink': 'Envíos y devoluciones',
      'pdp.fabricCraft': 'Tejido y confección',
      'pdp.fitMeas': 'Medidas y corte (cm)',
      'pdp.care': 'Cuidado de la prenda',
      'pdp.pairWith': 'Combina con',
      'pdp.pairSub': 'Completa el look',
      'bag.title': 'Bolsa de compra',
      'bag.empty': 'Tu bolsa está vacía en este momento.',
      'bag.explore': 'Explorar Between Places SS27',
      'bag.subtotal': 'Subtotal',
      'bag.shippingNote': 'Envío calculado al finalizar · Devoluciones gratuitas',
      'bag.checkout': 'Finalizar compra',
      'bag.viewFull': 'Ver bolsa completa',
      'bag.continue': 'Seguir explorando',
      'bag.remove': 'Eliminar',
      'checkout.title': 'Finalizar pedido',
      'checkout.backBag': 'Volver a la bolsa',
      'checkout.step1': '1. Contacto y dirección',
      'checkout.step2': '2. Método de envío',
      'checkout.step3': '3. Pago',
      'checkout.summary': 'Resumen del pedido',
      'checkout.complete': 'Completar pedido',
      'checkout.simFail': 'Simular rechazo de pago',
      'about.title': 'No Una Mujer en Boho — Una Mujer Con Espíritu Bohemio',
      'about.lead': 'Diseñado en Europa y confeccionado en pequeñas series en Estambul: lino europeo lavado, gasa de seda y bordado artesanal.',
      'about.cta': 'Comprar Between Places SS27',
      'about.quote': '“Entre lugares, la forma se vuelve memoria: hilo, fibra natural y luz en calma.”',
      'care.title': 'Atención al Cliente',
      'care.customerCare': 'Atención al Cliente',
      'care.contact': 'Contacto',
      'care.shipping': 'Envíos y Entrega',
      'care.returns': 'Devoluciones y Cambios',
      'care.startReturn': 'Iniciar Devolución',
      'care.faq': 'Preguntas frecuentes',
      'wishlist.title': 'Favoritos',
      'wishlist.empty': 'Aún no hay prendas guardadas.',
      'return.title': 'Iniciar Devolución',
      'legal.title': 'Legal',
      'legal.heading': 'Información legal',
      'legal.privacy': 'Política de privacidad',
      'legal.terms': 'Términos de uso',
      'legal.cookies': 'Política de cookies',
      'search.title': 'Buscar en Between Places SS27',
      'search.label': 'Buscar vestidos, pantalones, tops, faldas o tejidos',
      'locale.title': 'País e Idioma',
      'locale.countryLabel': 'Destino de envío',
      'locale.langLabel': 'Idioma',
      'locale.currLabel': 'Moneda',
      'locale.save': 'Guardar preferencias',
      'account.title': 'Cuenta de cliente'
    },
    ru: {
      'nav.home': 'Главная',
      'nav.shop': 'Каталог',
      'nav.about': 'О бренде',
      'nav.bag': 'Корзина',
      'nav.wishlist': 'Вишлист',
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
      'sort.featured': 'Рекомендуемые',
      'sort.asc': 'Цена: по возрастанию',
      'sort.desc': 'Цена: по убыванию',
      'filter.sortBy': 'Сортировка',
      'filter.category': 'Категория',
      'filter.color': 'Цвет',
      'filter.size': 'Размер',
      'filter.clear': 'Сбросить',
      'filter.show': 'Показать',
      'pdp.color': 'Цвет',
      'pdp.size': 'Размер',
      'pdp.sizeGuide': 'Размерная сетка (см)',
      'pdp.sizeGuideShort': 'Размеры',
      'pdp.addToBag': 'Добавить в корзину',
      'pdp.notifyMe': 'Уведомить',
      'pdp.inspect': 'Увеличить 100–300%',
      'pdp.deliveryNote': 'Международная доставка с отслеживанием · Бесплатный возврат 30 дней',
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
      'care.customerCare': 'Забота о клиентах',
      'care.contact': 'Связаться с нами',
      'care.shipping': 'Доставка',
      'care.returns': 'Возврат и обмен',
      'care.startReturn': 'Оформить возврат',
      'care.faq': 'Вопросы и ответы',
      'wishlist.title': 'Вишлист',
      'wishlist.empty': 'В избранном пока нет изделий.',
      'return.title': 'Оформить возврат',
      'legal.title': 'Правовая информация',
      'legal.heading': 'Правовая информация',
      'legal.privacy': 'Политика конфиденциальности',
      'legal.terms': 'Условия использования',
      'legal.cookies': 'Политика Cookie',
      'search.title': 'Поиск по Between Places SS27',
      'search.label': 'Поиск платьев, брюк, топов, юбок и тканей',
      'locale.title': 'Страна и язык',
      'locale.countryLabel': 'Страна доставки',
      'locale.langLabel': 'Язык',
      'locale.currLabel': 'Валюта',
      'locale.save': 'Сохранить настройки',
      'account.title': 'Личный кабинет'
    }
  };

  function t(key) {
    var dict = UI_I18N[state.lang] || UI_I18N.en;
    return dict[key] || UI_I18N.en[key] || key;
  }

  function detectVisitorLocale() {
    var country = 'Spain';
    try {
      var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      if (tz.indexOf('montevideo') !== -1) country = 'Uruguay';
      else if (tz.indexOf('argentina') !== -1 || tz.indexOf('buenos_aires') !== -1) country = 'Argentina';
      else if (tz.indexOf('sao_paulo') !== -1 || tz.indexOf('fortaleza') !== -1 || tz.indexOf('recife') !== -1) country = 'Brazil';
      else if (tz.indexOf('london') !== -1) country = 'United Kingdom';
      else if (tz.indexOf('zurich') !== -1) country = 'Switzerland';
      else if (tz.indexOf('toronto') !== -1 || tz.indexOf('vancouver') !== -1 || tz.indexOf('montreal') !== -1) country = 'Canada';
      else if (tz.indexOf('dubai') !== -1) country = 'United Arab Emirates';
      else if (tz.indexOf('rome') !== -1) country = 'Italy';
      else if (tz.indexOf('paris') !== -1) country = 'France';
      else if (tz.indexOf('berlin') !== -1) country = 'Germany';
      else if (tz.indexOf('sofia') !== -1) country = 'Bulgaria';
      else if (tz.indexOf('amsterdam') !== -1) country = 'Netherlands';
      else if (tz.indexOf('lisbon') !== -1) country = 'Portugal';
      else if (tz.indexOf('new_york') !== -1 || tz.indexOf('chicago') !== -1 || tz.indexOf('los_angeles') !== -1 || tz.indexOf('denver') !== -1) country = 'United States';
      else {
        var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
        var regionMap = {
          UY: 'Uruguay', AR: 'Argentina', BR: 'Brazil', GB: 'United Kingdom', CH: 'Switzerland',
          CA: 'Canada', AE: 'United Arab Emirates', US: 'United States', ES: 'Spain',
          IT: 'Italy', FR: 'France', DE: 'Germany', BG: 'Bulgaria', NL: 'Netherlands', PT: 'Portugal'
        };
        for (var i = 0; i < langs.length; i++) {
          var parts = String(langs[i]).split('-');
          var reg = (parts[1] || '').toUpperCase();
          if (regionMap[reg]) {
            country = regionMap[reg];
            break;
          }
        }
      }
    } catch (e) { /* fallback Spain EUR */ }
    var def = COUNTRY_DEFS.filter(function (c) { return c.name === country; })[0];
    return {
      country: def ? def.name : 'Spain',
      currency: def && DATA.currencies[def.currency] ? def.currency : 'EUR'
    };
  }

  var DEFAULT_SAMPLE_ORDER = {
    ref: 'TUL-2027-0418',
    date: '2027-05-14',
    status: 'Delivered',
    email: 'elena@tululum-client.eu',
    name: 'Elena Petrova',
    address: 'Calle de Claudio Coello 48, Madrid, Spain',
    items: [
      { skuId: 'nysa-whipstitch-linen-tank', size: 'M', colorName: 'Warm Cream', qty: 1 },
      { skuId: 'maris-draped-cupro-column-dress', size: 'S', colorName: 'Terracotta', qty: 1 }
    ],
    subtotalEur: 335,
    shippingEur: 0,
    totalEur: 335,
    currency: 'EUR'
  };

  var DEFAULT_STATE = {
    country: 'Spain',
    lang: 'en',
    currency: 'EUR',
    localeChosen: false,
    gridCols: 4,
    mobileCols: 2,
    wishlist: [],
    bag: [],
    account: {
      signedIn: false,
      name: 'Elena Petrova',
      email: 'elena@tululum-client.eu',
      savedWishlist: []
    },
    orders: [DEFAULT_SAMPLE_ORDER],
    returns: [],
    filters: { category: 'all', sizes: [], colors: [] },
    sort: 'featured',
    cardMode: 'model',
    lastOrder: null
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    var base = cloneDefault();
    var detected = detectVisitorLocale();
    base.country = detected.country;
    base.currency = detected.currency;
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      var localeChosen = Boolean(parsed.localeChosen);
      var savedCountry = localeChosen && parsed.country ? parsed.country : detected.country;
      var savedCurrency = localeChosen && DATA.currencies[parsed.currency] ? parsed.currency : detected.currency;
      var acc = parsed.account || {};
      var orders = Array.isArray(parsed.orders) && parsed.orders.length ? parsed.orders : base.orders;
      var fil = parsed.filters || {};
      var validColorKeys = COLOR_DEFS.map(function (c) { return c.key; });
      var savedColors = Array.isArray(fil.colors)
        ? fil.colors.filter(function (c) { return validColorKeys.indexOf(c) !== -1; })
        : [];
      return {
        country: savedCountry,
        lang: UI_I18N[parsed.lang] ? parsed.lang : 'en',
        currency: savedCurrency,
        localeChosen: localeChosen,
        gridCols: parsed.gridCols === 3 ? 3 : 4,
        mobileCols: parsed.mobileCols === 1 ? 1 : 2,
        wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
        bag: Array.isArray(parsed.bag) ? parsed.bag : [],
        account: {
          signedIn: Boolean(acc.signedIn),
          name: acc.name || base.account.name,
          email: acc.email || base.account.email,
          savedWishlist: Array.isArray(acc.savedWishlist) ? acc.savedWishlist : []
        },
        orders: orders,
        returns: Array.isArray(parsed.returns) ? parsed.returns : [],
        filters: {
          category: fil.category || 'all',
          sizes: Array.isArray(fil.sizes) ? fil.sizes : [],
          colors: savedColors
        },
        sort: parsed.sort || 'featured',
        cardMode: parsed.cardMode === 'product' ? 'product' : 'model',
        lastOrder: parsed.lastOrder || null
      };
    } catch (e) {
      return base;
    }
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

  function getDisplayColorLabel(colorKey) {
    for (var i = 0; i < COLOR_DEFS.length; i++) {
      if (COLOR_DEFS[i].key === colorKey) {
        return COLOR_DEFS[i].labels[state.lang] || COLOR_DEFS[i].labels.en;
      }
    }
    return colorKey;
  }

  function matchesColorList(sku, selectedColors) {
    if (!selectedColors || !selectedColors.length) return true;
    if (!sku) return false;
    var skuColors = Array.isArray(sku.colors) ? sku.colors.map(function (c) { return c.name; }) : [];
    for (var i = 0; i < selectedColors.length; i++) {
      if (skuColors.indexOf(selectedColors[i]) !== -1 || sku.colorway === selectedColors[i]) {
        return true;
      }
    }
    return false;
  }

  function formatFilterApplyLabel(count) {
    var n = Number(count) || 0;
    if (state.lang === 'es') {
      return n === 1 ? 'Ver 1 artículo' : 'Ver ' + n + ' artículos';
    }
    if (state.lang === 'ru') {
      var mod10 = n % 10;
      var mod100 = n % 100;
      var word = 'изделий';
      if (mod10 === 1 && mod100 !== 11) word = 'изделие';
      else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) word = 'изделия';
      return 'Показать ' + n + ' ' + word;
    }
    return n === 1 ? 'View 1 item' : 'View ' + n + ' items';
  }

  function getFilteredSkus(catOverride, sizesOverride, colorsOverride) {
    var cat = catOverride !== undefined ? catOverride : state.filters.category;
    var sizes = sizesOverride !== undefined ? sizesOverride : state.filters.sizes;
    var colors = colorsOverride !== undefined ? colorsOverride : state.filters.colors;
    var list = DATA.skus.filter(function (sku) {
      return matchesCategory(sku, cat) && matchesSizeList(sku, sizes) && matchesColorList(sku, colors);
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

  var shopHoverOpenedAt = 0;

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
      if (shopDropdown.classList.contains('is-open') && (Date.now() - shopHoverOpenedAt > 350)) closeShopDropdown();
      else openShopDropdown();
    });
    shopTrigger.addEventListener('mouseenter', function () {
      if (!shopDropdown.classList.contains('is-open')) shopHoverOpenedAt = Date.now();
      openShopDropdown();
    });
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
  var pdpInfoDrawer = document.getElementById('pdp-info-drawer');
  var pdpReaderState = { sku: null, tab: 'fabric' };

  function closeSizeHelpMenu() {
    var helpWrap = document.getElementById('size-guide-help');
    var helpTrig = document.getElementById('size-help-trigger');
    if (helpWrap) helpWrap.classList.remove('is-open');
    if (helpTrig) helpTrig.setAttribute('aria-expanded', 'false');
  }

  function syncBackdropLock() {
    var zoomOpen = document.getElementById('zoom-modal')?.classList.contains('is-open');
    var anyOpen =
      (mobDrawer && mobDrawer.classList.contains('is-open')) ||
      (filterDrawer && filterDrawer.classList.contains('is-open')) ||
      (bagDrawer && bagDrawer.classList.contains('is-open')) ||
      (pdpInfoDrawer && pdpInfoDrawer.classList.contains('is-open')) ||
      document.querySelector('.suede-modal.is-open');
    if (backdrop) backdrop.classList.toggle('is-open', Boolean(anyOpen));
    var locked = Boolean(anyOpen || zoomOpen);
    document.documentElement.classList.toggle('is-overlay-open', locked);
    document.body.classList.toggle('is-overlay-open', locked);
  }

  function closeAllOverlays() {
    closeShopDropdown();
    closeSizeHelpMenu();
    if (mobDrawer) mobDrawer.classList.remove('is-open');
    if (filterDrawer) filterDrawer.classList.remove('is-open');
    if (bagDrawer) bagDrawer.classList.remove('is-open');
    if (pdpInfoDrawer) pdpInfoDrawer.classList.remove('is-open');
    document.querySelectorAll('.suede-modal.is-open').forEach(function (m) {
      m.classList.remove('is-open');
    });
    if (typeof closeZoomLightbox === 'function' && document.getElementById('zoom-modal')?.classList.contains('is-open')) {
      closeZoomLightbox(true);
    }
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
    if (e.key === 'Escape') {
      if (document.getElementById('zoom-modal')?.classList.contains('is-open')) {
        if (typeof closeZoomLightbox === 'function') closeZoomLightbox();
        return;
      }
      closeAllOverlays();
    }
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
  var closeBagBtn = document.getElementById('close-bag-drawer');
  if (closeBagBtn) closeBagBtn.addEventListener('click', closeAllOverlays);
  var closePdpReaderBtn = document.getElementById('close-pdp-reader');
  if (closePdpReaderBtn) closePdpReaderBtn.addEventListener('click', closeAllOverlays);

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
        state.filters.colors = [];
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

  // Mobile Drawer Accordions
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
     COUNTRY & LANGUAGE LOCALIZATION (Compact 2-Dropdown Modal + AR / ARS)
     ======================================================================== */
  function applyI18nToDom() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
  }

  function getCountryDef(countryName) {
    for (var i = 0; i < COUNTRY_DEFS.length; i++) {
      if (COUNTRY_DEFS[i].name === countryName) return COUNTRY_DEFS[i];
    }
    return COUNTRY_DEFS[0] || { name: 'Spain', code: 'ES', currency: 'EUR', currencies: ['EUR'] };
  }

  function formatCountryOption(cDef) {
    var curDef = DATA.currencies[cDef.currency] || DATA.currencies.EUR;
    var sym = curDef.shortSymbol !== undefined ? curDef.shortSymbol : curDef.symbol.trim();
    return cDef.name + ' · ' + curDef.code + (sym ? ' (' + sym + ')' : '');
  }

  function syncLocaleCurrencyField(countryName, preferredCurrency) {
    var cDef = getCountryDef(countryName);
    var avail = Array.isArray(cDef.currencies) && cDef.currencies.length ? cDef.currencies : [cDef.currency];
    var fieldEl = document.getElementById('locale-currency-field');
    var curSelect = document.getElementById('locale-currency-select');
    if (!fieldEl || !curSelect) return;

    curSelect.innerHTML = avail.map(function (code) {
      var curDef = DATA.currencies[code];
      var lbl = curDef ? curDef.label : code;
      return '<option value="' + esc(code) + '">' + esc(lbl) + '</option>';
    }).join('');

    var chosenCur = avail.indexOf(preferredCurrency) !== -1 ? preferredCurrency : avail[0];
    curSelect.value = chosenCur;
    fieldEl.hidden = avail.length <= 1;
  }

  function syncLocaleUi() {
    var cDef = getCountryDef(state.country);
    var cur = DATA.currencies[state.currency] || DATA.currencies.EUR;
    var countryCode = cDef.code || cur.regionLabel || 'EU';
    var headerLabel = countryCode + ' / ' + cur.code;

    document.querySelectorAll('[data-locale-label]').forEach(function (el) {
      el.textContent = headerLabel;
    });
    document.querySelectorAll('[data-mob-locale-label]').forEach(function (el) {
      el.textContent = state.country + ' / ' + cur.code;
    });

    var countrySel = document.getElementById('locale-country-select');
    if (countrySel) {
      if (!countrySel.options.length) {
        countrySel.innerHTML = COUNTRY_DEFS.map(function (c) {
          return '<option value="' + esc(c.name) + '">' + esc(formatCountryOption(c)) + '</option>';
        }).join('');
      }
      countrySel.value = cDef.name;
    }

    var langSel = document.getElementById('locale-lang-select');
    if (langSel) {
      langSel.value = state.lang;
    }

    syncLocaleCurrencyField(cDef.name, cur.code);
    applyI18nToDom();
    var applyBtnEl = document.getElementById('filter-apply-btn');
    if (applyBtnEl) applyBtnEl.textContent = formatFilterApplyLabel(getFilteredSkus().length);
    if (typeof syncSortDropdownUi === 'function') syncSortDropdownUi();
    if (window.TULULUM_MOTION) window.TULULUM_MOTION.syncThreadLines();
  }

  function refreshActiveViewsAfterLocale() {
    syncLocaleUi();
    renderBagDrawer();
    if (filterDrawer && filterDrawer.classList.contains('is-open')) renderFilterDrawer();
    if (isViewActive('view-collection')) renderCollection();
    if (isViewActive('view-product')) renderProductPage(pdpState.skuId);
    if (isViewActive('view-wishlist')) renderWishlistPage();
    if (isViewActive('view-start-return')) renderStartReturnPage(activeReturnOrderRef);
    if (isViewActive('view-bag')) renderBagPage();
    if (isViewActive('view-checkout')) renderCheckout();
    if (isViewActive('view-order-confirmed')) renderOrderConfirmed();
  }

  var countrySelect = document.getElementById('locale-country-select');
  if (countrySelect) {
    countrySelect.addEventListener('change', function () {
      var cDef = getCountryDef(countrySelect.value);
      syncLocaleCurrencyField(cDef.name, cDef.currency);
    });
  }

  var localeForm = document.getElementById('locale-form');
  if (localeForm) {
    localeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var chosenCountry = countrySelect ? countrySelect.value : state.country;
      var cDef = getCountryDef(chosenCountry);
      var avail = Array.isArray(cDef.currencies) && cDef.currencies.length ? cDef.currencies : [cDef.currency];
      var curSelect = document.getElementById('locale-currency-select');
      var chosenCur = (avail.length > 1 && curSelect && avail.indexOf(curSelect.value) !== -1)
        ? curSelect.value
        : avail[0];
      var langSelect = document.getElementById('locale-lang-select');
      var chosenLang = langSelect && UI_I18N[langSelect.value] ? langSelect.value : state.lang;

      state.country = cDef.name;
      state.currency = DATA.currencies[chosenCur] ? chosenCur : cDef.currency;
      state.lang = chosenLang;
      state.localeChosen = true;
      saveState();
      refreshActiveViewsAfterLocale();
      closeAllOverlays();
      showToast((cDef.code || state.country) + ' / ' + state.currency);
    });
  }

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
              '<button type="button" data-bag-dec="' + idx + '" aria-label="Decrease quantity"><svg class="tll-icon tll-icon--sm" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6H10" stroke="currentColor" stroke-width="1"/></svg></button>' +
              '<span>' + item.qty + '</span>' +
              '<button type="button" data-bag-inc="' + idx + '" aria-label="Increase quantity"><svg class="tll-icon tll-icon--sm" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 2V10M2 6H10" stroke="currentColor" stroke-width="1"/></svg></button>' +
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
      '<p style="margin:4px 0 16px; font-size:13.5px; color:var(--ink-muted);">' + esc(t('bag.shippingNote')) + '</p>' +
      '<div style="display:flex; flex-direction:column; gap:10px;">' +
        '<a href="#checkout" class="btn-square btn-buy-primary btn-square--full" data-close-bag-nav>' + esc(t('bag.checkout')) + '</a>' +
        '<a href="#bag" class="btn-square btn-square--outline btn-square--full" data-close-bag-nav>' + esc(t('bag.viewFull')) + '</a>' +
      '</div>';
    wireBagItemEvents(foot);
  }

  /* ========================================================================
     RIGHT-SIDE FILTER DRAWER (Category + Size + Color + Sort by)
     ======================================================================== */
  function renderFilterDrawer() {
    var sortWrap = document.getElementById('filter-sort-list');
    var catWrap = document.getElementById('filter-categories-list');
    var colorWrap = document.getElementById('filter-colors-list');
    var sizeWrap = document.getElementById('filter-sizes-list');
    var applyBtn = document.getElementById('filter-apply-btn');
    if (!catWrap || !sizeWrap) return;

    var checkSvg = '<span class="filter-item-check"><svg class="tll-icon tll-icon--sm" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6.2L4.8 9L10 3" stroke="currentColor" stroke-width="1"/></svg></span>';

    if (sortWrap) {
      var sortDefs = [
        { key: 'featured', label: t('sort.featured') },
        { key: 'price-asc', label: t('sort.asc') },
        { key: 'price-desc', label: t('sort.desc') }
      ];
      sortWrap.innerHTML = sortDefs.map(function (s) {
        var act = state.sort === s.key ? ' is-active' : '';
        return (
          '<button type="button" class="filter-cat-btn' + act + '" data-filter-sort="' + esc(s.key) + '">' +
            '<span>' + esc(s.label) + '</span>' +
            '<span class="filter-item-meta">' + (act ? checkSvg : '') + '</span>' +
          '</button>'
        );
      }).join('');
      sortWrap.querySelectorAll('[data-filter-sort]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.sort = btn.getAttribute('data-filter-sort') || 'featured';
          saveState();
          if (typeof syncSortDropdownUi === 'function') syncSortDropdownUi();
          renderFilterDrawer();
          renderCollection();
        });
      });
    }

    catWrap.innerHTML = CATEGORY_DEFS.map(function (c) {
      var cnt = getFilteredSkus(c.key, state.filters.sizes, state.filters.colors).length;
      var active = state.filters.category === c.key ? ' is-active' : '';
      return (
        '<button type="button" class="filter-cat-btn' + active + '" data-filter-cat="' + esc(c.key) + '">' +
          '<span>' + esc(t(c.labelKey)) + '</span>' +
          '<span class="filter-item-meta">' + (active ? checkSvg : '') + '<span class="filter-item-count">' + cnt + '</span></span>' +
        '</button>'
      );
    }).join('');

    if (colorWrap) {
      colorWrap.innerHTML = COLOR_DEFS.map(function (col) {
        var cnt = getFilteredSkus(state.filters.category, state.filters.sizes, [col.key]).length;
        var active = state.filters.colors.indexOf(col.key) !== -1;
        var emptyCls = cnt === 0 && !active ? ' is-empty' : '';
        var lbl = getDisplayColorLabel(col.key);
        return (
          '<button type="button" class="filter-color-btn' + (active ? ' is-active' : '') + emptyCls + '" data-filter-color="' + esc(col.key) + '" aria-pressed="' + (active ? 'true' : 'false') + '" aria-label="' + esc(lbl + ' (' + cnt + ')') + '">' +
            '<span class="filter-color-main">' +
              '<span class="filter-color-swatch" style="--swatch-hex:' + esc(col.hex) + ';"></span>' +
              '<span class="filter-color-name">' + esc(lbl) + '</span>' +
            '</span>' +
          '</button>'
        );
      }).join('');
      colorWrap.querySelectorAll('[data-filter-color]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var colKey = btn.getAttribute('data-filter-color');
          var idx = state.filters.colors.indexOf(colKey);
          if (idx === -1) state.filters.colors.push(colKey);
          else state.filters.colors.splice(idx, 1);
          saveState();
          renderFilterDrawer();
          renderCollection();
        });
      });
    }

    sizeWrap.innerHTML = SIZE_LIST.map(function (sz) {
      var active = state.filters.sizes.indexOf(sz) !== -1 ? ' is-active' : '';
      return '<button type="button" class="filter-size-btn' + active + '" data-filter-size="' + esc(sz) + '"><span class="filter-size-label">' + esc(sz) + '</span></button>';
    }).join('');

    var matching = getFilteredSkus().length;
    if (applyBtn) {
      applyBtn.textContent = formatFilterApplyLabel(matching);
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
      var body = filterDrawer ? filterDrawer.querySelector('.drawer__body') : null;
      if (body) body.scrollTop = 0;
      openDrawer(filterDrawer);
    });
  }
  if (closeFilterBtn) closeFilterBtn.addEventListener('click', closeAllOverlays);
  if (filterApplyBtn) filterApplyBtn.addEventListener('click', closeAllOverlays);
  if (filterClearBtn) {
    filterClearBtn.addEventListener('click', function () {
      state.filters.category = 'all';
      state.filters.sizes = [];
      state.filters.colors = [];
      state.sort = 'featured';
      saveState();
      if (typeof syncSortDropdownUi === 'function') syncSortDropdownUi();
      renderFilterDrawer();
      renderCollection();
    });
  }

  /* ========================================================================
     WISHLIST STATE & INTERACTIONS (01. Terracotta Heart, 180ms, Guest + Account)
     ======================================================================== */
  function isWishlisted(skuId) {
    return state.wishlist.indexOf(skuId) !== -1;
  }

  function buildHeartBtnHtml(skuId, skuName) {
    var active = isWishlisted(skuId);
    return (
      '<button type="button" class="wishlist-btn' + (active ? ' is-active' : '') + '" data-wishlist-toggle="' + esc(skuId) + '" aria-pressed="' + (active ? 'true' : 'false') + '" aria-label="' + esc((active ? 'Remove from Wishlist: ' : 'Save to Wishlist: ') + (skuName || '')) + '">' +
        '<svg class="wishlist-btn__svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
          '<path class="wishlist-btn__path" d="M8 13.7C8 13.7 2.2 10.1 2.2 5.7C2.2 3.8 3.6 2.5 5.3 2.5C6.4 2.5 7.4 3.1 8 4.1C8.6 3.1 9.6 2.5 10.7 2.5C12.4 2.5 13.8 3.8 13.8 5.7C13.8 10.1 8 13.7 8 13.7Z"/>' +
        '</svg>' +
      '</button>'
    );
  }

  function syncWishlistUi() {
    var count = state.wishlist.length;
    document.querySelectorAll('[data-wishlist-badge]').forEach(function (el) {
      el.hidden = count === 0;
      el.textContent = String(count);
    });
    document.querySelectorAll('[data-wishlist-text-count]').forEach(function (el) {
      el.textContent = count > 0 ? String(count) : '';
    });
    document.querySelectorAll('[data-wishlist-toggle]').forEach(function (btn) {
      var id = btn.getAttribute('data-wishlist-toggle');
      var act = isWishlisted(id);
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-pressed', String(act));
    });
  }

  function toggleWishlist(skuId, triggerBtn) {
    if (!skuId) return;
    var idx = state.wishlist.indexOf(skuId);
    var added = idx === -1;
    if (added) state.wishlist.push(skuId);
    else state.wishlist.splice(idx, 1);

    if (state.account && state.account.signedIn) {
      state.account.savedWishlist = state.wishlist.slice();
    }
    saveState();
    syncWishlistUi();

    document.querySelectorAll('[data-wishlist-toggle="' + skuId + '"]').forEach(function (btn) {
      btn.classList.remove('is-animating');
      void btn.offsetWidth;
      btn.classList.add('is-animating');
      window.setTimeout(function () {
        btn.classList.remove('is-animating');
      }, 200);
    });
    if (triggerBtn) triggerBtn.focus();

    if (isViewActive('view-wishlist')) renderWishlistPage();
    var copy = (DATA.cardUiCopy && (DATA.cardUiCopy[state.lang] || DATA.cardUiCopy.en)) || {};
    showToast(added ? (copy.wishlistAdded || 'Saved to Wishlist') : (copy.wishlistRemoved || 'Removed from Wishlist'));
  }

  function wireWishlistButtons(scope) {
    (scope || document).querySelectorAll('[data-wishlist-toggle]').forEach(function (btn) {
      if (btn._wishBound) return;
      btn._wishBound = true;
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(btn.getAttribute('data-wishlist-toggle'), btn);
      });
    });
  }

  /* ========================================================================
     VIEW 2: SHOP / COLLECTION RENDERER (Desktop 3|4 + Mobile 1x|2x)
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

    var quickSizesHtml = (sku.sizes || []).map(function (sz) {
      var dis = sz.status === 'out-of-stock' ? ' disabled' : '';
      return '<button type="button" class="quick-size-btn" data-quick-add="' + esc(sku.id) + '" data-size="' + esc(sz.size) + '"' + dis + '>' + esc(sz.size) + '</button>';
    }).join('');

    return (
      '<article class="product-card" data-sku-card="' + esc(sku.id) + '">' +
        '<div class="product-card__media" data-open-pdp="' + esc(sku.id) + '">' +
          '<img class="product-card__img" src="' + esc(currentSlide.src) + '" alt="' + esc(sku.name) + '" loading="lazy" />' +
          buildHeartBtnHtml(sku.id, sku.name) +
          (gallery.length > 1
            ? '<button type="button" class="product-card__arrow product-card__arrow--prev" data-slide-step="-1" data-sku="' + esc(sku.id) + '" aria-label="Previous photo">' +
                '<svg class="tll-icon tll-icon--md" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10.5 3L5.5 8L10.5 13" stroke="currentColor" stroke-width="1"/></svg>' +
              '</button>' +
              '<button type="button" class="product-card__arrow product-card__arrow--next" data-slide-step="1" data-sku="' + esc(sku.id) + '" aria-label="Next photo">' +
                '<svg class="tll-icon tll-icon--md" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5.5 3L10.5 8L5.5 13" stroke="currentColor" stroke-width="1"/></svg>' +
              '</button>'
            : '') +
          '<div class="product-card__quickbar" aria-label="Quick Add Size">' + quickSizesHtml + '</div>' +
        '</div>' +
        '<div class="product-card__meta">' +
          '<div class="product-card__row">' +
            '<a href="#product/' + esc(sku.id) + '" class="product-card__title">' + esc(sku.name) + '</a>' +
            '<span class="product-card__price">' + esc(DATA.formatPrice(sku, state.currency)) + '</span>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function stepCardSlide(gridEl, skuId, step) {
    var sku = getSkuById(skuId);
    if (!sku) return;
    var gal = DATA.getCardGalleryForColor(sku, cardColors[skuId] || sku.colorway);
    if (gal.length < 2) return;
    var cur = cardSlideIdx[skuId] || 0;
    cardSlideIdx[skuId] = (cur + step + gal.length) % gal.length;
    var img = gridEl.querySelector('[data-sku-card="' + skuId + '"] .product-card__img');
    if (img) img.src = gal[cardSlideIdx[skuId]].src;
  }

  var savedCollectionScrollY = 0;

  function wireCardGridEvents(gridEl) {
    if (!gridEl) return;

    function launchPdpWithFlight(skuId, cardEl) {
      if (isViewActive('view-collection')) {
        savedCollectionScrollY = window.scrollY || window.pageYOffset || 0;
      }
      var imgEl = cardEl ? cardEl.querySelector('.product-card__img') : null;
      if (window.TULULUM_MOTION && imgEl) {
        window.TULULUM_MOTION.captureCardFlight(skuId, imgEl);
      }
    }

    wireWishlistButtons(gridEl);

    gridEl.querySelectorAll('[data-open-pdp]').forEach(function (media) {
      var startX = 0;
      var startY = 0;
      var swiped = false;
      media.addEventListener('touchstart', function (e) {
        if (!e.touches || !e.touches[0]) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        swiped = false;
      }, { passive: true });
      media.addEventListener('touchend', function (e) {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        var dx = e.changedTouches[0].clientX - startX;
        var dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) {
          swiped = true;
          stepCardSlide(gridEl, media.getAttribute('data-open-pdp'), dx < 0 ? 1 : -1);
        }
      }, { passive: true });
      media.addEventListener('click', function (e) {
        if (swiped || e.target.closest('[data-slide-step]') || e.target.closest('[data-quick-add]') || e.target.closest('[data-wishlist-toggle]')) {
          swiped = false;
          return;
        }
        var skuId = media.getAttribute('data-open-pdp');
        launchPdpWithFlight(skuId, media.closest('.product-card'));
        window.location.hash = '#product/' + skuId;
      });
    });

    gridEl.querySelectorAll('.product-card__title').forEach(function (link) {
      link.addEventListener('click', function () {
        var card = link.closest('.product-card');
        var skuId = card ? card.getAttribute('data-sku-card') : '';
        if (skuId) launchPdpWithFlight(skuId, card);
      });
    });

    gridEl.querySelectorAll('[data-slide-step]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        stepCardSlide(gridEl, btn.getAttribute('data-sku'), Number(btn.getAttribute('data-slide-step')));
      });
    });

    gridEl.querySelectorAll('[data-quick-add]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        addToBag(btn.getAttribute('data-quick-add'), btn.getAttribute('data-size'), cardColors[btn.getAttribute('data-quick-add')]);
      });
    });
  }

  function syncSortDropdownUi() {
    var wrap = document.getElementById('sort-dropdown');
    var labelEl = document.getElementById('sort-dropdown-label');
    var hiddenSel = document.getElementById('collection-sort');
    var keyMap = { featured: 'sort.featured', 'price-asc': 'sort.asc', 'price-desc': 'sort.desc' };
    var activeKey = keyMap[state.sort] || 'sort.featured';
    if (labelEl) {
      labelEl.setAttribute('data-i18n', activeKey);
      labelEl.textContent = t(activeKey);
    }
    if (hiddenSel) hiddenSel.value = state.sort;
    if (wrap) {
      wrap.querySelectorAll('[data-sort-value]').forEach(function (opt) {
        var sel = opt.getAttribute('data-sort-value') === state.sort;
        opt.classList.toggle('is-selected', sel);
        opt.setAttribute('aria-selected', String(sel));
      });
    }
  }

  function renderCollection() {
    var grid = document.getElementById('collection-grid');
    var titleEl = document.getElementById('collection-title');
    var crumbEl = document.getElementById('collection-breadcrumb');
    var chipsEl = document.getElementById('active-filter-chips');
    var badgeEl = document.getElementById('filter-count-badge');
    if (!grid) return;

    var cat = state.filters.category || 'all';
    var selColors = Array.isArray(state.filters.colors) ? state.filters.colors : [];
    var catLabel = cat === 'all' ? 'Between Places SS27' : getDisplayCategoryLabel(cat);
    if (titleEl) titleEl.textContent = catLabel;
    if (crumbEl) crumbEl.textContent = cat === 'all' ? 'Between Places SS27' : 'Between Places SS27 / ' + catLabel;

    var items = getFilteredSkus();

    var activeCount = (cat !== 'all' ? 1 : 0) + state.filters.sizes.length + selColors.length;
    if (badgeEl) {
      badgeEl.hidden = activeCount === 0;
      badgeEl.textContent = '(' + activeCount + ')';
    }

    if (chipsEl) {
      if (activeCount === 0) {
        chipsEl.hidden = true;
        chipsEl.innerHTML = '';
      } else {
        chipsEl.hidden = false;
        var closeSvg = '<svg class="tll-icon tll-icon--sm" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" stroke="currentColor" stroke-width="1"/></svg>';
        var chips = '';
        if (cat !== 'all') {
          chips += '<button type="button" class="filter-chip" data-clear-cat><span>' + esc(t('filter.category')) + ': ' + esc(catLabel) + '</span>' + closeSvg + '</button>';
        }
        state.filters.sizes.forEach(function (sz) {
          chips += '<button type="button" class="filter-chip" data-clear-size="' + esc(sz) + '"><span>' + esc(t('filter.size')) + ': ' + esc(sz) + '</span>' + closeSvg + '</button>';
        });
        selColors.forEach(function (colKey) {
          chips += '<button type="button" class="filter-chip" data-clear-color="' + esc(colKey) + '"><span>' + esc(t('filter.color')) + ': ' + esc(getDisplayColorLabel(colKey)) + '</span>' + closeSvg + '</button>';
        });
        chips += '<button type="button" class="link-underlined" id="chips-reset-all">' + esc(t('filter.clear')) + '</button>';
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
        chipsEl.querySelectorAll('[data-clear-color]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var ck = btn.getAttribute('data-clear-color');
            state.filters.colors = state.filters.colors.filter(function (x) { return x !== ck; });
            saveState();
            renderCollection();
          });
        });
        var resetAll = document.getElementById('chips-reset-all');
        if (resetAll) {
          resetAll.addEventListener('click', function () {
            state.filters.category = 'all';
            state.filters.sizes = [];
            state.filters.colors = [];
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
    grid.classList.toggle('catalog-grid--mob-1', state.mobileCols === 1);

    document.querySelectorAll('[data-grid-cols]').forEach(function (b) {
      var cols = Number(b.getAttribute('data-grid-cols'));
      var act = cols === state.gridCols;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-pressed', String(act));
    });

    document.querySelectorAll('[data-mobile-cols]').forEach(function (b) {
      var cols = Number(b.getAttribute('data-mobile-cols'));
      var act = cols === state.mobileCols;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-pressed', String(act));
    });

    syncSortDropdownUi();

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
          state.filters.colors = [];
          saveState();
          renderCollection();
        });
      }
      return;
    }

    grid.innerHTML = items.map(buildProductCardHtml).join('');
    wireCardGridEvents(grid);
    if (window.TULULUM_MOTION) window.TULULUM_MOTION.syncThreadLines();
  }

  document.querySelectorAll('[data-card-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var nextMode = btn.getAttribute('data-card-mode') === 'product' ? 'product' : 'model';
      if (state.cardMode === nextMode) return;
      state.cardMode = nextMode;
      cardSlideIdx = {};
      saveState();

      document.querySelectorAll('[data-card-mode]').forEach(function (b) {
        var act = b.getAttribute('data-card-mode') === state.cardMode;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-pressed', String(act));
      });
      if (window.TULULUM_MOTION) window.TULULUM_MOTION.syncThreadLines();

      var grid = document.getElementById('collection-grid');
      if (grid && grid.querySelector('.product-card') && window.TULULUM_MOTION && window.TULULUM_MOTION.isEnabled('thread')) {
        window.TULULUM_MOTION.animateModeReveal(grid, function () {
          grid.querySelectorAll('.product-card').forEach(function (card) {
            var sku = getSkuById(card.getAttribute('data-sku-card'));
            if (!sku) return;
            var gal = DATA.getCardGalleryForColor(sku, cardColors[sku.id] || sku.colorway);
            var idx = DATA.getDefaultSlideIdx(sku, state.cardMode, gal);
            cardSlideIdx[sku.id] = idx;
            var img = card.querySelector('.product-card__img');
            if (img && gal[idx]) img.src = gal[idx].src;
          });
        });
      } else {
        renderCollection();
      }
    });
  });

  document.querySelectorAll('[data-grid-cols]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var nextCols = Number(btn.getAttribute('data-grid-cols')) === 4 ? 4 : 3;
      if (state.gridCols === nextCols) return;
      state.gridCols = nextCols;
      saveState();

      document.querySelectorAll('[data-grid-cols]').forEach(function (b) {
        var act = Number(b.getAttribute('data-grid-cols')) === state.gridCols;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-pressed', String(act));
      });
      if (window.TULULUM_MOTION) window.TULULUM_MOTION.syncThreadLines();

      var grid = document.getElementById('collection-grid');
      if (grid && grid.querySelector('.product-card') && window.TULULUM_MOTION) {
        window.TULULUM_MOTION.animateGridFlip(grid, function () {
          grid.classList.toggle('catalog-grid--4', state.gridCols === 4);
        });
      } else {
        renderCollection();
      }
    });
  });

  document.querySelectorAll('[data-mobile-cols]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var nextCols = Number(btn.getAttribute('data-mobile-cols')) === 1 ? 1 : 2;
      if (state.mobileCols === nextCols) return;
      state.mobileCols = nextCols;
      saveState();

      document.querySelectorAll('[data-mobile-cols]').forEach(function (b) {
        var act = Number(b.getAttribute('data-mobile-cols')) === state.mobileCols;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-pressed', String(act));
      });
      if (window.TULULUM_MOTION) window.TULULUM_MOTION.syncThreadLines();

      var grid = document.getElementById('collection-grid');
      if (grid && grid.querySelector('.product-card') && window.TULULUM_MOTION) {
        window.TULULUM_MOTION.animateGridFlip(grid, function () {
          grid.classList.toggle('catalog-grid--mob-1', state.mobileCols === 1);
        });
      } else {
        renderCollection();
      }
    });
  });

  var sortWrap = document.getElementById('sort-dropdown');
  var sortTrigger = document.getElementById('sort-dropdown-trigger');
  var sortSelect = document.getElementById('collection-sort');
  function closeSortDropdown() {
    if (!sortWrap || !sortTrigger) return;
    sortWrap.classList.remove('is-open');
    sortTrigger.setAttribute('aria-expanded', 'false');
  }
  if (sortWrap && sortTrigger) {
    sortTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = sortWrap.classList.toggle('is-open');
      sortTrigger.setAttribute('aria-expanded', String(open));
    });
    sortWrap.querySelectorAll('[data-sort-value]').forEach(function (opt) {
      opt.addEventListener('click', function () {
        state.sort = opt.getAttribute('data-sort-value') || 'featured';
        saveState();
        closeSortDropdown();
        renderCollection();
      });
    });
    sortWrap.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeSortDropdown();
        sortTrigger.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('#sort-dropdown')) closeSortDropdown();
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      saveState();
      renderCollection();
    });
  }

  /* ========================================================================
     VIEW 3: PRODUCT DETAIL PAGE (Wishlist + Tactile Loupe + Fullscreen Zoom)
     ======================================================================== */
  function wirePdpLoupe(frameEl, imgEl, slide) {
    var loupe = document.getElementById('pdp-loupe');
    if (!frameEl || !imgEl || !loupe || !slide) return;
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var src = slide.hiresSrc || slide.src;
    loupe.style.backgroundImage = 'url("' + src.replace(/"/g, '%22') + '")';

    frameEl.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') {
        loupe.classList.remove('is-active');
        return;
      }
      if (e.target.closest('button')) {
        loupe.classList.remove('is-active');
        return;
      }
      var rect = frameEl.getBoundingClientRect();
      var cw = rect.width;
      var ch = rect.height;
      if (!cw || !ch) return;

      var nw = imgEl.naturalWidth || 1200;
      var nh = imgEl.naturalHeight || 1600;
      var ratio = Math.max(cw / nw, ch / nh);
      var dw = nw * ratio;
      var dh = nh * ratio;
      var ox = (cw - dw) * 0.5;
      var oy = (ch - dh) * 0.14;

      var mx = e.clientX - rect.left;
      var my = e.clientY - rect.top;
      var lw = 190;
      var pad = 6;
      var left = Math.max(pad, Math.min(cw - lw - pad, mx - lw / 2));
      var top = Math.max(pad, Math.min(ch - lw - pad, my - lw / 2));

      var zoom = 2;
      var bgX = (lw / 2) - (mx - ox) * zoom;
      var bgY = (lw / 2) - (my - oy) * zoom;

      loupe.style.left = left.toFixed(1) + 'px';
      loupe.style.top = top.toFixed(1) + 'px';
      loupe.style.backgroundSize = (dw * zoom).toFixed(1) + 'px ' + (dh * zoom).toFixed(1) + 'px';
      loupe.style.backgroundPosition = bgX.toFixed(1) + 'px ' + bgY.toFixed(1) + 'px';
      loupe.classList.add('is-active');
    });

    frameEl.addEventListener('pointerleave', function () {
      loupe.classList.remove('is-active');
    });
  }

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
      else stockHint = t('pdp.size') + ' ' + pdpState.size + ' · In stock · Tracked international dispatch';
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
          '<div class="pair-section__head">' +
            '<p class="section-eyebrow">' + esc(t('pdp.pairSub')) + '</p>' +
            '<h2 class="display-heading" style="font-size: clamp(22px, 2.2vw, 30px);">' + esc(t('pdp.pairWith')) + '</h2>' +
          '</div>' +
          '<div class="catalog-grid" id="pdp-pair-grid">' + pairSkus.map(buildProductCardHtml).join('') + '</div>' +
        '</div>'
      : '';

    var pdpNavArrows = gallery.length > 1
      ? '<button type="button" id="pdp-prev-btn" class="pdp-gallery-arrow pdp-gallery-arrow--prev" data-pdp-step="-1" aria-label="Previous photo">' +
          '<svg class="tll-icon tll-icon--md" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10.5 3L5.5 8L10.5 13" stroke="currentColor" stroke-width="1"/></svg>' +
        '</button>' +
        '<button type="button" id="pdp-next-btn" class="pdp-gallery-arrow pdp-gallery-arrow--next" data-pdp-step="1" aria-label="Next photo">' +
          '<svg class="tll-icon tll-icon--md" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5.5 3L10.5 8L5.5 13" stroke="currentColor" stroke-width="1"/></svg>' +
        '</button>' +
        '<span class="pdp-gallery-counter" aria-live="polite">' + (pdpState.slideIdx + 1) + ' / ' + gallery.length + '</span>'
      : '';

    wrap.innerHTML =
      '<nav class="breadcrumbs pdp-crumb-bar" aria-label="Breadcrumbs">' +
        '<a href="#home">' + esc(t('nav.home')) + '</a><span>/</span>' +
        '<a href="#collection">Between Places SS27</a><span>/</span>' +
        '<a href="' + esc(catHref) + '" data-pdp-cat-crumb="' + esc(catKey) + '">' + esc(catLabel) + '</a><span>/</span>' +
        '<span>' + esc(sku.name) + '</span>' +
      '</nav>' +

      '<div class="pdp-layout">' +
        '<div class="pdp-gallery">' +
          '<div class="pdp-main-frame" id="pdp-main-frame">' +
            '<img id="pdp-main-img" class="pdp-main-img" src="' + esc(mainSlide.src) + '" alt="' + esc(sku.name) + '" />' +
            buildHeartBtnHtml(sku.id, sku.name) +
            '<div id="pdp-loupe" class="pdp-loupe" aria-hidden="true"></div>' +
            pdpNavArrows +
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
                '<button type="submit" class="btn-square btn-buy-primary" style="min-height:44px;padding:0 18px;">' + esc(t('pdp.notifyMe')) + '</button>' +
              '</form>'
            : '<button type="button" id="pdp-add-btn" class="btn-square btn-buy-primary btn-square--full">' + esc(t('pdp.addToBag')) + '</button>') +

          '<div class="pdp-delivery-note">' +
            '<span>' + esc(t('pdp.deliveryNote')) + '</span>' +
            '<a href="#shipping" class="link-underlined">' + esc(t('pdp.shippingLink')) + '</a>' +
          '</div>' +

          '<div class="pdp-info-triggers" role="region" aria-label="Product Details">' +
            '<button type="button" class="pdp-info-trigger" data-open-pdp-reader="fabric">' +
              '<span>' + esc(t('pdp.fabricCraft')) + '</span>' +
              '<svg class="tll-icon tll-icon--md pdp-info-trigger__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8H13.5M9.5 3.5L13.5 8L9.5 12.5" stroke="currentColor" stroke-width="1"/></svg>' +
            '</button>' +
            '<button type="button" class="pdp-info-trigger" data-open-pdp-reader="fit">' +
              '<span>' + esc(t('pdp.fitMeas')) + '</span>' +
              '<svg class="tll-icon tll-icon--md pdp-info-trigger__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8H13.5M9.5 3.5L13.5 8L9.5 12.5" stroke="currentColor" stroke-width="1"/></svg>' +
            '</button>' +
            '<button type="button" class="pdp-info-trigger" data-open-pdp-reader="care">' +
              '<span>' + esc(t('pdp.care')) + '</span>' +
              '<svg class="tll-icon tll-icon--md pdp-info-trigger__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8H13.5M9.5 3.5L13.5 8L9.5 12.5" stroke="currentColor" stroke-width="1"/></svg>' +
            '</button>' +
            '<button type="button" class="pdp-info-trigger" data-open-pdp-reader="shipping">' +
              '<span>' + esc(t('pdp.shippingLink')) + '</span>' +
              '<svg class="tll-icon tll-icon--md pdp-info-trigger__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8H13.5M9.5 3.5L13.5 8L9.5 12.5" stroke="currentColor" stroke-width="1"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      pairHtml;

    wrap.querySelectorAll('.breadcrumbs a[href^="#collection"]').forEach(function (crumbLink) {
      crumbLink.addEventListener('click', function () {
        if (crumbLink.hasAttribute('data-pdp-cat-crumb')) {
          state.filters.category = crumbLink.getAttribute('data-pdp-cat-crumb');
          saveState();
        }
        if (window.TULULUM_MOTION) window.TULULUM_MOTION.capturePdpReturn(sku.id);
      });
    });

    wrap.querySelectorAll('[data-pdp-step]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var step = Number(btn.getAttribute('data-pdp-step'));
        pdpState.slideIdx = (pdpState.slideIdx + step + gallery.length) % gallery.length;
        renderProductPage(sku.id);
      });
    });

    var mainFrameEl = document.getElementById('pdp-main-frame');
    var mainImgEl = document.getElementById('pdp-main-img');
    var pdpSwiped = false;
    if (mainFrameEl) {
      wirePdpLoupe(mainFrameEl, mainImgEl, mainSlide);
      if (gallery.length > 1) {
        var pTouchX = 0;
        var pTouchY = 0;
        mainFrameEl.addEventListener('touchstart', function (e) {
          if (!e.touches || !e.touches[0]) return;
          pTouchX = e.touches[0].clientX;
          pTouchY = e.touches[0].clientY;
          pdpSwiped = false;
        }, { passive: true });
        mainFrameEl.addEventListener('touchend', function (e) {
          if (!e.changedTouches || !e.changedTouches[0]) return;
          var dx = e.changedTouches[0].clientX - pTouchX;
          var dy = e.changedTouches[0].clientY - pTouchY;
          if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) {
            pdpSwiped = true;
            var step = dx < 0 ? 1 : -1;
            pdpState.slideIdx = (pdpState.slideIdx + step + gallery.length) % gallery.length;
            renderProductPage(sku.id);
          }
        }, { passive: true });
      }
      mainFrameEl.addEventListener('click', function (e) {
        if (pdpSwiped || e.target.closest('button')) {
          pdpSwiped = false;
          return;
        }
        openZoomLightbox(sku, pdpState.slideIdx);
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

    wireWishlistButtons(wrap);
    wireSizeGuideButtons(wrap, sku);
    wrap.querySelectorAll('[data-open-pdp-reader]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openPdpInfoDrawer(sku, btn.getAttribute('data-open-pdp-reader'));
      });
    });
    wireAccordions(wrap);
    var pairGrid = document.getElementById('pdp-pair-grid');
    if (pairGrid) wireCardGridEvents(pairGrid);
  }

  function buildPdpReaderTabContent(sku, tabKey) {
    var gallery = DATA.getCardGalleryForColor(sku, pdpState.skuId === sku.id ? pdpState.colorName : sku.colorway);
    var drapeSrc = (sku.altImage || (gallery[1] && gallery[1].src) || sku.image);
    var macroSrc = sku.macroImage || (gallery[gallery.length - 1] && gallery[gallery.length - 1].src) || sku.image;

    if (tabKey === 'fabric') {
      var craftList = (sku.craftDetails || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
      return (
        '<p style="margin:0 0 8px;"><strong>' + esc(sku.fabricComposition) + '</strong></p>' +
        '<p style="margin:0 0 16px; color:var(--tll-ink-secondary);">' + esc(sku.fabricWeight) + '</p>' +
        (craftList ? '<ul>' + craftList + '</ul>' : '') +
        '<div class="pdp-proof-grid">' +
          '<button type="button" class="pdp-proof-tile" data-reader-zoom="' + esc(drapeSrc) + '">' +
            '<span class="pdp-proof-tile__frame"><img src="' + esc(drapeSrc) + '" alt="' + esc(sku.name) + ' drape" loading="lazy" /></span>' +
            '<span class="pdp-proof-tile__label">Fluid Movement</span>' +
          '</button>' +
          '<button type="button" class="pdp-proof-tile" data-reader-zoom="' + esc(macroSrc) + '">' +
            '<span class="pdp-proof-tile__frame"><img src="' + esc(macroSrc) + '" alt="' + esc(sku.name) + ' macro weave" loading="lazy" /></span>' +
            '<span class="pdp-proof-tile__label">Macro Fiber Proof</span>' +
          '</button>' +
        '</div>'
      );
    }

    if (tabKey === 'fit') {
      var meas = sku.measurementsCm || {};
      var measRows = Object.keys(meas).map(function (k) {
        var row = meas[k];
        return '<tr><td><strong>' + esc(k) + '</strong></td><td>' + Object.keys(row).map(function (mKey) { return esc(mKey + ': ' + row[mKey] + ' cm'); }).join(' &middot; ') + '</td></tr>';
      }).join('');
      return (
        '<p style="margin:0 0 18px;">' + esc(sku.modelInfo) + '</p>' +
        '<div class="table-scroll"><table class="data-table"><tbody>' + measRows + '</tbody></table></div>' +
        '<div class="pdp-reader__foot-actions">' +
          '<button type="button" class="btn-square btn-square--outline" data-reader-size-guide>' + esc(t('pdp.sizeGuide')) + '</button>' +
        '</div>'
      );
    }

    if (tabKey === 'care') {
      return (
        '<p style="margin:0 0 16px;">' + esc(sku.careInstructions) + '</p>' +
        '<p style="margin:0; color:var(--tll-ink-secondary);">Store natural flax, silk, and cupro silhouettes on broad hangers away from direct afternoon sunlight to preserve hand-finished seams and fiber texture.</p>'
      );
    }

    return (
      '<p style="margin:0 0 14px;">' + esc(t('pdp.deliveryNote')) + '</p>' +
      '<p style="margin:0 0 16px; color:var(--tll-ink-secondary);">Return shipping costs are paid in full by TULULUM. Unworn pieces with original tags may be returned within 30 days of delivery across EU, UK, US &amp; international destinations.</p>' +
      '<div class="pdp-reader__foot-actions">' +
        '<a href="#shipping" class="link-underlined" data-reader-nav>' + esc(t('care.shipping')) + '</a>' +
        '<a href="#returns" class="link-underlined" data-reader-nav>' + esc(t('care.returns')) + '</a>' +
        '<a href="#start-return" class="link-underlined" data-reader-nav>' + esc(t('care.startReturn')) + '</a>' +
      '</div>'
    );
  }

  function openPdpInfoDrawer(sku, tabKey) {
    if (!pdpInfoDrawer || !sku) return;
    pdpReaderState.sku = sku;
    pdpReaderState.tab = tabKey || 'fabric';

    var labels = {
      fabric: t('pdp.fabricCraft'),
      fit: t('pdp.fitMeas'),
      care: t('pdp.care'),
      shipping: t('pdp.shippingLink')
    };
    var keys = ['fabric', 'fit', 'care', 'shipping'];

    var eyebrowEl = document.getElementById('pdp-reader-eyebrow');
    var titleEl = document.getElementById('pdp-reader-title');
    var tabsEl = document.getElementById('pdp-reader-tabs');
    var bodyEl = document.getElementById('pdp-reader-body');
    if (eyebrowEl) eyebrowEl.textContent = 'Between Places SS27 · ' + sku.name;
    if (titleEl) titleEl.textContent = 'Product Details';

    if (tabsEl) {
      tabsEl.innerHTML = keys.map(function (k) {
        var act = k === pdpReaderState.tab;
        return '<button type="button" class="pdp-reader__tab' + (act ? ' is-active' : '') + '" role="tab" aria-selected="' + String(act) + '" data-reader-tab="' + k + '">' + esc(labels[k]) + '</button>';
      }).join('');
      tabsEl.querySelectorAll('[data-reader-tab]').forEach(function (tb) {
        tb.addEventListener('click', function () {
          openPdpInfoDrawer(sku, tb.getAttribute('data-reader-tab'));
        });
      });
    }

    if (bodyEl) {
      bodyEl.innerHTML =
        '<h3 class="pdp-reader__heading">' + esc(labels[pdpReaderState.tab]) + '</h3>' +
        buildPdpReaderTabContent(sku, pdpReaderState.tab);
      bodyEl.scrollTop = 0;

      bodyEl.querySelectorAll('[data-reader-size-guide]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openSizeGuideModal(sku);
        });
      });

      bodyEl.querySelectorAll('[data-reader-nav]').forEach(function (a) {
        a.addEventListener('click', closeAllOverlays);
      });

      bodyEl.querySelectorAll('[data-reader-zoom]').forEach(function (tile) {
        tile.addEventListener('click', function () {
          var targetSrc = tile.getAttribute('data-reader-zoom');
          var gallery = DATA.getCardGalleryForColor(sku, pdpState.skuId === sku.id ? pdpState.colorName : sku.colorway);
          var matchIdx = 0;
          gallery.forEach(function (g, i) { if (g.src === targetSrc) matchIdx = i; });
          openZoomLightbox(sku, matchIdx);
        });
      });
    }

    if (!pdpInfoDrawer.classList.contains('is-open')) {
      openDrawer(pdpInfoDrawer);
    }
    if (closePdpReaderBtn) closePdpReaderBtn.focus();
  }

  /* ========================================================================
     VIEW 3B: WISHLIST PAGE (#wishlist — Save without registration, syncs on Sign-In)
     ======================================================================== */
  function renderWishlistPage() {
    var wrap = document.getElementById('wishlist-container');
    if (!wrap) return;
    var savedSkus = state.wishlist.map(getSkuById).filter(Boolean);

    wrap.innerHTML =
      '<div class="collection-bar">' +
        '<div class="collection-bar__left">' +
          '<nav class="breadcrumbs" aria-label="Breadcrumbs"><a href="#home">' + esc(t('nav.home')) + '</a><span>/</span><span>' + esc(t('wishlist.title')) + '</span></nav>' +
          '<h1 class="display-heading">' + esc(t('wishlist.title')) + '</h1>' +
        '</div>' +
        (state.account.signedIn
          ? '<span style="font-size:13.5px; color:var(--ink-muted);">Synced with ' + esc(state.account.email) + '</span>'
          : '<button type="button" id="wishlist-sync-signin" class="link-underlined">Sign in to sync across devices</button>') +
      '</div>' +
      (!savedSkus.length
        ? '<div class="empty-catalog">' +
            '<p style="margin:0 0 18px; color:var(--ink-muted); font-size:15px;">' + esc(t('wishlist.empty')) + '</p>' +
            '<a href="#collection" class="btn-square btn-buy-primary" data-cat-link="all">' + esc(t('bag.explore')) + '</a>' +
          '</div>'
        : '<div class="catalog-grid' + (state.gridCols === 4 ? ' catalog-grid--4' : '') + (state.mobileCols === 1 ? ' catalog-grid--mob-1' : '') + '" id="wishlist-grid">' +
            savedSkus.map(buildProductCardHtml).join('') +
          '</div>');

    var signBtn = document.getElementById('wishlist-sync-signin');
    if (signBtn) signBtn.addEventListener('click', openAccount);

    var wishGrid = document.getElementById('wishlist-grid');
    if (wishGrid) wireCardGridEvents(wishGrid);
    wireBagItemEvents(wrap);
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

  function setFieldError(inputEl, message) {
    if (!inputEl) return;
    var field = inputEl.closest('.field');
    if (field) {
      field.classList.toggle('is-error', Boolean(message));
      var errEl = field.querySelector('.field__error');
      if (errEl) errEl.textContent = message || '';
    }
    if (message) inputEl.setAttribute('aria-invalid', 'true');
    else inputEl.removeAttribute('aria-invalid');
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
              '<div class="field"><label for="co-email">Email</label><input id="co-email" type="email" required value="' + esc(state.account.email) + '" /><span class="field__error" aria-live="polite"></span></div>' +
              '<div class="field"><label for="co-name">Full name</label><input id="co-name" type="text" required value="' + esc(state.account.name) + '" /><span class="field__error" aria-live="polite"></span></div>' +
            '</div>' +
            '<div class="form-grid-2">' +
              '<div class="field"><label for="co-country">Country / region</label><select id="co-country">' + countryOptions + '</select></div>' +
              '<div class="field"><label for="co-city">City</label><input id="co-city" type="text" required value="Madrid" /><span class="field__error" aria-live="polite"></span></div>' +
            '</div>' +
            '<div class="field" style="margin-bottom:8px;"><label for="co-address">Street address &amp; postal code</label><input id="co-address" type="text" required value="Calle de Claudio Coello 48, 28001" /><span class="field__error" aria-live="polite"></span></div>' +
            '<label class="tll-check-label"><input type="checkbox" class="tll-checkbox" id="co-dispatch-optin" checked /><span>Send tracked dispatch notifications &amp; seasonal atelier notes</span></label>' +
          '</div>' +

          '<div class="checkout-step">' +
            '<h2 class="checkout-step__title">' + esc(t('checkout.step2')) + '</h2>' +
            '<label class="radio-card"><span><input type="radio" class="tll-radio" name="co-delivery" value="standard" checked /><span>Tracked Courier (EU, UK &amp; US)</span></span><strong>' + esc(DATA.formatAmount(12, state.currency)) + '</strong></label>' +
            '<label class="radio-card"><span><input type="radio" class="tll-radio" name="co-delivery" value="express" /><span>Priority Express Courier</span></span><strong>' + esc(DATA.formatAmount(24, state.currency)) + '</strong></label>' +
          '</div>' +

          '<div class="checkout-step">' +
            '<h2 class="checkout-step__title">' + esc(t('checkout.step3')) + '</h2>' +
            '<label class="radio-card"><span><input type="radio" class="tll-radio" name="co-payment" value="card" checked /><span>Card / Apple Pay / Shop Pay</span></span><span>Encrypted</span></label>' +
            '<label class="radio-card"><span><input type="radio" class="tll-radio" name="co-payment" value="klarna" /><span>EU Instant Transfer / Klarna</span></span><span>Available</span></label>' +
          '</div>' +
        '</div>' +

        '<aside class="summary-box">' +
          '<h2 class="checkout-step__title">' + esc(t('checkout.summary')) + '</h2>' +
          summaryItems +
          '<div class="summary-row" style="border-top:1px solid var(--tll-divider);margin-top:8px;padding-top:12px;"><span>' + esc(t('bag.subtotal')) + '</span><span>' + esc(DATA.formatAmount(subtotalEur, state.currency)) + '</span></div>' +
          '<div class="summary-row"><span>' + esc(t('care.shipping')) + '</span><span id="co-ship-label">' + esc(DATA.formatAmount(12, state.currency)) + '</span></div>' +
          '<div class="summary-row summary-row--total"><span>Total</span><span id="co-total-label">' + esc(DATA.formatAmount(subtotalEur + 12, state.currency)) + '</span></div>' +
          '<button type="submit" class="btn-square btn-buy-primary btn-square--full" style="margin-top:20px;">' + esc(t('checkout.complete')) + '</button>' +
          '<div style="text-align:center;"><button type="button" id="co-sim-fail" class="checkout-sim-link">' + esc(t('checkout.simFail')) + '</button></div>' +
          '<p style="margin:12px 0 0;font-size:13.5px;color:var(--ink-muted);">Complimentary 30-day returns covered by TULULUM.</p>' +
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

    ['co-email', 'co-name', 'co-city', 'co-address'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', function () { setFieldError(el, ''); });
    });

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
      var emailEl = document.getElementById('co-email');
      var nameEl = document.getElementById('co-name');
      var cityEl = document.getElementById('co-city');
      var addrEl = document.getElementById('co-address');
      var email = (emailEl.value || '').trim();
      var name = (nameEl.value || '').trim();
      var country = document.getElementById('co-country').value;
      var city = (cityEl.value || '').trim();
      var address = (addrEl.value || '').trim();
      var hasError = false;
      if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        setFieldError(emailEl, 'Please enter a valid email address.');
        hasError = true;
      } else setFieldError(emailEl, '');
      if (name.length < 2) {
        setFieldError(nameEl, 'Please enter your full name.');
        hasError = true;
      } else setFieldError(nameEl, '');
      if (city.length < 2) {
        setFieldError(cityEl, 'Please enter a city.');
        hasError = true;
      } else setFieldError(cityEl, '');
      if (address.length < 4) {
        setFieldError(addrEl, 'Please enter your street address.');
        hasError = true;
      } else setFieldError(addrEl, '');

      if (hasError) {
        showToast('Please check highlighted checkout fields.');
        return;
      }
      var shipEur = getShippingEur();
      var newRef = 'TUL-2027-' + String(Math.floor(1000 + Math.random() * 8999));
      var newOrder = {
        ref: newRef,
        date: '2027-05-18',
        status: 'Processing',
        email: email,
        name: name,
        address: address + ', ' + city + ', ' + country,
        items: state.bag.slice(),
        subtotalEur: subtotalEur,
        shippingEur: shipEur,
        totalEur: subtotalEur + shipEur,
        currency: state.currency
      };
      state.lastOrder = newOrder;
      state.orders.unshift(newOrder);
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
    var order = state.lastOrder || state.orders[0] || DEFAULT_SAMPLE_ORDER;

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
     ACCOUNT (Profile, My Orders -> Order Details -> Start a Return, Wishlist)
     ======================================================================== */
  var accountModalTab = 'profile';
  var accountSelectedOrderRef = '';

  function findOrderByRef(ref) {
    var norm = String(ref || '').trim().replace(/^#/, '').toUpperCase();
    if (!norm) return null;
    for (var i = 0; i < state.orders.length; i++) {
      if (String(state.orders[i].ref || '').toUpperCase() === norm) return state.orders[i];
    }
    return null;
  }

  function mergeWishlistIntoAccount() {
    var combined = state.wishlist.slice();
    (state.account.savedWishlist || []).forEach(function (id) {
      if (combined.indexOf(id) === -1 && getSkuById(id)) combined.push(id);
    });
    state.wishlist = combined;
    state.account.savedWishlist = combined.slice();
    syncWishlistUi();
  }

  function renderAccountModal(tabOverride, orderRefOverride) {
    var body = document.getElementById('account-modal-body');
    if (!body) return;
    if (tabOverride) accountModalTab = tabOverride;
    if (orderRefOverride !== undefined) accountSelectedOrderRef = orderRefOverride;

    if (!state.account.signedIn) {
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
        mergeWishlistIntoAccount();
        saveState();
        renderAccountModal('orders', '');
        if (isViewActive('view-wishlist')) renderWishlistPage();
        showToast('Signed in as ' + state.account.name);
      });
      return;
    }

    var tabsHtml =
      '<div class="account-tabs" role="tablist" aria-label="Account Sections">' +
        '<button type="button" class="account-tab' + (accountModalTab === 'profile' ? ' is-active' : '') + '" data-acc-tab="profile">Profile</button>' +
        '<button type="button" class="account-tab' + (accountModalTab === 'orders' ? ' is-active' : '') + '" data-acc-tab="orders">My Orders (' + state.orders.length + ')</button>' +
        '<button type="button" class="account-tab' + (accountModalTab === 'wishlist' ? ' is-active' : '') + '" data-acc-tab="wishlist">' + esc(t('wishlist.title')) + ' (' + state.wishlist.length + ')</button>' +
      '</div>';

    var contentHtml = '';
    if (accountModalTab === 'orders') {
      var detailOrder = accountSelectedOrderRef ? findOrderByRef(accountSelectedOrderRef) : null;
      if (detailOrder) {
        var detailItemsHtml = (detailOrder.items || []).map(function (it) {
          var sku = getSkuById(it.skuId);
          if (!sku) return '';
          return (
            '<div class="summary-row" style="font-size:14px; align-items:center;">' +
              '<span>' + esc(sku.name) + ' &middot; ' + esc(it.colorName) + ' &middot; ' + esc(t('pdp.size')) + ' ' + esc(it.size) + ' &times;' + it.qty + '</span>' +
              '<strong>' + esc(DATA.formatAmount(sku.priceEur * it.qty, detailOrder.currency)) + '</strong>' +
            '</div>'
          );
        }).join('');
        var matchingReturns = state.returns.filter(function (r) { return r.orderRef === detailOrder.ref; });
        contentHtml =
          '<button type="button" id="acc-orders-back" class="link-underlined" style="margin-bottom:14px; display:inline-block;">&larr; Back to My Orders</button>' +
          '<div class="order-list-card">' +
            '<div class="order-list-card__top">' +
              '<strong>Order #' + esc(detailOrder.ref) + '</strong>' +
              '<span class="order-status-pill">' + esc(detailOrder.status || 'Delivered') + '</span>' +
            '</div>' +
            '<div style="font-size:13.5px; color:var(--ink-muted); margin-bottom:12px;">' + esc(detailOrder.date) + ' &middot; ' + esc(detailOrder.address) + '</div>' +
            detailItemsHtml +
            '<div class="summary-row summary-row--total" style="margin-top:8px;"><span>Total</span><span>' + esc(DATA.formatAmount(detailOrder.totalEur, detailOrder.currency)) + '</span></div>' +
            (matchingReturns.length
              ? '<div style="margin-top:12px; font-size:13px; color:var(--ink-secondary);">Return requested: <strong>' + esc(matchingReturns.map(function (r) { return r.returnRef; }).join(', ')) + '</strong></div>'
              : '') +
          '</div>' +
          '<button type="button" id="acc-start-return-btn" class="btn-square btn-buy-primary btn-square--full" data-acc-return-ref="' + esc(detailOrder.ref) + '">' + esc(t('care.startReturn')) + '</button>';
      } else {
        contentHtml = state.orders.map(function (ord) {
          var itemQty = (ord.items || []).reduce(function (s, it) { return s + (it.qty || 1); }, 0);
          return (
            '<div class="order-list-card">' +
              '<div class="order-list-card__top">' +
                '<strong>Order #' + esc(ord.ref) + '</strong>' +
                '<span class="order-status-pill">' + esc(ord.status || 'Delivered') + '</span>' +
              '</div>' +
              '<div style="font-size:13.5px; color:var(--ink-muted); margin-bottom:12px;">' + esc(ord.date) + ' &middot; ' + itemQty + ' ' + (itemQty === 1 ? 'item' : 'items') + ' &middot; ' + esc(DATA.formatAmount(ord.totalEur, ord.currency)) + '</div>' +
              '<button type="button" class="link-underlined" data-view-order-ref="' + esc(ord.ref) + '">Order Details</button>' +
            '</div>'
          );
        }).join('');
      }
    } else if (accountModalTab === 'wishlist') {
      var wishSkus = state.wishlist.map(getSkuById).filter(Boolean);
      contentHtml = !wishSkus.length
        ? '<p style="color:var(--ink-muted); font-size:14.5px; margin:0 0 18px;">' + esc(t('wishlist.empty')) + '</p>'
        : wishSkus.map(function (sku) {
            return (
              '<div class="order-list-card" style="display:flex; align-items:center; justify-content:space-between; gap:12px;">' +
                '<div><strong>' + esc(sku.name) + '</strong><div style="font-size:13.5px; color:var(--ink-muted);">' + esc(DATA.formatPrice(sku, state.currency)) + '</div></div>' +
                '<a href="#product/' + esc(sku.id) + '" class="link-underlined" data-acc-close-nav>View</a>' +
              '</div>'
            );
          }).join('') +
          '<a href="#wishlist" class="btn-square btn-buy-primary btn-square--full" data-acc-close-nav>Open Full Wishlist</a>';
    } else {
      contentHtml =
        '<p class="section-eyebrow">Atelier Member</p>' +
        '<p style="margin:0 0 6px;font-size:17px;font-weight:500;">' + esc(state.account.name) + '</p>' +
        '<p style="margin:0 0 18px;color:var(--ink-muted);font-size:14.5px;">' + esc(state.account.email) + '</p>' +
        '<div class="info-panel" style="margin-bottom:18px;font-size:14.5px;">Saved Region: <strong>' + esc(state.country) + ' / ' + esc(state.currency) + '</strong> &middot; Orders: <strong>' + state.orders.length + '</strong></div>' +
        '<div style="display:grid; gap:10px;">' +
          '<button type="button" id="account-goto-orders-btn" class="btn-square btn-buy-primary btn-square--full">My Orders</button>' +
          '<button type="button" id="account-signout-btn" class="btn-square btn-square--outline btn-square--full">Sign Out</button>' +
        '</div>';
    }

    body.innerHTML = tabsHtml + contentHtml;

    body.querySelectorAll('[data-acc-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        accountSelectedOrderRef = '';
        renderAccountModal(btn.getAttribute('data-acc-tab'), '');
      });
    });

    body.querySelectorAll('[data-view-order-ref]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderAccountModal('orders', btn.getAttribute('data-view-order-ref'));
      });
    });

    var backBtn = document.getElementById('acc-orders-back');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        renderAccountModal('orders', '');
      });
    }

    var accReturnBtn = document.getElementById('acc-start-return-btn');
    if (accReturnBtn) {
      accReturnBtn.addEventListener('click', function () {
        var ref = accReturnBtn.getAttribute('data-acc-return-ref') || '';
        closeAllOverlays();
        window.location.hash = '#start-return/' + encodeURIComponent(ref);
      });
    }

    body.querySelectorAll('[data-acc-close-nav]').forEach(function (el) {
      el.addEventListener('click', closeAllOverlays);
    });

    var goOrders = document.getElementById('account-goto-orders-btn');
    if (goOrders) {
      goOrders.addEventListener('click', function () {
        renderAccountModal('orders', '');
      });
    }

    var signOutBtn = document.getElementById('account-signout-btn');
    if (signOutBtn) {
      signOutBtn.addEventListener('click', function () {
        state.account.signedIn = false;
        saveState();
        renderAccountModal('profile', '');
        if (isViewActive('view-wishlist')) renderWishlistPage();
      });
    }
  }

  function openAccount(tab) {
    renderAccountModal(tab || 'profile', '');
    openModal('account-modal');
  }

  document.getElementById('header-account-btn')?.addEventListener('click', function () { openAccount('profile'); });
  document.getElementById('mob-account-btn')?.addEventListener('click', function () { openAccount('profile'); });

  document.getElementById('header-wishlist-btn')?.addEventListener('click', function () {
    closeAllOverlays();
    window.location.hash = '#wishlist';
  });
  document.getElementById('mob-wishlist-btn')?.addEventListener('click', function () {
    closeAllOverlays();
    window.location.hash = '#wishlist';
  });

  document.getElementById('header-bag-btn')?.addEventListener('click', function () {
    renderBagDrawer();
    openDrawer(bagDrawer);
  });

  /* ========================================================================
     UNIFIED START A RETURN PORTAL (#start-return + Returns Guest Lookup)
     ======================================================================== */
  var activeReturnOrderRef = '';
  var activeReturnConfirmation = null;

  function renderStartReturnPage(preselectedOrderRef) {
    var wrap = document.getElementById('start-return-container');
    if (!wrap) return;
    if (preselectedOrderRef !== undefined && preselectedOrderRef !== null) {
      activeReturnOrderRef = preselectedOrderRef;
    }

    var matchedOrder = activeReturnOrderRef ? findOrderByRef(activeReturnOrderRef) : null;

    if (activeReturnConfirmation && activeReturnConfirmation.orderRef === activeReturnOrderRef) {
      var conf = activeReturnConfirmation;
      wrap.innerHTML =
        '<nav class="breadcrumbs" aria-label="Breadcrumbs"><a href="#home">' + esc(t('nav.home')) + '</a><span>/</span><a href="#returns">' + esc(t('care.returns')) + '</a><span>/</span><span>' + esc(t('care.startReturn')) + '</span></nav>' +
        '<div class="order-status-card">' +
          '<p class="section-eyebrow">Return Registered &middot; Zero Cost</p>' +
          '<h1 class="display-heading">Prepaid Return Label Prepared</h1>' +
          '<div class="order-ref-pill">Return #' + esc(conf.returnRef) + '</div>' +
          '<p style="margin:0 auto 22px;max-width:520px;color:var(--ink-muted);font-size:15.5px;line-height:1.68;">' +
            'Your courier return label and pickup instructions for order <strong>#' + esc(conf.orderRef) + '</strong> have been prepared for <strong>' + esc(conf.email) + '</strong>.' +
          '</p>' +
          '<div class="info-panel" style="text-align:left;margin-bottom:24px;">' +
            conf.items.map(function (it) {
              return '<div class="summary-row" style="font-size:14.5px;"><span>' + esc(it.name) + ' (' + esc(it.size) + ')</span><span>' + esc(it.resolution + ' · ' + it.reason) + '</span></div>';
            }).join('') +
          '</div>' +
          '<div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:center;">' +
            '<a href="#collection" class="btn-square btn-buy-primary" data-cat-link="all">' + esc(t('bag.explore')) + '</a>' +
            '<a href="#returns" class="btn-square btn-square--outline">' + esc(t('care.returns')) + '</a>' +
          '</div>' +
        '</div>';
      wireBagItemEvents(wrap);
      return;
    }

    if (!matchedOrder) {
      var quickOrdersHtml = state.orders.map(function (o) {
        return '<button type="button" class="filter-cat-btn" data-pick-return-order="' + esc(o.ref) + '"><span>Order <strong>#' + esc(o.ref) + '</strong> &middot; ' + esc(o.date) + '</span><span>' + esc(DATA.formatAmount(o.totalEur, o.currency)) + '</span></button>';
      }).join('');

      wrap.innerHTML =
        '<nav class="breadcrumbs" aria-label="Breadcrumbs"><a href="#home">' + esc(t('nav.home')) + '</a><span>/</span><a href="#returns">' + esc(t('care.returns')) + '</a><span>/</span><span>' + esc(t('care.startReturn')) + '</span></nav>' +
        '<div class="collection-head"><h1 class="display-heading">' + esc(t('return.title')) + '</h1></div>' +
        '<div class="care-sheet" style="max-width:760px;">' +
          '<p class="section-eyebrow">Step 1 &middot; Find Your Order</p>' +
          '<h2 class="care-heading">Enter Order Details</h2>' +
          '<p style="margin:0 0 18px; color:var(--ink-muted); font-size:14.5px;">Return courier pickup within 30 days is covered completely by TULULUM. Works with or without an account.</p>' +
          '<form id="portal-lookup-form" class="return-lookup-form" novalidate>' +
            '<div class="field" style="margin-bottom:0;"><label for="portal-ref">Order Number</label><input id="portal-ref" type="text" required placeholder="TUL-2027-0418" /><span class="field__error" aria-live="polite"></span></div>' +
            '<div class="field" style="margin-bottom:0;"><label for="portal-email">Email Address</label><input id="portal-email" type="email" required placeholder="elena@tululum-client.eu" /><span class="field__error" aria-live="polite"></span></div>' +
            '<button type="submit" class="btn-square btn-buy-primary" style="min-height:44px;">Continue</button>' +
          '</form>' +
          '<div class="return-lookup-hint">Sample guest order: <strong>TUL-2027-0418</strong> &middot; <strong>elena@tululum-client.eu</strong></div>' +
          '<div id="portal-lookup-feedback" class="footer-feedback" aria-live="polite"></div>' +
          (quickOrdersHtml
            ? '<div style="margin-top:24px; padding-top:18px; border-top:1px solid var(--tll-divider);">' +
                '<div class="filter-group__label" style="margin-bottom:8px;">Recent Orders</div>' +
                '<div class="filter-cat-list">' + quickOrdersHtml + '</div>' +
              '</div>'
            : '') +
        '</div>';

      wrap.querySelectorAll('[data-pick-return-order]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeReturnConfirmation = null;
          window.location.hash = '#start-return/' + encodeURIComponent(btn.getAttribute('data-pick-return-order'));
        });
      });

      var portalForm = document.getElementById('portal-lookup-form');
      if (portalForm) {
        portalForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var refEl = document.getElementById('portal-ref');
          var emailEl = document.getElementById('portal-email');
          var fb = document.getElementById('portal-lookup-feedback');
          var ord = findOrderByRef(refEl.value);
          var emailVal = (emailEl.value || '').trim().toLowerCase();
          if (!ord || (emailVal && String(ord.email || '').toLowerCase() !== emailVal)) {
            setFieldError(refEl, 'Order and email did not match our records.');
            if (fb) fb.textContent = 'Check your order number (e.g. TUL-2027-0418) and email.';
            return;
          }
          setFieldError(refEl, '');
          if (fb) fb.textContent = '';
          activeReturnConfirmation = null;
          window.location.hash = '#start-return/' + encodeURIComponent(ord.ref);
        });
      }
      return;
    }

    var itemRowsHtml = (matchedOrder.items || []).map(function (it, idx) {
      var sku = getSkuById(it.skuId);
      if (!sku) return '';
      return (
        '<div class="return-item-row" data-ret-row="' + idx + '">' +
          '<input type="checkbox" class="tll-checkbox" data-ret-check="' + idx + '" checked aria-label="Select ' + esc(sku.name) + ' for return" />' +
          '<img src="' + esc(sku.image) + '" alt="' + esc(sku.name) + '" />' +
          '<div>' +
            '<div style="display:flex; justify-content:space-between; gap:10px;">' +
              '<strong>' + esc(sku.name) + '</strong>' +
              '<span>' + esc(DATA.formatAmount(sku.priceEur * (it.qty || 1), matchedOrder.currency)) + '</span>' +
            '</div>' +
            '<div style="font-size:13.5px; color:var(--ink-muted); margin-top:2px;">' + esc(it.colorName + ' · Size ' + it.size) + '</div>' +
            '<div class="return-item-controls">' +
              '<div class="field" style="margin-bottom:0;"><label for="ret-reason-' + idx + '">Reason</label><select id="ret-reason-' + idx + '" data-ret-reason="' + idx + '"><option value="Size runs small">Size runs small</option><option value="Size runs large">Size runs large</option><option value="Silhouettes / Fit">Fit not as expected</option><option value="Changed mind">Changed mind</option></select></div>' +
              '<div class="field" style="margin-bottom:0;"><label for="ret-res-' + idx + '">Resolution</label><select id="ret-res-' + idx + '" data-ret-res="' + idx + '"><option value="Refund">Refund to original method</option><option value="Exchange for XS">Exchange for XS</option><option value="Exchange for S">Exchange for S</option><option value="Exchange for M">Exchange for M</option><option value="Exchange for L">Exchange for L</option></select></div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    wrap.innerHTML =
      '<nav class="breadcrumbs" aria-label="Breadcrumbs"><a href="#home">' + esc(t('nav.home')) + '</a><span>/</span><a href="#returns">' + esc(t('care.returns')) + '</a><span>/</span><span>Order #' + esc(matchedOrder.ref) + '</span></nav>' +
      '<div class="collection-head"><h1 class="display-heading">' + esc(t('return.title')) + '</h1><a href="#start-return" id="ret-change-order" class="link-underlined">Look up another order</a></div>' +
      '<form id="start-return-form" class="care-sheet" style="max-width:860px;">' +
        '<p class="section-eyebrow">Step 2 &middot; Select Items &middot; Order #' + esc(matchedOrder.ref) + '</p>' +
        '<p style="margin:0 0 18px; color:var(--ink-muted); font-size:14.5px;">Customer: ' + esc(matchedOrder.name) + ' (' + esc(matchedOrder.email) + ') &middot; ' + esc(matchedOrder.address) + '</p>' +
        itemRowsHtml +
        '<div class="field" style="margin-top:16px;"><label for="ret-notes">Optional atelier note</label><textarea id="ret-notes" placeholder="Share any fit or packaging note for courier pickup..."></textarea></div>' +
        '<div id="ret-form-feedback" class="footer-feedback" aria-live="polite"></div>' +
        '<button type="submit" class="btn-square btn-buy-primary" style="margin-top:12px;">Submit Return Request</button>' +
      '</form>';

    var chgBtn = document.getElementById('ret-change-order');
    if (chgBtn) {
      chgBtn.addEventListener('click', function (e) {
        e.preventDefault();
        activeReturnOrderRef = '';
        activeReturnConfirmation = null;
        window.location.hash = '#start-return';
      });
    }

    var retForm = document.getElementById('start-return-form');
    if (retForm) {
      retForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var picked = [];
        (matchedOrder.items || []).forEach(function (it, idx) {
          var cb = retForm.querySelector('[data-ret-check="' + idx + '"]');
          if (!cb || !cb.checked) return;
          var sku = getSkuById(it.skuId);
          var reason = retForm.querySelector('[data-ret-reason="' + idx + '"]')?.value || 'Changed mind';
          var resolution = retForm.querySelector('[data-ret-res="' + idx + '"]')?.value || 'Refund';
          picked.push({
            skuId: it.skuId,
            name: sku ? sku.name : it.skuId,
            size: it.size,
            reason: reason,
            resolution: resolution
          });
        });
        if (!picked.length) {
          var fb = document.getElementById('ret-form-feedback');
          if (fb) fb.textContent = 'Select at least one garment to return or exchange.';
          return;
        }
        var returnRec = {
          returnRef: 'RET-2027-' + String(Math.floor(1000 + Math.random() * 8999)),
          orderRef: matchedOrder.ref,
          email: matchedOrder.email,
          date: '2027-05-18',
          items: picked
        };
        matchedOrder.status = 'Return Requested';
        state.returns.unshift(returnRec);
        activeReturnConfirmation = returnRec;
        saveState();
        renderStartReturnPage(matchedOrder.ref);
        showToast('Return label ready: #' + returnRec.returnRef);
      });
    }
  }

  /* ========================================================================
     SEARCH, SIZE GUIDE (May we help?) & FULLSCREEN ZOOM LIGHTBOX (Variant 2)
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

  function openSizeGuideModal(activeSku) {
    closeSizeHelpMenu();
    var mailLink = document.getElementById('size-help-email');
    if (mailLink) {
      var prodTitle = activeSku ? (activeSku.name + ' (' + activeSku.sku + ')') : 'Between Places SS27 Sizing';
      var prodUrl = window.location.href;
      var subj = activeSku ? ('Size Assistance — ' + prodTitle) : 'TULULUM Size Assistance';
      var bodyText = activeSku
        ? ('Hello TULULUM Client Care,\n\nI would like sizing assistance for:\n' + prodTitle + '\nProduct link: ' + prodUrl + '\n')
        : ('Hello TULULUM Client Care,\n\nI would like sizing assistance for Between Places SS27.\nPage: ' + prodUrl + '\n');
      mailLink.href = 'mailto:customercare@tululum.eu?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(bodyText);
    }
    openModal('size-guide-modal');
  }

  function wireSizeGuideButtons(scope, activeSku) {
    (scope || document).querySelectorAll('[data-open-size-guide]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openSizeGuideModal(activeSku || null);
      });
    });
  }

  var sizeHelpTrigger = document.getElementById('size-help-trigger');
  var sizeHelpWrap = document.getElementById('size-guide-help');
  if (sizeHelpTrigger && sizeHelpWrap) {
    sizeHelpTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = sizeHelpWrap.classList.toggle('is-open');
      sizeHelpTrigger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (sizeHelpWrap.classList.contains('is-open') && !e.target.closest('#size-guide-help')) {
        closeSizeHelpMenu();
      }
    });
  }

  /* Fullscreen Product Image Zoom Lightbox */
  var zoomState = {
    open: false,
    sku: null,
    slides: [],
    idx: 0,
    scale: 1,
    panX: 0,
    panY: 0,
    scrollY: 0
  };

  var zoomModalEl = document.getElementById('zoom-modal');
  var zoomViewportEl = document.getElementById('zoom-viewport');
  var zoomCanvasEl = document.getElementById('zoom-canvas');
  var zoomImgEl = document.getElementById('zoom-modal-img');
  var zoomTitleEl = document.getElementById('zoom-modal-title');
  var zoomMetaEl = document.getElementById('zoom-modal-meta');
  var zoomLevelBtn = document.getElementById('zoom-level-btn');
  var zoomInBtn = document.getElementById('zoom-in-btn');
  var zoomOutBtn = document.getElementById('zoom-out-btn');
  var zoomPrevBtn = document.getElementById('zoom-prev-btn');
  var zoomNextBtn = document.getElementById('zoom-next-btn');
  var zoomCloseBtn = document.getElementById('zoom-close-btn');
  var zoomThumbsEl = document.getElementById('zoom-thumbs');
  var zoomLoadingEl = document.getElementById('zoom-loading');

  function clampZoomPan() {
    if (!zoomViewportEl || zoomState.scale <= 1) {
      zoomState.panX = 0;
      zoomState.panY = 0;
      return;
    }
    var r = zoomViewportEl.getBoundingClientRect();
    var maxX = ((r.width || 600) * (zoomState.scale - 1)) / 2;
    var maxY = ((r.height || 700) * (zoomState.scale - 1)) / 2;
    zoomState.panX = Math.max(-maxX, Math.min(maxX, zoomState.panX));
    zoomState.panY = Math.max(-maxY, Math.min(maxY, zoomState.panY));
  }

  function applyZoomTransform(smooth) {
    clampZoomPan();
    if (zoomCanvasEl) {
      zoomCanvasEl.style.transition = smooth ? 'transform 180ms cubic-bezier(0.32, 0.08, 0.24, 1)' : 'none';
      zoomCanvasEl.style.transform = 'translate3d(' + zoomState.panX.toFixed(1) + 'px, ' + zoomState.panY.toFixed(1) + 'px, 0) scale(' + zoomState.scale.toFixed(3) + ')';
    }
    if (zoomModalEl) {
      zoomModalEl.setAttribute('data-zoomed', zoomState.scale > 1.01 ? 'true' : 'false');
    }
    if (zoomLevelBtn) {
      zoomLevelBtn.textContent = Math.round(zoomState.scale * 100) + '%';
    }
    if (zoomOutBtn) zoomOutBtn.disabled = zoomState.scale <= 1.01;
    if (zoomInBtn) zoomInBtn.disabled = zoomState.scale >= 2.99;
  }

  function setZoomScale(nextScale, originX, originY, smooth) {
    var clamped = Math.max(1, Math.min(3, Math.round(nextScale * 100) / 100));
    if (clamped <= 1.01) {
      zoomState.scale = 1;
      zoomState.panX = 0;
      zoomState.panY = 0;
    } else if (zoomViewportEl && originX != null && originY != null && zoomState.scale !== clamped) {
      var rect = zoomViewportEl.getBoundingClientRect();
      var cx = originX - (rect.left + rect.width / 2);
      var cy = originY - (rect.top + rect.height / 2);
      var ratio = clamped / zoomState.scale;
      zoomState.panX = cx - (cx - zoomState.panX) * ratio;
      zoomState.panY = cy - (cy - zoomState.panY) * ratio;
      zoomState.scale = clamped;
    } else {
      zoomState.scale = clamped;
    }
    applyZoomTransform(Boolean(smooth));
  }

  function setZoomSlide(idx) {
    if (!zoomState.slides.length) return;
    zoomState.idx = (idx + zoomState.slides.length) % zoomState.slides.length;
    var slide = zoomState.slides[zoomState.idx];
    zoomState.scale = 1;
    zoomState.panX = 0;
    zoomState.panY = 0;
    applyZoomTransform(false);

    if (zoomTitleEl && zoomState.sku) {
      zoomTitleEl.textContent = zoomState.sku.name + (slide.label ? ' — ' + slide.label : '');
    }
    if (zoomMetaEl && zoomState.sku) {
      zoomMetaEl.textContent = zoomState.sku.fabricComposition || zoomState.sku.subtitle || '';
    }
    if (zoomImgEl) {
      zoomImgEl.src = slide.src;
      zoomImgEl.alt = (zoomState.sku ? zoomState.sku.name + ' ' : '') + (slide.label || 'detail');
      var hi = slide.hiresSrc || slide.src;
      if (hi && hi !== slide.src) {
        if (zoomLoadingEl) zoomLoadingEl.hidden = false;
        var loader = new Image();
        var targetIdx = zoomState.idx;
        loader.onload = function () {
          if (zoomState.open && zoomState.idx === targetIdx) {
            zoomImgEl.src = hi;
          }
          if (zoomLoadingEl) zoomLoadingEl.hidden = true;
        };
        loader.onerror = function () {
          if (zoomLoadingEl) zoomLoadingEl.hidden = true;
        };
        loader.src = hi;
      } else if (zoomLoadingEl) {
        zoomLoadingEl.hidden = true;
      }
    }
    if (zoomThumbsEl) {
      zoomThumbsEl.querySelectorAll('.zoom-thumb').forEach(function (tb, i) {
        tb.classList.toggle('is-active', i === zoomState.idx);
      });
    }
  }

  function openZoomLightbox(sku, initialIdx) {
    if (!zoomModalEl || !sku) return;
    var color = pdpState.skuId === sku.id ? pdpState.colorName : (cardColors[sku.id] || sku.colorway);
    var gallery = DATA.getCardGalleryForColor(sku, color);
    zoomState.scrollY = window.scrollY || window.pageYOffset || 0;
    zoomState.sku = sku;
    zoomState.slides = gallery;
    zoomState.open = true;

    if (zoomThumbsEl) {
      zoomThumbsEl.innerHTML = gallery.map(function (g, i) {
        return (
          '<button type="button" class="zoom-thumb' + (i === initialIdx ? ' is-active' : '') + '" data-zoom-thumb="' + i + '" aria-label="' + esc(g.label || ('Photo ' + (i + 1))) + '">' +
            '<img src="' + esc(g.src) + '" alt="" />' +
            (g.type === 'fabric' ? '<span class="zoom-thumb__tag">Texture</span>' : '') +
          '</button>'
        );
      }).join('');
      zoomThumbsEl.querySelectorAll('[data-zoom-thumb]').forEach(function (tb) {
        tb.addEventListener('click', function () {
          setZoomSlide(Number(tb.getAttribute('data-zoom-thumb')));
        });
      });
    }

    if (zoomPrevBtn) zoomPrevBtn.hidden = gallery.length < 2;
    if (zoomNextBtn) zoomNextBtn.hidden = gallery.length < 2;

    closeAllOverlays();
    zoomModalEl.classList.add('is-open');
    setZoomSlide(initialIdx || 0);
    syncBackdropLock();
    if (zoomCloseBtn) zoomCloseBtn.focus();
  }

  function closeZoomLightbox(skipBackdropSync) {
    if (!zoomModalEl) return;
    var restoreY = zoomState.scrollY || 0;
    zoomState.open = false;
    zoomState.scale = 1;
    zoomState.panX = 0;
    zoomState.panY = 0;
    zoomModalEl.classList.remove('is-open', 'is-dragging');
    if (zoomLoadingEl) zoomLoadingEl.hidden = true;
    if (!skipBackdropSync) syncBackdropLock();
    window.scrollTo({ top: restoreY, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  if (zoomCloseBtn) zoomCloseBtn.addEventListener('click', function () { closeZoomLightbox(); });
  if (zoomInBtn) zoomInBtn.addEventListener('click', function () { setZoomScale(zoomState.scale + 0.5, null, null, true); });
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', function () { setZoomScale(zoomState.scale - 0.5, null, null, true); });
  if (zoomLevelBtn) zoomLevelBtn.addEventListener('click', function () { setZoomScale(1, null, null, true); });
  if (zoomPrevBtn) zoomPrevBtn.addEventListener('click', function () { setZoomSlide(zoomState.idx - 1); });
  if (zoomNextBtn) zoomNextBtn.addEventListener('click', function () { setZoomSlide(zoomState.idx + 1); });

  if (zoomViewportEl) {
    var mouseDragging = false;
    var mouseMoved = false;
    var dragStartX = 0;
    var dragStartY = 0;
    var startPanX = 0;
    var startPanY = 0;

    zoomViewportEl.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.target.closest('button')) return;
      if (zoomState.scale > 1.01) {
        mouseDragging = true;
        mouseMoved = false;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        startPanX = zoomState.panX;
        startPanY = zoomState.panY;
        if (zoomModalEl) zoomModalEl.classList.add('is-dragging');
      }
    });

    window.addEventListener('pointermove', function (e) {
      if (!mouseDragging || !zoomState.open) return;
      var dx = e.clientX - dragStartX;
      var dy = e.clientY - dragStartY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) mouseMoved = true;
      zoomState.panX = startPanX + dx;
      zoomState.panY = startPanY + dy;
      applyZoomTransform(false);
    });

    window.addEventListener('pointerup', function () {
      if (!mouseDragging) return;
      mouseDragging = false;
      if (zoomModalEl) zoomModalEl.classList.remove('is-dragging');
    });

    zoomViewportEl.addEventListener('dblclick', function (e) {
      if (e.target.closest('button')) return;
      var next = zoomState.scale < 1.9 ? 2 : (zoomState.scale < 2.9 ? 3 : 1);
      setZoomScale(next, e.clientX, e.clientY, true);
    });

    // Touch pinch-to-zoom (two fingers) + single-finger pan / gallery swipe
    var touchMode = 'none';
    var pinchStartDist = 0;
    var pinchStartScale = 1;
    var touchStartX = 0;
    var touchStartY = 0;
    var touchStartPanX = 0;
    var touchStartPanY = 0;
    var lastTapTime = 0;

    function getTouchDist(t1, t2) {
      var dx = t1.clientX - t2.clientX;
      var dy = t1.clientY - t2.clientY;
      return Math.sqrt(dx * dx + dy * dy);
    }

    zoomViewportEl.addEventListener('touchstart', function (e) {
      if (!zoomState.open || e.target.closest('button')) return;
      if (e.touches.length === 2) {
        touchMode = 'pinch';
        pinchStartDist = getTouchDist(e.touches[0], e.touches[1]);
        pinchStartScale = zoomState.scale;
      } else if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartPanX = zoomState.panX;
        touchStartPanY = zoomState.panY;
        touchMode = zoomState.scale > 1.01 ? 'pan' : 'swipe';
      }
    }, { passive: true });

    zoomViewportEl.addEventListener('touchmove', function (e) {
      if (!zoomState.open) return;
      if (e.touches.length === 2 && touchMode === 'pinch' && pinchStartDist > 0) {
        e.preventDefault();
        var dist = getTouchDist(e.touches[0], e.touches[1]);
        var cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        var cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        setZoomScale(pinchStartScale * (dist / pinchStartDist), cx, cy, false);
      } else if (e.touches.length === 1 && touchMode === 'pan' && zoomState.scale > 1.01) {
        e.preventDefault();
        zoomState.panX = touchStartPanX + (e.touches[0].clientX - touchStartX);
        zoomState.panY = touchStartPanY + (e.touches[0].clientY - touchStartY);
        applyZoomTransform(false);
      }
    }, { passive: false });

    zoomViewportEl.addEventListener('touchend', function (e) {
      if (!zoomState.open) return;
      if (touchMode === 'swipe' && e.changedTouches && e.changedTouches[0]) {
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy)) {
          setZoomSlide(zoomState.idx + (dx < 0 ? 1 : -1));
        } else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
          var now = Date.now();
          if (now - lastTapTime < 280) {
            setZoomScale(zoomState.scale > 1.01 ? 1 : 2, e.changedTouches[0].clientX, e.changedTouches[0].clientY, true);
            lastTapTime = 0;
          } else {
            lastTapTime = now;
          }
        }
      }
      if (!e.touches.length) touchMode = 'none';
    }, { passive: true });
  }

  document.addEventListener('keydown', function (e) {
    if (!zoomState.open) return;
    if (e.key === 'ArrowLeft') setZoomSlide(zoomState.idx - 1);
    else if (e.key === 'ArrowRight') setZoomSlide(zoomState.idx + 1);
    else if (e.key === '+' || e.key === '=') setZoomScale(zoomState.scale + 0.5, null, null, true);
    else if (e.key === '-' || e.key === '_') setZoomScale(zoomState.scale - 0.5, null, null, true);
    else if (e.key === '0') setZoomScale(1, null, null, true);
  });

  function wireAccordions(scope) {
    (scope || document).querySelectorAll('[data-acc]').forEach(function (acc) {
      var btn = acc.querySelector('.acc-trigger');
      if (!btn || btn._bound) return;
      btn._bound = true;
      btn.addEventListener('click', function () {
        var open = acc.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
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

  var returnsLookupForm = document.getElementById('returns-guest-lookup-form');
  var returnsLookupFeedback = document.getElementById('returns-lookup-feedback');
  if (returnsLookupForm) {
    returnsLookupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var refEl = document.getElementById('returns-lookup-ref');
      var emailEl = document.getElementById('returns-lookup-email');
      var ord = findOrderByRef(refEl.value);
      var emailVal = (emailEl.value || '').trim().toLowerCase();
      if (!ord || (emailVal && String(ord.email || '').toLowerCase() !== emailVal)) {
        setFieldError(refEl, 'Order not found for that email.');
        if (returnsLookupFeedback) returnsLookupFeedback.textContent = 'Sample guest order: TUL-2027-0418 / elena@tululum-client.eu';
        return;
      }
      setFieldError(refEl, '');
      if (returnsLookupFeedback) returnsLookupFeedback.textContent = '';
      activeReturnConfirmation = null;
      window.location.hash = '#start-return/' + encodeURIComponent(ord.ref);
    });
  }

  var contactForm = document.getElementById('contact-care-form');
  var contactFeedback = document.getElementById('contact-care-feedback');
  if (contactForm && contactFeedback) {
    ['care-name', 'care-email', 'care-msg'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', function () { setFieldError(el, ''); });
    });
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameEl = document.getElementById('care-name');
      var emailEl = document.getElementById('care-email');
      var msgEl = document.getElementById('care-msg');
      var nameVal = (nameEl && nameEl.value ? nameEl.value : '').trim();
      var emailVal = (emailEl && emailEl.value ? emailEl.value : '').trim();
      var msgVal = (msgEl && msgEl.value ? msgEl.value : '').trim();
      var err = false;
      if (nameVal.length < 2) {
        setFieldError(nameEl, 'Please enter your name.');
        err = true;
      } else setFieldError(nameEl, '');
      if (emailVal.indexOf('@') === -1 || emailVal.indexOf('.') === -1) {
        setFieldError(emailEl, 'Please enter a valid email address.');
        err = true;
      } else setFieldError(emailEl, '');
      if (msgVal.length < 5) {
        setFieldError(msgEl, 'Please write a short message.');
        err = true;
      } else setFieldError(msgEl, '');
      if (err) {
        contactFeedback.textContent = '';
        return;
      }
      contactFeedback.textContent = 'Message received — our client care team will reply to ' + emailVal + '.';
      contactForm.reset();
    });
  }

  document.getElementById('spotify-footer-btn')?.addEventListener('click', function () {
    showToast('TULULUM · Between Places SS27 Spotify playlist — launching with the season');
  });

  /* ========================================================================
     HASH ROUTER (All Approved Screens + Wishlist + Start a Return)
     ======================================================================== */
  function isViewActive(viewId) {
    var el = document.getElementById(viewId);
    return el && el.classList.contains('is-active');
  }

  var lastRouteBase = '';
  var lastRouteSkuId = '';

  function showView(viewId) {
    document.querySelectorAll('.view-section').forEach(function (sec) {
      sec.classList.toggle('is-active', sec.id === viewId);
    });
    document.querySelectorAll('.suede-nav-left [data-route]').forEach(function (a) {
      a.classList.toggle('is-active', viewId === 'view-' + a.getAttribute('data-route'));
    });
    if (window.TULULUM_MOTION) window.TULULUM_MOTION.syncThreadLines();
  }

  function setCareTab(tabKey) {
    document.querySelectorAll('[data-care-tab]').forEach(function (tEl) {
      var act = tEl.getAttribute('data-care-tab') === tabKey;
      tEl.classList.toggle('is-active', act);
      tEl.setAttribute('aria-selected', String(act));
    });
    document.querySelectorAll('[data-care-panel]').forEach(function (p) {
      p.hidden = p.getAttribute('data-care-panel') !== tabKey;
    });
    if (window.TULULUM_MOTION) window.TULULUM_MOTION.syncThreadLines(document.getElementById('view-client-care'));
  }

  function setLegalTab(tabKey) {
    document.querySelectorAll('[data-legal-tab]').forEach(function (tEl) {
      var act = tEl.getAttribute('data-legal-tab') === tabKey;
      tEl.classList.toggle('is-active', act);
      tEl.setAttribute('aria-selected', String(act));
    });
    document.querySelectorAll('[data-legal-panel]').forEach(function (p) {
      p.hidden = p.getAttribute('data-legal-panel') !== tabKey;
    });
    if (window.TULULUM_MOTION) window.TULULUM_MOTION.syncThreadLines(document.getElementById('view-legal'));
  }

  function handleRoute() {
    closeAllOverlays();
    var raw = (window.location.hash || '#home').replace(/^#/, '');
    var parts = raw.split('/');
    var base = (parts[0] || 'home').toLowerCase();
    var sub = (parts[1] || '').toLowerCase();
    var prevBase = lastRouteBase;
    var prevSku = lastRouteSkuId;

    if (prevBase === 'product' && base === 'collection' && prevSku && window.TULULUM_MOTION && isViewActive('view-product')) {
      window.TULULUM_MOTION.capturePdpReturn(prevSku);
    }

    if (base === 'home' || base === '') {
      showView('view-home');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (base === 'collection') {
      if (sub) {
        var matched = CATEGORY_DEFS.filter(function (c) { return c.slug === sub; })[0];
        state.filters.category = matched ? matched.key : 'all';
        saveState();
      }
      renderCollection();
      showView('view-collection');
      if (prevBase === 'product') {
        window.scrollTo({ top: savedCollectionScrollY || 0, behavior: 'instant' in window ? 'instant' : 'auto' });
        if (window.TULULUM_MOTION) window.TULULUM_MOTION.runReverseFlight(prevSku, document.getElementById('collection-grid'));
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
      }
    } else if (base === 'product') {
      var targetSkuId = parts[1] || DATA.skus[0].id;
      renderProductPage(targetSkuId);
      showView('view-product');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
      if (window.TULULUM_MOTION) window.TULULUM_MOTION.runForwardFlight(pdpState.skuId || targetSkuId);
    } else if (base === 'wishlist') {
      renderWishlistPage();
      showView('view-wishlist');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (base === 'start-return') {
      var reqRef = parts[1] ? decodeURIComponent(parts[1]) : '';
      activeReturnConfirmation = null;
      renderStartReturnPage(reqRef);
      showView('view-start-return');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (base === 'bag' || base === 'cart') {
      renderBagPage();
      showView('view-bag');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (base === 'checkout') {
      renderCheckout();
      showView('view-checkout');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (base === 'order-confirmed') {
      renderOrderConfirmed();
      showView('view-order-confirmed');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (base === 'payment-failed') {
      showView('view-payment-failed');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (base === 'about') {
      showView('view-about');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (base === 'shipping-returns') {
      setCareTab('shipping');
      showView('view-client-care');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (base === 'contact' || base === 'shipping' || base === 'returns' || base === 'faq') {
      setCareTab(base);
      showView('view-client-care');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (base === 'legal') {
      setLegalTab(sub === 'terms' || sub === 'cookies' ? sub : 'privacy');
      showView('view-legal');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } else {
      showView('view-home');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    }

    lastRouteBase = base;
    lastRouteSkuId = base === 'product' ? (pdpState.skuId || parts[1] || DATA.skus[0].id) : '';
  }

  window.addEventListener('hashchange', handleRoute);

  // Initial Boot
  syncLocaleUi();
  syncWishlistUi();
  syncBagCountUi();
  renderBagDrawer();
  wireSizeGuideButtons(document);
  wireAccordions(document);
  handleRoute();
})();
