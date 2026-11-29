/* ==========================================================
   MAIN.JS
   Loaded last. Handles footer year and the top scroll progress
   indicator bar across the site.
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

document.addEventListener('partialsLoaded', function () {
  initFooterYear();
  initScrollProgress();
});
