/* ==========================================================================
   Stash - js/pricing.js
   Pricing page only: file-size checker, monthly/yearly toggle, price count-up.
   Prices in the HTML are placeholders: edit data-m (monthly) and data-y (yearly).
   ========================================================================== */
(function () {
  'use strict';
  var $  = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  /* ---------- 1. "How big is your file?" slider ---------- */
  var slider = $('#sz');
  if (slider) {
    var sizeOut = $('#szv'), verdict = $('#szd');
    function updateSize() {
      var gb = slider.value / 100;                       /* slider 5..1000 = 0.05..10 GB */
      sizeOut.textContent = gb < 1 ? Math.round(gb * 1000) + ' MB' : gb.toFixed(gb < 10 ? 1 : 0) + ' GB';
      verdict.textContent = gb <= 0.1 ? 'Free covers it'
                          : gb <= 3   ? 'Pro covers it'
                          : gb <= 10  ? 'Team covers it'
                          : 'Too big for any cloud plan';
    }
    slider.addEventListener('input', updateSize);
    updateSize();
  }

  /* ---------- 2. Price numbers count up the first time they are seen ---------- */
  var prices = $$('.pn');
  if ('IntersectionObserver' in window) {
    var priceObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        priceObserver.unobserve(e.target);
        var el = e.target;
        window.Stash.tween(0, +el.dataset.m, 900, function (v) { el.textContent = '$' + Math.round(v); });
      });
    }, { threshold: 0.5 });
    prices.forEach(function (el) { priceObserver.observe(el); });
  }

  /* ---------- 3. Monthly / Yearly toggle ---------- */
  var monthlyBtn = $('#bm'), yearlyBtn = $('#by');
  function setBilling(yearly) {
    /* Highlight the active toggle button */
    [monthlyBtn, yearlyBtn].forEach(function (b, i) {
      var on = (i === 1) === yearly;
      b.classList.toggle('is-active', on);
    });
    /* Tween each price to its new value and update the "/ month" label */
    prices.forEach(function (el) {
      var from = +el.textContent.replace('$', ''), to = +el.dataset[yearly ? 'y' : 'm'];
      window.Stash.tween(from, to, 500, function (v) { el.textContent = '$' + Math.round(v); });
    });
    $$('.pu').forEach(function (u) { u.textContent = yearly ? ' / year' : ' / month'; });
  }
  if (monthlyBtn) {
    monthlyBtn.onclick = function () { setBilling(false); };
    yearlyBtn.onclick  = function () { setBilling(true); };
  }
})();
