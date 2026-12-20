/* ==========================================================================
   Stash - js/tools.js
   Tools page only: tool picker tabs plus the three tool previews.
   These are DEMOS. Nothing is uploaded or saved until the backend exists.
   ========================================================================== */
(function () {
  'use strict';
  var $  = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  function showOutput(el, text) { el.textContent = text; el.style.display = 'block'; }

  /* ---------- 1. Tool picker: clicking a card shows its panel ---------- */
  var tabs = $$('[data-tool]'), panels = $$('[data-panel]');
  tabs.forEach(function (tab) {
    tab.onclick = function () {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-pressed', on);
      });
      panels.forEach(function (p) { p.hidden = p.dataset.panel !== tab.dataset.tool; });
    };
  });

  /* ---------- 2. Link shortener (demo) ---------- */
  var shortenBtn = $('#tsbtn');
  if (shortenBtn) {
    shortenBtn.onclick = function () {
      var url = $('#tsurl').value.trim();
      showOutput($('#tsout'), url ? window.Stash.shortCode() : 'Paste a link first.');
    };
  }

  /* ---------- 3. Share a file link (demo) ---------- */
  var linkBtn = $('#tlbtn');
  if (linkBtn) {
    linkBtn.onclick = function () {
      var out = $('#tlout');
      if (!$('#tfile').files.length) { showOutput(out, 'Choose a file first.'); return; }
      showOutput(out, window.Stash.shortCode() + ' (' + $('#texp').value + ($('#tpw').checked ? ', password on' : '') + ')');
    };
  }

  /* ---------- 4. WiFi transfer: list the chosen files (sending itself is not built yet) ---------- */
  var fileInput = $('#wfile');
  if (fileInput) {
    fileInput.addEventListener('change', function () {
      var list = $('#wlist');
      list.innerHTML = '';
      [].slice.call(fileInput.files).forEach(function (f) {
        var li = document.createElement('li'), mb = f.size / 1048576;
        li.textContent = f.name + ' (' + (mb < 1 ? Math.max(1, Math.round(f.size / 1024)) + ' KB' : mb.toFixed(1) + ' MB') + ')';
        li.style.cssText = 'border:2px solid #0E0E0E;border-radius:8px;padding:8px 12px;background:#fff;overflow-wrap:anywhere';
        list.appendChild(li);
      });
    });
    $('#wsend').onclick = function () {
      $('#wnote').textContent = 'Preview only: live device-to-device sending arrives with the sharing service.';
    };
  }
})();
