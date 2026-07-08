(function () {
  const VALIDATORS = {
    fname: (value) => (value.trim().length > 0 ? '' : 'Please enter your name.'),
    femail: (value) => {
      if (!value.trim()) return 'Please enter your work email.';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailPattern.test(value) ? '' : 'Enter a valid email address.';
    },
    fmsg: (value) => (value.trim().length > 0 ? '' : 'Tell us a little about your project.'),
  };

  function showFieldError(form, fieldName, message) {
    const input = form.elements[fieldName];
    const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
    if (input) input.classList.toggle('invalid', Boolean(message));
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.toggle('visible', Boolean(message));
    }
  }

  function validateField(form, fieldName) {
    const validator = VALIDATORS[fieldName];
    if (!validator) return true;
    const value = form.elements[fieldName].value;
    const message = validator(value);
    showFieldError(form, fieldName, message);
    return !message;
  }

  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const status = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');

    Object.keys(VALIDATORS).forEach((fieldName) => {
      const input = form.elements[fieldName];
      if (input) {
        input.addEventListener('blur', () => validateField(form, fieldName));
        input.addEventListener('input', () => {
          if (input.classList.contains('invalid')) validateField(form, fieldName);
        });
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const results = Object.keys(VALIDATORS).map((fieldName) => validateField(form, fieldName));
      const isValid = results.every(Boolean);

      if (!isValid) {
        status.textContent = 'Please fix the highlighted fields and try again.';
        status.className = 'form-status error';
        return;
      }

      // No backend is wired up yet — this is where a fetch() to your
      // form endpoint / CRM webhook would go.
      submitBtn.disabled = true;
      status.textContent = 'Sending…';
      status.className = 'form-status';

      setTimeout(() => {
        status.textContent = "Thanks — we'll be in touch within one business day.";
        status.className = 'form-status success';
        submitBtn.disabled = false;
        form.reset();
      }, 600);
    });
  }

  initContactForm();
})();
