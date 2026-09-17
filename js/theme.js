/* ==========================================================
   THEME.JS
   Light / dark mode toggle, remembered in localStorage.
   Split into two parts on purpose:
   1) An instant, no-dependency part that runs immediately
      (in the <head>, before partials load) so the page never
      flashes the wrong theme.
   2) initTheme(), which binds the toggle button — this part
      has to wait for partialsLoaded, because the button lives
      inside partials/nav.html and doesn't exist until then.
   ========================================================== */

var SP_THEME_KEY = 'sp-portfolio-theme';

function initTheme() {
  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  toggle.setAttribute(
    'aria-pressed',
    root.getAttribute('data-theme') === 'light' ? 'true' : 'false'
  );

  toggle.addEventListener('click', function () {
    var isLight = root.getAttribute('data-theme') === 'light';
    var next = isLight ? 'dark' : 'light';

    if (next === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    toggle.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');

    try { localStorage.setItem(SP_THEME_KEY, next); } catch (e) { /* storage unavailable, ignore */ }
  });
}

document.addEventListener('partialsLoaded', initTheme);