/* ==========================================================================
   TULULUM — Shared Catalog, Approved Brand Tokens, Client Bird Marks & Copy
   Synced with:
   - references/typography-final.md (SangBleu Kingdom + Cygre)
   - references/color-tokens-v1.css & color-research-v1.md (7 Brand Colors + 3 Neutrals)
   - references/logo-usage-analysis-v1.md (4-State Client Bird System)
   - TULULUM_·_Sitemap_&_Purchase_Flow.png & TULULUM_·_Схема_экранов.png
   Collection: Between Places SS27 (10 SKUs)
   ========================================================================== */

(function (global) {
  'use strict';

  var assetBase = global.TULULUM_ASSET_BASE || '../../assets/photos/';

  function photo(name) {
    return assetBase + name;
  }

  /**
   * Authentic modular client logo marks extracted from references/logo-client-bird-source.png
   * Strict 4-state rules (references/logo-usage-analysis-v1.md):
   *  - 'wordmark-light' / 'wordmark-dark' / 'wordmark-cream': Header (NO bird in 61-80px header)
   *  - 'bird-mono-light' / 'bird-mono-dark' / 'bird-mono-clay': Hero A1 crest, Subscribe seal, watermark
   *  - 'bird-color' / 'lockup-color': ONLY on clean solid Warm Cream (#F1E8D9 / #F7F4ED) — e.g. Hero split, 2nd screen, About
   *  - 'lockup-mono-cream': Deep Clay (#783E37) Footer & dark surfaces
   */
  var BRAND_LOGOS = {
    'wordmark-dark': 'brand/logo-wordmark-dark.png',
    'wordmark-clay': 'brand/logo-wordmark-clay.png',
    'wordmark-light': 'brand/logo-wordmark-light.png',
    'wordmark-cream': 'brand/logo-wordmark-cream.png',
    'bird-color': 'brand/logo-bird-color.png',
    'bird-mono-light': 'brand/logo-bird-mono-light.png',
    'bird-mono-dark': 'brand/logo-bird-mono-dark.png',
    'bird-mono-clay': 'brand/logo-bird-mono-clay.png',
    'lockup-color': 'brand/logo-lockup-color.png',
    'lockup-mono-cream': 'brand/logo-lockup-mono-cream.png'
  };

  function brandLogo(variant, altText, className) {
    var rel = BRAND_LOGOS[variant] || BRAND_LOGOS['wordmark-dark'];
    var alt = altText || 'TULULUM';
    var cls = 'tululum-brand-img tululum-brand-img--' + variant + (className ? ' ' + className : '');
    return '<img src="' + photo(rel) + '" alt="' + alt + '" class="' + cls + '" loading="eager" decoding="async" />';
  }

  /**
   * Compact vector monogram / heritage fallback for favicons & micro tags (< 28px)
   */
  function logoSvg(variant) {
    if (variant === 'monogram') {
      return (
        '<svg class="tululum-logo tululum-logo--monogram" viewBox="0 0 36 32" width="32" height="28" fill="none" aria-label="TULULUM Monogram" role="img">' +
          '<path d="M4 9.5C9.5 6.8 14.5 7.4 18 11.2C21.5 7.4 26.5 6.8 32 9.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>' +
          '<path d="M12.5 14H23.5M18 14V25.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="square"/>' +
        '</svg>'
      );
    }
    if (variant === 'grotesque') {
      return brandLogo('wordmark-dark', 'TULULUM');
    }
    return brandLogo('wordmark-dark', 'TULULUM');
  }

  var TYPOGRAPHY_APPROVED = {
    collectionName: 'Between Places SS27',
    primaryUiFont: {
      name: 'Cygre',
      stack: "'Cygre', 'DM Sans', 'Inter', -apple-system, sans-serif",
      weights: ['400 Regular', '500 Medium', '600 SemiBold'],
      languages: ['EN', 'ES', 'RU'],
      role: 'Navigation, catalog cards, PDP specifications, prices, forms, buttons'
    },
    accentDisplayFont: {
      name: 'SangBleu Kingdom',
      foundry: 'Swiss Typefaces (CSTM Cyrillic)',
      license: 'From 50 CHF / weight (unlimited web + print + social)',
      stack: "'SangBleu Kingdom', 'Cormorant Garamond', 'Forum', Georgia, serif",
      weights: ['400 Regular', '300 Light', '400 Italic'],
      languages: ['EN', 'ES', 'RU'],
      role: 'Hero title (Between Places SS27), campaign headlines, lookbook & editorial leads'
    }
  };

  var PALETTE = {
    brandPalette: [
      { id: 'warm-cream', name: 'Warm Cream', token: '--tll-cream', hex: '#F1E8D9', ratio: '65% Base', contrastWhite: '1.21:1', contrastClay: '6.80:1 AA+', contrastInk: '13.77:1 AAA', role: 'Primary brand interactive surface (--tll-brand-surface): drawers, hover header, scenario B canvas' },
      { id: 'warm-sand', name: 'Warm Sand', token: '--tll-sand', hex: '#DCC1A1', ratio: '65% Base', contrastWhite: '1.72:1', contrastClay: '4.79:1 AA', contrastInk: '9.71:1 AAA', role: 'Secondary warm surface, editorial cards, subscribe panel on Deep Clay footer' },
      { id: 'caramel-clay', name: 'Caramel Clay', token: '--tll-caramel', hex: '#C49B73', ratio: '25% Structure', contrastWhite: '2.54:1', contrastClay: '3.26:1', contrastInk: '6.60:1 AA+', role: 'Tile borders (43×40 size selector), architectural hairline dividers, sold-out diagonals' },
      { id: 'antique-ochre', name: 'Antique Ochre', token: '--tll-ochre', hex: '#A78246', ratio: '10% Accents', contrastWhite: '3.54:1 Large', contrastClay: '2.33:1', contrastInk: '4.72:1 AA', role: 'Decorative accents, icons, Signature markers (never small text on light backgrounds)' },
      { id: 'terracotta', name: 'Terracotta', token: '--tll-terracotta', hex: '#A14C3C', ratio: '10% Accents', contrastWhite: '5.81:1 AA', contrastCream: '4.78:1 AA', contrastInk: '2.88:1', role: 'Accent CTA, Sale prices, scarcity ("Only 1 Left"), payment-failed callout' },
      { id: 'dusty-slate', name: 'Dusty Slate', token: '--tll-slate', hex: '#A1AABC', ratio: '10% Accents', contrastWhite: '2.34:1', contrastClay: '3.54:1 Large', contrastInk: '7.16:1 AAA', role: 'Cool 220° balance: Craftsmanship & Natural Fabrics section, New/Resort badges (with #241C19 text)' },
      { id: 'deep-clay', name: 'Deep Clay', token: '--tll-deep-clay', hex: '#783E37', ratio: '25% Depth', contrastWhite: '8.26:1 AAA', contrastCream: '6.80:1 AA+', contrastSand: '4.79:1 AA', role: 'Brand dark anchor: Deep Clay Footer & Announcement Bar (Scenario A+C), primary CTA hover' }
    ],
    technicalNeutrals: [
      { id: 'pure-white', name: 'Pure White', token: '--tll-white', hex: '#FFFFFF', role: 'Catalog (PLP) & PDP true garment color fidelity canvas' },
      { id: 'warm-espresso', name: 'Warm Espresso', token: '--tll-ink', hex: '#241C19', role: 'Primary text & primary CTA fill (16.73:1 on #FFFFFF, 13.77:1 on #F1E8D9)' },
      { id: 'warm-taupe', name: 'Warm Taupe', token: '--tll-ink-muted', hex: '#6B6059', role: 'Breadcrumbs, captions, inactive tabs, compare-at prices (6.10:1 on #FFFFFF, 5.02:1 on #F1E8D9)' }
    ],
    /* Kept backward-compatible alias keys if referenced by older tooling */
    lightNeutrals: [
      { id: 'warm-cream', name: 'Warm Cream', pantone: 'Brand Surface', hex: '#F1E8D9', ratio: '65% Base', role: 'Primary brand surface (--tll-brand-surface)' },
      { id: 'warm-sand', name: 'Warm Sand', pantone: 'Secondary Warm', hex: '#DCC1A1', ratio: '65% Base', role: 'Secondary editorial panel & dividers' },
      { id: 'pure-white', name: 'Pure White', pantone: 'Catalog Canvas', hex: '#FFFFFF', ratio: '65% Base', role: 'True textile color fidelity canvas' }
    ],
    depthAndNature: [
      { id: 'deep-clay', name: 'Deep Clay', pantone: 'Dark Anchor', hex: '#783E37', ratio: '25% Depth', role: 'Architectural footer, announcement bar & dark hover' },
      { id: 'caramel-clay', name: 'Caramel Clay', pantone: 'Structure', hex: '#C49B73', ratio: '25% Structure', role: 'Tile borders & fine hairlines' }
    ],
    contrastAndAccents: [
      { id: 'warm-espresso', name: 'Warm Espresso', pantone: 'Primary Ink', hex: '#241C19', ratio: 'Contrast', role: 'Primary typography & solid CTAs (16.73:1 AAA)' },
      { id: 'terracotta', name: 'Terracotta', pantone: 'Accent CTA', hex: '#A14C3C', ratio: '≤10% Accent', role: 'Sale, scarcity, accent CTAs & error alerts (5.81:1 AA)' },
      { id: 'dusty-slate', name: 'Dusty Slate', pantone: '220° Balance', hex: '#A1AABC', ratio: '≤10% Balance', role: 'Craftsmanship band & New/Resort badges (7.16:1 w/ Ink)' },
      { id: 'antique-ochre', name: 'Antique Ochre', pantone: 'Decor / Icon', hex: '#A78246', ratio: '≤10% Decor', role: 'Icons, decorative lines, Signature markers' }
    ]
  };

  var CURRENCIES = {
    EUR: { code: 'EUR', symbol: '€', shortSymbol: '€', rate: 1.0, regionLabel: 'EU', decimals: 2, label: 'Euro (EUR €)', countries: ['Spain', 'Italy', 'France', 'Germany', 'Bulgaria', 'Netherlands', 'Portugal'] },
    GBP: { code: 'GBP', symbol: '£', shortSymbol: '£', rate: 0.86, regionLabel: 'UK', decimals: 2, label: 'British Pound (GBP £)', countries: ['United Kingdom'] },
    USD: { code: 'USD', symbol: '$', shortSymbol: '$', rate: 1.09, regionLabel: 'US', decimals: 2, label: 'US Dollar (USD $)', countries: ['United States'] },
    UYU: { code: 'UYU', symbol: '$U ', shortSymbol: '$U', rate: 45.5, regionLabel: 'UY', decimals: 0, label: 'Uruguayan Peso (UYU $U)', countries: ['Uruguay'] },
    CHF: { code: 'CHF', symbol: 'CHF ', shortSymbol: '', rate: 0.95, regionLabel: 'CH', decimals: 2, label: 'Swiss Franc (CHF)', countries: ['Switzerland'] },
    CAD: { code: 'CAD', symbol: 'CA$', shortSymbol: 'CA$', rate: 1.50, regionLabel: 'CA', decimals: 2, label: 'Canadian Dollar (CAD CA$)', countries: ['Canada'] },
    BRL: { code: 'BRL', symbol: 'R$', shortSymbol: 'R$', rate: 6.15, regionLabel: 'BR', decimals: 2, label: 'Brazilian Real (BRL R$)', countries: ['Brazil'] },
    ARS: { code: 'ARS', symbol: 'AR$', shortSymbol: '$', rate: 1120, regionLabel: 'AR', decimals: 0, label: 'Argentine Peso (ARS $)', countries: ['Argentina'] },
    AED: { code: 'AED', symbol: 'AED ', shortSymbol: '', rate: 4.00, regionLabel: 'AE', decimals: 2, label: 'UAE Dirham (AED)', countries: ['United Arab Emirates'] }
  };

  var COUNTRIES = [
    { name: 'Uruguay', code: 'UY', currency: 'UYU', currencies: ['UYU'] },
    { name: 'Argentina', code: 'AR', currency: 'ARS', currencies: ['ARS'] },
    { name: 'Brazil', code: 'BR', currency: 'BRL', currencies: ['BRL'] },
    { name: 'Spain', code: 'ES', currency: 'EUR', currencies: ['EUR'] },
    { name: 'Italy', code: 'IT', currency: 'EUR', currencies: ['EUR'] },
    { name: 'France', code: 'FR', currency: 'EUR', currencies: ['EUR'] },
    { name: 'Germany', code: 'DE', currency: 'EUR', currencies: ['EUR'] },
    { name: 'Bulgaria', code: 'BG', currency: 'EUR', currencies: ['EUR', 'USD'] },
    { name: 'Netherlands', code: 'NL', currency: 'EUR', currencies: ['EUR'] },
    { name: 'Portugal', code: 'PT', currency: 'EUR', currencies: ['EUR'] },
    { name: 'Switzerland', code: 'CH', currency: 'CHF', currencies: ['CHF', 'EUR'] },
    { name: 'United Kingdom', code: 'UK', currency: 'GBP', currencies: ['GBP'] },
    { name: 'United States', code: 'US', currency: 'USD', currencies: ['USD'] },
    { name: 'Canada', code: 'CA', currency: 'CAD', currencies: ['CAD', 'USD'] },
    { name: 'United Arab Emirates', code: 'AE', currency: 'AED', currencies: ['AED', 'USD'] }
  ];

  var SKUS = [
    {
      id: 'nysa-whipstitch-linen-tank',
      sku: 'TUL-27-ENT-01',
      name: 'Nysa Whipstitch Linen Top',
      colorway: 'Warm Cream',
      category: 'Tops',
      tier: 'Entry',
      badge: 'NEW IN',
      priceEur: 85,
      prices: { EUR: 85, GBP: 74, USD: 92 },
      image: photo('look-cala-duo.jpg'),
      altImage: photo('flatlay-shirt-branch.jpg'),
      macroImage: photo('macro-linen-embroidery.jpg'),
      gallery: [
        { src: photo('look-cala-duo.jpg'), type: 'model', label: 'On Model' },
        { src: photo('flatlay-shirt-branch.jpg'), type: 'product', label: 'Garment Only' },
        { src: photo('macro-linen-embroidery.jpg'), type: 'fabric', label: 'Fabric Close-Up' }
      ],
      subtitle: '100% European Washed Linen · 155 gsm',
      fabricComposition: '100% European Washed Linen (OEKO-TEX Standard 100)',
      fabricWeight: '155 gsm · Mid-light breathable weave',
      craftDetails: [
        'Tonal blanket whipstitching along square neckline and armholes',
        'Natural matte corozo keyhole button closure at nape',
        'French-seamed interior constructed in our Istanbul atelier',
        'Relaxed non-clinging drape designed for Between Places SS27 layering'
      ],
      careInstructions: 'Cold gentle wash with mild plant detergent. Dry flat in shade; warm steam press while slightly damp.',
      modelInfo: 'Model is 177 cm / 5\'10" (Bust 82 cm, Waist 61 cm) and wears size S.',
      pairWith: ['paloma-wide-leg-linen-viscose-trousers', 'kira-wrap-waist-silk-viscose-skirt'],
      sizes: [
        { size: 'XS', status: 'in-stock' },
        { size: 'S', status: 'in-stock' },
        { size: 'M', status: 'in-stock' },
        { size: 'L', status: 'low-stock', note: '2 Left' },
        { size: 'XL', status: 'out-of-stock', note: 'Notify Me' }
      ],
      colors: [
        { name: 'Warm Cream', pantone: 'Brand Cream', hex: '#F1E8D9' },
        { name: 'Deep Clay', pantone: 'Brand Clay', hex: '#783E37' }
      ],
      measurementsCm: {
        XS: { bust: '88', waist: '90', length: '56' },
        S:  { bust: '92', waist: '94', length: '57' },
        M:  { bust: '96', waist: '98', length: '58' },
        L:  { bust: '102', waist: '104', length: '60' },
        XL: { bust: '108', waist: '110', length: '61' }
      },
      meters: {
        fit: { label: 'Relaxed', level: 3, scale: ['Fitted', 'Tailored', 'Relaxed', 'Flowing', 'Oversized'] },
        drape: { label: 'Structured-Fluid', level: 3, scale: ['Crisp', 'Structured', 'Balanced', 'Fluid', 'Liquid'] },
        opacity: { label: 'Opaque', level: 5, scale: ['Sheer', 'Semi-Sheer', 'Lined', 'Dense', 'Opaque'] },
        weight: { label: 'Light (155 gsm)', level: 2, scale: ['Featherlight', 'Light', 'Medium', 'Med-Heavy', 'Substantial'] }
      }
    },
    {
      id: 'sora-raw-seam-cotton-voile-top',
      sku: 'TUL-27-ENT-02',
      name: 'Sora Embroidered Ruffle Voile Top',
      colorway: 'Warm Cream',
      category: 'Tops',
      tier: 'Entry',
      badge: 'NEW IN',
      priceEur: 95,
      prices: { EUR: 95, GBP: 82, USD: 104 },
      image: photo('card-ruffle-model-front.jpg'),
      altImage: photo('card-ruffle-model-angle.jpg'),
      macroImage: photo('card-ruffle-fabric.jpg'),
      gallery: [
        { src: photo('card-ruffle-model-front.jpg'), type: 'model', label: 'On Model · Front' },
        { src: photo('card-ruffle-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
        { src: photo('card-ruffle-model-side.jpg'), type: 'model', label: 'On Model · Side' },
        { src: photo('card-ruffle-model-back.jpg'), type: 'model', label: 'On Model · Back' },
        { src: photo('card-ruffle-fabric.jpg'), type: 'fabric', label: 'Embroidered Voile Close-Up' }
      ],
      subtitle: '100% Organic Cotton Voile · 110 gsm',
      fabricComposition: '100% GOTS-Certified Organic Cotton Voile with Tonal Embroidery',
      fabricWeight: '110 gsm · Featherlight sunlit weave',
      craftDetails: [
        'Cascading ruffled bodice framed by delicate tonal botanical embroidery',
        'Dropped flutter sleeves with hand-finished whipstitch edgework',
        'Breathable open-weave panels for warm Mediterranean days',
        'Produced in small numbered batches in Istanbul'
      ],
      careInstructions: 'Hand wash or delicate cycle at 30°C inside laundry bag. Air dry on wooden hanger.',
      modelInfo: 'Model is 175 cm / 5\'9" and wears size S for an intentionally airy silhouette.',
      pairWith: ['paloma-wide-leg-linen-viscose-trousers', 'kira-wrap-waist-silk-viscose-skirt'],
      sizes: [
        { size: 'XS', status: 'in-stock' },
        { size: 'S', status: 'in-stock' },
        { size: 'M', status: 'low-stock', note: '2 Left' },
        { size: 'L', status: 'in-stock' },
        { size: 'XL', status: 'in-stock' }
      ],
      colors: [
        { name: 'Warm Cream', pantone: 'Brand Cream', hex: '#F1E8D9' },
        { name: 'Dusty Slate', pantone: '220° Slate', hex: '#A1AABC' },
        { name: 'Terracotta', pantone: 'Brand Clay', hex: '#A14C3C' }
      ],
      measurementsCm: {
        XS: { bust: '104', waist: '106', length: '62' },
        S:  { bust: '108', waist: '110', length: '63' },
        M:  { bust: '112', waist: '114', length: '64' },
        L:  { bust: '118', waist: '120', length: '66' },
        XL: { bust: '124', waist: '126', length: '67' }
      },
      meters: {
        fit: { label: 'Oversized', level: 5, scale: ['Fitted', 'Tailored', 'Relaxed', 'Flowing', 'Oversized'] },
        drape: { label: 'Fluid', level: 4, scale: ['Crisp', 'Structured', 'Balanced', 'Fluid', 'Liquid'] },
        opacity: { label: 'Semi-Sheer', level: 2, scale: ['Sheer', 'Semi-Sheer', 'Lined', 'Dense', 'Opaque'] },
        weight: { label: 'Featherlight (110 gsm)', level: 1, scale: ['Featherlight', 'Light', 'Medium', 'Med-Heavy', 'Substantial'] }
      }
    },
    {
      id: 'alba-relaxed-poplin-atelier-shirt',
      sku: 'TUL-27-COR-03',
      name: 'Alba Cinched Linen-Voile Shirt',
      colorway: 'Warm Cream',
      category: 'Shirts',
      tier: 'Core',
      badge: 'CORE',
      priceEur: 135,
      prices: { EUR: 135, GBP: 116, USD: 148 },
      image: photo('card-shirt-model-front.jpg'),
      altImage: photo('card-shirt-product.jpg'),
      macroImage: photo('card-shirt-fabric.jpg'),
      gallery: [
        { src: photo('card-shirt-model-front.jpg'), type: 'model', label: 'On Model · Front' },
        { src: photo('card-shirt-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
        { src: photo('card-shirt-model-side.jpg'), type: 'model', label: 'On Model · Side' },
        { src: photo('card-shirt-model-back.jpg'), type: 'model', label: 'On Model · Back' },
        { src: photo('card-shirt-fabric.jpg'), type: 'fabric', label: 'Linen-Voile Close-Up' },
        { src: photo('card-shirt-product.jpg'), type: 'product', label: 'Garment Only' }
      ],
      subtitle: '100% Organic Cotton-Linen Voile · 130 gsm',
      fabricComposition: '70% Long-Staple Organic Cotton, 30% European Flax Linen',
      fabricWeight: '130 gsm · Crisp breathable slub poplin',
      craftDetails: [
        'Sculpted waist drawstring channel with hand-braided cotton tie cords',
        'Elongated architectural cuffs with sculpted corozo-nut buttons',
        'Clean French interior seams with tonal neck-yoke embroidery',
        'Curved shirt-tail hem engineered for untucked or belted styling'
      ],
      careInstructions: 'Machine wash cold at 30°C with similar colors. Line dry and steam.',
      modelInfo: 'Model is 176 cm / 5\'9.5" and wears size S.',
      pairWith: ['kira-wrap-waist-silk-viscose-skirt', 'paloma-wide-leg-linen-viscose-trousers'],
      sizes: [
        { size: 'XS', status: 'in-stock' },
        { size: 'S', status: 'in-stock' },
        { size: 'M', status: 'in-stock' },
        { size: 'L', status: 'in-stock' },
        { size: 'XL', status: 'low-stock', note: '1 Left' }
      ],
      colors: [
        { name: 'Warm Cream', pantone: 'Brand Cream', hex: '#F1E8D9' },
        { name: 'Warm Sand', pantone: 'Brand Sand', hex: '#DCC1A1' },
        { name: 'Caramel Clay', pantone: 'Brand Clay', hex: '#C49B73' }
      ],
      measurementsCm: {
        XS: { bust: '102', waist: '100', length: '70' },
        S:  { bust: '106', waist: '104', length: '71' },
        M:  { bust: '110', waist: '108', length: '73' },
        L:  { bust: '116', waist: '114', length: '74' },
        XL: { bust: '122', waist: '120', length: '76' }
      },
      meters: {
        fit: { label: 'Relaxed', level: 3, scale: ['Fitted', 'Tailored', 'Relaxed', 'Flowing', 'Oversized'] },
        drape: { label: 'Crisp', level: 1, scale: ['Crisp', 'Structured', 'Balanced', 'Fluid', 'Liquid'] },
        opacity: { label: 'Opaque', level: 5, scale: ['Sheer', 'Semi-Sheer', 'Lined', 'Dense', 'Opaque'] },
        weight: { label: 'Light (130 gsm)', level: 2, scale: ['Featherlight', 'Light', 'Medium', 'Med-Heavy', 'Substantial'] }
      }
    },
    {
      id: 'kira-wrap-waist-silk-viscose-skirt',
      sku: 'TUL-27-COR-04',
      name: 'Kira Terracotta Tiered Boho Skirt',
      colorway: 'Terracotta',
      category: 'Skirts',
      tier: 'Core',
      badge: 'CORE',
      priceEur: 145,
      prices: { EUR: 145, GBP: 125, USD: 158 },
      image: photo('card-skirt-model-front.jpg'),
      altImage: photo('card-skirt-product.jpg'),
      macroImage: photo('macro-sand-drape.jpg'),
      gallery: [
        { src: photo('card-skirt-model-front.jpg'), type: 'model', label: 'On Model · Front' },
        { src: photo('card-skirt-product.jpg'), type: 'product', label: 'Garment Only' },
        { src: photo('macro-sand-drape.jpg'), type: 'fabric', label: 'Fabric Close-Up' }
      ],
      subtitle: '65% Cupro Viscose, 35% Mulberry Silk Twill · 165 gsm',
      fabricComposition: '65% Cupro Viscose, 35% Mulberry Silk Twill',
      fabricWeight: '165 gsm · Luminous matte terracotta drape',
      craftDetails: [
        'Fluid tiered maxi silhouette capturing natural seaside stride',
        'Adjustable tonal hand-braided waist cord with carved corozo tips',
        'Concealed internal French seams for zero skin friction',
        'Pairs seamlessly with Alba Shirt or Nysa Linen Top'
      ],
      careInstructions: 'Gentle dry clean or cold hand wash only. Press inside-out on low silk setting.',
      modelInfo: 'Model is 178 cm / 5\'10" (Waist 63 cm, Hip 90 cm) and wears size S.',
      pairWith: ['alba-relaxed-poplin-atelier-shirt', 'nysa-whipstitch-linen-tank'],
      sizes: [
        { size: 'XS', status: 'in-stock' },
        { size: 'S', status: 'in-stock' },
        { size: 'M', status: 'in-stock' },
        { size: 'L', status: 'low-stock', note: '1 Left' },
        { size: 'XL', status: 'out-of-stock', note: 'Notify Me' }
      ],
      colors: [
        { name: 'Terracotta', pantone: 'Brand Terracotta', hex: '#A14C3C' },
        { name: 'Warm Sand', pantone: 'Brand Sand', hex: '#DCC1A1' },
        { name: 'Deep Clay', pantone: 'Brand Clay', hex: '#783E37' }
      ],
      measurementsCm: {
        XS: { bust: '—', waist: '64–70', length: '88' },
        S:  { bust: '—', waist: '68–74', length: '90' },
        M:  { bust: '—', waist: '72–78', length: '92' },
        L:  { bust: '—', waist: '78–84', length: '94' },
        XL: { bust: '—', waist: '84–90', length: '96' }
      },
      meters: {
        fit: { label: 'Flowing', level: 4, scale: ['Fitted', 'Tailored', 'Relaxed', 'Flowing', 'Oversized'] },
        drape: { label: 'Liquid', level: 5, scale: ['Crisp', 'Structured', 'Balanced', 'Fluid', 'Liquid'] },
        opacity: { label: 'Opaque', level: 5, scale: ['Sheer', 'Semi-Sheer', 'Lined', 'Dense', 'Opaque'] },
        weight: { label: 'Medium (165 gsm)', level: 3, scale: ['Featherlight', 'Light', 'Medium', 'Med-Heavy', 'Substantial'] }
      }
    },
    {
      id: 'paloma-wide-leg-linen-viscose-trousers',
      sku: 'TUL-27-COR-05',
      name: 'Paloma Caramel Linen Suit & Trousers',
      colorway: 'Caramel Clay',
      category: 'Trousers',
      tier: 'Core',
      badge: 'NEW IN',
      priceEur: 195,
      prices: { EUR: 195, GBP: 168, USD: 215 },
      image: photo('card-suit-model-front.jpg'),
      altImage: photo('card-suit-product.jpg'),
      macroImage: photo('card-suit-fabric.jpg'),
      gallery: [
        { src: photo('card-suit-model-front.jpg'), type: 'model', label: 'On Model · Front' },
        { src: photo('card-suit-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
        { src: photo('card-suit-model-side.jpg'), type: 'model', label: 'On Model · Side' },
        { src: photo('card-suit-model-back.jpg'), type: 'model', label: 'On Model · Back' },
        { src: photo('card-suit-fabric.jpg'), type: 'fabric', label: 'Fabric Close-Up' },
        { src: photo('card-suit-product.jpg'), type: 'product', label: 'Garment Only' }
      ],
      subtitle: '55% European Linen, 45% EcoVero Viscose · 210 gsm',
      fabricComposition: '55% European Flax Linen, 45% Lenzing EcoVero Viscose',
      fabricWeight: '210 gsm · Substantially weighted tailored twill',
      craftDetails: [
        'High-waisted wide-leg trouser line with companion structured waistcoat',
        'Signature tonal whipstitch trim along deep side slant pockets',
        'Internal waist tab adjuster & hidden corozo-button closure',
        'Engineered to drape cleanly without knee bagging'
      ],
      careInstructions: 'Dry clean recommended or cold wool/delicate wash. Hang by waistband.',
      modelInfo: 'Model is 176 cm / 5\'9" and wears size S (Inseam 78 cm).',
      pairWith: ['alba-relaxed-poplin-atelier-shirt', 'nysa-whipstitch-linen-tank'],
      sizes: [
        { size: 'XS', status: 'low-stock', note: '1 Left' },
        { size: 'S', status: 'in-stock' },
        { size: 'M', status: 'in-stock' },
        { size: 'L', status: 'in-stock' },
        { size: 'XL', status: 'in-stock' }
      ],
      colors: [
        { name: 'Caramel Clay', pantone: 'Brand Clay', hex: '#C49B73' },
        { name: 'Warm Sand', pantone: 'Brand Sand', hex: '#DCC1A1' },
        { name: 'Dusty Slate', pantone: '220° Slate', hex: '#A1AABC' }
      ],
      measurementsCm: {
        XS: { bust: '—', waist: '65', length: '105' },
        S:  { bust: '—', waist: '69', length: '106' },
        M:  { bust: '—', waist: '73', length: '108' },
        L:  { bust: '—', waist: '79', length: '109' },
        XL: { bust: '—', waist: '85', length: '110' }
      },
      meters: {
        fit: { label: 'Relaxed', level: 3, scale: ['Fitted', 'Tailored', 'Relaxed', 'Flowing', 'Oversized'] },
        drape: { label: 'Fluid', level: 4, scale: ['Crisp', 'Structured', 'Balanced', 'Fluid', 'Liquid'] },
        opacity: { label: 'Opaque', level: 5, scale: ['Sheer', 'Semi-Sheer', 'Lined', 'Dense', 'Opaque'] },
        weight: { label: 'Med-Heavy (210 gsm)', level: 4, scale: ['Featherlight', 'Light', 'Medium', 'Med-Heavy', 'Substantial'] }
      }
    },
    {
      id: 'lina-everyday-linen-midi-dress',
      sku: 'TUL-27-COR-06',
      name: 'Lina Olive Botanical Halter Dress',
      colorway: 'Dusty Olive',
      category: 'Dresses',
      tier: 'Core',
      badge: 'NEW IN',
      priceEur: 170,
      prices: { EUR: 170, GBP: 146, USD: 185 },
      image: photo('card-olive-model-front.jpg'),
      altImage: photo('card-olive-product.jpg'),
      macroImage: photo('card-olive-fabric.jpg'),
      gallery: [
        { src: photo('card-olive-model-front.jpg'), type: 'model', label: 'On Model · Front' },
        { src: photo('card-olive-model-back.jpg'), type: 'model', label: 'On Model · Back' },
        { src: photo('card-olive-fabric.jpg'), type: 'fabric', label: 'Botanical Linen Close-Up' },
        { src: photo('card-olive-product.jpg'), type: 'product', label: 'Garment Only' }
      ],
      subtitle: '100% Stonewashed Aegean Linen · 175 gsm',
      fabricComposition: '100% Stonewashed Aegean Flax Linen in Botanical Olive',
      fabricWeight: '175 gsm · Softened matte slub handfeel',
      craftDetails: [
        'Halter-neck maxi silhouette with open sun-kissed back tie',
        'Hand-worked tonal ladder-stitch trim along cascading hem tiers',
        'Generous hidden side-seam pockets & carved corozo clasp',
        'Enzyme-washed in Istanbul for an effortless lived-in softness'
      ],
      careInstructions: 'Machine wash 30°C gentle. Tumble low 5 mins or line dry for crisp natural slub.',
      modelInfo: 'Model is 177 cm / 5\'10" and wears size S.',
      pairWith: ['solstice-hand-finished-silk-linen-kaftan-kimono'],
      sizes: [
        { size: 'XS', status: 'in-stock' },
        { size: 'S', status: 'in-stock' },
        { size: 'M', status: 'in-stock' },
        { size: 'L', status: 'in-stock' },
        { size: 'XL', status: 'low-stock', note: '1 Left' }
      ],
      colors: [
        { name: 'Dusty Olive', pantone: 'Brand Olive', hex: '#6E6D55' },
        { name: 'Warm Sand', pantone: 'Brand Sand', hex: '#DCC1A1' },
        { name: 'Dusty Slate', pantone: '220° Slate', hex: '#A1AABC' }
      ],
      measurementsCm: {
        XS: { bust: '94', waist: '102', length: '126' },
        S:  { bust: '98', waist: '106', length: '128' },
        M:  { bust: '102', waist: '110', length: '130' },
        L:  { bust: '108', waist: '116', length: '132' },
        XL: { bust: '114', waist: '122', length: '134' }
      },
      meters: {
        fit: { label: 'Relaxed', level: 3, scale: ['Fitted', 'Tailored', 'Relaxed', 'Flowing', 'Oversized'] },
        drape: { label: 'Balanced', level: 3, scale: ['Crisp', 'Structured', 'Balanced', 'Fluid', 'Liquid'] },
        opacity: { label: 'Opaque', level: 5, scale: ['Sheer', 'Semi-Sheer', 'Lined', 'Dense', 'Opaque'] },
        weight: { label: 'Medium (175 gsm)', level: 3, scale: ['Featherlight', 'Light', 'Medium', 'Med-Heavy', 'Substantial'] }
      }
    },
    {
      id: 'maris-draped-cupro-column-dress',
      sku: 'TUL-27-COR-07',
      name: 'Maris Deep Clay Crochet Fringe Dress',
      colorway: 'Deep Clay',
      category: 'Dresses',
      tier: 'Core',
      badge: 'CORE',
      priceEur: 180,
      prices: { EUR: 180, GBP: 155, USD: 195 },
      image: photo('card-clay-crochet-model-front.jpg'),
      altImage: photo('card-clay-crochet-product.jpg'),
      macroImage: photo('card-clay-crochet-fabric.jpg'),
      gallery: [
        { src: photo('card-clay-crochet-model-front.jpg'), type: 'model', label: 'On Model · Front' },
        { src: photo('card-clay-crochet-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
        { src: photo('card-clay-crochet-model-side.jpg'), type: 'model', label: 'On Model · Side' },
        { src: photo('card-clay-crochet-model-back.jpg'), type: 'model', label: 'On Model · Back' },
        { src: photo('card-clay-crochet-fabric.jpg'), type: 'fabric', label: 'Crochet Fringe Detail' },
        { src: photo('card-clay-crochet-product.jpg'), type: 'product', label: 'Garment Only' }
      ],
      colorGalleries: {
        'Deep Clay': [
          { src: photo('card-clay-crochet-model-front.jpg'), type: 'model', label: 'On Model · Front' },
          { src: photo('card-clay-crochet-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
          { src: photo('card-clay-crochet-model-side.jpg'), type: 'model', label: 'On Model · Side' },
          { src: photo('card-clay-crochet-model-back.jpg'), type: 'model', label: 'On Model · Back' },
          { src: photo('card-clay-crochet-fabric.jpg'), type: 'fabric', label: 'Crochet Fringe Detail' },
          { src: photo('card-clay-crochet-product.jpg'), type: 'product', label: 'Garment Only' }
        ],
        'Terracotta': [
          { src: photo('card-crochet-model-front.jpg'), type: 'model', label: 'On Model · Front' },
          { src: photo('card-crochet-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
          { src: photo('card-crochet-model-side.jpg'), type: 'model', label: 'On Model · Side' },
          { src: photo('card-crochet-model-back.jpg'), type: 'model', label: 'On Model · Back' },
          { src: photo('card-crochet-fabric.jpg'), type: 'fabric', label: 'Crochet Knit Detail' },
          { src: photo('card-crochet-product.jpg'), type: 'product', label: 'Garment Only' }
        ]
      },
      subtitle: '100% Merc. Cotton Open-Work Crochet · 195 gsm',
      fabricComposition: '100% Mercerized Organic Cotton Hand-Knotted Crochet',
      fabricWeight: '195 gsm · Architectural weight with fluid fringe movement',
      craftDetails: [
        'Artisanal diamond-grid crochet body in rich Deep Clay yarn',
        'Long hand-knotted fringe hem capturing coastal stride',
        'Removable sand-washed cupro slip lining for effortless coverage',
        'Crafted in numbered batches at our Istanbul partner workshop'
      ],
      careInstructions: 'Cold hand wash flat; dry horizontally on towel to preserve fringe length.',
      modelInfo: 'Model is 179 cm / 5\'10.5" and wears size S.',
      pairWith: ['solstice-hand-finished-silk-linen-kaftan-kimono'],
      sizes: [
        { size: 'XS', status: 'in-stock' },
        { size: 'S', status: 'in-stock' },
        { size: 'M', status: 'low-stock', note: '2 Left' },
        { size: 'L', status: 'in-stock' },
        { size: 'XL', status: 'out-of-stock', note: 'Notify Me' }
      ],
      colors: [
        { name: 'Deep Clay', pantone: 'Brand Clay', hex: '#783E37' },
        { name: 'Terracotta', pantone: 'Brand Terracotta', hex: '#A14C3C' },
        { name: 'Caramel Clay', pantone: 'Brand Sand-Clay', hex: '#C49B73' }
      ],
      measurementsCm: {
        XS: { bust: '88', waist: '82', length: '132' },
        S:  { bust: '92', waist: '86', length: '134' },
        M:  { bust: '96', waist: '90', length: '136' },
        L:  { bust: '102', waist: '96', length: '138' },
        XL: { bust: '108', waist: '102', length: '140' }
      },
      meters: {
        fit: { label: 'Flowing', level: 4, scale: ['Fitted', 'Tailored', 'Relaxed', 'Flowing', 'Oversized'] },
        drape: { label: 'Liquid', level: 5, scale: ['Crisp', 'Structured', 'Balanced', 'Fluid', 'Liquid'] },
        opacity: { label: 'Opaque', level: 5, scale: ['Sheer', 'Semi-Sheer', 'Lined', 'Dense', 'Opaque'] },
        weight: { label: 'Medium (195 gsm)', level: 3, scale: ['Featherlight', 'Light', 'Medium', 'Med-Heavy', 'Substantial'] }
      }
    },
    {
      id: 'talia-embroidered-silk-chiffon-midi-dress',
      sku: 'TUL-27-SIG-08',
      name: 'Talia Botanical Silk-Chiffon Dress',
      colorway: 'Warm Sand',
      category: 'Dresses',
      tier: 'Signature',
      badge: 'SIGNATURE',
      priceEur: 245,
      prices: { EUR: 245, GBP: 210, USD: 268 },
      image: photo('card-chiffon-model-front.jpg'),
      altImage: photo('card-chiffon-product.jpg'),
      macroImage: photo('card-chiffon-fabric.jpg'),
      gallery: [
        { src: photo('card-chiffon-model-front.jpg'), type: 'model', label: 'On Model · Front' },
        { src: photo('card-chiffon-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
        { src: photo('card-chiffon-model-side.jpg'), type: 'model', label: 'On Model · Side' },
        { src: photo('card-chiffon-model-back.jpg'), type: 'model', label: 'On Model · Back' },
        { src: photo('card-chiffon-fabric.jpg'), type: 'fabric', label: 'Silk-Chiffon Print Close-Up' },
        { src: photo('card-chiffon-product.jpg'), type: 'product', label: 'Garment Only' }
      ],
      subtitle: 'Silk Chiffon & Organic Voile · 95 gsm outer',
      fabricComposition: '100% Crinkled Mulberry Silk Chiffon; 100% Organic Cotton Voile Lining',
      fabricWeight: '95 gsm outer / 110 gsm lining',
      craftDetails: [
        'Botanical Warm Sand motif with tonal bird-line embroidery along neckline and cuffs',
        'Airy butterfly-volume raglan sleeves with delicate whipstitch edging',
        'Fully lined torso in breathable organic voile for serene opacity',
        'Signature piece illustrating Between Places SS27 craftsmanship'
      ],
      careInstructions: 'Specialist dry clean only. Store on padded cotton hanger away from direct sunlight.',
      modelInfo: 'Model is 177 cm / 5\'10" and wears size S.',
      pairWith: ['solstice-hand-finished-silk-linen-kaftan-kimono'],
      sizes: [
        { size: 'XS', status: 'in-stock' },
        { size: 'S', status: 'in-stock' },
        { size: 'M', status: 'in-stock' },
        { size: 'L', status: 'low-stock', note: '1 Left' }
      ],
      colors: [
        { name: 'Warm Sand', pantone: 'Brand Sand', hex: '#DCC1A1' },
        { name: 'Warm Cream', pantone: 'Brand Cream', hex: '#F1E8D9' },
        { name: 'Terracotta', pantone: 'Brand Clay', hex: '#A14C3C' }
      ],
      measurementsCm: {
        XS: { bust: '92', waist: '96', length: '126' },
        S:  { bust: '96', waist: '100', length: '128' },
        M:  { bust: '100', waist: '104', length: '130' },
        L:  { bust: '106', waist: '110', length: '132' }
      },
      meters: {
        fit: { label: 'Flowing', level: 4, scale: ['Fitted', 'Tailored', 'Relaxed', 'Flowing', 'Oversized'] },
        drape: { label: 'Liquid', level: 5, scale: ['Crisp', 'Structured', 'Balanced', 'Fluid', 'Liquid'] },
        opacity: { label: 'Lined', level: 3, scale: ['Sheer', 'Semi-Sheer', 'Lined', 'Dense', 'Opaque'] },
        weight: { label: 'Featherlight (95 gsm)', level: 1, scale: ['Featherlight', 'Light', 'Medium', 'Med-Heavy', 'Substantial'] }
      }
    },
    {
      id: 'vespera-artisanal-whipstitch-maxi-dress',
      sku: 'TUL-27-SIG-09',
      name: 'Vespera Terracotta Crochet Fringe Dress',
      colorway: 'Terracotta',
      category: 'Dresses',
      tier: 'Signature',
      badge: 'SIGNATURE',
      priceEur: 285,
      prices: { EUR: 285, GBP: 245, USD: 310 },
      image: photo('card-crochet-model-front.jpg'),
      altImage: photo('card-crochet-product.jpg'),
      macroImage: photo('card-crochet-fabric.jpg'),
      gallery: [
        { src: photo('card-crochet-model-front.jpg'), type: 'model', label: 'On Model · Front' },
        { src: photo('card-crochet-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
        { src: photo('card-crochet-model-side.jpg'), type: 'model', label: 'On Model · Side' },
        { src: photo('card-crochet-model-back.jpg'), type: 'model', label: 'On Model · Back' },
        { src: photo('card-crochet-fabric.jpg'), type: 'fabric', label: 'Crochet Knit Detail' },
        { src: photo('card-crochet-product.jpg'), type: 'product', label: 'Garment Only' }
      ],
      colorGalleries: {
        'Terracotta': [
          { src: photo('card-crochet-model-front.jpg'), type: 'model', label: 'On Model · Front' },
          { src: photo('card-crochet-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
          { src: photo('card-crochet-model-side.jpg'), type: 'model', label: 'On Model · Side' },
          { src: photo('card-crochet-model-back.jpg'), type: 'model', label: 'On Model · Back' },
          { src: photo('card-crochet-fabric.jpg'), type: 'fabric', label: 'Crochet Knit Detail' },
          { src: photo('card-crochet-product.jpg'), type: 'product', label: 'Garment Only' }
        ],
        'Deep Clay': [
          { src: photo('card-clay-crochet-model-front.jpg'), type: 'model', label: 'On Model · Front' },
          { src: photo('card-clay-crochet-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
          { src: photo('card-clay-crochet-model-side.jpg'), type: 'model', label: 'On Model · Side' },
          { src: photo('card-clay-crochet-model-back.jpg'), type: 'model', label: 'On Model · Back' },
          { src: photo('card-clay-crochet-fabric.jpg'), type: 'fabric', label: 'Crochet Fringe Detail' },
          { src: photo('card-clay-crochet-product.jpg'), type: 'product', label: 'Garment Only' }
        ]
      },
      subtitle: '70% Silk Habotai, 30% Organic Cotton Knit · 185 gsm',
      fabricComposition: '100% Merc. Cotton Open-Work Crochet over Silk-Voile Slip',
      fabricWeight: '185 gsm · Tactile open-work lattice weave',
      craftDetails: [
        'Hand-knotted diamond lattice crochet in sun-baked Terracotta',
        'Architectural movement fringe hem capturing Mediterranean breeze',
        'Includes removable organic voile under-slip with corozo clasp',
        'Self-sufficient statement piece — designed to be worn solo'
      ],
      careInstructions: 'Gentle hand wash flat in cold water; reshape fringe on towel.',
      modelInfo: 'Model is 175 cm / 5\'9" and wears size S.',
      pairWith: [],
      sizes: [
        { size: 'XS', status: 'low-stock', note: '1 Left' },
        { size: 'S', status: 'in-stock' },
        { size: 'M', status: 'in-stock' },
        { size: 'L', status: 'out-of-stock', note: 'Notify Me' }
      ],
      colors: [
        { name: 'Terracotta', pantone: 'Brand Terracotta', hex: '#A14C3C' },
        { name: 'Deep Clay', pantone: 'Brand Clay', hex: '#783E37' },
        { name: 'Antique Ochre', pantone: 'Ochre', hex: '#A78246' }
      ],
      measurementsCm: {
        XS: { bust: '90', waist: '84', length: '136' },
        S:  { bust: '94', waist: '88', length: '138' },
        M:  { bust: '98', waist: '92', length: '140' },
        L:  { bust: '104', waist: '98', length: '142' }
      },
      meters: {
        fit: { label: 'Flowing', level: 4, scale: ['Fitted', 'Tailored', 'Relaxed', 'Flowing', 'Oversized'] },
        drape: { label: 'Fluid', level: 4, scale: ['Crisp', 'Structured', 'Balanced', 'Fluid', 'Liquid'] },
        opacity: { label: 'Opaque', level: 5, scale: ['Sheer', 'Semi-Sheer', 'Lined', 'Dense', 'Opaque'] },
        weight: { label: 'Light (185 gsm)', level: 3, scale: ['Featherlight', 'Light', 'Medium', 'Med-Heavy', 'Substantial'] }
      }
    },
    {
      id: 'solstice-hand-finished-silk-linen-kaftan-kimono',
      sku: 'TUL-27-SIG-10',
      name: 'Solstice Printed Silk-Linen Kaftan Dress',
      colorway: 'Deep Clay',
      category: 'Dresses',
      tier: 'Signature',
      badge: 'SIGNATURE',
      priceEur: 320,
      prices: { EUR: 320, GBP: 275, USD: 350 },
      image: photo('card-kaftan-model-front.jpg'),
      altImage: photo('card-kaftan-product.jpg'),
      macroImage: photo('card-kaftan-fabric.jpg'),
      gallery: [
        { src: photo('card-kaftan-model-front.jpg'), type: 'model', label: 'On Model · Front' },
        { src: photo('card-kaftan-model-angle.jpg'), type: 'model', label: 'On Model · 3/4' },
        { src: photo('card-kaftan-model-side.jpg'), type: 'model', label: 'On Model · Side' },
        { src: photo('card-kaftan-model-back.jpg'), type: 'model', label: 'On Model · Back' },
        { src: photo('card-kaftan-fabric.jpg'), type: 'fabric', label: 'Fabric & Print Close-Up' },
        { src: photo('card-kaftan-product.jpg'), type: 'product', label: 'Garment Only' }
      ],
      subtitle: '60% Raw Silk Noil, 40% Handloom Linen · 230 gsm',
      fabricComposition: '60% Heavy Raw Silk Noil, 40% Handloom Cotton-Linen',
      fabricWeight: '230 gsm · Rich slubbed architectural outer weave',
      craftDetails: [
        'Wide kaftan-sleeve cut with fluid architectural storm yoke',
        'Geometric Istanbul motif print framed by hand-piped trim & belt',
        'Bound interior seams crafted to wear loose or belted for evening',
        'Flagship heirloom piece of Between Places SS27'
      ],
      careInstructions: 'Specialist dry clean only. Brush gently with soft garment brush.',
      modelInfo: 'Model is 178 cm / 5\'10" and wears size XS/S.',
      pairWith: ['maris-draped-cupro-column-dress', 'lina-everyday-linen-midi-dress', 'sora-raw-seam-cotton-voile-top'],
      sizes: [
        { size: 'XS/S', status: 'in-stock' },
        { size: 'M/L', status: 'low-stock', note: '2 Left' }
      ],
      colors: [
        { name: 'Deep Clay', pantone: 'Brand Clay', hex: '#783E37' },
        { name: 'Warm Sand', pantone: 'Brand Sand', hex: '#DCC1A1' },
        { name: 'Dusty Slate', pantone: '220° Slate', hex: '#A1AABC' }
      ],
      measurementsCm: {
        'XS/S': { bust: '124', waist: '124', length: '128' },
        'M/L':  { bust: '132', waist: '132', length: '132' }
      },
      meters: {
        fit: { label: 'Oversized', level: 5, scale: ['Fitted', 'Tailored', 'Relaxed', 'Flowing', 'Oversized'] },
        drape: { label: 'Balanced', level: 3, scale: ['Crisp', 'Structured', 'Balanced', 'Fluid', 'Liquid'] },
        opacity: { label: 'Opaque', level: 5, scale: ['Sheer', 'Semi-Sheer', 'Lined', 'Dense', 'Opaque'] },
        weight: { label: 'Substantial (230 gsm)', level: 5, scale: ['Featherlight', 'Light', 'Medium', 'Med-Heavy', 'Substantial'] }
      }
    }
  ];

  var COPY = {
    en: {
      collectionName: 'Between Places SS27',
      announcement: [
        'BETWEEN PLACES SS27 · 10% WELCOME BONUS APPLIED AUTOMATICALLY AT CHECKOUT',
        'COMPLIMENTARY RETURNS ACROSS EU, UK & US · TULULUM.EU',
        'SANGBLEU KINGDOM × CYGRE EDITION · CRAFTED IN NATURAL LINEN & SILK IN ISTANBUL'
      ],
      nav: {
        newArrivals: 'Between Places',
        collection: 'Collection',
        core: 'Core',
        signature: 'Signature',
        about: 'About',
        shipping: 'Shipping & Returns',
        contact: 'Contact',
        designSystem: 'Design System'
      },
      utilities: {
        search: 'Search',
        account: 'Account',
        wishlist: 'Wishlist',
        bag: 'Bag',
        keepInTouch: 'Let\'s Keep in Touch'
      },
      heroA: {
        eyebrow: 'Spring–Summer 2027 · Debut Collection',
        title: 'Between Places SS27',
        cta: 'Shop the collection'
      },
      heroB: {
        eyebrow: 'Spring–Summer 2027',
        title: 'Between Places SS27',
        subtitle: 'Modern Bohemian · 10 Foundational Pieces',
        cta: 'Shop the collection'
      },
      showcase: {
        eyebrow: 'Curated Showcase · Between Places SS27',
        title: 'Four Silhouettes in Motion',
        viewAll: 'View full collection (10 models)'
      },
      narrative: {
        eyebrow: 'Brand Manifesto · Modern Bohemian',
        heading: 'Not a woman in boho — a woman with bohemian spirit.',
        body: 'Between Places SS27 pairs architectural calm with tactile natural fibers: enzyme-washed European linen, organic cotton voile, and sandwashed silk crafted in small runs in Istanbul.',
        cta: 'Read our story'
      },
      editorialSplit: {
        eyebrow: 'Editorial Diptych · Silhouette & Textile',
        leftTitle: 'Talia Silk-Chiffon Silhouette',
        leftCta: 'View Talia Dress',
        rightTitle: 'Lina Aegean Flax & Whipstitch Craft',
        rightCta: 'Inspect Lina Dress & Fabric',
        focusTitle: 'In Focus: Aegean Linen & Istanbul Handwork',
        focusCta: 'Explore Between Places SS27',
        craftBandEyebrow: 'Materials & Handwork · Dusty Slate Contrast',
        craftBandTitle: 'Natural Weaves, Tonal Whipstitch & Corozo Hardware',
        craftBandBody: 'Every garment in Between Places SS27 is engineered from breathable unblended or silk-infused natural yarns and finished with clean French seams in Istanbul.',
        craftBandCta: 'About the Atelier'
      },
      catalog: {
        title: 'Between Places SS27',
        intro: 'Ten modular silhouettes spanning Entry essentials, Core linen & cupro tailoring, and Signature Istanbul embroidery — crafted to move effortlessly from Mediterranean courtyard to city street.',
        allTiers: 'All',
        allCategories: 'All Categories',
        modelToggle: 'Model',
        fabricToggle: 'Fabric',
        sortFeatured: 'Featured',
        sortPriceAsc: 'Price: Low to High',
        sortPriceDesc: 'Price: High to Low',
        addToBag: 'Add to Bag',
        quickAddHint: 'Select size',
        itemsLabel: 'models'
      },
      pdp: {
        welcomeNote: '10% Welcome Bonus applied automatically in bag — no promo code needed.',
        colorLabel: 'Color',
        sizeLabel: 'Size',
        sizeGuide: 'Size Guide (cm)',
        addToBag: 'Add to Bag',
        notifyMe: 'Notify Me When Available',
        notifySuccess: 'Saved — we will email you as soon as this size restocks.',
        zoomFabric: 'Inspect Macro Fabric (1× / 2× / 3×)',
        tabs: {
          fabric: 'Fit & Fabric',
          details: 'Craft Details',
          sizeFit: 'Size & Fit (cm)',
          shipping: 'Shipping & Returns'
        },
        meters: {
          fit: 'FIT',
          drape: 'DRAPE',
          opacity: 'OPACITY',
          weight: 'WEIGHT'
        },
        shippingBeforePurchaseTitle: 'Delivery & Free Returns',
        shippingBeforePurchaseText: 'Tracked EU, UK & US dispatch (2–5 business days across Europe). Free 30-day returns covered by TULULUM.',
        shippingBeforePurchaseLink: 'Full delivery & return terms →',
        completeLook: 'Pair With',
        shippingText: 'Tracked express & standard delivery across EU, UK & US. Complimentary 30-day return label paid by TULULUM.'
      },
      trust: [
        'BETWEEN PLACES SS27 · 10% WELCOME BONUS',
        'COMPLIMENTARY RETURNS · EU · UK · US',
        'NATURAL LINEN & SILK · ISTANBUL ATELIER'
      ],
      bag: {
        title: 'Shopping Bag',
        empty: 'Your bag is currently empty. Explore Between Places SS27 to add pieces.',
        subtotal: 'Subtotal',
        welcomeDiscount: '10% Welcome Bonus (First Order)',
        shippingLine: 'Shipping',
        shippingFreeLabel: 'Calculated at checkout · Free returns',
        total: 'Estimated Total',
        freeReturns: '30-day complimentary returns paid by TULULUM',
        shippingPolicyLink: 'Delivery & return terms',
        checkout: 'Proceed to Checkout',
        continueShopping: 'Continue exploring SS27'
      },
      checkout: {
        eyebrow: 'Secure Checkout · Between Places SS27',
        title: 'Order Checkout',
        backToBag: '← Back to Bag',
        step1Title: '1. Contact & Shipping Address',
        step2Title: '2. Delivery Method',
        step3Title: '3. Payment & Confirmation',
        emailLabel: 'Email for order updates',
        nameLabel: 'Full Name',
        phoneLabel: 'Phone (for courier SMS)',
        countryLabel: 'Country / Region',
        cityLabel: 'City',
        addressLabel: 'Street Address & Postal Code',
        shippingStandard: 'Tracked European Courier (3–5 business days)',
        shippingExpress: 'Express Priority DHL (1–2 business days)',
        paymentMethodCard: 'Card / Apple Pay / Shop Pay',
        paymentMethodKlarna: 'Pay in 3 (Klarna / EU)',
        payNow: 'Complete Payment',
        simulateFail: 'Simulate Payment Error (Preview Flow)'
      },
      paymentFailed: {
        eyebrow: 'Payment Verification · Action Required',
        title: 'Payment Could Not Be Processed',
        message: 'Your card authorization did not complete — no funds were captured and all items in your bag remain reserved.',
        reasonLabel: 'Bank decline / 3DS timeout (Test Simulation)',
        retryBtn: 'Return to Checkout & Retry',
        backBagBtn: 'Review Bag Items'
      },
      orderConfirmed: {
        eyebrow: 'Order Confirmed · Thank You',
        title: 'Your Between Places SS27 Order Is Confirmed',
        subtitle: 'Confirmation and tracking details will be sent to your email once dispatched from our European hub.',
        orderNumberLabel: 'Order Reference',
        nextStepTitle: 'What Happens Next',
        nextStepBody: 'Each piece is steam-pressed, wrapped in unbleached cotton dust cloth, and dispatched with a prepaid return label.',
        returnCollection: 'Back to Between Places SS27'
      },
      about: {
        eyebrow: 'About TULULUM · Brand Story',
        title: 'Contemporary Woman, Free Spirit, Quiet Craft',
        storyLead: 'TULULUM bridges architectural restraint with tactile bohemian ease. Designed for women who value form, movement, and natural fibers over fleeting excess.',
        storyBody: 'Founded as an independent European house operating between Sofia and our partner atelier in Istanbul, TULULUM rejects heavy costume bohemianism in favor of crisp washed linen, sandwashed cupro, and quiet tonal whipstitching.',
        craftEyebrow: 'Materials & Atelier Craftsmanship',
        craftTitle: 'Built From Natural Yarn & Honest Seamwork',
        craftCards: [
          { title: 'European Washed Flax Linen', body: '155–210 gsm stonewashed linen sourced for airy breathability, crisp folds, and soft zero-cling movement.' },
          { title: 'Sandwashed Mulberry Silk & Cupro', body: '95–165 gsm fluid weaves that catch soft Mediterranean light with matte, tactile depth.' },
          { title: 'Istanbul Small-Batch Tailoring', body: 'French interior seams, carved corozo-nut buttons, and tonal bird-line embroidery inspected piece by piece.' }
        ],
        ctaTitle: 'Explore Between Places SS27',
        ctaBtn: 'Shop the 10-Piece Collection'
      },
      shippingPage: {
        eyebrow: 'Client Care · Delivery & Returns',
        title: 'Shipping & Complimentary Returns',
        deliveryTitle: '1. International Delivery (EU, UK & US)',
        deliveryRows: [
          { region: 'European Union (ES, IT, FR, DE, BG, NL)', standard: '€12 / Free over €200 · 2–5 business days', express: '€24 · 1–2 business days (DHL)' },
          { region: 'United Kingdom', standard: '£15 / Free over £220 · 3–6 business days', express: '£28 · 2–3 business days' },
          { region: 'United States', standard: '$20 / Free over $260 · 4–7 business days', express: '$35 · 2–3 business days' }
        ],
        returnsTitle: '2. Free Returns Paid by TULULUM',
        returnsBody: 'Every Between Places SS27 parcel includes a complimentary return procedure within 30 days of delivery. Unworn garments with original cotton tags are collected by courier at zero cost to the customer.'
      },
      contactPage: {
        eyebrow: 'Atelier Concierge · Client Care',
        title: 'Contact TULULUM',
        intro: 'Questions on sizing in centimeters, fabric drape, or your EU/UK/US order? Write directly to our concierge team.',
        channels: [
          { label: 'Client Concierge & Orders', value: 'customercare@tululum.eu' },
          { label: 'Atelier & Press Inquiries', value: 'info@tululum.eu' },
          { label: 'Operating Hours', value: 'Mon–Fri, 09:00–18:00 CET' }
        ],
        formName: 'Your Name',
        formEmail: 'Email Address',
        formTopic: 'Topic (Sizing / Order / Press)',
        formMessage: 'Message',
        formSubmit: 'Send Message',
        formSuccess: 'Message received — our Istanbul/EU concierge replies within 1 business day.',
        shippingShortcut: 'View Shipping & Returns Terms →'
      },
      legalPage: {
        eyebrow: 'Governance & Transparency',
        title: 'Legal Information & Policies',
        tabs: [
          { id: 'terms', label: 'Terms of Sale', heading: 'Conditions of Sale (tululum.eu)', body: 'All orders placed on tululum.eu are fulfilled under European Union consumer protection directives. Prices display dynamically in EUR, GBP, or USD based on your shipping country, with a 10% Welcome Bonus applied automatically on first orders.' },
          { id: 'privacy', label: 'Privacy Policy', heading: 'GDPR Privacy & Data Protection', body: 'Personal contact and delivery details are processed strictly for order fulfillment and courier tracking. Marketing newsletters (Let\'s Keep in Touch) are opt-in only, maximum once per month, with single-click unsubscribe.' },
          { id: 'cookies', label: 'Cookie Policy', heading: 'Essential & Analytics Cookies', body: 'Essential cookies preserve your active bag, chosen currency, and language across sessions. No intrusive third-party advertising trackers run without explicit consent.' },
          { id: 'company', label: 'Company Details', heading: 'Merchant Entity & Production Base', body: 'Operating Entity: TULULUM Fashion EOOD (Registered in Bulgaria, EU) · Atelier & Craft Production: Istanbul, Turkey · Domain: tululum.eu · Client Care: customercare@tululum.eu.' }
        ]
      },
      newsletter: {
        title: 'Let\'s Keep in Touch',
        desc: 'Early access to Between Places SS27 drops & private atelier salons — max once monthly. Separate from your 10% Welcome Bonus.',
        emailPlaceholder: 'Email address',
        countryLabel: 'Shipping Country',
        consent: 'I consent to receive monthly TULULUM updates and may unsubscribe anytime.',
        submit: 'Subscribe',
        success: 'Thank you — you are on the private Atelier list for Between Places SS27.'
      },
      countryModal: {
        title: 'Select Shipping Country & Currency',
        subtitle: 'Prices and delivery terms adjust automatically for EU, UK & US.',
        apply: 'Continue Shopping'
      }
    },
    es: {
      collectionName: 'Between Places SS27',
      announcement: [
        'BETWEEN PLACES SS27 · 10% DE BIENVENIDA AUTOMÁTICO AL FINALIZAR LA COMPRA',
        'DEVOLUCIONES GRATUITAS EN UE, REINO UNIDO Y EE. UU. · TULULUM.EU',
        'SANGBLEU KINGDOM × CYGRE · LINO EUROPEO Y SEDA NATURAL DE ESTAMBUL'
      ],
      nav: {
        newArrivals: 'Between Places',
        collection: 'Colección',
        core: 'Core',
        signature: 'Signature',
        about: 'Sobre la Marca',
        shipping: 'Envíos y Devoluciones',
        contact: 'Contacto',
        designSystem: 'Sistema de Diseño'
      },
      utilities: {
        search: 'Buscar',
        account: 'Cuenta',
        wishlist: 'Favoritos',
        bag: 'Bolsa',
        keepInTouch: 'Sigamos en contacto'
      },
      heroA: {
        eyebrow: 'Primavera–Verano 2027 · Colección Debut',
        title: 'Between Places SS27',
        cta: 'Ver la colección'
      },
      heroB: {
        eyebrow: 'Primavera–Verano 2027',
        title: 'Between Places SS27',
        subtitle: 'Modern Bohemian · 10 Prendas Esenciales',
        cta: 'Ver la colección'
      },
      showcase: {
        eyebrow: 'Selección · Between Places SS27',
        title: 'Cuatro Siluetas en Movimiento',
        viewAll: 'Ver toda la colección (10 modelos)'
      },
      narrative: {
        eyebrow: 'Manifiesto de Marca · Modern Bohemian',
        heading: 'No una mujer disfrazada de boho, sino una mujer con espíritu bohemio.',
        body: 'Between Places SS27 une serenidad arquitectónica y fibras naturales: lino europeo lavado, voile orgánico y seda mate confeccionados en pequeñas series en Estambul.',
        cta: 'Nuestra historia'
      },
      editorialSplit: {
        eyebrow: 'Díptico Editorial · Silueta y Tejido',
        leftTitle: 'Silueta Talia en Gasa de Seda',
        leftCta: 'Ver Vestido Talia',
        rightTitle: 'Lino Egeo Lina y Costura Manual',
        rightCta: 'Explorar Vestido y Tejido',
        focusTitle: 'En Foco: Lino Egeo y Oficio de Estambul',
        focusCta: 'Explorar Between Places SS27',
        craftBandEyebrow: 'Materiales y Oficio · Contraste Dusty Slate',
        craftBandTitle: 'Tejidos Naturales, Pespunte Tonal y Botones de Corozo',
        craftBandBody: 'Cada prenda de Between Places SS27 nace de fibras transpirables con costuras francesas en nuestro taller de Estambul.',
        craftBandCta: 'Sobre el Atelier'
      },
      catalog: {
        title: 'Between Places SS27',
        intro: 'Diez siluetas modulares entre esenciales Entry, sastrería Core en lino/cupro y bordado Signature.',
        allTiers: 'Todo',
        allCategories: 'Todas las Categorías',
        modelToggle: 'Modelo',
        fabricToggle: 'Tejido',
        sortFeatured: 'Destacados',
        sortPriceAsc: 'Precio: Menor a Mayor',
        sortPriceDesc: 'Precio: Mayor a Menor',
        addToBag: 'Añadir a la Bolsa',
        quickAddHint: 'Elige talla',
        itemsLabel: 'modelos'
      },
      pdp: {
        welcomeNote: '10% Welcome Bonus aplicado automáticamente en tu bolsa, sin código.',
        colorLabel: 'Color',
        sizeLabel: 'Talla',
        sizeGuide: 'Guía de Tallas (cm)',
        addToBag: 'Añadir a la Bolsa',
        notifyMe: 'Avisarme al Reponer',
        notifySuccess: 'Guardado — te avisaremos por correo cuando vuelva esta talla.',
        zoomFabric: 'Ampliar Macro del Tejido (1× / 2× / 3×)',
        tabs: {
          fabric: 'Corte y Tejido',
          details: 'Detalles de Oficio',
          sizeFit: 'Talla y Medidas (cm)',
          shipping: 'Envíos y Devoluciones'
        },
        meters: {
          fit: 'CORTE',
          drape: 'CAÍDA',
          opacity: 'OPACIDAD',
          weight: 'GRAMAJE'
        },
        shippingBeforePurchaseTitle: 'Envío y Devolución Gratuita',
        shippingBeforePurchaseText: 'Envío con seguimiento UE, UK y EE. UU. (2–5 días). Devoluciones gratuitas en 30 días.',
        shippingBeforePurchaseLink: 'Condiciones completas de envío y devolución →',
        completeLook: 'Con qué llevar',
        shippingText: 'Envío asegurado a toda la UE, Reino Unido y EE. UU. Devolución gratuita en 30 días cubierta por TULULUM.'
      },
      trust: [
        'BETWEEN PLACES SS27 · 10% BIENVENIDA',
        'DEVOLUCIONES GRATUITAS · UE · UK · US',
        'FIBRAS NATURALES · ATELIER ESTAMBUL'
      ],
      bag: {
        title: 'Tu Bolsa',
        empty: 'Tu bolsa está vacía. Descubre Between Places SS27.',
        subtotal: 'Subtotal',
        welcomeDiscount: '10% Welcome Bonus (Primera Compra)',
        shippingLine: 'Envío',
        shippingFreeLabel: 'Calculado al finalizar · Devolución gratis',
        total: 'Total Estimado',
        freeReturns: 'Devoluciones gratuitas en 30 días a cargo de TULULUM',
        shippingPolicyLink: 'Condiciones de envío y devolución',
        checkout: 'Finalizar Compra',
        continueShopping: 'Seguir explorando SS27'
      },
      checkout: {
        eyebrow: 'Compra Segura · Between Places SS27',
        title: 'Finalizar Pedido',
        backToBag: '← Volver a la Bolsa',
        step1Title: '1. Contacto y Dirección',
        step2Title: '2. Método de Envío',
        step3Title: '3. Pago y Confirmación',
        emailLabel: 'Correo para actualizaciones',
        nameLabel: 'Nombre completo',
        phoneLabel: 'Teléfono (SMS mensajería)',
        countryLabel: 'País / Región',
        cityLabel: 'Ciudad',
        addressLabel: 'Dirección y Código Postal',
        shippingStandard: 'Mensajería Europea (3–5 días laborables)',
        shippingExpress: 'DHL Express Prioritario (1–2 días)',
        paymentMethodCard: 'Tarjeta / Apple Pay / Shop Pay',
        paymentMethodKlarna: 'Pago en 3 plazos (Klarna)',
        payNow: 'Pagar y Confirmar',
        simulateFail: 'Simular Fallo de Pago (Prueba)'
      },
      paymentFailed: {
        eyebrow: 'Verificación de Pago',
        title: 'El pago no se ha podido completar',
        message: 'La autorización de la tarjeta no finalizó — no se realizó ningún cargo y tu bolsa sigue guardada.',
        reasonLabel: 'Rechazo bancario / Tiempo agotado 3DS (Simulación)',
        retryBtn: 'Volver al Checkout y Reintentar',
        backBagBtn: 'Revisar Bolsa'
      },
      orderConfirmed: {
        eyebrow: 'Pedido Confirmado · Gracias',
        title: 'Tu pedido de Between Places SS27 está confirmado',
        subtitle: 'Recibirás el correo de confirmación y seguimiento en cuanto salga de nuestro almacén europeo.',
        orderNumberLabel: 'Referencia del Pedido',
        nextStepTitle: 'Siguiente Paso',
        nextStepBody: 'Preparamos tu prenda en funda de algodón natural con etiqueta de devolución gratuita incluida.',
        returnCollection: 'Volver a Between Places SS27'
      },
      about: {
        eyebrow: 'Sobre TULULUM · Historia de Marca',
        title: 'Mujer Contemporánea, Espíritu Libre y Oficio Sutil',
        storyLead: 'TULULUM une la contención arquitectónica con la naturalidad bohemia contemporánea.',
        storyBody: 'Operando entre Sofía y nuestro taller asociado en Estambul, seleccionamos linos europeos lavados y sedas mate con acabados tonales artesanales.',
        craftEyebrow: 'Materiales y Taller',
        craftTitle: 'Fibras Puras y Confección en Pequeñas Series',
        craftCards: [
          { title: 'Lino Europeo Lavado', body: '155–210 gsm de caída fresca y textura orgánica viva.' },
          { title: 'Seda Morera y Cupro', body: '95–165 gsm con acabado mate sedoso y movimiento fluido.' },
          { title: 'Atelier de Estambul', body: 'Costuras francesas, botones de corozo y bordado tonal inspeccionado prenda por prenda.' }
        ],
        ctaTitle: 'Descubre Between Places SS27',
        ctaBtn: 'Ver las 10 Prendas'
      },
      shippingPage: {
        eyebrow: 'Atención al Cliente',
        title: 'Envíos y Devoluciones Gratuitas',
        deliveryTitle: '1. Envíos Internacionales (UE, UK y EE. UU.)',
        deliveryRows: [
          { region: 'Unión Europea', standard: '€12 / Gratis > €200 · 2–5 días', express: '€24 · 1–2 días (DHL)' },
          { region: 'Reino Unido', standard: '£15 / Gratis > £220 · 3–6 días', express: '£28 · 2–3 días' },
          { region: 'Estados Unidos', standard: '$20 / Gratis > $260 · 4–7 días', express: '$35 · 2–3 días' }
        ],
        returnsTitle: '2. Devoluciones a cargo de TULULUM',
        returnsBody: 'Tienes 30 días para devolver cualquier prenda sin usar con etiqueta original. La recogida por mensajero corre íntegramente a cargo de TULULUM.'
      },
      contactPage: {
        eyebrow: 'Concierge Atelier',
        title: 'Contacta con TULULUM',
        intro: '¿Dudas sobre medidas en cm, caída del tejido o tu pedido? Escríbenos directamente.',
        channels: [
          { label: 'Atención al Cliente y Pedidos', value: 'customercare@tululum.eu' },
          { label: 'Atelier y Prensa', value: 'info@tululum.eu' },
          { label: 'Horario', value: 'Lun–Vie, 09:00–18:00 CET' }
        ],
        formName: 'Nombre',
        formEmail: 'Correo electrónico',
        formTopic: 'Asunto (Tallas / Pedido / Prensa)',
        formMessage: 'Mensaje',
        formSubmit: 'Enviar Mensaje',
        formSuccess: 'Mensaje enviado — nuestro equipo responderá en 1 día laborable.',
        shippingShortcut: 'Ver Envíos y Devoluciones →'
      },
      legalPage: {
        eyebrow: 'Transparencia Legal',
        title: 'Documentos Legales',
        tabs: [
          { id: 'terms', label: 'Condiciones de Venta', heading: 'Condiciones Generales (tululum.eu)', body: 'Pedidos regulados por la normativa de consumo de la UE. Divisas EUR, GBP y USD según país con 10% Welcome Bonus automático.' },
          { id: 'privacy', label: 'Privacidad', heading: 'Protección de Datos RGPD', body: 'Uso exclusivo para preparación y envío de pedidos. Newsletter mensual opcional con baja en un clic.' },
          { id: 'cookies', label: 'Cookies', heading: 'Política de Cookies', body: 'Solo cookies técnicas necesarias para bolsa, idioma y moneda.' },
          { id: 'company', label: 'Empresa', heading: 'Datos de la Sociedad', body: 'TULULUM Fashion EOOD (Bulgaria, UE) · Producción en Estambul · customercare@tululum.eu.' }
        ]
      },
      newsletter: {
        title: 'Sigamos en Contacto',
        desc: 'Acceso anticipado a Between Places SS27 — máximo una vez al mes. Independiente del 10% Welcome Bonus.',
        emailPlaceholder: 'Correo electrónico',
        countryLabel: 'País de envío',
        consent: 'Acepto recibir correos mensuales de TULULUM y puedo cancelar en cualquier momento.',
        submit: 'Suscribirse',
        success: 'Gracias — ya estás en la lista privada del Atelier.'
      },
      countryModal: {
        title: 'Selecciona País y Moneda',
        subtitle: 'Los precios y condiciones se adaptan para UE, UK y EE. UU.',
        apply: 'Continuar'
      }
    },
    ru: {
      collectionName: 'Between Places SS27',
      announcement: [
        'BETWEEN PLACES SS27 · БОНУС 10% НА ПЕРВЫЙ ЗАКАЗ АВТОМАТИЧЕСКИ В КОРЗИНЕ',
        'БЕСПЛАТНЫЙ ВОЗВРАТ ПО ЕС, ВЕЛИКОБРИТАНИИ И США · TULULUM.EU',
        'SANGBLEU KINGDOM × CYGRE · НАТУРАЛЬНЫЙ ЛЁН И ШЁЛК ИЗ СТАМБУЛА'
      ],
      nav: {
        newArrivals: 'Between Places',
        collection: 'Коллекция',
        core: 'Core',
        signature: 'Signature',
        about: 'О бренде',
        shipping: 'Доставка и возврат',
        contact: 'Контакты',
        designSystem: 'Дизайн-система'
      },
      utilities: {
        search: 'Поиск',
        account: 'Кабинет',
        wishlist: 'Избранное',
        bag: 'Корзина',
        keepInTouch: 'Оставайтесь на связи'
      },
      heroA: {
        eyebrow: 'Весна–Лето 2027 · Дебютная коллекция',
        title: 'Between Places SS27',
        cta: 'Смотреть коллекцию'
      },
      heroB: {
        eyebrow: 'Весна–Лето 2027',
        title: 'Between Places SS27',
        subtitle: 'Modern Bohemian · 10 базовых моделей',
        cta: 'Смотреть коллекцию'
      },
      showcase: {
        eyebrow: 'Витрина коллекции · Between Places SS27',
        title: 'Четыре силуэта в движении',
        viewAll: 'Смотреть всю коллекцию (10 моделей)'
      },
      narrative: {
        eyebrow: 'Манифест бренда · Modern Bohemian',
        heading: 'Не женщина в бохо, а женщина с богемным духом.',
        body: 'Between Places SS27 соединяет спокойную европейскую архитектуру кроя с живой тактильностью тканей: выстиранным европейским льном, органической вуалью и матовым шёлком стамбульского ателье.',
        cta: 'О бренде'
      },
      editorialSplit: {
        eyebrow: 'Редакционный диптих · Силуэт и ткань',
        leftTitle: 'Силуэт Talia из шёлкового шифона',
        leftCta: 'Открыть платье Talia',
        rightTitle: 'Эгейский лён Lina и ручная строчка',
        rightCta: 'Смотреть платье и ткань',
        focusTitle: 'В фокусе: эгейский лён и стамбульское ателье',
        focusCta: 'Коллекция Between Places SS27',
        craftBandEyebrow: 'Материалы и ремесло · Баланс Dusty Slate',
        craftBandTitle: 'Натуральные переплетения, тональная вышивка и корозо',
        craftBandBody: 'Каждое изделие Between Places SS27 создаётся из дышащих натуральных волокон с закрытыми французскими швами в Стамбуле.',
        craftBandCta: 'Об ателье и тканях'
      },
      catalog: {
        title: 'Between Places SS27',
        intro: 'Десять взаимодополняющих моделей — от лёгких базовых топов до знаковых платьев и кимоно с ручной отстрочкой.',
        allTiers: 'Все',
        allCategories: 'Все категории',
        modelToggle: 'Модель',
        fabricToggle: 'Фактура',
        sortFeatured: 'По умолчанию',
        sortPriceAsc: 'Цена: по возрастанию',
        sortPriceDesc: 'Цена: по убыванию',
        addToBag: 'В корзину',
        quickAddHint: 'Выберите размер',
        itemsLabel: 'моделей'
      },
      pdp: {
        welcomeNote: 'Скидка 10% на первый заказ применяется автоматически в корзине без промокода.',
        colorLabel: 'Цвет',
        sizeLabel: 'Размер',
        sizeGuide: 'Таблица размеров (см)',
        addToBag: 'Добавить в корзину',
        notifyMe: 'Сообщить о поступлении',
        notifySuccess: 'Сохранено — отправим письмо, когда размер снова появится.',
        zoomFabric: 'Макро-просмотр ткани (1× / 2× / 3×)',
        tabs: {
          fabric: 'Посадка и ткань',
          details: 'Детали кроя',
          sizeFit: 'Замеры и посадка (см)',
          shipping: 'Доставка и возврат'
        },
        meters: {
          fit: 'ПОСАДКА',
          drape: 'ПЛАСТИКА',
          opacity: 'ПЛОТНОСТЬ',
          weight: 'ВЕС ТКАНИ'
        },
        shippingBeforePurchaseTitle: 'Доставка и бесплатный возврат',
        shippingBeforePurchaseText: 'Отслеживаемая доставка по ЕС, UK и США (2–5 дней по Европе). Бесплатный возврат 30 дней за счёт TULULUM.',
        shippingBeforePurchaseLink: 'Подробные условия доставки и возврата →',
        completeLook: 'С чем носить',
        shippingText: 'Отслеживаемая доставка по ЕС, Великобритании и США. Бесплатный возврат за счёт бренда в течение 30 дней.'
      },
      trust: [
        'BETWEEN PLACES SS27 · БОНУС 10%',
        'БЕСПЛАТНЫЙ ВОЗВРАТ · ЕС · UK · US',
        'НАТУРАЛЬНЫЙ ЛЁН И ШЁЛК · СТАМБУЛ'
      ],
      bag: {
        title: 'Корзина',
        empty: 'Ваша корзина пока пуста. Перейдите в коллекцию Between Places SS27.',
        subtotal: 'Сумма',
        welcomeDiscount: 'Welcome-бонус 10% (первый заказ)',
        shippingLine: 'Доставка',
        shippingFreeLabel: 'Рассчитывается при оформлении · Возврат 0€',
        total: 'Итого к оплате',
        freeReturns: 'Бесплатный возврат в течение 30 дней за счёт TULULUM',
        shippingPolicyLink: 'Условия доставки и возврата',
        checkout: 'Перейти к оформлению',
        continueShopping: 'Вернуться в Between Places SS27'
      },
      checkout: {
        eyebrow: 'Оформление заказа · Between Places SS27',
        title: 'Оформление заказа',
        backToBag: '← Вернуться в корзину',
        step1Title: '1. Контакты и адрес доставки',
        step2Title: '2. Способ доставки',
        step3Title: '3. Оплата и подтверждение',
        emailLabel: 'Email для уведомлений о заказе',
        nameLabel: 'Имя и фамилия',
        phoneLabel: 'Телефон (для SMS курьера)',
        countryLabel: 'Страна / регион',
        cityLabel: 'Город',
        addressLabel: 'Улица, дом и почтовый индекс',
        shippingStandard: 'Европейская доставка с трекингом (3–5 дней)',
        shippingExpress: 'Экспресс DHL (1–2 рабочих дня)',
        paymentMethodCard: 'Банковская карта / Apple Pay / Shop Pay',
        paymentMethodKlarna: 'Оплата 3 частями (Klarna / EU)',
        payNow: 'Оплатить заказ',
        simulateFail: 'Проверить экран «Оплата не прошла»'
      },
      paymentFailed: {
        eyebrow: 'Ошибка авторизации платежа',
        title: 'Оплата не прошла',
        message: 'Платёж не был подтверждён банком — средства не списаны, а выбранные модели сохранены в вашей корзине.',
        reasonLabel: 'Таймаут 3D-Secure / отказ банка (демо-сценарий)',
        retryBtn: 'Повторить в оформлении',
        backBagBtn: 'Проверить корзину'
      },
      orderConfirmed: {
        eyebrow: 'Заказ принят · Спасибо',
        title: 'Заказ Between Places SS27 подтверждён',
        subtitle: 'Номер заказа, чек и трек-номер отправления придут на вашу почту после отгрузки со склада.',
        orderNumberLabel: 'Номер заказа',
        nextStepTitle: 'Следующий шаг',
        nextStepBody: 'Изделие пройдёт финальную паровую обработку и отправится к вам в льняном пыльнике вместе с бланком бесплатного возврата.',
        returnCollection: 'Вернуться в Between Places SS27'
      },
      about: {
        eyebrow: 'О бренде TULULUM',
        title: 'Современная женщина, свободный дух и тихое ремесло',
        storyLead: 'TULULUM объединяет европейскую ясность пропорций с природной тактильностью бохо.',
        storyBody: 'Работая между Болгарией и ателье в Стамбуле, мы создаём коллекцию Between Places SS27 из выстиранного бельгийского льна, органического хлопка и матового шёлка.',
        craftEyebrow: 'Ремесло и материалы',
        craftTitle: 'Честный состав тканей и малые партии',
        craftCards: [
          { title: 'Выстиранный европейский лён', body: '155–210 г/м² для прохлады, чистого объёма и естественной посадки.' },
          { title: 'Шёлк и купро песочной стирки', body: '95–165 г/м² с деликатным матовым отливом и мягкой пластикой.' },
          { title: 'Ателье в Стамбуле', body: 'Закрытые французские швы, пуговицы из ореха корозо и тональная ручная строчка.' }
        ],
        ctaTitle: 'Посмотреть коллекцию Between Places SS27',
        ctaBtn: 'Перейти к 10 моделям'
      },
      shippingPage: {
        eyebrow: 'Забота о клиентах',
        title: 'Доставка и бесплатный возврат',
        deliveryTitle: '1. География, сроки и стоимость доставки',
        deliveryRows: [
          { region: 'Страны ЕС (Испания, Италия, Франция и др.)', standard: '€12 / Бесплатно от €200 · 2–5 дней', express: '€24 · 1–2 дня (DHL)' },
          { region: 'Великобритания', standard: '£15 / Бесплатно от £220 · 3–6 дней', express: '£28 · 2–3 дня' },
          { region: 'США', standard: '$20 / Бесплатно от $260 · 4–7 дней', express: '$35 · 2–3 дня' }
        ],
        returnsTitle: '2. Возврат за счёт бренда TULULUM',
        returnsBody: 'Вы можете бесплатно вернуть любое неподошедшее изделие в течение 30 дней с момента получения. Расходы на обратную пересылку полностью оплачивает TULULUM.'
      },
      contactPage: {
        eyebrow: 'Поддержка клиентов',
        title: 'Контакты TULULUM',
        intro: 'Поможем подобрать размер по точным замерам в сантиметрах или проконсультируем по доставке.',
        channels: [
          { label: 'Служба заботы и заказы', value: 'customercare@tululum.eu' },
          { label: 'Ателье и сотрудничество', value: 'info@tululum.eu' },
          { label: 'Время работы', value: 'Пн–Пт, 09:00–18:00 CET' }
        ],
        formName: 'Ваше имя',
        formEmail: 'Email',
        formTopic: 'Тема (Размеры / Заказ / Сотрудничество)',
        formMessage: 'Сообщение',
        formSubmit: 'Отправить',
        formSuccess: 'Сообщение отправлено — ответим на вашу почту в течение 1 рабочего дня.',
        shippingShortcut: 'Перейти к условиям доставки и возврата →'
      },
      legalPage: {
        eyebrow: 'Правовая информация',
        title: 'Правовые документы',
        tabs: [
          { id: 'terms', label: 'Условия продажи', heading: 'Публичная оферта и условия продажи (tululum.eu)', body: 'Заказы на tululum.eu регулируются директивами защиты прав потребителей ЕС. Цены автоматически адаптируются к стране доставки (EUR/GBP/USD) с применением приветственной скидки 10%.' },
          { id: 'privacy', label: 'Privacy Policy', heading: 'Политика конфиденциальности (GDPR)', body: 'Контактные данные используются исключительно для исполнения заказов. Маркетинговая подписка Let\'s Keep in Touch оформляется только по отдельному согласию (не чаще 1 письма в месяц).' },
          { id: 'cookies', label: 'Cookie Policy', heading: 'Использование файлов Cookie', body: 'Технические cookie сохраняют корзину, выбранную валюту и язык (EN/ES/RU).' },
          { id: 'company', label: 'Реквизиты', heading: 'Реквизиты компании и производства', body: 'Юридическое лицо: TULULUM Fashion EOOD (Болгария, ЕС) · Производство: Стамбул, Турция · Почта поддержки: customercare@tululum.eu.' }
        ]
      },
      newsletter: {
        title: 'Оставайтесь на связи',
        desc: 'Ранний доступ к дропам Between Places SS27, не чаще одного раза в месяц. Отдельно от бонуса 10%.',
        emailPlaceholder: 'Ваш email',
        countryLabel: 'Страна доставки',
        consent: 'Я согласна получать рассылку TULULUM и могу отписаться в любой момент.',
        submit: 'Подписаться',
        success: 'Спасибо — вы в закрытом списке ателье Between Places SS27.'
      },
      countryModal: {
        title: 'Выберите страну и валюту',
        subtitle: 'Цены и условия доставки автоматически настраиваются для ЕС, UK и США.',
        apply: 'Продолжить'
      }
    }
  };

  var EDITORIAL_PHOTOS = {
    heroA: photo('hero-editorial-atelier.jpg'),
    heroB: photo('hero-mediterranean-minimal-v2.jpg'),
    atelierEditorialHero: photo('atelier-editorial-hero.jpg'),
    aboutDoorway: photo('about-story-doorway.jpg'),
    aboutBirdEmbroidery: photo('about-bird-embroidery.jpg'),
    campaignSofa: photo('campaign-sofa-duo.jpg'),
    craftAtelier: photo('about-story-doorway.jpg'),
    diptychLeftSkuId: 'talia-embroidered-silk-chiffon-midi-dress',
    diptychRightSkuId: 'lina-everyday-linen-midi-dress',
    splitLeft: photo('card-chiffon-model-front.jpg'),
    splitRight: photo('about-story-doorway.jpg'),
    atelierBanner: photo('atelier-editorial-hero.jpg'),
    focusDetail: photo('card-olive-fabric.jpg'),
    focusPortrait: photo('card-chiffon-model-front.jpg'),
    homeCategoryCards: [
      { category: 'Skirts', title: 'Skirts', image: photo('card-skirt-model-front.jpg') },
      { category: 'Dresses', title: 'Dresses', image: photo('card-chiffon-model-front.jpg') }
    ],
    showcaseIds: [
      'solstice-hand-finished-silk-linen-kaftan-kimono',
      'paloma-wide-leg-linen-viscose-trousers',
      'vespera-artisanal-whipstitch-maxi-dress',
      'alba-relaxed-poplin-atelier-shirt'
    ],
    categoriesA: [
      { key: 'Dresses', label: 'Dresses', image: photo('card-chiffon-model-front.jpg') },
      { key: 'Trousers', label: 'Trousers', image: photo('card-suit-model-front.jpg') },
      { key: 'Skirts', label: 'Skirts', image: photo('card-skirt-model-front.jpg') },
      { key: 'Shirts', label: 'Shirts', image: photo('card-shirt-model-front.jpg') },
      { key: 'Tops', label: 'Tops', image: photo('card-ruffle-model-front.jpg') }
    ],
    categoriesB: [
      { key: 'Skirts', label: 'SKIRTS', image: photo('card-skirt-model-front.jpg') },
      { key: 'Dresses', label: 'DRESSES', image: photo('card-chiffon-model-front.jpg') }
    ],
    socialGrid: [
      photo('card-kaftan-model-front.jpg'),
      photo('atelier-editorial-hero.jpg'),
      photo('card-chiffon-model-front.jpg'),
      photo('card-olive-fabric.jpg'),
      photo('card-clay-crochet-model-front.jpg'),
      photo('card-shirt-model-front.jpg'),
      photo('about-story-doorway.jpg'),
      photo('campaign-sofa-duo.jpg')
    ]
  };

  function formatCurrencyNumber(val, decimals) {
    var fixed = decimals === 0 ? Math.round(val) : Math.round(val * 100) / 100;
    var parts = (decimals === 0 || Number.isInteger(fixed))
      ? [String(Math.round(fixed))]
      : fixed.toFixed(decimals || 2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function formatPrice(sku, currencyCode) {
    var cur = CURRENCIES[currencyCode] || CURRENCIES.EUR;
    var raw = (sku.prices && sku.prices[cur.code]) ? sku.prices[cur.code] : Math.round(sku.priceEur * cur.rate);
    return cur.symbol + formatCurrencyNumber(raw, 0);
  }

  function formatAmount(amountEur, currencyCode) {
    var cur = CURRENCIES[currencyCode] || CURRENCIES.EUR;
    var dec = cur.decimals === 0 ? 0 : 2;
    var val = amountEur * cur.rate;
    return cur.symbol + formatCurrencyNumber(val, dec);
  }

  var CARD_UI_COPY = {
    en: {
      modeProduct: 'Garment Only',
      modeModel: 'On Model',
      hint: 'Click a piece for garment view & sizes · Use arrows or swipe to browse',
      tagProduct: 'GARMENT',
      tagModel: 'ON MODEL',
      tagFabric: 'FABRIC',
      wishlistAdded: 'Saved to Wishlist',
      wishlistRemoved: 'Removed from Wishlist'
    },
    es: {
      modeProduct: 'Solo Prenda',
      modeModel: 'En Modelo',
      hint: 'Haz clic para ver la prenda y tallas · Desliza o usa las flechas',
      tagProduct: 'PRENDA',
      tagModel: 'EN MODELO',
      tagFabric: 'TEJIDO',
      wishlistAdded: 'Guardado en Favoritos',
      wishlistRemoved: 'Eliminado de Favoritos'
    },
    ru: {
      modeProduct: 'Только изделие',
      modeModel: 'На модели',
      hint: 'Нажмите на карточку, чтобы увидеть изделие и размеры · Свайп или стрелки для фото',
      tagProduct: 'ИЗДЕЛИЕ',
      tagModel: 'НА МОДЕЛИ',
      tagFabric: 'ТКАНЬ',
      wishlistAdded: 'Добавлено в вишлист',
      wishlistRemoved: 'Удалено из вишлиста'
    }
  };

  function normalizeGallerySlides(slides) {
    return slides.map(function (g) {
      return g.hiresSrc ? g : { src: g.src, hiresSrc: g.src, type: g.type, label: g.label };
    });
  }

  function getCardGallery(sku) {
    if (sku && Array.isArray(sku.gallery) && sku.gallery.length) {
      return normalizeGallerySlides(sku.gallery);
    }
    var list = [];
    if (sku.image) list.push({ src: sku.image, hiresSrc: sku.image, type: 'model', label: 'On Model' });
    if (sku.altImage && sku.altImage !== sku.image) list.push({ src: sku.altImage, hiresSrc: sku.altImage, type: 'product', label: 'Garment Only' });
    if (sku.macroImage) list.push({ src: sku.macroImage, hiresSrc: sku.macroImage, type: 'fabric', label: 'Fabric Close-Up' });
    return list;
  }

  function getCardGalleryForColor(sku, colorName) {
    if (sku && sku.colorGalleries && colorName && Array.isArray(sku.colorGalleries[colorName]) && sku.colorGalleries[colorName].length) {
      return normalizeGallerySlides(sku.colorGalleries[colorName]);
    }
    return getCardGallery(sku);
  }

  function getDefaultSlideIdx(sku, mode, galleryOverride) {
    var gallery = Array.isArray(galleryOverride) ? galleryOverride : getCardGallery(sku);
    if (mode === 'model') {
      for (var i = 0; i < gallery.length; i++) {
        if (gallery[i].type === 'model') return i;
      }
      return 0;
    }
    if (mode === 'fabric') {
      for (var f = 0; f < gallery.length; f++) {
        if (gallery[f].type === 'fabric') return f;
      }
      return gallery.length - 1;
    }
    for (var j = 0; j < gallery.length; j++) {
      if (gallery[j].type === 'product') return j;
    }
    for (var k = 0; k < gallery.length; k++) {
      if (gallery[k].type === 'fabric') return k;
    }
    return gallery.length > 1 ? gallery.length - 1 : 0;
  }

  function getHoverSlideIdx(sku, mode, galleryOverride) {
    var gallery = Array.isArray(galleryOverride) ? galleryOverride : getCardGallery(sku);
    var defIdx = getDefaultSlideIdx(sku, mode, gallery);
    if (mode === 'model') {
      for (var i = defIdx + 1; i < gallery.length; i++) {
        if (gallery[i].type === 'model') return i;
      }
      return gallery.length > 1 ? (defIdx + 1) % gallery.length : 0;
    }
    for (var m = 0; m < gallery.length; m++) {
      if (gallery[m].type === 'model' && m !== defIdx) return m;
    }
    return gallery.length > 1 ? (defIdx + 1) % gallery.length : 0;
  }

  global.TULULUM_DATA = {
    typography: TYPOGRAPHY_APPROVED,
    palette: PALETTE,
    currencies: CURRENCIES,
    countries: COUNTRIES,
    skus: SKUS,
    copy: COPY,
    editorial: EDITORIAL_PHOTOS,
    brandLogos: BRAND_LOGOS,
    brandLogo: brandLogo,
    cardUiCopy: CARD_UI_COPY,
    getCardGallery: getCardGallery,
    getCardGalleryForColor: getCardGalleryForColor,
    getDefaultSlideIdx: getDefaultSlideIdx,
    getHoverSlideIdx: getHoverSlideIdx,
    logoSvg: logoSvg,
    formatPrice: formatPrice,
    formatAmount: formatAmount,
    photo: photo
  };
})(window);
