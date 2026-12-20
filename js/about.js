/* ==========================================================================
   Stash - js/about.js
   About page only: the short-link demo in the dark "See it in action" section.
   Types out a random short link when you press the button (demo only).
   ========================================================================== */
(function () {
  'use strict';
  var button = document.getElementById('shbtn');
  if (!button) return;
  button.onclick = function () {
    var out = document.getElementById('shout'),
        full = window.Stash.shortCode(), i = 0;
    out.textContent = '';
    var timer = setInterval(function () {            /* one character every 60ms = typing effect */
      out.textContent = full.slice(0, ++i);
      if (i >= full.length) clearInterval(timer);
    }, 60);
  };
})();
