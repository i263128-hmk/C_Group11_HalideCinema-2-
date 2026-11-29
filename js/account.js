/**
 * HALIDE CINEMA — Account & Bookings Script (js/account.js)
 * Handles:
 *  - Shared header search bar & hamburger menu drawer
 *  - Login flow matching vertical prototype (Empty -> Filled -> Error -> Success)
 *  - Register validation & user persistence via localStorage
 *  - My Bookings list rendering & digital ticket modal with barcode
 */

'use strict';

const USERS_KEY = 'halide_cinema_users_v1';
const SESSION_KEY = 'halide_cinema_current_user_v1';
const REMEMBER_KEY = 'halide_cinema_remember_email_v1';
const BOOKINGS_STORAGE_KEY = 'halide_cinema_bookings_v1';

/* Pre-seeded demo user so Login Success & Error states are easy to test */
const DEFAULT_USERS = [
  {
    name: 'Ali Hassan',
    email: 'ali@halide.com',
    password: 'password123'
  }
];

/* Pre-seeded bookings featuring Inception (7:00 PM · A1, A2) from the prototype */
const DEFAULT_BOOKINGS = [
  {
    ref: 'HC-2026-00847',
    movieTitle: 'Inception',
    rating: 'PG-13',
    duration: '148 min',
    cinema: 'Cinema Cineplex',
    screen: 'Screen 4',
    date: 'Sat, 30 Nov 2026',
    shortDate: '30 Nov',
    daySub: 'Saturday, 2026',
    time: '7:00 PM',
    seats: ['A1', 'A2'],
    bookedFor: 'Ali Hassan',
    total: 1250,
    status: 'upcoming',
    poster: createPosterSvgDataUri('INCEPTION', 'SCI-FI · 2010', '#111111', '#ffcc00')
  },
  {
    ref: 'HC-2026-00912',
    movieTitle: 'The Glass Meridian',
    rating: 'PG-13',
    duration: '148 min',
    cinema: 'Cinema Cineplex',
    screen: 'Screen 1 (IMAX)',
    date: 'Sun, 01 Dec 2026',
    shortDate: '01 Dec',
    daySub: 'Sunday, 2026',
    time: '9:30 PM',
    seats: ['D4', 'D5'],
    bookedFor: 'Ali Hassan',
    total: 2850,
    status: 'upcoming',
    poster: '../images/poster-1.jpg'
  },
  {
    ref: 'HC-2026-00614',
    movieTitle: 'Lahore After Rain',
    rating: 'PG',
    duration: '130 min',
    cinema: 'Cinema Cineplex',
    screen: 'Screen 2',
    date: 'Fri, 22 Nov 2026',
    shortDate: '22 Nov',
    daySub: 'Friday, 2026',
    time: '4:15 PM',
    seats: ['C6'],
    bookedFor: 'Ali Hassan',
    total: 1050,
    status: 'past',
    poster: '../images/poster-2.svg'
  }
];

function createPosterSvgDataUri(title, subtitle, bg, accent) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 360">
      <rect width="240" height="360" fill="${bg}"/>
      <rect x="14" y="14" width="212" height="332" rx="8" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.45"/>
      <circle cx="120" cy="135" r="46" fill="none" stroke="${accent}" stroke-width="4"/>
      <circle cx="120" cy="135" r="18" fill="${accent}"/>
      <text x="120" y="245" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="800" fill="#ffffff">${title}</text>
      <text x="120" y="272" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="700" letter-spacing="2" fill="${accent}">${subtitle}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* ── Storage Helpers ────────────────────────────────── */
function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
      return [...DEFAULT_USERS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_USERS];
  } catch {
    return [...DEFAULT_USERS];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    /* ignore storage quota issues */
  }
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setCurrentUser(user, remember) {
  const payload = JSON.stringify({ name: user.name, email: user.email });
  try {
    if (remember) {
      localStorage.setItem(SESSION_KEY, payload);
      localStorage.setItem(REMEMBER_KEY, user.email);
    } else {
      sessionStorage.setItem(SESSION_KEY, payload);
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(REMEMBER_KEY);
    }
  } catch {
    /* ignore */
  }
}

