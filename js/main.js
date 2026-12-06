/* ==========================================================
   MAIN.JS
   Loaded last. Handles footer year, top scroll progress bar,
   and dynamic mouse-following ambient spotlight.
   ========================================================== */

function initFooterYear() {
  var el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

function initScrollProgress() {
  if (document.querySelector('.scroll-progress')) return;
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  function update() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
    bar.style.width = pct.toFixed(2) + '%';
  }

  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initCursorGlow() {
  var glow = document.getElementById('cursorGlow');
  if (!glow) return;
  var isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (isTouch) return;

  window.addEventListener('mousemove', function (e) {
    glow.style.opacity = '1';
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });

  document.addEventListener('mouseleave', function () {
    glow.style.opacity = '0';
  });
}

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

function initHashScroll() {
  var navEntries = performance.getEntriesByType ? performance.getEntriesByType('navigation') : [];
  var isReload = navEntries.length && navEntries[0].type === 'reload';

  if (isReload) {
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
    return;
  }

  var hash = window.location.hash;
  if (!hash || hash === '#') {
    window.scrollTo(0, 0);
    return;
  }

  setTimeout(function () {
    var target = document.querySelector(hash);
    if (!target) return;
    target.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 1350);
}

document.addEventListener('partialsLoaded', function () {
  initFooterYear();
  initScrollProgress();
  initCursorGlow();
  initHashScroll();
});
