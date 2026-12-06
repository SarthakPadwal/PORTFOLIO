/* ==========================================================
   ANIMATIONS.JS
   Studio-grade landing & scroll motion powered by:
   - Lenis Smooth Scroll (buttery inertial scrolling)
   - GSAP 3 + ScrollTrigger (zoom-in <SP/> intro, hero
     choreography, section staggers & ambient parallax)
   Includes safe fallbacks if CDNs are offline or reduced-motion
   is enabled.
   ========================================================== */

var spLenis = null;

function initSmoothScroll() {
  var reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || typeof Lenis === 'undefined') return;

  spLenis = new Lenis({
    duration: 1.15,
    easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.5
  });

  if (typeof ScrollTrigger !== 'undefined') {
    spLenis.on('scroll', ScrollTrigger.update);
  }

  if (typeof gsap !== 'undefined') {
    gsap.ticker.add(function (time) {
      spLenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      spLenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // Smooth anchor scrolling via Lenis
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      spLenis.scrollTo(target, { offset: -76, duration: 1.1 });
    });
  });
}

function runOpeningSequence() {
  initSmoothScroll();

  var preloader = document.getElementById('preloader');
  var logo = preloader ? preloader.querySelector('.preloader__logo') : null;
  var nameEl = preloader ? preloader.querySelector('.preloader__name') : null;
  var bar = preloader ? preloader.querySelector('.preloader__bar') : null;
  var fill = document.getElementById('preloaderFill');

  if (fill) {
    requestAnimationFrame(function () {
      fill.style.width = '100%';
    });
  }

  if (typeof gsap !== 'undefined' && preloader && logo) {
    var introTl = gsap.timeline({
      onComplete: function () {
        preloader.classList.add('is-done');
        preloader.style.display = 'none';
      }
    });

    introTl
      .to([nameEl, bar], {
        opacity: 0,
        y: 8,
        duration: 0.28,
        delay: 0.6,
        ease: 'power2.in'
      })
      .to(logo, {
        scale: 5.5,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.inOut'
      }, '-=0.1')
      .to(preloader, {
        opacity: 0,
        duration: 0.42,
        ease: 'power2.out',
        onStart: function () {
          animateHeroEntrance();
        }
      }, '-=0.42');

    initGsapScrollAnimations();
  } else {
    setTimeout(function () {
      if (preloader) {
        preloader.style.opacity = '0';
        preloader.classList.add('is-done');
        setTimeout(function () { preloader.style.display = 'none'; }, 400);
      }
      animateHeroEntrance();
      initGsapScrollAnimations();
    }, 850);
  }
}

function animateHeroEntrance() {
  if (typeof gsap === 'undefined') return;

  var tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 0.8 } });
  tl.from('.nav__inner > *', {
    y: -16,
    opacity: 0,
    stagger: 0.08,
    duration: 0.6,
    clearProps: 'all'
  })
    .from('.hero__content > *', {
      y: 28,
      opacity: 0,
      stagger: 0.09,
      clearProps: 'all'
    }, '-=0.38')
    .from('.hero__visual', {
      y: 30,
      scale: 0.95,
      opacity: 0,
      duration: 0.9,
      clearProps: 'transform,opacity'
    }, '-=0.58');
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

  // Staggered skill-chip ripple inside each skill group
  document.querySelectorAll('.skill-group').forEach(function (group) {
    var chips = group.querySelectorAll('.skill-chip');
    if (!chips.length) return;
    gsap.from(chips, {
      y: 12,
      opacity: 0,
      scale: 0.96,
      duration: 0.45,
      stagger: 0.04,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: group,
        start: 'top 85%',
        once: true
      }
    });
  });

  // Staggered contact rows entrance
  var contactRows = document.querySelectorAll('.contact__row');
  if (contactRows.length) {
    gsap.from(contactRows, {
      x: -16,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.contact__list',
        start: 'top 85%',
        once: true
      }
    });
  }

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
