/**
 * HALIDE CINEMA — Booking Confirmation (Details & Payment)
 * Populates order summary from sessionStorage,
 * handles payment method switching, input formatting,
 * form validation, and navigates to seat-confirmation.
 */

'use strict';

/* ── Populate order summary from sessionStorage ──────── */
(function populateSummary() {
  const seats = JSON.parse(sessionStorage.getItem('selectedSeats') || '["D4","D5"]');
  const count = seats.length || 2;
  const total = Number(sessionStorage.getItem('totalPrice')) || 1250;
  const sub   = count * 600;

  const seatsDisplay = document.getElementById('seatsDisplay');
  if (seatsDisplay) {
    seatsDisplay.innerHTML = seats
      .map(s => `<span class="seat-tag">${s}</span>`)
      .join('');
  }

  const ticketLine = document.getElementById('ticketLine');
  const subtotalVal = document.getElementById('subtotalVal');
  const totalVal    = document.getElementById('totalVal');

  if (ticketLine)  ticketLine.textContent  = `${count} ticket${count > 1 ? 's' : ''} × Rs. 600`;
  if (subtotalVal) subtotalVal.textContent = `Rs. ${sub.toLocaleString()}`;
  if (totalVal)    totalVal.textContent    = `Rs. ${total.toLocaleString()}`;
})();

/* ── Payment method toggle ───────────────────────────── */
/**
 * Called by onchange on each radio.
 * Shows the appropriate field panel (card or mobile wallet).
 */
function showPaymentFields(radio) {
  /* Update selected visual state */
  document.querySelectorAll('.payment-option').forEach(el => {
    el.classList.remove('selected');
  });
  radio.closest('.payment-option').classList.add('selected');

  const cardFields   = document.getElementById('cardFields');
  const mobileFields = document.getElementById('mobileFields');

  if (radio.value === 'card') {
    cardFields.classList.add('show');
    mobileFields.classList.remove('show');
  } else {
    cardFields.classList.remove('show');
    mobileFields.classList.add('show');
  }
}

/* ── Input formatters ────────────────────────────────── */
function initFormatters() {
  /* Card number: 1234 5678 9012 3456 */
  const cardNumberEl = document.getElementById('cardNumber');
  if (cardNumberEl) {
    cardNumberEl.addEventListener('input', function () {
      const digits = this.value.replace(/\D/g, '').substring(0, 16);
      this.value = digits.replace(/(.{4})/g, '$1 ').trimEnd();
    });
  }

  /* Expiry: MM / YY */
  const expiryEl = document.getElementById('expiry');
  if (expiryEl) {
    expiryEl.addEventListener('input', function () {
      const digits = this.value.replace(/\D/g, '').substring(0, 4);
      this.value = digits.length > 2
        ? `${digits.slice(0, 2)} / ${digits.slice(2)}`
        : digits;
    });
  }

  /* CVV: digits only */
  const cvvEl = document.getElementById('cvv');
  if (cvvEl) {
    cvvEl.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '').substring(0, 4);
    });
  }
}

/* ── Form validation ─────────────────────────────────── */
function validateForm() {
  const errors = [];

  const firstName = document.getElementById('firstName').value.trim();
  const lastName  = document.getElementById('lastName').value.trim();
  const email     = document.getElementById('email').value.trim();
  const phone     = document.getElementById('phone').value.trim();

  if (!firstName) errors.push('First name is required.');
  if (!lastName)  errors.push('Last name is required.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('A valid email address is required.');
  }
  if (!phone) errors.push('Phone number is required.');

  /* Payment-specific */
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  if (paymentMethod === 'card') {
    const cardName   = document.getElementById('cardName').value.trim();
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const expiry     = document.getElementById('expiry').value.trim();
    const cvv        = document.getElementById('cvv').value.trim();

    if (!cardName)             errors.push('Name on card is required.');
    if (cardNumber.length !== 16) errors.push('Enter a valid 16-digit card number.');
    if (!/^\d{2}\s?\/\s?\d{2}$/.test(expiry)) errors.push('Enter a valid expiry date (MM / YY).');
    if (!/^\d{3,4}$/.test(cvv)) errors.push('Enter a valid CVV.');
  } else {
    const mobileNum = document.getElementById('mobileNum').value.trim();
    if (!mobileNum) errors.push('Mobile number is required for wallet payment.');
  }

  return errors;
}

/* ── Highlight field errors ──────────────────────────── */
function markField(id, hasError) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.borderColor = hasError ? '#c0392b' : '';
}

/* ── Submit / Pay Now ────────────────────────────────── */
function submitPayment() {
  /* clear previous error colours */
  ['firstName','lastName','email','phone','cardName','cardNumber','expiry','cvv','mobileNum']
    .forEach(id => markField(id, false));

  const errors = validateForm();

  if (errors.length > 0) {
    /* Inline inline error display instead of blocking alert */
    showFormError(errors[0]);

    /* Colour the first offending field */
    const fieldMap = {
      'First name': 'firstName', 'Last name': 'lastName',
      'email': 'email', 'Phone': 'phone',
      'Name on card': 'cardName', '16-digit': 'cardNumber',
      'expiry': 'expiry', 'CVV': 'cvv', 'Mobile': 'mobileNum'
    };
    for (const [key, fieldId] of Object.entries(fieldMap)) {
      if (errors[0].toLowerCase().includes(key.toLowerCase())) {
        markField(fieldId, true);
        document.getElementById(fieldId).focus();
        break;
      }
    }
    return;
  }

  /* Store user info */
  const name = `${document.getElementById('firstName').value.trim()} ${document.getElementById('lastName').value.trim()}`;
  sessionStorage.setItem('userName',  name);
  sessionStorage.setItem('userEmail', document.getElementById('email').value.trim());

  /* Navigate */
  window.location.href = 'seat-confirmation.html';
}

/* ── Inline error banner ─────────────────────────────── */
function showFormError(message) {
  let banner = document.getElementById('formErrorBanner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'formErrorBanner';
    Object.assign(banner.style, {
      background: '#fef2f2',
      border: '1px solid #fca5a5',
      borderRadius: '6px',
      padding: '12px 16px',
      fontSize: '13px',
      color: '#b91c1c',
      fontWeight: '600',
      marginBottom: '20px',
    });
    const formSection = document.querySelector('.form-section');
    formSection.insertBefore(banner, formSection.firstElementChild.nextSibling);
  }
  banner.textContent = `⚠ ${message}`;
  banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  clearTimeout(banner._timer);
  banner._timer = setTimeout(() => banner.remove(), 5000);
}

/* ── Init ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initFormatters();

  const payNowBtn = document.getElementById('payNowBtn');
  if (payNowBtn) {
    payNowBtn.addEventListener('click', submitPayment);
  }
});
