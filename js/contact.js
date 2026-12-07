/**
 * contact.js — Client-Side Contact Form Validation & Front-End Demo Confirmation
 * Loaded on contact.html. Validates Name, Email, Subject, and Message fields.
 * Per project guidelines (Section III.8), clearly states this is a front-end
 * demonstration and does not claim that an email was actually sent.
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const statusBox = document.getElementById('formStatus');
  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById('contactName'),
      error: document.getElementById('nameError'),
      validate: (val) =>
        val.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'
    },
    email: {
      input: document.getElementById('contactEmail'),
      error: document.getElementById('emailError'),
      validate: (val) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(val.trim())
          ? ''
          : 'Please enter a valid email address.';
      }
    },
    subject: {
      input: document.getElementById('contactSubject'),
      error: document.getElementById('subjectError'),
      validate: (val) =>
        val.trim().length >= 3 ? '' : 'Please enter a subject (at least 3 characters).'
    },
    message: {
      input: document.getElementById('contactMessage'),
      error: document.getElementById('messageError'),
      validate: (val) =>
        val.trim().length >= 10
          ? ''
          : 'Please enter a message (at least 10 characters).'
    }
  };

  function validateField(fieldKey) {
    const field = fields[fieldKey];
    if (!field || !field.input) return true;

    const message = field.validate(field.input.value);
    if (field.error) {
      field.error.textContent = message;
    }
    field.input.classList.toggle('is-invalid', Boolean(message));
    return !message;
  }

  // Real-time validation on blur and input
  Object.keys(fields).forEach((key) => {
    const input = fields[key].input;
    if (!input) return;

    input.addEventListener('blur', () => validateField(key));
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = Object.keys(fields).map((key) => validateField(key));
    const isFormValid = results.every(Boolean);

    if (!isFormValid) {
      if (statusBox) {
        statusBox.className = 'form-status is-error';
        statusBox.textContent =
          'Please fix the highlighted fields above before submitting.';
      }
      return;
    }

    const senderName = fields.name.input ? fields.name.input.value.trim() : 'Visitor';

    if (statusBox) {
      statusBox.className = 'form-status is-success';
      statusBox.textContent =
        `Thank you, ${senderName}! Your message passed validation. ` +
        `Note: This contact form is a front-end demonstration only — no email was actually sent.`;
    }

    form.reset();
  });
});
