/**
 * HALIDE CINEMA — Shared Navigation & Header Search
 * Handles hamburger menu drawer and header search toggle across
 * Home (index.html), About Us (about.html), and Contact Us (contact.html).
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const menuBtn       = document.getElementById('menuToggleBtn');
  const navDrawer     = document.getElementById('navDrawer');
  const searchBtn     = document.getElementById('headerSearchBtn');
  const headerSearch  = document.getElementById('headerSearchBar');
  const headerInput   = document.getElementById('headerSearchInput');
  const headerForm    = document.getElementById('headerSearchForm');

  /* Toggle navigation drawer */
  if (menuBtn && navDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navDrawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen && headerSearch) {
        headerSearch.classList.remove('open');
      }
    });
  }

  /* Toggle header search or focus hero search on Home page */
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      const heroInput = document.getElementById('movieSearchInput');
      if (heroInput) {
        if (navDrawer) {
          navDrawer.classList.remove('open');
          if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        }
        heroInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => heroInput.focus(), 200);
        return;
      }

      if (headerSearch) {
        const isOpen = headerSearch.classList.toggle('open');
        searchBtn.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
          if (navDrawer) {
            navDrawer.classList.remove('open');
            if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
          }
          if (headerInput) headerInput.focus();
        }
      }
    });
  }

  /* Redirect header search on secondary pages to Home with query */
  if (headerForm && headerInput) {
    headerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = headerInput.value.trim();
      const target = query
        ? `index.html?q=${encodeURIComponent(query)}`
        : 'index.html';
      window.location.href = target;
    });
  }

  /* Close overlays on Escape */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (navDrawer && navDrawer.classList.contains('open')) {
      navDrawer.classList.remove('open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }
    if (headerSearch && headerSearch.classList.contains('open')) {
      headerSearch.classList.remove('open');
      if (searchBtn) searchBtn.setAttribute('aria-expanded', 'false');
    }
  });
});
