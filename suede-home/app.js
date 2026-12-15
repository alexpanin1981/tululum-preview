/* ==========================================================================
   TULULUM — Tactile Suede Homepages Interactive Controller
   - Desktop Shop 2-column dropdown (menu-scheme-desktop-v1.jpeg)
   - Mobile hamburger drawer & accordions (menu-scheme-mobile-v1.jpeg)
   - Mobile footer accordions
   - STAY IN TOUCH email subscription feedback
   ========================================================================== */
(function () {
  'use strict';

  if (window.location.search.indexOf('embed=mobile') !== -1) {
    document.body.classList.add('is-mobile-embed');
  }

  var shopTrigger = document.getElementById('shop-dropdown-trigger');
  var shopDropdown = document.getElementById('shop-dropdown');
  var closeTimer = null;

  function openShopDropdown() {
    if (!shopDropdown || !shopTrigger) return;
    if (closeTimer) clearTimeout(closeTimer);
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
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = setTimeout(closeShopDropdown, 160);
  }

  if (shopTrigger && shopDropdown) {
    shopTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (shopDropdown.classList.contains('is-open')) {
        closeShopDropdown();
      } else {
        openShopDropdown();
      }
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

  // Mobile Menu Drawer
  var mobOpen = document.getElementById('mobile-menu-open');
  var mobClose = document.getElementById('mobile-menu-close');
  var mobDrawer = document.getElementById('mobile-drawer');
  var mobBackdrop = document.getElementById('mobile-backdrop');

  function setMobileMenu(open) {
    if (!mobDrawer || !mobBackdrop) return;
    mobDrawer.classList.toggle('is-open', open);
    mobBackdrop.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (mobOpen) mobOpen.setAttribute('aria-expanded', String(open));
  }

  if (mobOpen) mobOpen.addEventListener('click', function () { setMobileMenu(true); });
  if (mobClose) mobClose.addEventListener('click', function () { setMobileMenu(false); });
  if (mobBackdrop) mobBackdrop.addEventListener('click', function () { setMobileMenu(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeShopDropdown();
      setMobileMenu(false);
    }
  });

  // Mobile Drawer Accordions (View All / Collections)
  document.querySelectorAll('[data-mob-acc]').forEach(function (acc) {
    var btn = acc.querySelector('.mob-acc__trigger');
    var sym = acc.querySelector('.mob-acc__sym');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var isOpen = acc.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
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

  // Newsletter form
  var form = document.getElementById('stay-in-touch-form');
  var emailInput = document.getElementById('stay-in-touch-email');
  var feedback = document.getElementById('stay-in-touch-feedback');
  if (form && emailInput && feedback) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = (emailInput.value || '').trim();
      if (val.indexOf('@') === -1 || val.indexOf('.') === -1) {
        feedback.textContent = 'Please enter a valid email address.';
        return;
      }
      feedback.textContent = 'Welcome to TULULUM — you are on the Between Places SS27 list.';
      emailInput.value = '';
    });
  }
})();
