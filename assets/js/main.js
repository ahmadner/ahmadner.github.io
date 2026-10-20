/* Ahmad Nueirat — Portfolio interactions. Progressive enhancement only:
   every link and section works without this file. */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  var THEME_COLORS = { light: '#f7f6f3', dark: '#0f0f11' };

  // Loaded late on a slow connection: resume the enhanced layout.
  root.classList.remove('js-failed');

  /* ---------- Theme toggle ---------- */
  var themeToggle = document.querySelector('[data-theme-toggle]');
  var themeLabel = document.querySelector('[data-theme-label]');

  function activeTheme() {
    var set = root.getAttribute('data-theme');
    if (set === 'light' || set === 'dark') return set;
    return prefersDark.matches ? 'dark' : 'light';
  }

  function syncTheme() {
    var theme = activeTheme();
    var next = theme === 'dark' ? 'light' : 'dark';
    if (themeLabel) themeLabel.textContent = 'Switch to ' + next + ' theme';
    if (root.hasAttribute('data-theme')) {
      document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
        meta.setAttribute('content', THEME_COLORS[theme]);
      });
    }
  }

  if (themeToggle) {
    themeToggle.hidden = false;
    themeToggle.addEventListener('click', function () {
      var next = activeTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) { /* storage unavailable: theme still applies for this visit */ }
      syncTheme();
    });
    prefersDark.addEventListener('change', syncTheme);
    syncTheme();
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.querySelector('[data-nav-toggle]');
  var navMenu = document.getElementById('nav-menu');
  var navLabel = document.querySelector('[data-nav-label]');
  var desktop = window.matchMedia('(min-width: 960px)');

  function setNav(open) {
    if (!navToggle) return;
    navToggle.setAttribute('aria-expanded', String(open));
    body.classList.toggle('nav-open', open);
    root.classList.toggle('nav-open', open);
    if (navLabel) navLabel.textContent = open ? 'Close menu' : 'Open menu';
  }

  function navIsOpen() {
    return navToggle && navToggle.getAttribute('aria-expanded') === 'true';
  }

  function syncNavVisibility() {
    if (!navToggle) return;
    navToggle.hidden = desktop.matches;
    if (desktop.matches) setNav(false);
  }

  if (navToggle && navMenu) {
    syncNavVisibility();
    desktop.addEventListener('change', syncNavVisibility);

    navToggle.addEventListener('click', function () {
      setNav(!navIsOpen());
    });

    navMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNav(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navIsOpen()) {
        setNav(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (navIsOpen() && !event.target.closest('.site-header')) setNav(false);
    });
  }

  /* ---------- Header border on scroll ---------- */
  var header = document.querySelector('[data-header]');
  if (header) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Active section in navigation ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var linkFor = {};
    navLinks.forEach(function (link) {
      linkFor[link.getAttribute('href').slice(1)] = link;
    });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) { link.removeAttribute('aria-current'); });
        var active = linkFor[entry.target.id];
        if (active) active.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('main section[id]').forEach(function (section) {
      spy.observe(section);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealItems = document.querySelectorAll('.reveal');

  function revealAll() {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    revealAll();
  } else {
    // Stagger siblings that enter together (capped so nothing feels slow).
    revealItems.forEach(function (el) {
      var siblings = Array.prototype.filter.call(el.parentElement.children, function (child) {
        return child.classList.contains('reveal');
      });
      var index = siblings.indexOf(el);
      if (index > 0) el.style.setProperty('--reveal-delay', Math.min(index * 0.06, 0.3) + 's');
    });

    var revealer = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    revealItems.forEach(function (el) { revealer.observe(el); });
    window.addEventListener('beforeprint', revealAll);
  }

  /* ---------- Copy email ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (button) {
    if (!navigator.clipboard || !window.isSecureContext) return;
    var label = button.querySelector('[data-copy-label]');
    var status = button.parentElement.querySelector('[data-copy-status]');
    var resetTimer;
    button.hidden = false;

    button.addEventListener('click', function () {
      navigator.clipboard.writeText(button.getAttribute('data-copy')).then(function () {
        button.classList.add('is-copied');
        if (label) label.textContent = 'Copied';
        if (status) status.textContent = 'Email address copied to clipboard.';
      }, function () {
        if (status) status.textContent = 'Copy failed. Please copy the address manually.';
      });

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        button.classList.remove('is-copied');
        if (label) label.textContent = 'Copy email';
        if (status) status.textContent = '';
      }, 2200);
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  window.__portfolioReady = true;
})();
