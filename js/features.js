/* ==========================================================================
   Stash - js/features.js
   Home page only: the "Everything you need" showcase.
   Clicking a feature tab swaps the screen shown inside the device. Until you click, it
   moves to the next feature every 5 seconds (only while the section is on screen).
   ========================================================================== */
(function () {
  'use strict';
  var tabs = [].slice.call(document.querySelectorAll('.feature-tab')),
      panels = [].slice.call(document.querySelectorAll('.screen-panel')),
      desc = document.querySelector('.feature-desc'),
      layout = document.querySelector('.features-layout');
  if (!tabs.length) return;

  var current = 0, timer = null, userPicked = false;

  /* Show feature number i: highlight its tab, swap the screen, update the phone-size description */
  function show(i) {
    current = i;
    tabs.forEach(function (t, k) {
      var on = k === i;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on);
    });
    panels.forEach(function (p, k) { p.classList.toggle('is-active', k === i); });
    desc.textContent = tabs[i].dataset.desc;
  }

  function startAuto() {
    if (timer || userPicked) return;
    timer = setInterval(function () { show((current + 1) % tabs.length); }, 5000);
  }
  function stopAuto() { clearInterval(timer); timer = null; }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      userPicked = true;                      /* once you choose, it stays on your choice */
      stopAuto();
      layout.classList.remove('is-auto');     /* hides the countdown bar on the tab */
      show(i);
    });
  });

  /* Only rotate while the section is visible */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries[0].isIntersecting ? startAuto() : stopAuto();
    }, { threshold: 0.3 }).observe(layout);
  } else { startAuto(); }
})();
