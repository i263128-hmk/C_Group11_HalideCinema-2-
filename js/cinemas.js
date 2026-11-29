/**
 * HALIDE CINEMA — Our Cinemas page logic
 * Populates city filter dropdown & quick pills, renders cinema cards,
 * and persists the selected cinema before navigating to cinema-details.html.
 */

'use strict';

(function () {
  const { CINEMAS, getCities, createCinemaVisualSVG, initSharedShell } = window.HALIDE_DATA;

  const cityFilterEl   = document.getElementById('cityFilter');
  const cityPillsEl    = document.getElementById('cityPills');
  const cinemasGridEl  = document.getElementById('cinemasGrid');
  const resultsCountEl = document.getElementById('resultsCount');

  let activeCity = 'all';

  function initCityControls() {
    const cities = getCities();

    cities.forEach(city => {
      const opt = document.createElement('option');
      opt.value = city;
      opt.textContent = city;
      cityFilterEl.appendChild(opt);
    });

    const pillValues = ['all', ...cities];
    cityPillsEl.innerHTML = pillValues.map(val => `
      <button type="button" class="city-pill ${val === 'all' ? 'active' : ''}" data-city="${val}">
        ${val === 'all' ? 'All Cities' : val}
      </button>
    `).join('');

    cityFilterEl.addEventListener('change', () => {
      setCity(cityFilterEl.value);
    });

    cityPillsEl.addEventListener('click', (e) => {
      const pill = e.target.closest('.city-pill');
      if (!pill) return;
      setCity(pill.dataset.city);
    });
  }

  function setCity(city) {
    activeCity = city;
    cityFilterEl.value = city;

    cityPillsEl.querySelectorAll('.city-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.city === city);
    });

    renderCinemas();
  }

  function renderCinemas() {
    const filtered = activeCity === 'all'
      ? CINEMAS
      : CINEMAS.filter(c => c.city === activeCity);

    resultsCountEl.textContent = `Showing ${filtered.length} cinema${filtered.length === 1 ? '' : 's'}${activeCity === 'all' ? '' : ` in ${activeCity}`}`;

    if (filtered.length === 0) {
      cinemasGridEl.innerHTML = `
        <div class="empty-cinemas">
          <h2>No Cinemas Found</h2>
          <p>There are currently no Halide locations matching "${activeCity}".</p>
          <button type="button" class="btn-secondary" id="resetCityBtn">Show All Cities</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetCityBtn');
      if (resetBtn) resetBtn.addEventListener('click', () => setCity('all'));
      return;
    }

    cinemasGridEl.innerHTML = filtered.map(cinema => `
      <article class="cinema-card">
        <div class="cinema-card-media">
          ${createCinemaVisualSVG(cinema, 'card')}
          <span class="cinema-city-badge">${cinema.city}</span>
        </div>
        <div class="cinema-card-body">
          <h2 class="cinema-name">${cinema.name}</h2>
          <div class="cinema-city">${cinema.city} &middot; ${cinema.screens} Screens</div>
          <p class="cinema-address">${cinema.address}</p>
          <div class="cinema-formats">
            ${cinema.formats.map(f => `<span class="format-tag">${f}</span>`).join('')}
          </div>
          <div class="cinema-card-actions">
            <a href="cinema-details.html?cinema=${encodeURIComponent(cinema.id)}"
               class="btn-primary block view-details-link"
               data-cinema-id="${cinema.id}">
              View Details &rarr;
            </a>
          </div>
        </div>
      </article>
    `).join('');

    cinemasGridEl.querySelectorAll('.view-details-link').forEach(link => {
      link.addEventListener('click', () => {
        sessionStorage.setItem('selectedCinemaId', link.dataset.cinemaId);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSharedShell();
    initCityControls();

    const params = new URLSearchParams(window.location.search);
    const paramCity = params.get('city');
    if (paramCity && getCities().includes(paramCity)) {
      setCity(paramCity);
    } else {
      renderCinemas();
    }
  });
})();
