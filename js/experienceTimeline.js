/* ==========================================================
   EXPERIENCETIMELINE.JS
   Smooth, non-freezing scroll-scrubbed timeline using GSAP
   ScrollTrigger:
   - Keeps both Experience cards open and unobstructed.
   - As you scroll down from Verasys -> SVTECHSHANT, the inner
     left gradient line smoothly draws top -> bottom and lights
     up each marker & card.
   - As you scroll up from SVTECHSHANT -> Verasys, it smoothly
     reverses bottom -> top.
   ========================================================== */

function initExperienceTimeline() {
  var timeline = document.getElementById('experienceTimeline');
  var progressLine = document.getElementById('timelineProgress');
  var items = document.querySelectorAll('.timeline__item');
  if (!timeline || !progressLine || !items.length) return;

  function updateMarkers(progress) {
    var firstMarker = items[0] && items[0].querySelector('.timeline__marker');
    var secondMarker = items[1] && items[1].querySelector('.timeline__marker');

    if (items[0]) items[0].classList.add('is-animated');
    if (firstMarker) firstMarker.classList.add('timeline__marker--active');

    if (progress >= 0.45) {
      if (items[1]) items[1].classList.add('is-animated');
      if (secondMarker) secondMarker.classList.add('timeline__marker--active');
    } else {
      if (items[1]) items[1].classList.remove('is-animated');
      if (secondMarker) secondMarker.classList.remove('timeline__marker--active');
    }
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      progressLine,
      { height: '0%' },
      {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 65%',
          end: 'bottom 65%',
          scrub: 0.45,
          onUpdate: function (self) {
            updateMarkers(self.progress);
          }
        }
      }
    );
  } else {
    progressLine.style.height = '100%';
    items.forEach(function (item) {
      item.classList.add('is-animated');
      var m = item.querySelector('.timeline__marker');
      if (m) m.classList.add('timeline__marker--active');
    });
  }
}

document.addEventListener('partialsLoaded', initExperienceTimeline);
