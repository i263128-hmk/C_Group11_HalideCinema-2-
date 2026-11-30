/**
 * HALIDE CINEMA — Cinema Details page logic
 * Loads cinema details from URL ?cinema=<id> or sessionStorage,
 * renders banner, amenities (Parking, Snacks, Accessible), and links
 * directly to showtimes.html with the selected cinema pre-filled.
 */

'use strict';

(function () {
  const { CINEMAS, getCinemaById, createCinemaVisualSVG, initSharedShell } = window.HALIDE_DATA;

  const AMENITY_ICONS = {
    parking: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="3" />
        <path d="M9 16V8h4a2.5 2.5 0 0 1 0 5H9" />
      </svg>`,
    snacks: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 9h12l-1.5 11h-9L6 9z" />
        <path d="M8 9a4 4 0 0 1 8 0" />
        <line x1="12" y1="3" x2="12" y2="5" />
        <line x1="9" y1="4" x2="10" y2="6" />
        <line x1="15" y1="4" x2="14" y2="6" />
      </svg>`,
    accessible: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="5" r="2" />
        <path d="M10 9h4l1 5h4" />
        <path d="M10 9l-1 5" />
        <path d="M7.5 13.5a4.5 4.5 0 1 0 6.8 5.2" />
      </svg>`,
  };

  function resolveCinemaId() {
    const params = new URLSearchParams(window.location.search);
    return params.get('cinema') || sessionStorage.getItem('selectedCinemaId') || 'cineplex';
  }

  function populateSwitcher(activeId) {
    const switcher = document.getElementById('cinemaSwitch');
    if (!switcher) return;

    switcher.innerHTML = CINEMAS.map(c =>
      `<option value="${c.id}" ${c.id === activeId ? 'selected' : ''}>${c.name} (${c.city})</option>`
    ).join('');

    switcher.addEventListener('change', () => {
      const nextId = switcher.value;
      sessionStorage.setItem('selectedCinemaId', nextId);
      const nextUrl = `cinema-details.html?cinema=${encodeURIComponent(nextId)}`;
      window.history.replaceState(null, '', nextUrl);
      renderCinema(nextId);
    });
  }

  function renderCinema(cinemaId) {
    const cinema = getCinemaById(cinemaId);
    sessionStorage.setItem('selectedCinemaId', cinema.id);

    document.title = `Halide Cinema – ${cinema.name} (${cinema.city})`;

    document.getElementById('cinemaBanner').innerHTML = createCinemaVisualSVG(cinema, 'banner');
    document.getElementById('cinemaTitle').textContent = cinema.name;
    document.getElementById('cinemaCity').textContent = cinema.city;
    document.getElementById('cinemaTagline').textContent = cinema.tagline;

    document.getElementById('cinemaFormats').innerHTML = cinema.formats
      .map(fmt => `<span class="seat-tag">${fmt}</span>`)
      .join('');

    document.getElementById('amenitiesList').innerHTML = cinema.amenities.map(item => `
      <div class="amenity-item">
        <div class="amenity-icon">
          ${AMENITY_ICONS[item.key] || ''}
        </div>
        <div>
          <div class="amenity-name">${item.label}</div>
          <div class="amenity-desc">${item.detail}</div>
        </div>
      </div>
    `).join('');

    document.getElementById('metaCity').textContent = cinema.city;
    document.getElementById('metaScreens').textContent = `${cinema.screens} Screens`;
    document.getElementById('metaHours').textContent = cinema.hours;
    document.getElementById('metaPhone').textContent = cinema.phone;
    document.getElementById('metaAddress').textContent = cinema.address;

    const showtimesBtn = document.getElementById('viewShowtimesBtn');
    showtimesBtn.href = `showtimes.html?cinema=${encodeURIComponent(cinema.id)}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSharedShell();
    const initialId = resolveCinemaId();
    populateSwitcher(initialId);
    renderCinema(initialId);
  });
})();
