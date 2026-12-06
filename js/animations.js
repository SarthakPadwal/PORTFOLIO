/* ==========================================================
   ANIMATIONS.JS
   Handles the <SP/> zoom-in opening intro, hero entrance,
   and lightweight GSAP ScrollTrigger section animations while
   keeping 100% native, instant, lag-free browser scrolling.
   ========================================================== */

function runOpeningSequence() {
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
        delay: 0.55,
        ease: 'power2.in'
      })
      .to(logo, {
        scale: 5.5,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.inOut'
      }, '-=0.1')
      .to(preloader, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
        onStart: function () {
          animateHeroEntrance();
        }
      }, '-=0.4');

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
    }, 800);
  }
}

function animateHeroEntrance() {
  if (typeof gsap === 'undefined') return;

  var tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 0.75 } });
  tl.from('.nav__inner > *', {
    y: -14,
    opacity: 0,
    stagger: 0.07,
    duration: 0.55,
    clearProps: 'all'
  })
    .from('.hero__content > *', {
      y: 24,
      opacity: 0,
      stagger: 0.08,
      clearProps: 'all'
    }, '-=0.35')
    .from('.hero__visual', {
      y: 26,
      scale: 0.96,
      opacity: 0,
      duration: 0.85,
      clearProps: 'transform,opacity'
    }, '-=0.55');
}

function initGsapScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Gentle hover float on project feature visuals (GPU-only transform)
  gsap.to('.phone-mock, .doc-mock', {
    y: -6,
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
      stagger: 0.035,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: group,
        start: 'top 88%',
        once: true
      }
    });
  });

  // Staggered contact rows entrance
  var contactRows = document.querySelectorAll('.contact__row');
  if (contactRows.length) {
    gsap.from(contactRows, {
      x: -14,
      opacity: 0,
      duration: 0.5,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.contact__list',
        start: 'top 88%',
        once: true
      }
    });
  }
}

document.addEventListener('partialsLoaded', runOpeningSequence);
