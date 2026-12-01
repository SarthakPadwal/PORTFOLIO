/* ==========================================================
   REVEAL.JS
   Scroll-triggered entrance animations with smooth stagger,
   plus animated stat counters when the About card enters view.
   ========================================================== */

function initReveal() {
  var groups = document.querySelectorAll('.skill-group, .project-card, .timeline__item, .stat, .contact__row');
  groups.forEach(function (el, i) {
    el.classList.add('reveal-stagger');
    el.style.setProperty('--i', i % 6);
  });

  var revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
  );
  revealEls.forEach(function (el) { io.observe(el); });

  /* --- Animated Stat Counters --- */
  var statNums = document.querySelectorAll('.stat__num');
  if (statNums.length) {
    var statIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var raw = el.textContent.trim();
          var clean = raw.replace(/,/g, '');
          var match = clean.match(/^(\d+(?:\.\d+)?)(.*)$/);
          if (!match) {
            statIo.unobserve(el);
            return;
          }
          var hasCommas = raw.indexOf(',') !== -1;
          var target = parseFloat(match[1]);
          var suffix = match[2] || '';
          var decimals = (match[1].split('.')[1] || '').length;
          var duration = 1100;
          var start = performance.now();

          function tick(now) {
            var progress = Math.min((now - start) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var numVal = target * eased;
            var formatted = decimals > 0
              ? numVal.toFixed(decimals)
              : (hasCommas ? Math.round(numVal).toLocaleString('en-US') : String(Math.round(numVal)));
            el.textContent = formatted + suffix;
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = raw;
            }
          }
          requestAnimationFrame(tick);
          statIo.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    statNums.forEach(function (el) { statIo.observe(el); });
  }
}

document.addEventListener('partialsLoaded', initReveal);
