/* ==========================================================
   ANIMATIONS.JS
   Handles the <SP/> zoom-in opening intro, hero entrance,
   and lightweight GSAP ScrollTrigger section animations while
   keeping 100% native, instant, lag-free browser scrolling.
   Includes a guaranteed fail-safe so the preloader NEVER
   blocks the page even if a partial or CDN script stalls.
   ========================================================== */

var hasStartedIntro = false;

function forceHidePreloader(preloader) {
  if (!preloader) return;
  preloader.style.opacity = '0';
  preloader.classList.add('is-done');
  setTimeout(function () {
    preloader.style.display = 'none';
  }, 420);
}

function runOpeningSequence() {
  if (hasStartedIntro) return;
  hasStartedIntro = true;

  var preloader = document.getElementById('preloader');
  var logo = preloader ? preloader.querySelector('.preloader__logo') : null;
  var closeBracket = preloader ? preloader.querySelector('.preloader__bracket--close') : null;
  var spCore = preloader ? preloader.querySelector('.preloader__sp') : null;
  var nameEl = preloader ? preloader.querySelector('.preloader__name') : null;
  var bar = preloader ? preloader.querySelector('.preloader__bar') : null;
  var fill = document.getElementById('preloaderFill');

  if (fill) {
    requestAnimationFrame(function () {
      fill.style.width = '100%';
    });
  }

  try {
    if (typeof gsap !== 'undefined' && preloader && logo) {
      var introTl = gsap.timeline({
        onComplete: function () {
          preloader.classList.add('is-done');
          preloader.style.display = 'none';
        }
      });

      // Step 1: Closing bracket shifts to teal-blue & SP glows blue-teal
      if (closeBracket) {
        introTl.to(closeBracket, {
          color: '#2fd6c4',
          duration: 0.45,
          delay: 0.2,
          ease: 'power2.out'
        });
      }
      if (spCore) {
        introTl.to(spCore, {
          textShadow: '0 0 28px rgba(47, 214, 196, 0.55)',
          duration: 0.4,
          ease: 'power2.out'
        }, '<');
      }

      // Step 2: Fade subtitle & bar, then zoom <SP/> bigger into the Home screen
      introTl
        .to([nameEl, bar], {
          opacity: 0,
          y: 8,
          duration: 0.28,
          delay: 0.15,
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
          duration: 0.4,
          ease: 'power2.out',
          onStart: function () {
            animateHeroEntrance();
          }
        }, '-=0.42');

      initGsapScrollAnimations();
      return;
    }
  } catch (err) {
    console.warn('[animations] GSAP intro fallback triggered:', err);
  }

  setTimeout(function () {
    forceHidePreloader(preloader);
    animateHeroEntrance();
    initGsapScrollAnimations();
  }, 650);
}

function animateHeroEntrance() {
  if (typeof gsap === 'undefined') return;
  try {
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
  } catch (err) { /* keep hero visible */ }
}

function initGsapScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  try {
    gsap.registerPlugin(ScrollTrigger);

    // Gentle hover float on project feature visuals (GPU-only transform)
    gsap.to('.phone-mock, .doc-mock', {
      y: -6,
      duration: 2.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Crazy-smooth 3D spring entrance for Skills pillars
    var pillars = document.querySelectorAll('.pillar-card');
    if (pillars.length) {
      gsap.from(pillars, {
        y: 34,
        scale: 0.92,
        rotateX: 10,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'back.out(1.4)',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.skill-pillars',
          start: 'top 86%',
          once: true
        }
      });
    }

    // Staggered skill-group entrance + elastic chip wave inside each group
    document.querySelectorAll('.skill-group').forEach(function (group, idx) {
      gsap.from(group, {
        y: 26,
        scale: 0.96,
        opacity: 0,
        duration: 0.55,
        delay: (idx % 2) * 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 88%',
          once: true
        }
      });

      var chips = group.querySelectorAll('.skill-chip');
      if (!chips.length) return;
      gsap.from(chips, {
        y: 16,
        opacity: 0,
        scale: 0.86,
        duration: 0.5,
        stagger: 0.045,
        ease: 'back.out(1.7)',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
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
  } catch (err) { /* keep sections visible */ }
}

document.addEventListener('partialsLoaded', runOpeningSequence);

// Guaranteed fail-safe: never leave the preloader stuck even if partialsLoaded is delayed
setTimeout(runOpeningSequence, 1200);