function clearCurrentUser() {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

/* ── Shared Header Navigation & Search ──────────────── */
function initSharedHeader() {
  const menuBtn = document.getElementById('menuToggleBtn');
  const navDrawer = document.getElementById('navDrawer');
  const searchBtn = document.getElementById('headerSearchToggle');
  const searchBar = document.getElementById('headerSearchBar');
  const searchInput = document.getElementById('headerSearchInput');
  const drawerUserEl = document.getElementById('drawerUserSection');

  if (drawerUserEl) {
    const user = getCurrentUser();
    if (user) {
      drawerUserEl.innerHTML = `
        <div class="nav-drawer-user">
          <span>Signed in as <strong>${escapeHtml(user.name)}</strong></span>
          <button type="button" class="nav-drawer-signout" id="signOutBtn" style="padding:4px 10px;border:1px solid rgba(255,255,255,0.2);font-size:12px;">Sign Out</button>
        </div>
      `;
      const signOutBtn = document.getElementById('signOutBtn');
      if (signOutBtn) {
        signOutBtn.addEventListener('click', () => {
          clearCurrentUser();
          window.location.href = 'login.html';
        });
      }
    } else {
      drawerUserEl.innerHTML = '';
    }
  }

  if (menuBtn && navDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navDrawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen && searchBar) {
        searchBar.classList.remove('open');
        if (searchBtn) searchBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (searchBtn && searchBar) {
    searchBtn.addEventListener('click', () => {
      const isOpen = searchBar.classList.toggle('open');
      searchBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        if (navDrawer) {
          navDrawer.classList.remove('open');
          if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        }
        if (searchInput) searchInput.focus();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (navDrawer && navDrawer.classList.contains('open')) {
      navDrawer.classList.remove('open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }
    if (searchBar && searchBar.classList.contains('open')) {
      searchBar.classList.remove('open');
      if (searchBtn) searchBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ── Password Visibility Toggles ────────────────────── */
function initPasswordToggles() {
  document.querySelectorAll('.pw-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      if (!input) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    });
  });
}

/* ── 1. Login Page (Vertical Prototype: Empty -> Filled -> Error -> Success) ── */
function initLoginPage() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const rememberCheck = document.getElementById('rememberMe');
  const formView = document.getElementById('loginFormView');
  const errorView = document.getElementById('loginErrorView');
  const errorMsg = document.getElementById('loginErrorMsg');
  const successView = document.getElementById('loginSuccessView');
  const successUser = document.getElementById('loginSuccessUser');
  const retryBtn = document.getElementById('retryLoginBtn');
  const demoFillBtn = document.getElementById('demoFillBtn');

  /* Restore remembered email if saved */
  try {
    const remembered = localStorage.getItem(REMEMBER_KEY);
    if (remembered && emailInput) {
      emailInput.value = remembered;
      if (rememberCheck) rememberCheck.checked = true;
    }
  } catch {
    /* ignore */
  }

  function showView(viewName) {
    formView.hidden = viewName !== 'form';
    errorView.hidden = viewName !== 'error';
    successView.hidden = viewName !== 'success';
  }

  if (demoFillBtn) {
    demoFillBtn.addEventListener('click', () => {
      emailInput.value = 'ali@halide.com';
      passwordInput.value = 'password123';
      emailInput.classList.remove('input-invalid');
      passwordInput.classList.remove('input-invalid');
      showView('form');
    });
  }

  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      showView('form');
      passwordInput.focus();
      passwordInput.select();
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    emailInput.classList.remove('input-invalid');
    passwordInput.classList.remove('input-invalid');

    if (!email || !password) {
      if (!email) emailInput.classList.add('input-invalid');
      if (!password) passwordInput.classList.add('input-invalid');
      errorMsg.textContent = 'Please enter both your email and password to sign in.';
      showView('error');
      return;
    }

    const users = getUsers();
    const matched = users.find(
      (u) => u.email.toLowerCase() === email && u.password === password
    );

    if (!matched) {
      emailInput.classList.add('input-invalid');
      passwordInput.classList.add('input-invalid');
      errorMsg.textContent = 'The email or password you entered does not match our records.';
      showView('error');
      return;
    }

    setCurrentUser(matched, Boolean(rememberCheck && rememberCheck.checked));
    if (successUser) {
      successUser.textContent = `Signed in as ${matched.name} (${matched.email})`;
    }
    showView('success');
  });
}

/* ── 2. Register Page ───────────────────────────────── */
function initRegisterPage() {
  const form = document.getElementById('registerForm');
  if (!form) return;

  const nameInput = document.getElementById('regName');
  const emailInput = document.getElementById('regEmail');
  const passwordInput = document.getElementById('regPassword');
  const confirmInput = document.getElementById('regConfirmPassword');
  const alertBox = document.getElementById('registerAlert');
  const alertText = document.getElementById('registerAlertText');
  const formView = document.getElementById('registerFormView');
  const successView = document.getElementById('registerSuccessView');
  const successUser = document.getElementById('registerSuccessUser');

  function showError(message, invalidField) {
    if (alertText) alertText.textContent = message;
    if (alertBox) alertBox.hidden = false;
    [nameInput, emailInput, passwordInput, confirmInput].forEach((el) => {
      if (el) el.classList.remove('input-invalid');
    });
    if (invalidField) {
      invalidField.classList.add('input-invalid');
      invalidField.focus();
    }
  }

  function clearError() {
    if (alertBox) alertBox.hidden = true;
    [nameInput, emailInput, passwordInput, confirmInput].forEach((el) => {
      if (el) el.classList.remove('input-invalid');
    });
  }

  [nameInput, emailInput, passwordInput, confirmInput].forEach((el) => {
    if (el) el.addEventListener('input', clearError);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearError();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;

    if (!name) {
      showError('Please enter your full name.', nameInput);
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('Please enter a valid email address.', emailInput);
      return;
    }

    if (password.length < 6) {
      showError('Password must be at least 6 characters long.', passwordInput);
      return;
    }

    if (password !== confirmPassword) {
      showError('Passwords do not match. Please re-enter.', confirmInput);
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      showError('An account with this email already exists.', emailInput);
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser, true);

    if (successUser) {
      successUser.textContent = `Welcome, ${newUser.name}! Your account (${newUser.email}) is ready.`;
    }
    formView.hidden = true;
    successView.hidden = false;
  });
}

/* ── 3. My Bookings Page ────────────────────────────── */
function loadAllBookings() {
  const bookings = [...DEFAULT_BOOKINGS];
  const currentUser = getCurrentUser();

  /* Merge any booking created during the i263128 checkout flow */
  try {
    const sRef = sessionStorage.getItem('bookingRef');
    const sSeats = JSON.parse(sessionStorage.getItem('selectedSeats') || 'null');
    if (sRef && Array.isArray(sSeats) && sSeats.length && !bookings.some((b) => b.ref === sRef)) {
      bookings.unshift({
        ref: sRef,
        movieTitle: 'Interstellar',
        rating: 'PG',
        duration: '169 min',
        cinema: 'Cinema Cineplex',
        screen: 'Screen 4',
        date: 'Sat, 30 Nov 2026',
        shortDate: '30 Nov',
        daySub: 'Saturday, 2026',
        time: '7:30 PM',
        seats: sSeats,
        bookedFor: sessionStorage.getItem('userName') || (currentUser ? currentUser.name : 'Ali Hassan'),
        total: Number(sessionStorage.getItem('totalPrice') || '1250'),
        status: 'upcoming',
        poster: createPosterSvgDataUri('INTERSTELLAR', 'SCI-FI · 2014', '#111111', '#ffcc00')
      });
    }
  } catch {
    /* ignore */
  }

  /* Merge any bookings saved in localStorage */
  try {
    const stored = JSON.parse(localStorage.getItem(BOOKINGS_STORAGE_KEY) || '[]');
    if (Array.isArray(stored)) {
      stored.forEach((b) => {
        if (b && b.ref && !bookings.some((existing) => existing.ref === b.ref)) {
          bookings.unshift({
            ref: b.ref,
            movieTitle: b.movieTitle || 'Halide Screening',
            rating: b.rating || 'PG',
            duration: b.duration || '120 min',
            cinema: b.cinema || 'Cinema Cineplex',
            screen: b.screen || 'Screen 1',
            date: b.date || 'Upcoming Show',
            shortDate: b.shortDate || 'Upcoming',
            daySub: b.daySub || '2026',
            time: b.time || '7:00 PM',
            seats: Array.isArray(b.seats) ? b.seats : ['A1'],
            bookedFor: b.bookedFor || (currentUser ? currentUser.name : 'Guest'),
            total: Number(b.total || 1000),
            status: b.status || 'upcoming',
            poster: b.poster || createPosterSvgDataUri('HALIDE', 'CINEMA PASS', '#111111', '#ffcc00')
          });
        }
      });
    }
  } catch {
    /* ignore */
  }

  return bookings;
}

function generateTicketBarcode(container) {
  if (!container) return;
  container.innerHTML = '';
  const pattern = [
    3,1,2,1,4,1,2,3,1,2,1,4,2,1,3,1,2,4,1,2,
    3,1,4,2,1,3,2,1,4,1,3,2,1,4,2,1,3,1,2,4,
    1,2,3,1,4,2,1,3,1,2,1,4,3,1,2,1,3,4,1,2
  ];
  const UNIT = 3;
  pattern.forEach((units, i) => {
    const bar = document.createElement('div');
    bar.style.width = `${units * UNIT}px`;
    bar.style.height = '44px';
    bar.style.flexShrink = '0';
    bar.style.borderRadius = '1px';
    bar.style.background = i % 2 === 0 ? '#111111' : 'transparent';
    container.appendChild(bar);
  });
}

function initMyBookingsPage() {
  const listEl = document.getElementById('bookingsList');
  if (!listEl) return;

  const countEl = document.getElementById('bookingsSubtitle');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const modalBackdrop = document.getElementById('ticketModalBackdrop');
  const closeModalBtn = document.getElementById('closeTicketModal');
  const printModalBtn = document.getElementById('printTicketModal');

  const allBookings = loadAllBookings();
  let activeFilter = 'all';

  const currentUser = getCurrentUser();
  if (countEl) {
    const userPrefix = currentUser ? `Signed in as ${currentUser.name} · ` : '';
    countEl.textContent = `${userPrefix}${allBookings.length} booking${allBookings.length === 1 ? '' : 's'} found`;
  }

  function openTicketModal(booking) {
    if (!modalBackdrop) return;
    document.getElementById('mMovieTitle').textContent = booking.movieTitle;
    document.getElementById('mRating').textContent = booking.rating;
    document.getElementById('mCinema').textContent = booking.cinema;
    document.getElementById('mScreen').textContent = booking.screen;
    document.getElementById('mBookedFor').textContent = booking.bookedFor;
    document.getElementById('mShortDate').textContent = booking.shortDate;
    document.getElementById('mDaySub').textContent = booking.daySub;
    document.getElementById('mTime').textContent = booking.time;
    document.getElementById('mDuration').textContent = booking.duration;
    document.getElementById('mTotal').textContent = `Rs. ${Number(booking.total).toLocaleString()}`;
    document.getElementById('mRefCaption').textContent = `${booking.ref} · Present at cinema entrance`;

    const seatsWrap = document.getElementById('mSeats');
    seatsWrap.innerHTML = booking.seats
      .map((s) => `<span class="seat-pill">${escapeHtml(s)}</span>`)
      .join('');

    generateTicketBarcode(document.getElementById('mBarcode'));
    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeTicketModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeTicketModal);
  if (printModalBtn) printModalBtn.addEventListener('click', () => window.print());
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeTicketModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('open')) {
      closeTicketModal();
    }
  });

  function renderBookings() {
    const filtered = activeFilter === 'all'
      ? allBookings
      : allBookings.filter((b) => b.status === activeFilter);

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="bookings-empty">
          <h2>No ${activeFilter === 'all' ? '' : activeFilter + ' '}bookings found</h2>
          <p>Browse showtimes and reserve your seats at Halide Cinema.</p>
          <a href="movies.html" class="btn-primary">Browse Movies</a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = '';
    filtered.forEach((booking) => {
      const card = document.createElement('article');
      card.className = 'booking-card';

      const statusLabel = booking.status === 'upcoming' ? 'Upcoming' : 'Completed';
      const seatPills = booking.seats
        .map((s) => `<span class="seat-tag">${escapeHtml(s)}</span>`)
        .join('');

      card.innerHTML = `
        <div class="booking-poster">
          <img src="${escapeHtml(booking.poster)}" alt="${escapeHtml(booking.movieTitle)} poster" />
        </div>
        <div class="booking-info">
          <div class="booking-meta-top">
            <span class="booking-status ${booking.status}">${statusLabel}</span>
            <span class="booking-ref-text">${escapeHtml(booking.ref)}</span>
          </div>
          <h2 class="booking-movie-title">${escapeHtml(booking.movieTitle)}</h2>
          <div class="booking-details-grid">
            <span class="booking-detail-item">Showtime: <strong>${escapeHtml(booking.time)}</strong></span>
            <span class="booking-detail-item">Date: <strong>${escapeHtml(booking.date)}</strong></span>
            <span class="booking-detail-item">${escapeHtml(booking.cinema)} · ${escapeHtml(booking.screen)}</span>
          </div>
          <div class="booking-bottom-row">
            <div class="booking-seats-group">
              <span class="booking-seats-label">Seats:</span>
              ${seatPills}
            </div>
            <button type="button" class="btn-primary btn-view-details">View Details</button>
          </div>
        </div>
      `;

      const viewBtn = card.querySelector('.btn-view-details');
      viewBtn.addEventListener('click', () => openTicketModal(booking));
      listEl.appendChild(card);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.getAttribute('data-filter') || 'all';
      renderBookings();
    });
  });

  renderBookings();
}

/* ── Boot ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initSharedHeader();
  initPasswordToggles();
  initLoginPage();
  initRegisterPage();
  initMyBookingsPage();
});
