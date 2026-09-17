/* ==========================================================
   INCLUDEHTML.JS
   What: finds every element with a `data-include="path/to.html"`
         attribute, fetches that file, and replaces the element
         with the fetched markup.
   Why:  plain HTML has no native "include" — this is the
         simplest way to keep each section in its own file
         instead of one giant index.html.
   How it connects: index.html has one <div data-include="..."></div>
         placeholder per section. Every other script (theme.js,
         nav.js, reveal.js, ...) waits for the 'partialsLoaded'
         event this file fires before it touches the DOM, because
         until then those elements don't exist yet.
   IMPORTANT: fetch() cannot read local files over the file://
         protocol in most browsers (a browser security rule, not
         a bug). Run this project through a local server — see
         README.md — rather than double-clicking index.html.
   ========================================================== */

(function () {
  'use strict';

  function includeHTML(done) {
    var slots = document.querySelectorAll('[data-include]');
    var remaining = slots.length;

    if (remaining === 0) {
      done();
      return;
    }

    slots.forEach(function (slot) {
      var file = slot.getAttribute('data-include');

      fetch(file)
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.text();
        })
        .then(function (html) {
          slot.outerHTML = html;
        })
        .catch(function (err) {
          slot.innerHTML =
            '<p style="padding:40px;font-family:monospace;color:#ff7a3d;">' +
            'Could not load ' + file + '. Are you running this through a local server? ' +
            'See README.md. (' + err.message + ')</p>';
          console.error('[includeHTML] failed to load', file, err);
        })
        .finally(function () {
          remaining--;
          if (remaining === 0) done();
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    includeHTML(function () {
      document.dispatchEvent(new Event('partialsLoaded'));
    });
  });
})();