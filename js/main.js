/* ==========================================================================
   Stash - js/main.js
   Shared behaviour. Loaded on EVERY page, before the page-specific script.
   Contents: helpers, menu, scroll reveal, counters, back-to-top button.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Helpers ---------- */
  var $  = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  /* A tiny shared toolbox other scripts can use: window.Stash.* */
  window.Stash = {
    /* Random short link like "stash.link/k3m9qa" (demo only, nothing is saved) */
    shortCode: function () {
      var chars = 'abcdefghjkmnpqrstuvwxyz23456789', s = '';
      for (var i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
      return 'stash.link/' + s;
    },
    /* Animate a number from "from" to "to" over "ms" milliseconds (ease-out).
       fn(value) is called on every frame. */
    tween: function (from, to, ms, fn) {
      var t0 = null;
      function step(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min((ts - t0) / ms, 1), e = 1 - Math.pow(1 - p, 3);
        fn(from + (to - from) * e);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
  };

  /* ---------- 1. Menu button (top right) ---------- */
  var menuBtn = $('#menuBtn'), menu = $('#menu');
  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');   /* the icon itself is drawn in CSS */
  }
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  /* Close the menu after a link inside it is tapped */
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  /* ---------- 2. Scroll reveal ----------
     Anything with class "reveal" fades and slides up the first time it is scrolled into view. */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });  /* very old browsers: just show everything */
  }

  /* ---------- 3. Counting-up numbers ----------
     <span class="cnt" data-from="0" data-to="3" data-suf=" GB"> counts when it scrolls into view. */
  var counters = $$('.cnt');
  if ('IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        countObserver.unobserve(e.target);
        var el = e.target, suf = el.dataset.suf || '';
        window.Stash.tween(+el.dataset.from, +el.dataset.to, 1400, function (v) {
          el.textContent = Math.round(v) + suf;
        });
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) {
      el.textContent = el.dataset.from + (el.dataset.suf || '');  /* start at the "from" value */
      countObserver.observe(el);
    });
  }

  /* ---------- 4. Back-to-top button ---------- */
  var toTop = $('#toTop');
  function toggleToTop() { toTop.style.display = window.pageYOffset > 400 ? 'grid' : 'none'; }
  window.addEventListener('scroll', toggleToTop, { passive: true });
  toggleToTop();
  toTop.addEventListener('click', function () { window.scrollTo(0, 0); });  /* smooth via CSS */

  /* ---------- 5. Dark mode toggle ----------
     Saves the choice in localStorage. The first visit follows the device setting
     (the head script on each page applies it before the page paints). */
  var themeBtn = $('#themeBtn');
  function themeLabel() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('stash-theme', next); } catch (e) {}
    themeLabel();
  });
  themeLabel();
})();
