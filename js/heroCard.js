/* ==========================================================
   HEROCARD.JS
   Adds a subtle 3D tilt to the hero "class Developer {}" code
   card as the mouse moves over it. Skipped on touch-sized
   screens and when the user has requested reduced motion.
   ========================================================== */

function initHeroCard() {
  var visual = document.querySelector('.hero__visual');
  var card = document.getElementById('codeCard');
  if (!visual || !card) return;

  var reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isWideScreen =
    window.matchMedia && window.matchMedia('(min-width:981px)').matches;

  if (reduceMotion || !isWideScreen) return;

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

document.addEventListener('partialsLoaded', initHeroCard);