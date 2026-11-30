/**
 * HALIDE CINEMA — Contact Us Page JS
 * Implements the 4 form states shown in the prototype:
 *   1. Empty   — initial blank form
 *   2. Filled  — user has entered data
 *   3. Error   — validation errors with red borders and error banner
 *   4. Success — "Message Sent!" banner, form reset
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const form          = document.getElementById('contactForm');
  const nameInput     = document.getElementById('contactName');
  const emailInput    = document.getElementById('contactEmail');
  const messageInput  = document.getElementById('contactMessage');
  const sendBtn       = document.getElementById('sendBtn');
  const errorBanner   = document.getElementById('formErrorBanner');
  const errorText     = document.getElementById('formErrorText');
  const successBanner = document.getElementById('formSuccessBanner');

  if (!form) return;

  /* ── Clear field error on input ───────────────────── */
  [nameInput, emailInput, messageInput].forEach(el => {
    if (!el) return;
    el.addEventListener('input', () => {
      el.classList.remove('field-error');
      /* Hide error banner when user starts fixing */
      if (errorBanner) errorBanner.style.display = 'none';
    });
  });

  /* ── Form submission ──────────────────────────────── */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    /* Hide previous banners */
    if (errorBanner)   errorBanner.style.display   = 'none';
    if (successBanner) successBanner.style.display  = 'none';

    /* Clear previous field errors */
    [nameInput, emailInput, messageInput].forEach(el => {
      if (el) el.classList.remove('field-error');
    });

    /* ── Validate (State 3: Error) ──────────────────── */
    const errors = [];

    if (!nameInput.value.trim()) {
      errors.push('Name is required.');
      nameInput.classList.add('field-error');
    }

    if (!emailInput.value.trim()) {
      errors.push('Email is required.');
      emailInput.classList.add('field-error');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
      errors.push('Please enter a valid email address.');
      emailInput.classList.add('field-error');
    }

    if (!messageInput.value.trim()) {
      errors.push('Message is required.');
      messageInput.classList.add('field-error');
    }

    if (errors.length > 0) {
      /* Show error banner */
      if (errorBanner && errorText) {
        errorText.textContent = errors[0];
        errorBanner.style.display = '';
        errorBanner.style.animation = 'none';
        // Trigger reflow for re-animation
        void errorBanner.offsetWidth;
        errorBanner.style.animation = '';
      }

      /* Focus the first errored field */
      const firstError = form.querySelector('.field-error');
      if (firstError) firstError.focus();
      return;
    }

    /* ── State 4: Success ───────────────────────────── */
    /* Disable button briefly */
    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending…';

    /* Simulate a short network delay */
    setTimeout(() => {
      /* Show success banner */
      if (successBanner) {
        successBanner.style.display = '';
        successBanner.style.animation = 'none';
        void successBanner.offsetWidth;
        successBanner.style.animation = '';
      }

      /* Reset form back to State 1: Empty */
      form.reset();
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send Message';

      /* Auto-hide success banner after 5 seconds */
      setTimeout(() => {
        if (successBanner) successBanner.style.display = 'none';
      }, 5000);
    }, 600);
  });
});
