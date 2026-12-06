(function () {
  'use strict';
  var root = document.documentElement;

  /* theme: stored choice wins, otherwise system */
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      var lbl = btn.querySelector('[data-theme-label]');
      if (lbl) lbl.textContent = theme === 'dark' ? 'Light' : 'Dark';
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#121210' : '#fbfaf6');
  }
  var stored = null;
  try { stored = localStorage.getItem('dv-theme'); } catch (e) {}
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  apply(stored || (system.matches ? 'dark' : 'light'));
  system.addEventListener('change', function (e) {
    var s = null;
    try { s = localStorage.getItem('dv-theme'); } catch (err) {}
    if (!s) apply(e.matches ? 'dark' : 'light');
  });
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-theme-toggle]');
    if (!btn) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('dv-theme', next); } catch (err) {}
  });

  /* mobile nav */
  var menu = document.querySelector('.menu');
  var nav = document.getElementById('primary-nav');
  if (menu && nav) {
    var setNav = function (open) {
      nav.classList.toggle('is-open', open);
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    menu.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 760) setNav(false); });
  }

  /* year */
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();

  /* scroll reveal */
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) { el.style.transitionDelay = Math.min(i * 60, 240) + 'ms'; io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* work filter */
  var filters = document.querySelectorAll('[data-filter]');
  var rows = document.querySelectorAll('.work-row[data-stack]');
  if (filters.length && rows.length) {
    filters.forEach(function (f) {
      f.addEventListener('click', function () {
        filters.forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
        f.setAttribute('aria-pressed', 'true');
        var want = f.getAttribute('data-filter');
        rows.forEach(function (r) {
          var hit = want === 'all' || r.getAttribute('data-stack').indexOf(want) !== -1;
          r.classList.toggle('is-hidden', !hit);
        });
      });
    });
  }

  /* contact form */
  var form = document.querySelector('[data-form]');
  if (form) {
    var ok = document.querySelector('[data-ok]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var good = true;
      ['name', 'email', 'msg'].forEach(function (id) {
        var input = form.querySelector('#' + id);
        if (!input) return;
        var field = input.closest('.field');
        var valid = input.value.trim().length > 0;
        if (id === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
        field.classList.toggle('is-bad', !valid);
        if (!valid && good) { input.focus(); good = false; }
      });
      if (!good) return;
      if (ok) { ok.classList.add('is-on'); ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      form.reset();
    });
    form.addEventListener('input', function (e) {
      var field = e.target.closest('.field');
      if (field) field.classList.remove('is-bad');
    });
  }
})();
