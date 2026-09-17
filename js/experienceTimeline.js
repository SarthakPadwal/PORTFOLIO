/* ==========================================================
   EXPERIENCETIMELINE.JS
   Small enhancement on top of reveal.js: as each timeline item
   enters view, its marker dot gets a brief "pulse" class so the
   timeline feels alive rather than just fading in as one block.
   ========================================================== */

function initExperienceTimeline() {
  var items = document.querySelectorAll('.timeline__item');
  if (!items.length || !('IntersectionObserver' in window)) return;

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var marker = entry.target.querySelector('.timeline__marker');
        if (marker) {
          marker.style.transition = 'transform 0.5s cubic-bezier(.34,1.56,.64,1)';
          marker.style.transform = 'scale(1.35)';
          setTimeout(function () { marker.style.transform = 'scale(1)'; }, 260);
        }
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );
  items.forEach(function (item) { io.observe(item); });
}

document.addEventListener('partialsLoaded', initExperienceTimeline);