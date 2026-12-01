/* ==========================================================
   ANIMATIONS.JS
   Handles the opening slide-curtain preloader and coordinates
   GSAP 3 + ScrollTrigger choreography across the Hero and all
   sections, with safe fallbacks if GSAP CDN is unavailable.
   ========================================================== */

function runOpeningSequence() {
  var preloader = document.getElementById('preloader');
  var fill = document.getElementById('preloaderFill');

  if (fill) {
    requestAnimationFrame(function () {
      fill.style.width = '100%';
    });
  }

  setTimeout(function () {
    if (preloader) {
      preloader.classList.add('is-done');
    }
    animateHeroEntrance();
    initGsapScrollAnimations();
  }, 850);
}

function animateHeroEntrance() {
  if (typeof gsap === 'undefined') return;

  var tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.75 } });
  tl.from('.nav__inner > *', {
    y: -16,
    opacity: 0,
    stagger: 0.08,
    duration: 0.6,
    clearProps: 'all'
  })
    .from('.hero__content > *', {
      y: 24,
      opacity: 0,
      stagger: 0.09,
      clearProps: 'all'
    }, '-=0.35')
    .from('.hero__visual', {
      y: 28,
      scale: 0.96,
      opacity: 0,
      duration: 0.85,
      clearProps: 'transform,opacity'
    }, '-=0.55');
}

function initGsapScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Dynamic hover float on project feature visuals
  gsap.to('.phone-mock, .doc-mock', {
    y: -8,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  // Subtle dynamic parallax on ambient background glows
  gsap.to('.bg-glow--amber', {
    y: 90,
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.5
    }
  });

  gsap.to('.bg-glow--teal', {
    y: -90,
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.5
    }
  });
}

document.addEventListener('partialsLoaded', runOpeningSequence);

