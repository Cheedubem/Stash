/* ==========================================================================
   Stash - js/home.js
   Home page only: the transfer rows in the product preview fill up on a loop
   (a pretend upload), then say "Sent" and start again.
   ========================================================================== */
(function () {
  'use strict';
  [].slice.call(document.querySelectorAll('[data-xfer]')).forEach(function (row) {
    var bar = row.querySelector('.progress > i'),
        label = row.querySelector('.status'),
        duration = +row.dataset.xfer,          /* how long the fill takes, in ms */
        delay = +row.dataset.delay || 0;       /* start offset so rows do not move in sync */

    function run() {
      var t0 = null;
      label.textContent = 'Sending 0%';
      function step(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min((ts - t0) / duration, 1),
            e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;   /* ease in-out */
        bar.style.transform = 'scaleX(' + e + ')';
        label.textContent = p < 1 ? 'Sending ' + Math.round(e * 100) + '%' : 'Sent';
        if (p < 1) requestAnimationFrame(step); else setTimeout(run, 2200);
      }
      requestAnimationFrame(step);
    }
    bar.style.transform = 'scaleX(0)';
    setTimeout(run, delay);
  });
})();
