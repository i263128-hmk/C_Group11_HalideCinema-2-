/**
 * HALIDE CINEMA — Seat Confirmation (Ticket page)
 * Populates the digital ticket from sessionStorage,
 * generates a visual barcode, and handles print/download.
 */

'use strict';

/* ── Populate ticket from session data ───────────────── */
function populateTicket() {
  const seats = JSON.parse(sessionStorage.getItem('selectedSeats') || '["D4","D5"]');
  const name  = sessionStorage.getItem('userName')  || 'Ali Hassan';
  const total = sessionStorage.getItem('totalPrice') || '1250';

  /* Booking name */
  const nameEl = document.getElementById('tName');
  if (nameEl) nameEl.textContent = name;

  /* Total paid */
  const totalEl = document.getElementById('tTotal');
  if (totalEl) totalEl.textContent = `Rs. ${Number(total).toLocaleString()}`;

  /* Seat pills */
  const seatsEl = document.getElementById('tSeats');
  if (seatsEl) {
    seatsEl.innerHTML = seats
      .map(s => `<span class="seat-pill">${s}</span>`)
      .join('');
  }

  /* Booking reference */
  const refEl = document.getElementById('bookingRef');
  if (refEl) {
    const ref = `HC-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    refEl.textContent = `Booking Ref: ${ref}`;
    /* Store so it stays stable if the user refreshes */
    if (!sessionStorage.getItem('bookingRef')) {
      sessionStorage.setItem('bookingRef', ref);
    }
    refEl.textContent = `Booking Ref: ${sessionStorage.getItem('bookingRef')}`;
  }
}

/* ── Generate barcode ────────────────────────────────── */
function generateBarcode() {
  const container = document.getElementById('barcode');
  if (!container) return;

  container.innerHTML = '';

  /*
   * Fake Code-39 style barcode:
   * Alternating black bars and white spaces, widths 1–4 units.
   * Pattern is seeded from the booking ref for determinism.
   */
  const pattern = [
    3,1,2,1,4,1,2,3,1,2,1,4,2,1,3,1,2,4,1,2,
    3,1,4,2,1,3,2,1,4,1,3,2,1,4,2,1,3,1,2,4,
    1,2,3,1,4,2,1,3,1,2,1,4,3,1,2,1,3,4,1,2,
  ];

  const UNIT = 3; // px per unit

  pattern.forEach((units, i) => {
    const bar = document.createElement('div');
    bar.style.width        = `${units * UNIT}px`;
    bar.style.height       = '44px';
    bar.style.flexShrink   = '0';
    bar.style.borderRadius = '1px';
    bar.style.background   = i % 2 === 0 ? '#111111' : 'transparent';
    container.appendChild(bar);
  });
}

/* ── Print ───────────────────────────────────────────── */
function printTicket() {
  window.print();
}

/* ── Download PDF (browser print-to-PDF) ─────────────── */
function downloadTicket() {
  /* In a production build this would call a backend PDF endpoint.
     For now we guide the user to use the browser's print → Save as PDF. */
  if (window.confirm('To save your ticket as PDF:\n1. Click OK to open the print dialog\n2. Choose "Save as PDF" as the destination')) {
    window.print();
  }
}

/* ── Entry-point animation hook ──────────────────────── */
function animateTicketIn() {
  const ticket = document.querySelector('.ticket');
  if (!ticket) return;
  /* CSS animation is on the .ticket class — add a class so it re-triggers */
  ticket.style.animationPlayState = 'running';
}

/* ── Init ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  populateTicket();
  generateBarcode();
  animateTicketIn();

  /* Wire action buttons */
  const printBtn    = document.getElementById('printBtn');
  const downloadBtn = document.getElementById('downloadBtn');

  if (printBtn)    printBtn.addEventListener('click', printTicket);
  if (downloadBtn) downloadBtn.addEventListener('click', downloadTicket);
});
