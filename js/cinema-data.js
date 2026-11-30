/**
 * HALIDE CINEMA — Shared Cinema, Movie & Showtime Data + Header Shell
 * Used by: cinemas.html, cinema-details.html, showtimes.html
 */

'use strict';

window.HALIDE_DATA = (function () {
  const CINEMAS = [
    {
      id: 'cineplex',
      name: 'Cineplex',
      city: 'Islamabad',
      address: 'Jinnah Avenue, F-6 Markaz, Islamabad',
      screens: 6,
      hours: '10:00 AM – 12:30 AM',
      phone: '+92 51 282 4400',
      tagline: 'Flagship laser projection & Dolby Atmos auditoriums in the heart of Islamabad.',
      formats: ['IMAX', 'Dolby Atmos', '4K Laser'],
      amenities: [
        {
          key: 'parking',
          label: 'Parking',
          detail: 'Dedicated underground & valet parking for 250+ vehicles.',
        },
        {
          key: 'snacks',
          label: 'Snacks',
          detail: 'Fresh caramel popcorn, nachos, coffee bar & cold beverages.',
        },
        {
          key: 'accessible',
          label: 'Accessible',
          detail: 'Step-free elevators, wheelchair bays & companion seating.',
        },
      ],
    },
    {
      id: 'halide-grand',
      name: 'Halide Grand',
      city: 'Islamabad',
      address: 'Sector D, DHA Phase II, Islamabad',
      screens: 5,
      hours: '10:30 AM – 12:00 AM',
      phone: '+92 51 541 8820',
      tagline: 'Spacious recliner seating and crystal-clear surround sound in DHA.',
      formats: ['Dolby Atmos', 'Recliner'],
      amenities: [
        {
          key: 'parking',
          label: 'Parking',
          detail: 'Free open-air surface parking directly outside the main lobby.',
        },
        {
          key: 'snacks',
          label: 'Snacks',
          detail: 'Gourmet snack counter with combo meals & freshly brewed espresso.',
        },
        {
          key: 'accessible',
          label: 'Accessible',
          detail: 'Ramp entrance, wide aisles & dedicated accessible restrooms.',
        },
      ],
    },
    {
      id: 'halide-arena',
      name: 'Halide Arena',
      city: 'Lahore',
      address: 'MM Alam Road, Gulberg III, Lahore',
      screens: 8,
      hours: '10:00 AM – 1:00 AM',
      phone: '+92 42 3575 9100',
      tagline: 'Lahore’s premier 8-screen multiplex featuring giant IMAX curvature.',
      formats: ['IMAX', '4K Laser', 'VIP Lounge'],
      amenities: [
        {
          key: 'parking',
          label: 'Parking',
          detail: 'Multi-level covered parking with direct elevator lobby access.',
        },
        {
          key: 'snacks',
          label: 'Snacks',
          detail: 'Full concession lounge, artisanal sliders, popcorn & mocktails.',
        },
        {
          key: 'accessible',
          label: 'Accessible',
          detail: 'Wheelchair-friendly seating in every screen plus assisted listening.',
        },
      ],
    },
    {
      id: 'halide-luxe',
      name: 'Halide Luxe',
      city: 'Lahore',
      address: 'Emporium Boulevard, Johar Town, Lahore',
      screens: 4,
      hours: '11:00 AM – 12:30 AM',
      phone: '+92 42 3529 7740',
      tagline: 'Boutique all-recliner cinema tailored for intimate premium screenings.',
      formats: ['Gold Class', 'Dolby Atmos'],
      amenities: [
        {
          key: 'parking',
          label: 'Parking',
          detail: 'Valet drop-off and reserved mall basement parking.',
        },
        {
          key: 'snacks',
          label: 'Snacks',
          detail: 'In-seat snack service with gourmet treats & specialty drinks.',
        },
        {
          key: 'accessible',
          label: 'Accessible',
          detail: 'Barrier-free corridors and companion seating in all 4 halls.',
        },
      ],
    },
    {
      id: 'halide-waterfront',
      name: 'Halide Waterfront',
      city: 'Karachi',
      address: 'Marine Promenade, Clifton Block 4, Karachi',
      screens: 7,
      hours: '10:00 AM – 1:30 AM',
      phone: '+92 21 3583 6610',
      tagline: 'Coastal multiplex with 7 stadiums and late-night weekend premieres.',
      formats: ['IMAX', 'Dolby Atmos', '3D'],
      amenities: [
        {
          key: 'parking',
          label: 'Parking',
          detail: '24/7 patrolled coastal parking deck adjacent to ticket hall.',
        },
        {
          key: 'snacks',
          label: 'Snacks',
          detail: 'Express snack kiosks, fresh popcorn & chilled drinks.',
        },
        {
          key: 'accessible',
          label: 'Accessible',
          detail: 'Elevator access to all levels with priority accessible seating.',
        },
      ],
    },
    {
      id: 'halide-pavilion',
      name: 'Halide Pavilion',
      city: 'Rawalpindi',
      address: 'The Mall Road, Saddar, Rawalpindi',
      screens: 4,
      hours: '10:30 AM – 11:30 PM',
      phone: '+92 51 556 3290',
      tagline: 'Classic neighbourhood multiplex bringing crisp digital cinema to Saddar.',
      formats: ['Standard', '4K Digital'],
      amenities: [
        {
          key: 'parking',
          label: 'Parking',
          detail: 'Gated courtyard parking available for ticket holders.',
        },
        {
          key: 'snacks',
          label: 'Snacks',
          detail: 'Classic salted & buttered popcorn, nachos & soft drinks.',
        },
        {
          key: 'accessible',
          label: 'Accessible',
          detail: 'Ground-floor auditorium access with dedicated wheelchair spaces.',
        },
      ],
    },
  ];

  const MOVIES = [
    {
      id: 'interstellar',
      title: 'Interstellar',
      year: 2014,
      rating: 'PG',
      duration: '169 min',
      genre: 'Sci-Fi · Adventure',
    },
    {
      id: 'dune-part-two',
      title: 'Dune: Part Two',
      year: 2024,
      rating: 'PG-13',
      duration: '166 min',
      genre: 'Sci-Fi · Action',
    },
    {
      id: 'oppenheimer',
      title: 'Oppenheimer',
      year: 2023,
      rating: 'R',
      duration: '180 min',
      genre: 'Biography · Drama',
    },
    {
      id: 'the-dark-knight',
      title: 'The Dark Knight',
      year: 2008,
      rating: 'PG-13',
      duration: '152 min',
      genre: 'Action · Crime',
    },
    {
      id: 'gladiator-ii',
      title: 'Gladiator II',
      year: 2024,
      rating: 'R',
      duration: '148 min',
      genre: 'Action · Drama',
    },
  ];

  const DATES = [
    { id: '2026-11-30', label: 'Sat, 30 Nov 2026', short: 'Sat 30 Nov' },
    { id: '2026-12-01', label: 'Sun, 1 Dec 2026', short: 'Sun 1 Dec' },
    { id: '2026-12-02', label: 'Mon, 2 Dec 2026', short: 'Mon 2 Dec' },
    { id: '2026-12-03', label: 'Tue, 3 Dec 2026 (Maintenance)', short: 'Tue 3 Dec' },
  ];

  /**
   * Showtime schedules keyed by `${movieId}|${cinemaId}|${dateId}`.
   * Combinations on 2026-12-03 (and select smaller-hall combos) intentionally
   * return [] to support the prototype's "No Shows Available" state.
   */
  const BASE_SLOTS = [
    { time: '10:00 AM', screen: 'Screen 1', format: 'Standard', price: 600 },
    { time: '1:00 PM',  screen: 'Screen 2', format: 'Dolby Atmos', price: 750 },
    { time: '4:00 PM',  screen: 'Screen 4', format: 'Standard', price: 600 },
    { time: '7:30 PM',  screen: 'Screen 4', format: 'IMAX', price: 900 },
  ];

  function getShowtimes(movieId, cinemaId, dateId) {
    if (!movieId || !cinemaId || !dateId) return [];

    // Edge case 1: Maintenance day has no screenings across all cinemas
    if (dateId === '2026-12-03') return [];

    // Edge case 2: Gladiator II is not scheduled at Halide Pavilion or Halide Luxe on Mon
    if (movieId === 'gladiator-ii' && cinemaId === 'halide-pavilion') return [];
    if (movieId === 'the-dark-knight' && cinemaId === 'halide-luxe' && dateId === '2026-12-02') {
      return [];
    }

    // Default morning/afternoon/evening schedule matching the prototype slots
    if (movieId === 'interstellar' && cinemaId === 'cineplex' && dateId === '2026-11-30') {
      return [
        { time: '10:00 AM', screen: 'Screen 2', format: 'Standard', price: 600 },
        { time: '1:00 PM',  screen: 'Screen 3', format: 'Dolby Atmos', price: 750 },
        { time: '4:00 PM',  screen: 'Screen 1', format: 'Standard', price: 600 },
        { time: '7:30 PM',  screen: 'Screen 4', format: 'Standard', price: 600 },
      ];
    }

    if (cinemaId === 'halide-luxe' || cinemaId === 'halide-pavilion') {
      return BASE_SLOTS.slice(0, 3);
    }

    if (dateId === '2026-12-02') {
      return [BASE_SLOTS[0], BASE_SLOTS[1], BASE_SLOTS[2]];
    }

    return BASE_SLOTS;
  }

  function getCinemaById(id) {
    return CINEMAS.find(c => c.id === id) || CINEMAS[0];
  }

  function getMovieById(id) {
    return MOVIES.find(m => m.id === id) || null;
  }

  function getDateById(id) {
    return DATES.find(d => d.id === id) || null;
  }

  function getCities() {
    return [...new Set(CINEMAS.map(c => c.city))];
  }

  /**
   * Generates a crisp geometric cinema-hall SVG illustration so cards and
   * detail banners render sharply offline with zero broken external images.
   */
  function createCinemaVisualSVG(cinema, variant) {
    const isBanner = variant === 'banner';
    const screenText = `${cinema.screens} SCREENS`;
    const badgeText = cinema.formats[0] || 'HALIDE';

    return `
      <svg class="cinema-visual-svg" viewBox="0 0 ${isBanner ? 800 : 400} ${isBanner ? 260 : 180}"
           xmlns="http://www.w3.org/2000/svg" role="img"
           aria-label="${cinema.name} auditorium preview">
        <defs>
          <linearGradient id="bg-${cinema.id}-${variant}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#111111"/>
            <stop offset="65%" stop-color="#1e1e1e"/>
            <stop offset="100%" stop-color="#2a2410"/>
          </linearGradient>
          <linearGradient id="beam-${cinema.id}-${variant}" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stop-color="#ffcc00" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#ffcc00" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-${cinema.id}-${variant})"/>
        ${isBanner ? `
          <polygon points="220,38 580,38 690,260 110,260" fill="url(#beam-${cinema.id}-${variant})"/>
          <path d="M 190 42 Q 400 22 610 42" stroke="#ffcc00" stroke-width="5" fill="none" stroke-linecap="round"/>
          <rect x="210" y="54" width="380" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
          <g fill="rgba(255,255,255,0.16)">
            <rect x="220" y="155" width="32" height="22" rx="4"/>
            <rect x="262" y="155" width="32" height="22" rx="4"/>
            <rect x="304" y="155" width="32" height="22" rx="4"/>
            <rect x="346" y="155" width="32" height="22" rx="4"/>
            <rect x="422" y="155" width="32" height="22" rx="4"/>
            <rect x="464" y="155" width="32" height="22" rx="4"/>
            <rect x="506" y="155" width="32" height="22" rx="4"/>
            <rect x="548" y="155" width="32" height="22" rx="4"/>
          </g>
          <g fill="rgba(255,204,0,0.75)">
            <rect x="240" y="190" width="34" height="24" rx="4"/>
            <rect x="284" y="190" width="34" height="24" rx="4"/>
            <rect x="328" y="190" width="34" height="24" rx="4"/>
            <rect x="438" y="190" width="34" height="24" rx="4"/>
            <rect x="482" y="190" width="34" height="24" rx="4"/>
            <rect x="526" y="190" width="34" height="24" rx="4"/>
          </g>
          <text x="400" y="106" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="22" font-weight="800" letter-spacing="4">${cinema.name.toUpperCase()}</text>
          <text x="400" y="128" text-anchor="middle" fill="#ffcc00" font-family="Inter, sans-serif" font-size="11" font-weight="700" letter-spacing="3">${cinema.city.toUpperCase()} · ${screenText} · ${badgeText.toUpperCase()}</text>
        ` : `
          <polygon points="105,28 295,28 360,180 40,180" fill="url(#beam-${cinema.id}-${variant})"/>
          <path d="M 92 32 Q 200 18 308 32" stroke="#ffcc00" stroke-width="4" fill="none" stroke-linecap="round"/>
          <g fill="rgba(255,255,255,0.16)">
            <rect x="112" y="112" width="22" height="16" rx="3"/>
            <rect x="142" y="112" width="22" height="16" rx="3"/>
            <rect x="172" y="112" width="22" height="16" rx="3"/>
            <rect x="206" y="112" width="22" height="16" rx="3"/>
            <rect x="236" y="112" width="22" height="16" rx="3"/>
            <rect x="266" y="112" width="22" height="16" rx="3"/>
          </g>
          <g fill="rgba(255,204,0,0.8)">
            <rect x="126" y="136" width="24" height="17" rx="3"/>
            <rect x="158" y="136" width="24" height="17" rx="3"/>
            <rect x="218" y="136" width="24" height="17" rx="3"/>
            <rect x="250" y="136" width="24" height="17" rx="3"/>
          </g>
          <text x="200" y="76" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="16" font-weight="800" letter-spacing="2.5">${cinema.name.toUpperCase()}</text>
          <text x="200" y="95" text-anchor="middle" fill="#ffcc00" font-family="Inter, sans-serif" font-size="10" font-weight="700" letter-spacing="2">${screenText} · ${badgeText.toUpperCase()}</text>
        `}
      </svg>
    `;
  }

  /**
   * Initializes shared Search & Hamburger Menu drawers on all 3 pages.
   */
  function initSharedShell() {
    const searchBtn    = document.getElementById('searchToggleBtn');
    const menuBtn      = document.getElementById('menuToggleBtn');
    const searchDrawer = document.getElementById('searchDrawer');
    const menuDrawer   = document.getElementById('menuDrawer');
    const searchInput  = document.getElementById('globalSearchInput');
    const searchClear  = document.getElementById('searchClearBtn');
    const searchResults = document.getElementById('globalSearchResults');

    if (!searchBtn || !menuBtn) return;

    function closeSearch() {
      searchDrawer.classList.remove('open');
      searchBtn.setAttribute('aria-expanded', 'false');
    }

    function closeMenu() {
      menuDrawer.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    function renderSearchResults(query) {
      if (!searchResults) return;
      const q = query.trim().toLowerCase();

      if (!q) {
        searchResults.innerHTML = '';
        return;
      }

      const cinemaHits = CINEMAS.filter(c =>
        c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q)
      ).map(c => ({
        title: c.name,
        sub: `${c.city} · ${c.screens} Screens`,
        tag: 'Cinema',
        href: `cinema-details.html?cinema=${encodeURIComponent(c.id)}`,
      }));

      const movieHits = MOVIES.filter(m =>
        m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q)
      ).map(m => ({
        title: m.title,
        sub: `${m.rating} · ${m.duration}`,
        tag: 'Showtime',
        href: `showtimes.html?movie=${encodeURIComponent(m.id)}`,
      }));

      const hits = [...cinemaHits, ...movieHits].slice(0, 6);

      if (hits.length === 0) {
        searchResults.innerHTML = `<div class="search-empty">No cinemas or movies matching "${query.replace(/[<>&"]/g, '')}".</div>`;
        return;
      }

      searchResults.innerHTML = hits.map(item => `
        <a class="search-result-item" href="${item.href}">
          <div>
            <div class="search-result-title">${item.title}</div>
            <div class="search-result-sub">${item.sub}</div>
          </div>
          <span class="search-result-tag">${item.tag}</span>
        </a>
      `).join('');
    }

    searchBtn.addEventListener('click', () => {
      const willOpen = !searchDrawer.classList.contains('open');
      closeMenu();
      searchDrawer.classList.toggle('open', willOpen);
      searchBtn.setAttribute('aria-expanded', String(willOpen));
      if (willOpen && searchInput) {
        searchInput.focus();
      }
    });

    menuBtn.addEventListener('click', () => {
      const willOpen = !menuDrawer.classList.contains('open');
      closeSearch();
      menuDrawer.classList.toggle('open', willOpen);
      menuBtn.setAttribute('aria-expanded', String(willOpen));
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        if (searchClear) {
          searchClear.classList.toggle('visible', searchInput.value.length > 0);
        }
        renderSearchResults(searchInput.value);
      });
    }

    if (searchClear && searchInput) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.classList.remove('visible');
        renderSearchResults('');
        searchInput.focus();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeSearch();
        closeMenu();
      }
    });
  }

  return {
    CINEMAS,
    MOVIES,
    DATES,
    getShowtimes,
    getCinemaById,
    getMovieById,
    getDateById,
    getCities,
    createCinemaVisualSVG,
    initSharedShell,
  };
})();
