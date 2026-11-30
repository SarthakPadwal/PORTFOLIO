/* ==========================================================
   EXPERIENCETIMELINE.JS
   Sequential timeline choreography:
   1) Activates Verasys Limited marker & card first
   2) Animates the inner vertical progress line down to SVTECHSHANT
   3) Activates SVTECHSHANT marker & card when the line arrives
   ========================================================== */

function initExperienceTimeline() {
  var timeline = document.getElementById('experienceTimeline');
  var progressLine = document.getElementById('timelineProgress');
  var items = document.querySelectorAll('.timeline__item');
  if (!timeline || !items.length) return;

  var hasAnimated = false;

  function pulseMarker(item) {
    var marker = item.querySelector('.timeline__marker');
    if (!marker) return;
    marker.style.transition = 'transform 0.5s cubic-bezier(.34,1.56,.64,1)';
    marker.style.transform = 'scale(1.4)';
    setTimeout(function () {
      marker.style.transform = 'scale(1)';
    }, 320);
  }

  function runSequence() {
    if (hasAnimated) return;
    hasAnimated = true;

    // Step 1: Verasys enters first
    items[0].classList.add('is-visible', 'is-animated');
    pulseMarker(items[0]);

    // Step 2: Inner line flows from Verasys down to SVTECHSHANT
    if (items.length > 1 && progressLine) {
      setTimeout(function () {
        var targetHeight = Math.max(0, items[1].offsetTop - items[0].offsetTop);
        progressLine.style.height = targetHeight + 'px';
      }, 280);

      // Step 3: SVTECHSHANT animates in as the line arrives
      setTimeout(function () {
        items[1].classList.add('is-visible', 'is-animated');
        pulseMarker(items[1]);
      }, 950);
    }
  }

  if (!('IntersectionObserver' in window)) {
    runSequence();
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runSequence();
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  io.observe(timeline);

  // Trigger immediately if user navigates directly via Experience link
  document.querySelectorAll('a[href="#experience"]').forEach(function (link) {
    link.addEventListener('click', function () {
      setTimeout(runSequence, 150);
    });
  });
}

document.addEventListener('partialsLoaded', initExperienceTimeline);
