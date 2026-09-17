/* ==========================================================
   REVEAL.JS
   Fades + slides any element with class "reveal" into place the
   first time it scrolls into view. Used by every section.
   For grids (skills, projects, timeline) each child also gets a
   small stagger delay via the --i CSS variable.
   ========================================================== */

function initReveal() {
  var groups = document.querySelectorAll('.skill-group, .project-card, .timeline__item');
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
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );
  revealEls.forEach(function (el) { io.observe(el); });
}

document.addEventListener('partialsLoaded', initReveal);