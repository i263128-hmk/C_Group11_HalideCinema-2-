/**
 * HALIDE CINEMA — Showtimes page logic
 * Implements the 4-state Vertical Prototype for Showtime Selection:
 *   1. No Selection (or partial selection)
 *   2. Selected (Movie + Cinema + Date chosen)
 *   3. No Shows Available (edge case for unscheduled combinations)
 *   4. Confirm (Showtime chosen -> Continue enabled + sessionStorage saved)
 */

'use strict';

(function () {
  const {
    CINEMAS,
    MOVIES,
    DATES,
    getShowtimes,
    getCinemaById,
    getMovieById,
    getDateById,
    initSharedShell,
  } = window.HALIDE_DATA;

  const movieSelectEl    = document.getElementById('movieSelect');
  const cinemaSelectEl   = document.getElementById('cinemaSelect');
  const dateSelectEl     = document.getElementById('dateSelect');
  const slotsPanelEl     = document.getElementById('slotsPanel');

  const chkMovieEl       = document.getElementById('chkMovie');
  const chkCinemaEl      = document.getElementById('chkCinema');
  const chkDateEl        = document.getElementById('chkDate');
  const chkMovieValEl    = document.getElementById('chkMovieVal');
  const chkCinemaValEl   = document.getElementById('chkCinemaVal');
  const chkDateValEl     = document.getElementById('chkDateVal');

  const confirmBoxEl     = document.getElementById('confirmBox');
  const confirmSummaryEl = document.getElementById('confirmSummary');
  const continueBtnEl    = document.getElementById('continueBtn');
  const sidebarNoteEl    = document.getElementById('sidebarNote');

  const pStep1El         = document.getElementById('pStep1');
  const pStep2El         = document.getElementById('pStep2');
  const pStep3El         = document.getElementById('pStep3');
  const pStep3LabelEl    = document.getElementById('pStep3Label');
  const pStep4El         = document.getElementById('pStep4');

  let selectedSlot = null;

  function populateDropdowns() {
    MOVIES.forEach(movie => {
      const opt = document.createElement('option');
      opt.value = movie.id;
      opt.textContent = `${movie.title} (${movie.rating} · ${movie.duration})`;
      movieSelectEl.appendChild(opt);
    });

    CINEMAS.forEach(cinema => {
      const opt = document.createElement('option');
      opt.value = cinema.id;
      opt.textContent = `${cinema.name} (${cinema.city})`;
      cinemaSelectEl.appendChild(opt);
    });

    DATES.forEach(date => {
      const opt = document.createElement('option');
      opt.value = date.id;
      opt.textContent = date.label;
      dateSelectEl.appendChild(opt);
    });
  }

  function applyInitialParams() {
    const params = new URLSearchParams(window.location.search);
    const paramMovie  = params.get('movie');
    const paramCinema = params.get('cinema') || sessionStorage.getItem('selectedCinemaId');
    const paramDate   = params.get('date');

    if (paramMovie && getMovieById(paramMovie)) {
      movieSelectEl.value = paramMovie;
    }
    if (paramCinema && CINEMAS.some(c => c.id === paramCinema)) {
      cinemaSelectEl.value = paramCinema;
    }
    if (paramDate && getDateById(paramDate)) {
      dateSelectEl.value = paramDate;
    }
  }

  function updateChecklist(movie, cinema, date) {
    chkMovieEl.classList.toggle('checked', Boolean(movie));
    chkMovieValEl.textContent = movie ? movie.title : 'Not selected';

    chkCinemaEl.classList.toggle('checked', Boolean(cinema));
    chkCinemaValEl.textContent = cinema ? `${cinema.name} (${cinema.city})` : 'Not selected';

    chkDateEl.classList.toggle('checked', Boolean(date));
    chkDateValEl.textContent = date ? date.label : 'Not selected';
  }

  function updateProgressBar(state) {
    [pStep1El, pStep2El, pStep3El, pStep4El].forEach(el => {
      el.classList.remove('active', 'done', 'final', 'error');
    });
    pStep3LabelEl.textContent = 'Showtime';
    pStep3El.querySelector('.step-num').textContent = '3';

    if (state === 'incomplete') {
      pStep1El.classList.add('active');
    } else if (state === 'available') {
      pStep1El.classList.add('done');
      pStep2El.classList.add('done');
      pStep3El.classList.add('active');
    } else if (state === 'no-shows') {
      pStep1El.classList.add('done');
      pStep2El.classList.add('done');
      pStep3El.classList.add('error');
      pStep3El.querySelector('.step-num').textContent = '!';
      pStep3LabelEl.textContent = 'No Shows';
    } else if (state === 'confirmed') {
      pStep1El.classList.add('done');
      pStep2El.classList.add('done');
      pStep3El.classList.add('done');
      pStep4El.classList.add('final');
    }
  }

  function renderState() {
    const movieId  = movieSelectEl.value;
    const cinemaId = cinemaSelectEl.value;
    const dateId   = dateSelectEl.value;

    const movie  = movieId ? getMovieById(movieId) : null;
    const cinema = cinemaId ? getCinemaById(cinemaId) : null;
    const date   = dateId ? getDateById(dateId) : null;

    updateChecklist(movie, cinema, date);

    // State 1: Incomplete selection
    if (!movie || !cinema || !date) {
      selectedSlot = null;
      updateConfirmPanel(null, null, null, null);
      updateProgressBar('incomplete');

      const missing = [];
      if (!movie) missing.push('Movie');
      if (!cinema) missing.push('Cinema');
      if (!date) missing.push('Date');

      slotsPanelEl.innerHTML = `
        <div class="state-card">
          <div class="state-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <h2>Select ${missing[0]}</h2>
          <p>Please choose ${missing.join(', ')} above to load available screening times.</p>
          <div class="state-actions">
            <button type="button" class="btn-secondary" id="quickSampleBtn">
              Try Sample: Interstellar · Cineplex
            </button>
          </div>
        </div>
      `;

      const quickBtn = document.getElementById('quickSampleBtn');
      if (quickBtn) {
        quickBtn.addEventListener('click', () => {
          movieSelectEl.value = 'interstellar';
          cinemaSelectEl.value = cinemaId || 'cineplex';
          dateSelectEl.value = '2026-11-30';
          selectedSlot = null;
          renderState();
        });
      }
      return;
    }

    // All 3 criteria selected -> fetch showtimes
    const slots = getShowtimes(movieId, cinemaId, dateId);

    // State 3: No Shows Available
    if (slots.length === 0) {
      selectedSlot = null;
      updateConfirmPanel(movie, cinema, date, null);
      updateProgressBar('no-shows');

      slotsPanelEl.innerHTML = `
        <div class="state-card no-shows">
          <div class="state-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h2>No Shows Available</h2>
          <p>There are no scheduled screenings for <strong>${movie.title}</strong> at <strong>${cinema.name}</strong> on <strong>${date.label}</strong>.</p>
          <div class="state-actions">
            <button type="button" class="btn-primary" id="switchDateBtn">Switch to Sat, 30 Nov</button>
            <button type="button" class="btn-secondary" id="resetFiltersBtn">Reset Selection</button>
          </div>
        </div>
      `;

      const switchDateBtn = document.getElementById('switchDateBtn');
      const resetFiltersBtn = document.getElementById('resetFiltersBtn');
      if (switchDateBtn) {
        switchDateBtn.addEventListener('click', () => {
          dateSelectEl.value = '2026-11-30';
          selectedSlot = null;
          renderState();
        });
      }
      if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
          movieSelectEl.value = '';
          cinemaSelectEl.value = '';
          dateSelectEl.value = '';
          selectedSlot = null;
          renderState();
        });
      }
      return;
    }

    // State 2 / State 4: Showtimes available
    if (selectedSlot && !slots.some(s => s.time === selectedSlot.time)) {
      selectedSlot = null;
    }

    updateProgressBar(selectedSlot ? 'confirmed' : 'available');
    updateConfirmPanel(movie, cinema, date, selectedSlot);

    slotsPanelEl.innerHTML = `
      <div class="slots-heading-row">
        <h2 class="slots-heading">Available Showtimes</h2>
        <span class="slots-count">${slots.length} shows on ${date.short}</span>
      </div>
      <div class="slots-grid" role="group" aria-label="Available showtimes">
        ${slots.map(slot => {
          const isSelected = selectedSlot && selectedSlot.time === slot.time;
          return `
            <button type="button"
                    class="slot-btn ${isSelected ? 'selected' : ''}"
                    data-time="${slot.time}"
                    aria-pressed="${isSelected ? 'true' : 'false'}">
              <span class="slot-time">${slot.time}</span>
              <span class="slot-meta">${slot.screen} &middot; ${slot.format}</span>
              <span class="slot-price">Rs. ${slot.price}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    slotsPanelEl.querySelectorAll('.slot-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedSlot = slots.find(s => s.time === btn.dataset.time) || null;
        renderState();
      });
    });
  }

  function updateConfirmPanel(movie, cinema, date, slot) {
    if (!movie || !cinema || !date || !slot) {
      confirmBoxEl.hidden = true;
      continueBtnEl.classList.add('disabled');
      continueBtnEl.setAttribute('aria-disabled', 'true');
      sidebarNoteEl.textContent = movie && cinema && date
        ? 'Choose a showtime slot to continue'
        : 'Select Movie, Cinema, Date & a time slot to continue';
      return;
    }

    confirmBoxEl.hidden = false;
    confirmSummaryEl.innerHTML = `
      <div><strong>Movie:</strong> ${movie.title}</div>
      <div><strong>Cinema:</strong> ${cinema.name} (${cinema.city})</div>
      <div><strong>Date:</strong> ${date.label}</div>
      <div><strong>Showtime:</strong> ${slot.time} · ${slot.screen} (${slot.format})</div>
      <div><strong>Ticket Price:</strong> Rs. ${slot.price}</div>
    `;

    continueBtnEl.classList.remove('disabled');
    continueBtnEl.removeAttribute('aria-disabled');
    sidebarNoteEl.textContent = 'Proceed to seat selection for this show';

    sessionStorage.setItem('selectedMovie', JSON.stringify(movie));
    sessionStorage.setItem('selectedCinemaId', cinema.id);
    sessionStorage.setItem('selectedCinemaName', `${cinema.name} (${cinema.city})`);
    sessionStorage.setItem('selectedDate', date.label);
    sessionStorage.setItem('selectedTime', slot.time);
    sessionStorage.setItem('selectedScreen', slot.screen);
    sessionStorage.setItem('ticketUnitPrice', String(slot.price));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSharedShell();
    populateDropdowns();
    applyInitialParams();

    [movieSelectEl, cinemaSelectEl, dateSelectEl].forEach(el => {
      el.addEventListener('change', () => {
        selectedSlot = null;
        renderState();
      });
    });

    renderState();
  });
})();
