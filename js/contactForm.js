/* ==========================================================
   CONTACTFORM.JS
   Frontend-only validation for the contact form. This does NOT
   send an email yet — that requires a backend (PHP + PHPMailer
   or similar), which is a later build phase. For now it just
   checks the fields make sense and shows a friendly success
   state so the UI is fully testable on its own.
   ========================================================== */

function initContactForm() {
  var form = document.getElementById('contactForm');
  var note = document.getElementById('contactFormNote');
  var submitBtn = document.getElementById('contactSubmit');
  if (!form) return;

  var rules = {
    'cf-name': function (v) { return v.trim().length >= 2 || 'Please enter your name.'; },
    'cf-email': function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.'; },
    'cf-subject': function (v) { return v.trim().length >= 3 || 'Add a short subject.'; },
    'cf-message': function (v) { return v.trim().length >= 10 || 'Message should be at least 10 characters.'; }
  };

  function validateField(id) {
    var input = document.getElementById(id);
    var errorEl = form.querySelector('[data-error-for="' + id + '"]');
    var result = rules[id](input.value);

    if (result === true) {
      input.classList.remove('is-invalid');
      if (errorEl) errorEl.textContent = '';
      return true;
    }
    input.classList.add('is-invalid');
    if (errorEl) errorEl.textContent = result;
    return false;
  }

  Object.keys(rules).forEach(function (id) {
    var input = document.getElementById(id);
    if (input) {
      input.addEventListener('blur', function () { validateField(id); });
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var allValid = Object.keys(rules)
      .map(validateField)
      .every(Boolean);

    if (!allValid) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    /* Simulated delay — swap this block for a real fetch() to a
       backend endpoint once the backend phase is built. */
    setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        'Send Message' +
        '<svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7Z"/></svg>';
      if (note) {
        note.textContent = 'Form validated ✓ — email delivery isn\'t wired up yet (backend phase).';
      }
      form.reset();
    }, 700);
  });
}

document.addEventListener('partialsLoaded', initContactForm);