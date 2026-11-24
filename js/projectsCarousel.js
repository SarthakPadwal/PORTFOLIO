/* ==========================================================
   PROJECTSCAROUSEL.JS
   Swipes between flagship projects (REFUEL <-> DocIntel)
   automatically every 8 seconds, with hidden timer, pause on
   hover, and interactive navigation dots / arrow controls.
   ========================================================== */

function initProjectsCarousel() {
  var carousel = document.getElementById('projectsCarousel');
  if (!carousel) return;

  var slides = carousel.querySelectorAll('.projects-carousel__slide');
  var dots = carousel.querySelectorAll('.projects-carousel__dot');
  var prevBtn = document.getElementById('carouselPrev');
  var nextBtn = document.getElementById('carouselNext');

  if (slides.length < 2) return;

  var currentIndex = 0;
  var timerId = null;
  var AUTO_DELAY = 8000; // 8 seconds per user specification

  function setSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentIndex = index;

    slides.forEach(function (slide, i) {
      if (i === currentIndex) {
        slide.classList.add('is-active');
      } else {
        slide.classList.remove('is-active');
      }
    });

    dots.forEach(function (dot, i) {
      if (i === currentIndex) {
        dot.classList.add('is-active');
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.classList.remove('is-active');
        dot.removeAttribute('aria-current');
      }
    });
  }

  function advance() {
    setSlide(currentIndex + 1);
  }

  function regress() {
    setSlide(currentIndex - 1);
  }

  function startCycle() {
    clearCycle();
    timerId = setInterval(advance, AUTO_DELAY);
  }

  function clearCycle() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      regress();
      startCycle();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      advance();
      startCycle();
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      var target = parseInt(dot.getAttribute('data-slide'), 10);
      if (!isNaN(target)) {
        setSlide(target);
        startCycle();
      }
    });
  });

  // Pause on hover so recruiters can read without auto-advancing
  carousel.addEventListener('mouseenter', clearCycle);
  carousel.addEventListener('mouseleave', startCycle);

  // Initialize
  setSlide(0);
  startCycle();
}

document.addEventListener('partialsLoaded', initProjectsCarousel);

