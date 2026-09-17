/* ==========================================================
   MAIN.JS
   Loaded last. Anything too small to earn its own file lives
   here. Every other module (theme.js, nav.js, reveal.js,
   heroCard.js, experienceTimeline.js, contactForm.js) listens
   for the 'partialsLoaded' event fired by includeHTML.js — this
   file does too, for the footer year.
   ========================================================== */

function initFooterYear() {
  var el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener('partialsLoaded', initFooterYear);