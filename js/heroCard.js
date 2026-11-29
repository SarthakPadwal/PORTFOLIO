/* ==========================================================
   HEROCARD.JS
   Adds a subtle 3D tilt to the hero code card on hover, and
   powers the "Run" button to reveal Sarthak's portrait for
   20 seconds (with no visible timer) before smoothly returning
   to the code view.
   ========================================================== */

function initHeroCard() {
  var visual = document.querySelector('.hero__visual');
  var card = document.getElementById('codeCard');
  var runBtn = document.getElementById('codeRunBtn');
  var photoView = document.getElementById('codePhotoView');
  if (!visual || !card) return;

  var reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isWideScreen =
    window.matchMedia && window.matchMedia('(min-width:981px)').matches;

  if (!reduceMotion && isWideScreen) {
    visual.addEventListener('mousemove', function (e) {
      var rect = visual.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      var rotY = (-6 - x * 8).toFixed(2);
      var rotX = (2 - y * 8).toFixed(2);
      card.style.transform = 'perspective(1000px) rotateY(' + rotY + 'deg) rotateX(' + rotX + 'deg)';
    });

    visual.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(1000px) rotateY(-6deg) rotateX(2deg)';
    });
  }

  /* --- Run button: reveal portrait for 20 seconds --- */
  if (runBtn) {
    var hideTimer = null;
    var DISPLAY_MS = 20000; // 20 seconds, hidden timer

    function showCode() {
      card.classList.remove('is-running');
      if (photoView) photoView.setAttribute('aria-hidden', 'true');
      runBtn.classList.remove('is-active');
      runBtn.innerHTML =
        '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' +
        '<span>Run</span>';
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
    }

    function showPhoto() {
      card.classList.add('is-running');
      if (photoView) photoView.setAttribute('aria-hidden', 'false');
      runBtn.classList.add('is-active');
      runBtn.innerHTML =
        '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>' +
        '<span>Code</span>';

      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(showCode, DISPLAY_MS);
    }

    runBtn.addEventListener('click', function () {
      if (card.classList.contains('is-running')) {
        showCode();
      } else {
        showPhoto();
      }
    });
  }
}

document.addEventListener('partialsLoaded', initHeroCard);
