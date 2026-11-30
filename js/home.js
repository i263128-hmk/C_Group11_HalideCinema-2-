/**
 * HALIDE CINEMA — Home Page JS
 * Handles movie search filtering in the Now Showing grid,
 * and reads ?q= param from URL (redirected from other pages' search bar).
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('movieSearchInput');
  const movieGrid   = document.getElementById('movieGrid');
  const cards       = movieGrid ? Array.from(movieGrid.querySelectorAll('.movie-card-home')) : [];

  function filterMovies(query) {
    const q = query.toLowerCase().trim();
    let visible = 0;

    cards.forEach(card => {
      const title = (card.dataset.title || '').toLowerCase();
      const meta  = (card.querySelector('.movie-card-meta')?.textContent || '').toLowerCase();
      const match = !q || title.includes(q) || meta.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) visible++;
    });

    /* Show / hide no-results message */
    let noResults = movieGrid.querySelector('.no-results');
    if (visible === 0 && q) {
      if (!noResults) {
        noResults = document.createElement('div');
        noResults.className = 'no-results';
        movieGrid.appendChild(noResults);
      }
      noResults.textContent = `No movies found for "${query.trim()}"`;
      noResults.style.display = '';
    } else if (noResults) {
      noResults.style.display = 'none';
    }
  }

  /* Live filter as user types */
  if (searchInput) {
    searchInput.addEventListener('input', () => filterMovies(searchInput.value));
  }

  /* Check for ?q= parameter (from header search redirect on other pages) */
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if (q && searchInput) {
    searchInput.value = q;
    filterMovies(q);
    /* Scroll to Now Showing section */
    const nowShowing = document.getElementById('nowShowing');
    if (nowShowing) {
      setTimeout(() => nowShowing.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
    }
  }
});
