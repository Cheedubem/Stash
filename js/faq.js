/* ==========================================================================
   Stash - js/faq.js
   FAQ page only: topic buttons, search, opening a question, and the live expiring-link demo.
   Each question is a .faq-item with data-cat (its topic). CSS decides how an open item looks:
   under the question on phones, in a card beside the list on desktop.
   ========================================================================== */
(function () {
  'use strict';
  var $  = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  var items = $$('.faq-item'), topics = $$('.topic'), search = $('#fsearch'), none = $('#fnone'),
      topic = 'wifi', query = '';
  var wide = function () { return window.matchMedia('(min-width: 900px)').matches; };

  /* Open one item and close the rest */
  function openItem(it) {
    items.forEach(function (x) {
      var on = x === it;
      x.classList.toggle('is-open', on);
      x.querySelector('.faq-q').setAttribute('aria-expanded', on);
    });
  }

  /* Show the questions for the chosen topic, or every match while searching */
  function apply() {
    var first = null, shown = 0;
    items.forEach(function (it) {
      var ok = query ? it.textContent.toLowerCase().indexOf(query) > -1 : it.dataset.cat === topic;
      it.hidden = !ok;
      if (ok) { shown++; if (!first) first = it; }
    });
    none.hidden = shown > 0;
    topics.forEach(function (t) { t.classList.toggle('is-active', !query && t.dataset.cat === topic); });
    var open = items.filter(function (it) { return !it.hidden && it.classList.contains('is-open'); })[0];
    if (!open && first) openItem(first);
  }

  topics.forEach(function (t) {
    t.addEventListener('click', function () { topic = t.dataset.cat; query = ''; search.value = ''; apply(); });
  });
  search.addEventListener('input', function () { query = search.value.toLowerCase(); apply(); });
  items.forEach(function (it) {
    it.querySelector('.faq-q').addEventListener('click', function () {
      if (it.classList.contains('is-open') && !wide()) {      /* on phones a second tap closes it */
        it.classList.remove('is-open');
        it.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      } else { openItem(it); }
    });
  });
  apply();

  /* ---------- Live link demo: counts down from 59s, "expires", then restarts ---------- */
  var time = $('#cdl'), bar = $('#cdbar'), note = $('#cdnote');
  if (time) {
    var s = 59;
    setInterval(function () {
      if (s < -2) s = 59;                                  /* hold "expired" for 3 ticks, then reset */
      time.textContent = s > 0 ? '00:' + (s < 10 ? '0' : '') + s : 'Expired';
      note.textContent = s > 0 ? 'This demo link is live.' : 'Link expired. File deleted.';
      bar.style.transform = 'scaleX(' + (Math.max(s, 0) / 59) + ')';
      s--;
    }, 1000);
  }
})();
