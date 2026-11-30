/**
 * HALIDE CINEMA — Seat Selection
 * Builds the cinema seat grid, handles selection state,
 * keeps the sidebar summary in sync, and persists to sessionStorage.
 */

'use strict';

/* ── Config ──────────────────────────────────────────── */
const TICKET_PRICE = 600;
const BOOKING_FEE  = 50;
const MAX_SEATS    = 10;

/**
 * Cinema layout:
 * Each row is split into a LEFT block and RIGHT block
 * separated by a fixed aisle. This ensures the aisle column
 * is always aligned regardless of how many seats the row has,
 * giving the natural fan / theatre shape.
 *
 *   left  – number of seats on the left of the aisle
 *   right – number of seats on the right of the aisle
 *   bookedLeft  – 0-based indices of pre-booked left seats
 *   bookedRight – 0-based indices of pre-booked right seats
 *
 * Seat IDs:  <Row><Number>  e.g. A1 … A10 (left=1..5, right=6..10)
 * Left seats are numbered from the inside outward:
 *   left[last] = seat 1, left[0] = seat <left count>
 * Right seats numbered left to right starting at left+1.
 */
const ROWS = [
  { label: 'A', left: 5, right: 5, bookedLeft: [1],       bookedRight: [3]       },
  { label: 'B', left: 5, right: 5, bookedLeft: [0, 1],    bookedRight: [4]       },
  { label: 'C', left: 6, right: 6, bookedLeft: [3],        bookedRight: [0, 5]   },
  { label: 'D', left: 6, right: 6, bookedLeft: [2],        bookedRight: [3]      },
  { label: 'E', left: 6, right: 6, bookedLeft: [],         bookedRight: [2, 3]   },
  { label: 'F', left: 7, right: 7, bookedLeft: [0, 1, 2],  bookedRight: [5, 6]  },
  { label: 'G', left: 7, right: 7, bookedLeft: [3, 4],     bookedRight: [2, 3]  },
  { label: 'H', left: 7, right: 7, bookedLeft: [],         bookedRight: [5, 6]  },
];

/* ── SVG seat icon ───────────────────────────────────── */
const SEAT_SVG = `
<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- backrest -->
  <rect class="s-back" x="7" y="4" width="26" height="21" rx="5"/>
  <!-- left armrest -->
  <rect class="s-arm"  x="2" y="7" width="6"  height="13" rx="3"/>
  <!-- right armrest -->
  <rect class="s-arm"  x="32" y="7" width="6" height="13" rx="3"/>
  <!-- seat cushion -->
  <rect class="s-base" x="9" y="23" width="22" height="11" rx="4"/>
</svg>`;

/* ── State ───────────────────────────────────────────── */
const selected = new Set();

/* ── DOM references ──────────────────────────────────── */
const gridEl          = document.getElementById('seatGrid');
const selectedTagsEl  = document.getElementById('selectedTags');
const continueBtnEl   = document.getElementById('continueBtn');
const priceBreakdownEl = document.getElementById('priceBreakdown');
const ticketLabelEl   = document.getElementById('ticketCountLabel');
const ticketSubtotalEl = document.getElementById('ticketSubtotal');
const totalPriceEl    = document.getElementById('totalPrice');
const ctaNoteEl       = document.getElementById('ctaNote');

/* ── Build the grid ──────────────────────────────────── */
function buildGrid() {
  ROWS.forEach(row => {
    const rowEl = document.createElement('div');
    rowEl.className = 'seat-row';
    rowEl.setAttribute('role', 'group');
    rowEl.setAttribute('aria-label', `Row ${row.label}`);

    /* Row label */
    const labelEl = document.createElement('div');
    labelEl.className = 'row-label';
    labelEl.setAttribute('aria-hidden', 'true');
    labelEl.textContent = row.label;
    rowEl.appendChild(labelEl);

    /* Left block — seats numbered from the aisle outward */
    const leftBlock = document.createElement('div');
    leftBlock.className = 'seat-block left';

    for (let i = 0; i < row.left; i++) {
      /* seat number: leftmost outer seat = 1, innermost = row.left */
      const seatNum = row.left - i;        // reverses so seat 1 is on the far left
      const id = `${row.label}${seatNum}`;
      const isBooked = row.bookedLeft.includes(i);
      leftBlock.appendChild(makeSeat(id, isBooked));
    }

    /* Aisle gap */
    const aisle = document.createElement('div');
    aisle.className = 'aisle';
    aisle.setAttribute('aria-hidden', 'true');

    /* Right block — numbered sequentially from the aisle */
    const rightBlock = document.createElement('div');
    rightBlock.className = 'seat-block right';

    for (let i = 0; i < row.right; i++) {
      const seatNum = row.left + i + 1;    // continues after left block
      const id = `${row.label}${seatNum}`;
      const isBooked = row.bookedRight.includes(i);
      rightBlock.appendChild(makeSeat(id, isBooked));
    }

    rowEl.appendChild(leftBlock);
    rowEl.appendChild(aisle);
    rowEl.appendChild(rightBlock);
    gridEl.appendChild(rowEl);
  });
}

