/* ==========================================================
   CONTACTFORM.JS
   Validates fields and submits the contact form directly to
   Web3Forms (delivering straight to sarthakpadwal111@gmail.com)
   with inline loading, success, and error feedback.
   ========================================================== */

function initContactForm() {
  var form = document.getElementById('contactForm');
  var note = document.getElementById('contactFormNote');
  var submitBtn = document.getElementById('contactSubmit');
  if (!form || !submitBtn) return;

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

  var defaultBtnHTML = submitBtn.innerHTML;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    var allValid = Object.keys(rules)
      .map(validateField)
      .every(Boolean);

    if (!allValid) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    if (note) {
      note.textContent = '';
      note.classList.remove('is-success', 'is-error');
    }

    try {
      var formData = new FormData(form);
      var payload = {};
      formData.forEach(function (value, key) {
        payload[key] = value;
      });
      var emailInput = document.getElementById('cf-email');
      if (emailInput && emailInput.value) {
        payload.replyto = emailInput.value.trim();
      }

      var response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      var data = await response.json();

      if (response.ok && data.success) {
        if (note) {
          note.textContent = 'Message sent ✓ — thank you! I\'ll get back to you soon.';
          note.classList.add('is-success');
        }
        form.reset();
      } else {
        if (note) {
          note.textContent = data.message || 'Could not send message. Please try again or email sarthakpadwal111@gmail.com.';
          note.classList.add('is-error');
        }
      }
    } catch (err) {
      if (note) {
        note.textContent = 'Network error. Please check your connection or email sarthakpadwal111@gmail.com.';
        note.classList.add('is-error');
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = defaultBtnHTML;
    }
  });
}

document.addEventListener('partialsLoaded', initContactForm);