/* ── Create a single seat button ─────────────────────── */
function makeSeat(id, isBooked) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'seat ' + (isBooked ? 'taken' : 'available');
  btn.setAttribute('aria-label', isBooked ? `Seat ${id} — booked` : `Seat ${id}`);
  btn.setAttribute('aria-pressed', 'false');
  btn.setAttribute('data-id', id);
  btn.innerHTML = SEAT_SVG;
  btn.disabled = isBooked;

  if (!isBooked) {
    btn.addEventListener('click', () => toggleSeat(btn, id));
  }
  return btn;
}

/* ── Toggle seat selection ───────────────────────────── */
function toggleSeat(btn, id) {
  if (selected.has(id)) {
    /* deselect */
    selected.delete(id);
    btn.classList.replace('selected', 'available');
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', `Seat ${id}`);
  } else {
    /* select */
    if (selected.size >= MAX_SEATS) {
      showMaxAlert();
      return;
    }
    selected.add(id);
    btn.classList.replace('available', 'selected');
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', `Seat ${id} — selected`);
  }
  updateSidebar();
}

/* ── Update sidebar summary ──────────────────────────── */
function updateSidebar() {
  const count = selected.size;
  selectedTagsEl.innerHTML = '';

  if (count === 0) {
    const msg = document.createElement('span');
    msg.className = 'no-seats-msg';
    msg.textContent = 'No seats chosen yet';
    selectedTagsEl.appendChild(msg);

    continueBtnEl.classList.add('disabled');
    continueBtnEl.setAttribute('aria-disabled', 'true');
    priceBreakdownEl.style.display = 'none';
    ctaNoteEl.textContent = 'Select at least 1 seat to continue';
  } else {
    /* Render seat tags (sorted naturally) */
    const sorted = [...selected].sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true })
    );
    sorted.forEach(id => {
      const tag = document.createElement('span');
      tag.className = 'seat-tag';
      tag.textContent = id;
      selectedTagsEl.appendChild(tag);
    });

    /* Enable CTA */
    continueBtnEl.classList.remove('disabled');
    continueBtnEl.removeAttribute('aria-disabled');
    priceBreakdownEl.style.display = '';

    /* Price */
    const subtotal = count * TICKET_PRICE;
    const total    = subtotal + BOOKING_FEE;
    ticketLabelEl.textContent   = `${count} ticket${count > 1 ? 's' : ''} × Rs. ${TICKET_PRICE.toLocaleString()}`;
    ticketSubtotalEl.textContent = `Rs. ${subtotal.toLocaleString()}`;
    totalPriceEl.textContent     = `Rs. ${total.toLocaleString()}`;

    ctaNoteEl.textContent = count === MAX_SEATS ? `Maximum ${MAX_SEATS} seats selected` : '';

    /* Persist for next page */
    sessionStorage.setItem('selectedSeats', JSON.stringify(sorted));
    sessionStorage.setItem('totalPrice',    String(total));
    sessionStorage.setItem('ticketCount',   String(count));
  }
}

/* ── Max seat alert (non-blocking inline) ────────────── */
function showMaxAlert() {
  /* flash the CTA note instead of a blocking alert() */
  ctaNoteEl.textContent = `⚠ Max ${MAX_SEATS} seats per booking`;
  ctaNoteEl.style.color = '#c0392b';
  setTimeout(() => {
    ctaNoteEl.style.color = '';
    ctaNoteEl.textContent = `Maximum ${MAX_SEATS} seats selected`;
  }, 2200);
}

/* ── Init ────────────────────────────────────────────── */
buildGrid();
updateSidebar();
