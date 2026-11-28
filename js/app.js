/**
 * ARTHAFLOW - CORE APPLICATION LOGIC
 * State management, local storage, CRUD, Date/Month/Year filters & analytics
 */

// SVG Icon Helper
const ICONS = {
  utensils: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2"/><path d="M12 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  car: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C2.1 11.1 2 11.5 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`,
  home: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  'shopping-cart': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  film: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>`,
  'heart-pulse': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>`,
  'book-open': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  'shopping-bag': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  'more-horizontal': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`,
  briefcase: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  award: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  laptop: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>`,
  'trending-up': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
  'trending-down': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>`,
  gift: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>`,
  'plus-circle': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>`,
  'credit-card': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
  smartphone: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
  banknote: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>`,
  edit: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  trash: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`
};

class ArthaFlowApp {
  constructor() {
    this.storageKey = 'arthaflow_transactions_v1';
    this.usersDbKey = 'arthaflow_users_db_v1';
    this.sessionKey = 'arthaflow_auth_session_v1';
    this.themeKey = 'arthaflow_theme';
    this.cloudConfigKey = 'arthaflow_cloud_config_v1';
    this.currentUser = null;
    this.users = [];
    this.authMode = 'login'; // 'login' or 'register'
    this.transactions = [];
    this.categories = DEFAULT_CATEGORIES;
    this.editingTxId = null;
    this.isBalanceHidden = false;

    // Cloud Real-Time Sync State
    this.cloudDb = null;
    this.isCloudConnected = false;
    this.cloudTxRef = null;
    this.cloudUsersRef = null;

    // Filter State
    this.filters = {
      preset: 'this_month', // 'all', 'today', 'this_month', 'last_month', 'this_year', 'custom'
      year: 'all',          // 'all' or specific year like '2026'
      month: 'all',         // 'all' or '1'..'12'
      startDate: '',
      endDate: '',
      type: 'all',          // 'all', 'income', 'expense'
      category: 'all',
      search: '',
      sortBy: 'date_desc'   // 'date_desc', 'date_asc', 'amount_desc', 'amount_asc'
    };

    this.init();
  }

  init() {
    this.loadTheme();
    this.initUsersDB();
    this.initCurrentDates();
    this.initCloudSync();
    this.bindEvents();
    this.bindAuthEvents();
    this.bindCloudEvents();
    this.populateYearOptions();
    this.populateCategorySelectOptions();
    
    // Check session or prompt auth
    const hasSession = this.checkAuthSession();
    if (hasSession) {
      this.render();
    }
  }

  // -------------------------------------------------------------
  // Theme Management
  // -------------------------------------------------------------
  loadTheme() {
    const savedTheme = localStorage.getItem(this.themeKey) || 'dark';
    this.setTheme(savedTheme);
  }

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(this.themeKey, theme);
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
      themeIcon.innerHTML = theme === 'dark' 
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    }
    if (window.chartEngine) {
      setTimeout(() => this.updateCharts(), 50);
    }
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    this.setTheme(current === 'dark' ? 'light' : 'dark');
  }

  // -------------------------------------------------------------
  // Data Persistence (User-Scoped Isolation)
  // -------------------------------------------------------------
  getUserTxKey() {
    if (this.currentUser && this.currentUser.id) {
      return `arthaflow_tx_user_${this.currentUser.id}`;
    }
    return this.storageKey;
  }

  loadTransactions() {
    if (!this.currentUser) {
      this.transactions = [];
      return;
    }
    const key = this.getUserTxKey();
    const raw = localStorage.getItem(key);
    if (raw) {
      try {
        this.transactions = JSON.parse(raw);
      } catch (e) {
        console.error('Error parsing stored transactions:', e);
        this.transactions = [];
      }
    } else {
      // Primary default user gets legacy data or initial sample transactions
      if (this.currentUser.username === 'ferdiansyah' || this.currentUser.id === 'usr_ferdiansyah') {
        const legacyRaw = localStorage.getItem(this.storageKey);
        if (legacyRaw) {
          try {
            this.transactions = JSON.parse(legacyRaw);
          } catch (e) {
            this.transactions = [...INITIAL_SAMPLE_TRANSACTIONS];
          }
        } else {
          this.transactions = [...INITIAL_SAMPLE_TRANSACTIONS];
        }
      } else {
        this.transactions = [];
      }
      this.saveTransactions();
    }
  }

  saveTransactions() {
    if (!this.currentUser) return;
    const key = this.getUserTxKey();
    localStorage.setItem(key, JSON.stringify(this.transactions));
    if (this.currentUser.username === 'ferdiansyah' || this.currentUser.id === 'usr_ferdiansyah') {
      localStorage.setItem(this.storageKey, JSON.stringify(this.transactions));
    }
    // Sinkronisasi otomatis ke cloud jika database cloud aktif
    this.pushTransactionsToCloud();
  }

  // -------------------------------------------------------------
  // User Authentication & Account Management
  // -------------------------------------------------------------
  initUsersDB() {
    let users = [];
    const raw = localStorage.getItem(this.usersDbKey);
    if (raw) {
      try {
        users = JSON.parse(raw);
      } catch (e) {
        users = [];
      }
    }

    if (!Array.isArray(users) || users.length === 0) {
      // Seed default user Muhammad Ferdiansyah jika belum ada
      users = [
        {
          id: 'usr_ferdiansyah',
          username: 'ferdiansyah',
          fullName: 'Muhammad Ferdiansyah',
          pin: '1234',
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(this.usersDbKey, JSON.stringify(users));

      // Migrasi data transaksi global ke user ini agar data tidak hilang
      const legacyRaw = localStorage.getItem(this.storageKey);
      const userTxKey = 'arthaflow_tx_user_usr_ferdiansyah';
      if (legacyRaw && !localStorage.getItem(userTxKey)) {
        localStorage.setItem(userTxKey, legacyRaw);
      }
    }

    this.users = users;
  }

  checkAuthSession() {
    const sessionRaw = localStorage.getItem(this.sessionKey);
    if (sessionRaw) {
      try {
        const session = JSON.parse(sessionRaw);
        const user = this.users.find(u => u.id === session.userId);
        if (user) {
          this.loginSuccess(user, false);
          return true;
        }
      } catch (e) {
        console.error('Session check error:', e);
      }
    }

    // Belum login -> kunci dashboard & tampilkan modal autentikasi
    this.currentUser = null;
    this.updateUserUI(null);
    this.showAuthModal('login');
    return false;
  }

  login(username, pin) {
    const uname = (username || '').trim().toLowerCase();
    const upin = (pin || '').trim();

    if (!uname) {
      this.showAuthError('Silakan masukkan nama pengguna atau username Anda.');
      return false;
    }

    const user = this.users.find(u => 
      u.username.toLowerCase() === uname || 
      u.fullName.toLowerCase() === uname
    );

    if (!user) {
      this.showAuthError(`Akun "${username}" tidak ditemukan. Silakan periksa kembali atau daftar baru.`);
      return false;
    }

    if (user.pin && user.pin !== upin) {
      this.showAuthError('PIN / Password yang Anda masukkan tidak cocok!');
      return false;
    }

    this.hideAuthError();
    this.loginSuccess(user, true);
    return true;
  }

  register(fullName, username, pin, loadSample = false) {
    const fname = (fullName || '').trim();
    const uname = (username || '').trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    const upin = (pin || '').trim();

    if (fname.length < 2) {
      this.showAuthError('Nama lengkap minimal 2 karakter.');
      return false;
    }

    if (uname.length < 3) {
      this.showAuthError('Username minimal 3 karakter (huruf, angka, atau garis bawah).');
      return false;
    }

    if (upin.length < 4) {
      this.showAuthError('PIN / Password minimal 4 karakter.');
      return false;
    }

    const exists = this.users.some(u => u.username.toLowerCase() === uname);
    if (exists) {
      this.showAuthError(`Username "@${uname}" sudah digunakan. Silakan pilih username lain.`);
      return false;
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      username: uname,
      fullName: fname,
      pin: upin,
      createdAt: new Date().toISOString()
    };

    this.users.push(newUser);
    localStorage.setItem(this.usersDbKey, JSON.stringify(this.users));

    // Sinkronkan akun baru ke Cloud
    this.pushUserToCloud(newUser);

    // Siapkan penyimpanan data transaksi terisolasi untuk user baru ini
    const userTxKey = `arthaflow_tx_user_${newUser.id}`;
    if (loadSample && typeof INITIAL_SAMPLE_TRANSACTIONS !== 'undefined') {
      localStorage.setItem(userTxKey, JSON.stringify([...INITIAL_SAMPLE_TRANSACTIONS]));
    } else {
      localStorage.setItem(userTxKey, JSON.stringify([]));
    }

    this.hideAuthError();
    this.loginSuccess(newUser, true);
    return true;
  }

  loginSuccess(user, notify = true) {
    this.currentUser = user;
    localStorage.setItem(this.sessionKey, JSON.stringify({
      userId: user.id,
      loggedInAt: new Date().toISOString()
    }));

    // Reset input fields login agar tidak tersisa di DOM
    const loginUsername = document.getElementById('login-username');
    const loginPin = document.getElementById('login-pin');
    if (loginUsername) loginUsername.value = '';
    if (loginPin) loginPin.value = '';

    this.updateUserUI(user);
    this.loadTransactions();
    this.hideAuthModal();
    this.populateYearOptions();
    this.render();

    // Pasang pendengar real-time cloud untuk transaksi akun ini
    if (this.cloudDb) {
      this.attachUserTxListener(user.id);
      this.syncUserTxWithCloud(user.id);
    }

    if (notify) {
      this.showToast(`Selamat datang, ${user.fullName}! Data keuangan Anda siap digunakan.`);
    }
  }

  logout() {
    if (this.cloudTxRef) {
      this.cloudTxRef.off();
      this.cloudTxRef = null;
    }

    localStorage.removeItem(this.sessionKey);
    this.currentUser = null;
    this.transactions = [];

    // Pastikan form login bersih tanpa riwayat
    const loginUsername = document.getElementById('login-username');
    const loginPin = document.getElementById('login-pin');
    if (loginUsername) loginUsername.value = '';
    if (loginPin) loginPin.value = '';

    this.closeUserDropdown();
    this.updateUserUI(null);
    this.render();
    this.showAuthModal('login');
    this.showToast('Akun telah dikunci. Silakan masuk untuk mengakses data.');
  }

  updateUserUI(user) {
    const cardHolder = document.getElementById('card-holder-name');
    const userDisplayName = document.getElementById('user-display-name');
    const userInitials = document.getElementById('user-avatar-initials');
    const dropdownFullName = document.getElementById('dropdown-user-fullname');
    const dropdownUsername = document.getElementById('dropdown-user-username');

    if (user) {
      if (cardHolder) cardHolder.textContent = user.fullName.toUpperCase();
      if (userDisplayName) userDisplayName.textContent = this.getShortName(user.fullName);
      if (userInitials) userInitials.textContent = this.getInitials(user.fullName);
      if (dropdownFullName) dropdownFullName.textContent = user.fullName;
      if (dropdownUsername) dropdownUsername.textContent = `@${user.username}`;
    } else {
      if (cardHolder) cardHolder.textContent = 'TERKUNCI';
      if (userDisplayName) userDisplayName.textContent = 'Masuk';
      if (userInitials) userInitials.textContent = 'AF';
      if (dropdownFullName) dropdownFullName.textContent = 'Belum Masuk';
      if (dropdownUsername) dropdownUsername.textContent = '@tamu';
    }
  }

  getInitials(name) {
    if (!name) return 'AF';
    const words = name.trim().split(/\s+/);
    if (words.length === 1) return words[0].substring(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }

  getShortName(fullName) {
    if (!fullName) return 'Pengguna';
    const parts = fullName.trim().split(/\s+/);
    return parts.slice(0, 2).join(' ');
  }

  showAuthModal(mode = 'login') {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    modal.classList.add('active');
    this.switchAuthMode(mode);

    // Reset login & register fields agar riwayat login tidak tertinggal
    const loginUsername = document.getElementById('login-username');
    const loginPin = document.getElementById('login-pin');
    if (loginUsername) loginUsername.value = '';
    if (loginPin) loginPin.value = '';

    const regFullname = document.getElementById('reg-fullname');
    const regUsername = document.getElementById('reg-username');
    const regPin = document.getElementById('reg-pin');
    if (regFullname) regFullname.value = '';
    if (regUsername) regUsername.value = '';
    if (regPin) regPin.value = '';

    const closeBtn = document.getElementById('btn-close-auth');
    if (closeBtn) {
      if (this.currentUser) {
        closeBtn.classList.remove('hidden');
      } else {
        closeBtn.classList.add('hidden');
      }
    }
  }

  hideAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('active');
    this.hideAuthError();
  }

  switchAuthMode(mode) {
    this.authMode = mode;
    const tabLogin = document.getElementById('tab-auth-login');
    const tabRegister = document.getElementById('tab-auth-register');
    const formLogin = document.getElementById('form-auth-login');
    const formRegister = document.getElementById('form-auth-register');
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');

    this.hideAuthError();

    // Reset input fields saat ganti tab mode login/register
    const loginUsername = document.getElementById('login-username');
    const loginPin = document.getElementById('login-pin');
    if (loginUsername) loginUsername.value = '';
    if (loginPin) loginPin.value = '';

    const regFullname = document.getElementById('reg-fullname');
    const regUsername = document.getElementById('reg-username');
    const regPin = document.getElementById('reg-pin');
    if (regFullname) regFullname.value = '';
    if (regUsername) regUsername.value = '';
    if (regPin) regPin.value = '';

    if (mode === 'login') {
      tabLogin?.classList.add('bg-indigo-600', 'text-white', 'shadow-md');
      tabLogin?.classList.remove('text-slate-400');
      tabRegister?.classList.remove('bg-indigo-600', 'text-white', 'shadow-md');
      tabRegister?.classList.add('text-slate-400');
      formLogin?.classList.remove('hidden');
      formRegister?.classList.add('hidden');
      if (title) title.textContent = 'Portal Akses Keuangan';
      if (subtitle) subtitle.textContent = 'Masuk ke akun Anda untuk membuka dashboard, catatan transaksi, dan kartu Titanium pribadi.';
      setTimeout(() => document.getElementById('login-username')?.focus(), 100);
    } else {
      tabRegister?.classList.add('bg-indigo-600', 'text-white', 'shadow-md');
      tabRegister?.classList.remove('text-slate-400');
      tabLogin?.classList.remove('bg-indigo-600', 'text-white', 'shadow-md');
      tabLogin?.classList.add('text-slate-400');
      formRegister?.classList.remove('hidden');
      formLogin?.classList.add('hidden');
      if (title) title.textContent = 'Daftar Akun Baru';
      if (subtitle) subtitle.textContent = 'Buat profil baru untuk memiliki kartu ArthaFlow Titanium dan buku keuangan pribadi yang terpisah.';
      setTimeout(() => document.getElementById('reg-fullname')?.focus(), 100);
    }
  }

  renderQuickUsersList() {
    // Riwayat akun cepat telah dihilangkan sesuai permintaan privasi pengguna
    const section = document.getElementById('auth-quick-accounts-section');
    if (section) section.classList.add('hidden');
  }

  showAuthError(message) {
    const banner = document.getElementById('auth-error-msg');
    const text = document.getElementById('auth-error-text');
    if (banner && text) {
      text.textContent = message;
      banner.classList.remove('hidden');
    }
  }

  hideAuthError() {
    const banner = document.getElementById('auth-error-msg');
    if (banner) banner.classList.add('hidden');
  }

  toggleUserDropdown() {
    const menu = document.getElementById('user-dropdown-menu');
    if (menu) menu.classList.toggle('hidden');
  }

  closeUserDropdown() {
    const menu = document.getElementById('user-dropdown-menu');
    if (menu) menu.classList.add('hidden');
  }

  bindAuthEvents() {
    // User profile button & dropdown
    document.getElementById('btn-user-profile')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleUserDropdown();
    });

    document.getElementById('btn-logout-user')?.addEventListener('click', () => {
      this.logout();
    });

    document.getElementById('btn-switch-user')?.addEventListener('click', () => {
      this.closeUserDropdown();
      this.showAuthModal('login');
    });

    document.getElementById('btn-close-auth')?.addEventListener('click', () => {
      if (this.currentUser) {
        this.hideAuthModal();
      }
    });

    // Close dropdown on click outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#btn-user-profile') && !e.target.closest('#user-dropdown-menu')) {
        this.closeUserDropdown();
      }
    });

    // Auth Switcher Tabs
    document.getElementById('tab-auth-login')?.addEventListener('click', () => this.switchAuthMode('login'));
    document.getElementById('tab-auth-register')?.addEventListener('click', () => this.switchAuthMode('register'));
    document.getElementById('btn-goto-register')?.addEventListener('click', () => this.switchAuthMode('register'));
    document.getElementById('btn-goto-login')?.addEventListener('click', () => this.switchAuthMode('login'));

    // Toggle Login PIN visibility
    document.getElementById('btn-toggle-login-pin')?.addEventListener('click', () => {
      const pinInput = document.getElementById('login-pin');
      const icon = document.getElementById('login-pin-icon');
      if (!pinInput) return;
      const isPassword = pinInput.type === 'password';
      pinInput.type = isPassword ? 'text' : 'password';
      if (icon) {
        icon.innerHTML = isPassword
          ? `<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>`
          : `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`;
      }
    });

    // Submit Login
    document.getElementById('form-auth-login')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('login-username')?.value;
      const pin = document.getElementById('login-pin')?.value;
      this.login(username, pin);
    });

    // Submit Register
    document.getElementById('form-auth-register')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('reg-fullname')?.value;
      const username = document.getElementById('reg-username')?.value;
      const pin = document.getElementById('reg-pin')?.value;
      this.register(fullName, username, pin, false);
    });
  }

  // -------------------------------------------------------------
  // CLOUD REAL-TIME SYNCHRONIZATION ENGINE (FIREBASE RTDB)
  // -------------------------------------------------------------
  initCloudSync() {
    // 1. Cek parameter URL untuk Auto-Connect dari HP (QR Code atau Link Bagikan)
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const syncConfigParam = urlParams.get('sync_config');
      if (syncConfigParam) {
        const decoded = JSON.parse(decodeURIComponent(syncConfigParam));
        if (decoded && (decoded.databaseURL || decoded.apiKey)) {
          localStorage.setItem(this.cloudConfigKey, JSON.stringify(decoded));
          window.history.replaceState({}, document.title, window.location.pathname);
          this.showToast('Konfigurasi Cloud Sync terpasang otomatis dari tautan! 🚀', 'success');
        }
      }
    } catch (e) {
      console.warn('Gagal membaca parameter sync_config:', e);
    }

    // 2. Muat konfigurasi yang tersimpan di localStorage
    const savedConfigRaw = localStorage.getItem(this.cloudConfigKey);
    if (savedConfigRaw) {
      try {
        const config = JSON.parse(savedConfigRaw);
        this.connectCloud(config, false);
      } catch (e) {
        console.error('Format konfigurasi cloud tersimpan rusak:', e);
        this.updateCloudStatusUI('disconnected');
      }
    } else {
      this.updateCloudStatusUI('disconnected');
    }
  }

  connectCloud(config, showToastOnSuccess = true) {
    if (typeof firebase === 'undefined') {
      console.warn('Firebase SDK belum termuat di browser.');
      this.updateCloudStatusUI('disconnected');
      return false;
    }

    this.updateCloudStatusUI('connecting');

    try {
      let appConfig = typeof config === 'string' ? { databaseURL: config.trim() } : config;
      if (!appConfig.databaseURL) {
        throw new Error('Database URL Firebase tidak ditemukan.');
      }

      appConfig.databaseURL = appConfig.databaseURL.replace(/\/+$/, '');

      if (!appConfig.projectId) {
        const match = appConfig.databaseURL.match(/https?:\/\/([a-zA-Z0-9-]+)(?:-default-rtdb)?\.firebaseio\.com/);
        appConfig.projectId = match ? match[1] : 'arthaflow-cloud';
      }

      if (firebase.apps && firebase.apps.length > 0) {
        Promise.all(firebase.apps.map(app => app.delete())).then(() => {
          this.finishFirebaseInit(appConfig, showToastOnSuccess);
        });
      } else {
        this.finishFirebaseInit(appConfig, showToastOnSuccess);
      }
      return true;
    } catch (err) {
      console.error('Gagal menghubungkan ke Firebase:', err);
      this.updateCloudStatusUI('disconnected');
      this.showToast(`Koneksi cloud gagal: ${err.message}`, 'error');
      return false;
    }
  }

  finishFirebaseInit(appConfig, showToastOnSuccess) {
    try {
      firebase.initializeApp(appConfig);
      this.cloudDb = firebase.database();
      localStorage.setItem(this.cloudConfigKey, JSON.stringify(appConfig));

      // Pantau status koneksi real-time via .info/connected
      const connectedRef = this.cloudDb.ref('.info/connected');
      connectedRef.on('value', (snap) => {
        if (snap.val() === true) {
          this.isCloudConnected = true;
          this.updateCloudStatusUI('connected');
          this.setupCloudListeners();

          // Sinkronisasi data awal saat terhubung
          if (this.currentUser) {
            this.syncUserTxWithCloud(this.currentUser.id);
          }
          this.syncUsersWithCloud();

          if (showToastOnSuccess) {
            this.showToast('Berhasil terhubung ke Cloud Database! Sinkronisasi otomatis aktif 🟢', 'success');
          }
        } else {
          this.isCloudConnected = false;
          this.updateCloudStatusUI('connecting');
        }
      });
    } catch (e) {
      console.error('Error finishFirebaseInit:', e);
      this.updateCloudStatusUI('disconnected');
    }
  }

  disconnectCloud() {
    if (confirm('Putuskan koneksi Cloud? Aplikasi akan kembali ke mode penyimpanan lokal di browser ini saja.')) {
      if (this.cloudTxRef) this.cloudTxRef.off();
      if (this.cloudUsersRef) this.cloudUsersRef.off();
      if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0) {
        firebase.app().delete();
      }
      this.cloudDb = null;
      this.isCloudConnected = false;
      localStorage.removeItem(this.cloudConfigKey);
      this.updateCloudStatusUI('disconnected');
      this.showToast('Koneksi Cloud diputuskan. Berjalan dalam mode lokal.', 'warning');
      this.hideCloudModal();
    }
  }

  setupCloudListeners() {
    if (!this.cloudDb) return;

    // 1. Sinkronisasi Akun Pengguna (User DB)
    if (this.cloudUsersRef) this.cloudUsersRef.off();
    this.cloudUsersRef = this.cloudDb.ref('arthaflow_users');
    this.cloudUsersRef.on('value', (snapshot) => {
      const remoteUsers = snapshot.val();
      if (remoteUsers && typeof remoteUsers === 'object') {
        const remoteList = Object.values(remoteUsers);
        let updated = false;
        remoteList.forEach(ru => {
          const idx = this.users.findIndex(u => u.id === ru.id || u.username === ru.username);
          if (idx === -1) {
            this.users.push(ru);
            updated = true;
          } else if (JSON.stringify(this.users[idx]) !== JSON.stringify(ru)) {
            this.users[idx] = { ...this.users[idx], ...ru };
            updated = true;
          }
        });
        if (updated) {
          localStorage.setItem(this.usersDbKey, JSON.stringify(this.users));
        }
      }
    });

    // 2. Pasang pendengar transaksi untuk akun yang aktif
    if (this.currentUser) {
      this.attachUserTxListener(this.currentUser.id);
    }
  }

  attachUserTxListener(userId) {
    if (!this.cloudDb || !userId) return;
    if (this.cloudTxRef) this.cloudTxRef.off();

    const txPath = `arthaflow_data/${userId}/transactions`;
    this.cloudTxRef = this.cloudDb.ref(txPath);

    this.cloudTxRef.on('value', (snapshot) => {
      const remoteTx = snapshot.val();
      if (remoteTx !== null && Array.isArray(remoteTx)) {
        const localStr = JSON.stringify(this.transactions);
        const remoteStr = JSON.stringify(remoteTx);

        // Hanya perbarui jika data berbeda dari local (mencegah loop echo)
        if (localStr !== remoteStr) {
          this.transactions = remoteTx;
          localStorage.setItem(this.getUserTxKey(), remoteStr);
          this.populateYearOptions();
          this.render();
          this.showToast('Data otomatis tersinkronisasi dari Cloud ☁️', 'info');
        }
      }
    });
  }

  syncUserTxWithCloud(userId) {
    if (!this.cloudDb || !userId) return;

    const txPath = `arthaflow_data/${userId}/transactions`;
    this.cloudDb.ref(txPath).once('value').then((snapshot) => {
      const remoteTx = snapshot.val();
      const localTx = this.transactions || [];

      if (!remoteTx || !Array.isArray(remoteTx) || remoteTx.length === 0) {
        if (localTx.length > 0) {
          this.pushTransactionsToCloud();
        }
      } else if (localTx.length === 0) {
        this.transactions = remoteTx;
        localStorage.setItem(this.getUserTxKey(), JSON.stringify(remoteTx));
        this.populateYearOptions();
        this.render();
      } else {
        // Gabungkan berdasarkan ID transaksi unik
        const idMap = new Map();
        localTx.forEach(t => idMap.set(t.id, t));
        remoteTx.forEach(t => idMap.set(t.id, t));
        const merged = Array.from(idMap.values()).sort((a, b) => new Date(b.date) - new Date(a.date));
        
        const mergedStr = JSON.stringify(merged);
        if (mergedStr !== JSON.stringify(localTx)) {
          this.transactions = merged;
          localStorage.setItem(this.getUserTxKey(), mergedStr);
          this.populateYearOptions();
          this.render();
          this.pushTransactionsToCloud();
        }
      }
    }).catch(e => {
      console.warn('Gagal membaca transaksi dari cloud:', e);
    });
  }

  syncUsersWithCloud() {
    if (!this.cloudDb) return;
    if (this.users && this.users.length > 0) {
      this.users.forEach(u => this.pushUserToCloud(u));
    }
  }

  pushTransactionsToCloud() {
    if (!this.cloudDb || !this.currentUser) return;
    const userId = this.currentUser.id;
    const txPath = `arthaflow_data/${userId}/transactions`;
    const lastUpdatePath = `arthaflow_data/${userId}/lastUpdated`;
    const now = new Date().toISOString();

    this.cloudDb.ref(txPath).set(this.transactions).catch(err => {
      console.warn('Gagal menulis transaksi ke Firebase:', err);
    });
    this.cloudDb.ref(lastUpdatePath).set(now);
  }

  pushUserToCloud(user) {
    if (!this.cloudDb || !user || !user.id) return;
    this.cloudDb.ref(`arthaflow_users/${user.id}`).set(user).catch(err => {
      console.warn('Gagal menulis user ke Firebase:', err);
    });
  }

  manualCloudSync() {
    if (!this.isCloudConnected || !this.cloudDb) {
      this.showToast('Belum terhubung ke Cloud Database.', 'warning');
      return;
    }
    const spinIcon = document.getElementById('icon-sync-spin');
    if (spinIcon) spinIcon.classList.add('animate-spin');

    if (this.currentUser) {
      this.pushTransactionsToCloud();
      this.syncUserTxWithCloud(this.currentUser.id);
    }
    this.syncUsersWithCloud();

    setTimeout(() => {
      if (spinIcon) spinIcon.classList.remove('animate-spin');
      this.showToast('Sinkronisasi cloud berhasil dijalankan! 🟢', 'success');
    }, 600);
  }

  updateCloudStatusUI(status) {
    const dot = document.getElementById('cloud-status-dot');
    const text = document.getElementById('cloud-status-text');
    const modalDot = document.getElementById('cloud-modal-status-dot');
    const modalTitle = document.getElementById('cloud-modal-status-title');
    const modalDesc = document.getElementById('cloud-modal-status-desc');
    const shareSection = document.getElementById('section-cloud-share');
    const btnDisconnect = document.getElementById('btn-disconnect-cloud');
    const btnManualSync = document.getElementById('btn-manual-sync');

    if (status === 'connected') {
      if (dot) dot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse';
      if (text) text.textContent = 'Cloud Aktif';
      if (modalDot) modalDot.className = 'w-3 h-3 rounded-full bg-emerald-400 animate-pulse';
      if (modalTitle) modalTitle.textContent = '🟢 Terhubung & Real-Time Aktif';
      if (modalDesc) modalDesc.textContent = 'Data otomatis tersinkronisasi instan antara PC & Android saat Anda input transaksi.';
      if (shareSection) shareSection.classList.remove('hidden');
      if (btnDisconnect) btnDisconnect.classList.remove('hidden');
      if (btnManualSync) btnManualSync.classList.remove('hidden');
      this.renderQrCode();
    } else if (status === 'connecting') {
      if (dot) dot.className = 'w-2 h-2 rounded-full bg-amber-400 animate-ping';
      if (text) text.textContent = 'Menyambungkan...';
      if (modalDot) modalDot.className = 'w-3 h-3 rounded-full bg-amber-400 animate-ping';
      if (modalTitle) modalTitle.textContent = '🟡 Sedang Menghubungkan ke Cloud...';
      if (modalDesc) modalDesc.textContent = 'Menghubungkan ke Firebase Realtime Database...';
    } else {
      if (dot) dot.className = 'w-2 h-2 rounded-full bg-slate-400';
      if (text) text.textContent = 'Setup Cloud';
      if (modalDot) modalDot.className = 'w-3 h-3 rounded-full bg-slate-400';
      if (modalTitle) modalTitle.textContent = '⚪ Mode Penyimpanan Lokal';
      if (modalDesc) modalDesc.textContent = 'Data tersimpan di browser perangkat ini saja. Hubungkan Cloud agar otomatis sinkron ke HP Android.';
      if (shareSection) shareSection.classList.add('hidden');
      if (btnDisconnect) btnDisconnect.classList.add('hidden');
      if (btnManualSync) btnManualSync.classList.add('hidden');
    }
  }

  showCloudModal() {
    const modal = document.getElementById('cloud-sync-modal');
    if (!modal) return;

    const savedConfigRaw = localStorage.getItem(this.cloudConfigKey);
    const urlInput = document.getElementById('cloud-db-url');
    if (savedConfigRaw && urlInput) {
      try {
        const config = JSON.parse(savedConfigRaw);
        if (config.databaseURL) urlInput.value = config.databaseURL;
      } catch(e) {}
    }

    this.updateCloudStatusUI(this.isCloudConnected ? 'connected' : 'disconnected');
    modal.classList.add('active');
  }

  hideCloudModal() {
    const modal = document.getElementById('cloud-sync-modal');
    if (modal) modal.classList.remove('active');
  }

  handleSaveCloudConfig(e) {
    e.preventDefault();
    const urlInput = document.getElementById('cloud-db-url');
    const fullConfigInput = document.getElementById('cloud-full-config');
    const dbUrl = urlInput ? urlInput.value.trim() : '';
    const fullConfigVal = fullConfigInput ? fullConfigInput.value.trim() : '';

    let config = null;
    if (fullConfigVal) {
      try {
        config = JSON.parse(fullConfigVal);
      } catch (err) {
        this.showToast('Format JSON konfigurasi tidak valid!', 'error');
        return;
      }
    } else if (dbUrl) {
      config = { databaseURL: dbUrl };
    }

    if (!config || !config.databaseURL) {
      this.showToast('Harap masukkan URL Firebase Realtime Database!', 'warning');
      return;
    }

    const ok = this.connectCloud(config, true);
    if (ok) {
      setTimeout(() => this.hideCloudModal(), 1200);
    }
  }

  renderQrCode() {
    const container = document.getElementById('qrcode-container');
    if (!container) return;

    const savedConfig = localStorage.getItem(this.cloudConfigKey);
    if (!savedConfig) {
      container.innerHTML = '<span class="text-xs text-slate-400">Belum ada konfigurasi cloud</span>';
      return;
    }

    const shareUrl = `${window.location.origin}${window.location.pathname}?sync_config=${encodeURIComponent(savedConfig)}`;

    container.innerHTML = '';
    if (typeof QRCode !== 'undefined') {
      try {
        new QRCode(container, {
          text: shareUrl,
          width: 130,
          height: 130,
          colorDark: "#080C14",
          colorLight: "#FFFFFF",
          correctLevel: QRCode.CorrectLevel.M
        });
      } catch(e) {
        console.warn('QR code generation error:', e);
        container.innerHTML = `<a href="${shareUrl}" target="_blank" class="text-xs text-indigo-500 font-bold underline">Buka Link HP</a>`;
      }
    } else {
      container.innerHTML = `<a href="${shareUrl}" target="_blank" class="text-xs text-indigo-500 font-bold underline">Buka Link HP</a>`;
    }

    const btnCopy = document.getElementById('btn-copy-sync-link');
    const copyText = document.getElementById('copy-sync-link-text');
    if (btnCopy) {
      btnCopy.onclick = () => {
        navigator.clipboard.writeText(shareUrl).then(() => {
          if (copyText) copyText.textContent = 'Tautan Berhasil Disalin! ✅';
          this.showToast('Tautan sinkronisasi disalin! Kirim ke HP Android Anda.');
          setTimeout(() => {
            if (copyText) copyText.textContent = 'Salin Link Cepat untuk HP';
          }, 3000);
        }).catch(() => {
          prompt('Salin tautan ini dan buka di HP Android Anda:', shareUrl);
        });
      };
    }
  }

  bindCloudEvents() {
    document.getElementById('btn-cloud-sync')?.addEventListener('click', () => this.showCloudModal());
    document.getElementById('btn-menu-cloud-sync')?.addEventListener('click', () => {
      this.closeUserDropdown();
      this.showCloudModal();
    });
    document.getElementById('btn-close-cloud-modal')?.addEventListener('click', () => this.hideCloudModal());
    document.getElementById('btn-cancel-cloud-modal')?.addEventListener('click', () => this.hideCloudModal());
    document.getElementById('cloud-sync-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'cloud-sync-modal') this.hideCloudModal();
    });
    document.getElementById('form-cloud-config')?.addEventListener('submit', (e) => this.handleSaveCloudConfig(e));
    document.getElementById('btn-disconnect-cloud')?.addEventListener('click', () => this.disconnectCloud());
    document.getElementById('btn-manual-sync')?.addEventListener('click', () => this.manualCloudSync());
  }

  // -------------------------------------------------------------
  // Date Helpers & Filter Setup
  // -------------------------------------------------------------
  initCurrentDates() {
    const now = new Date();
    const curYear = now.getFullYear();
    const curMonth = (now.getMonth() + 1).toString();
    
    // Default preset adalah bulan ini
    this.filters.year = curYear.toString();
    this.filters.month = curMonth;

    const filterYear = document.getElementById('filter-year');
    const filterMonth = document.getElementById('filter-month');
    if (filterYear) filterYear.value = curYear.toString();
    if (filterMonth) filterMonth.value = curMonth;

    // Set input form tanggal default hari ini
    const todayStr = this.formatDateISO(now);
    const dateInput = document.getElementById('tx-date');
    if (dateInput) dateInput.value = todayStr;

    // Set live date di header jika ada
    const headerDate = document.getElementById('header-live-date');
    if (headerDate) {
      const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
      headerDate.textContent = now.toLocaleDateString('id-ID', options);
    }
  }

  formatDateISO(date) {
    const y = date.getFullYear();
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const d = date.getDate().toString().padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  formatRupiah(amount, withPrefix = true) {
    const formatted = new Intl.NumberFormat('id-ID', {
      maximumFractionDigits: 0
    }).format(Math.abs(amount));
    if (!withPrefix) return formatted;
    return (amount < 0 ? '- Rp ' : 'Rp ') + formatted;
  }

  populateYearOptions() {
    const yearSelect = document.getElementById('filter-year');
    if (!yearSelect) return;

    // Kumpulkan tahun yang ada dari transaksi
    const yearsSet = new Set();
    const nowYear = new Date().getFullYear();
    yearsSet.add(nowYear);
    yearsSet.add(nowYear - 1);
    this.transactions.forEach(t => {
      if (t.date) {
        const y = t.date.substring(0, 4);
        if (y) yearsSet.add(parseInt(y));
      }
    });

    const sortedYears = Array.from(yearsSet).sort((a, b) => b - a);
    let optionsHtml = '<option value="all">Semua Tahun</option>';
    sortedYears.forEach(y => {
      optionsHtml += `<option value="${y}" ${this.filters.year === y.toString() ? 'selected' : ''}>${y}</option>`;
    });

    yearSelect.innerHTML = optionsHtml;
  }

  populateCategorySelectOptions(selectedType = 'expense') {
    const select = document.getElementById('tx-category');
    const catGrid = document.getElementById('modal-cat-grid');
    const cats = this.categories[selectedType] || [];

    if (select) {
      select.innerHTML = cats.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    }

    if (catGrid) {
      catGrid.innerHTML = cats.map((c, idx) => `
        <div class="cat-picker-item ${idx === 0 ? 'selected' : ''}" data-cat-id="${c.id}">
          <div class="w-7 h-7 rounded-lg flex items-center justify-center text-xs mb-1" style="background-color: ${c.bg}; color: ${c.color}">
            ${ICONS[c.icon] || ICONS['more-horizontal']}
          </div>
          <span class="text-[10px] font-semibold text-center text-slate-300 truncate w-full px-0.5">${c.name}</span>
        </div>
      `).join('');

      catGrid.querySelectorAll('.cat-picker-item').forEach(item => {
        item.addEventListener('click', () => {
          const catId = item.getAttribute('data-cat-id');
          if (select) select.value = catId;
          this.highlightSelectedCatGrid(catId);
        });
      });
    }

    // Filter kategori di toolbar
    const filterCat = document.getElementById('filter-category');
    if (filterCat) {
      let filterOpts = '<option value="all">Semua Kategori</option>';
      const allCats = [...this.categories.expense, ...this.categories.income];
      filterOpts += allCats.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
      filterCat.innerHTML = filterOpts;
    }
  }

  highlightSelectedCatGrid(catId) {
    const catGrid = document.getElementById('modal-cat-grid');
    if (!catGrid) return;
    catGrid.querySelectorAll('.cat-picker-item').forEach(item => {
      if (item.getAttribute('data-cat-id') === catId) {
        item.classList.add('selected');
      } else {
        item.classList.remove('selected');
      }
    });
  }

  getCategoryById(catId) {
    const all = [...this.categories.expense, ...this.categories.income];
    return all.find(c => c.id === catId) || {
      id: 'unknown',
      name: 'Lainnya',
      icon: 'more-horizontal',
      color: '#64748B',
      bg: '#F1F5F9'
    };
  }

  getPaymentMethodById(methodId) {
    return PAYMENT_METHODS.find(m => m.id === methodId) || PAYMENT_METHODS[0];
  }

  // -------------------------------------------------------------
  // Filtering & Query Engine
  // -------------------------------------------------------------
  getFilteredTransactions() {
    const now = new Date();
    const curYear = now.getFullYear();
    const curMonth = (now.getMonth() + 1).toString().padStart(2, '0');
    const todayStr = this.formatDateISO(now);

    return this.transactions.filter(tx => {
      // 1. Filter Tipe Transaksi
      if (this.filters.type !== 'all' && tx.type !== this.filters.type) {
        return false;
      }

      // 2. Filter Kategori
      if (this.filters.category !== 'all' && tx.category !== this.filters.category) {
        return false;
      }

      // 3. Filter Search (Judul / Catatan)
      if (this.filters.search.trim() !== '') {
        const q = this.filters.search.toLowerCase();
        const titleMatch = tx.title.toLowerCase().includes(q);
        const notesMatch = tx.notes ? tx.notes.toLowerCase().includes(q) : false;
        if (!titleMatch && !notesMatch) return false;
      }

      // 4. Filter Waktu Berdasarkan Preset & Dropdown
      const txDate = tx.date; // Format YYYY-MM-DD
      const txYear = txDate.substring(0, 4);
      const txMonth = txDate.substring(5, 7);

      if (this.filters.preset === 'today') {
        if (txDate !== todayStr) return false;
      } else if (this.filters.preset === 'this_month') {
        if (txYear !== curYear.toString() || txMonth !== curMonth) return false;
      } else if (this.filters.preset === 'last_month') {
        const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const lmYear = lastMonthDate.getFullYear().toString();
        const lmMonth = (lastMonthDate.getMonth() + 1).toString().padStart(2, '0');
        if (txYear !== lmYear || txMonth !== lmMonth) return false;
      } else if (this.filters.preset === 'this_year') {
        if (txYear !== curYear.toString()) return false;
      } else if (this.filters.preset === 'custom') {
        if (this.filters.startDate && txDate < this.filters.startDate) return false;
        if (this.filters.endDate && txDate > this.filters.endDate) return false;
      } else if (this.filters.preset === 'dropdown') {
        // Dropdown spesifik Tahun & Bulan
        if (this.filters.year !== 'all' && txYear !== this.filters.year) return false;
        if (this.filters.month !== 'all' && txMonth !== this.filters.month.padStart(2, '0')) return false;
      }

      return true;
    }).sort((a, b) => {
      // Sorting
      if (this.filters.sortBy === 'date_desc') return b.date.localeCompare(a.date);
      if (this.filters.sortBy === 'date_asc') return a.date.localeCompare(b.date);
      if (this.filters.sortBy === 'amount_desc') return b.amount - a.amount;
      if (this.filters.sortBy === 'amount_asc') return a.amount - b.amount;
      return 0;
    });
  }

  // -------------------------------------------------------------
  // Analytics & Summary Calculations
  // -------------------------------------------------------------
  calculateAnalytics(filteredList) {
    let totalIncome = 0;
    let totalExpense = 0;
    let maxExpense = 0;
    const categoryExpenseMap = {};

    filteredList.forEach(tx => {
      if (tx.type === 'income') {
        totalIncome += tx.amount;
      } else if (tx.type === 'expense') {
        totalExpense += tx.amount;
        if (tx.amount > maxExpense) maxExpense = tx.amount;
        
        categoryExpenseMap[tx.category] = (categoryExpenseMap[tx.category] || 0) + tx.amount;
      }
    });

    const netBalance = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? Math.max(0, ((totalIncome - totalExpense) / totalIncome) * 100) : 0;
    const expenseRatio = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0;

    // Format data kategori untuk grafik
    const categoryBreakdown = Object.keys(categoryExpenseMap).map(catId => {
      const cat = this.getCategoryById(catId);
      return {
        id: catId,
        name: cat.name,
        color: cat.color,
        amount: categoryExpenseMap[catId]
      };
    }).sort((a, b) => b.amount - a.amount);

    return {
      totalIncome,
      totalExpense,
      netBalance,
      savingsRate,
      expenseRatio,
      maxExpense,
      categoryBreakdown,
      count: filteredList.length
    };
  }

  // -------------------------------------------------------------
  // Render View Components
  // -------------------------------------------------------------
  render() {
    if (!this.currentUser) {
      this.renderSummaryCards({
        totalIncome: 0,
        totalExpense: 0,
        netBalance: 0,
        savingsRate: 0,
        expenseRatio: 0,
        categoryBreakdown: [],
        count: 0
      });
      const container = document.getElementById('tx-list-container');
      if (container) container.innerHTML = '';
      const emptyState = document.getElementById('tx-empty-state');
      if (emptyState) emptyState.classList.add('hidden');
      return;
    }

    const filtered = this.getFilteredTransactions();
    const analytics = this.calculateAnalytics(filtered);

    this.renderSummaryCards(analytics);
    this.renderActiveFilterLabel();
    this.renderTransactionList(filtered);
    this.renderCategoryBreakdownList(analytics.categoryBreakdown, analytics.totalExpense);
    this.updateCharts(filtered, analytics);
  }

  renderSummaryCards(analytics) {
    const elBalance = document.getElementById('stat-balance');
    const elIncome = document.getElementById('stat-income');
    const elExpense = document.getElementById('stat-expense');
    const elRatio = document.getElementById('stat-ratio');
    const elRatioBar = document.getElementById('stat-ratio-bar');
    const elBalanceBadge = document.getElementById('stat-balance-badge');

    if (elBalance) elBalance.textContent = this.formatRupiah(analytics.netBalance);
    if (elIncome) elIncome.textContent = this.formatRupiah(analytics.totalIncome);
    if (elExpense) elExpense.textContent = this.formatRupiah(analytics.totalExpense);

    if (elBalanceBadge) {
      if (analytics.netBalance > 0) {
        elBalanceBadge.className = 'cat-badge text-emerald-400 bg-emerald-500/10 border border-emerald-500/20';
        elBalanceBadge.innerHTML = `${ICONS['trending-up']} Surplus Aman`;
      } else if (analytics.netBalance < 0) {
        elBalanceBadge.className = 'cat-badge text-rose-400 bg-rose-500/10 border border-rose-500/20';
        elBalanceBadge.innerHTML = `${ICONS['trending-down']} Defisit`;
      } else {
        elBalanceBadge.className = 'cat-badge text-slate-400 bg-slate-500/10 border border-slate-500/20';
        elBalanceBadge.innerHTML = `Imbang`;
      }
    }

    if (elRatio) {
      elRatio.textContent = `${analytics.expenseRatio.toFixed(1)}% Pengeluaran / Pemasukan`;
    }
    if (elRatioBar) {
      const clampedPct = Math.min(Math.max(analytics.expenseRatio, 0), 100);
      elRatioBar.style.width = `${clampedPct}%`;
      if (clampedPct > 85) {
        elRatioBar.className = 'h-full rounded-full transition-all duration-500 bg-rose-500';
      } else if (clampedPct > 60) {
        elRatioBar.className = 'h-full rounded-full transition-all duration-500 bg-amber-500';
      } else {
        elRatioBar.className = 'h-full rounded-full transition-all duration-500 bg-emerald-500';
      }
    }

    // Update Virtual Titanium Card Balance
    const heroCardBalance = document.getElementById('hero-card-balance');
    if (heroCardBalance) {
      if (this.isBalanceHidden) {
        heroCardBalance.textContent = 'Rp ••••••••';
      } else {
        heroCardBalance.textContent = this.formatRupiah(analytics.netBalance);
      }
    }
  }

  togglePeekBalance() {
    this.isBalanceHidden = !this.isBalanceHidden;
    const iconEl = document.getElementById('peek-icon');
    if (iconEl) {
      iconEl.innerHTML = this.isBalanceHidden
        ? `<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>`
        : `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`;
    }
    const filtered = this.getFilteredTransactions();
    const analytics = this.calculateAnalytics(filtered);
    const heroCardBalance = document.getElementById('hero-card-balance');
    if (heroCardBalance) {
      heroCardBalance.textContent = this.isBalanceHidden ? 'Rp ••••••••' : this.formatRupiah(analytics.netBalance);
    }
  }

  quickAdd(title, amount, category, type = 'expense') {
    this.openModal(false);
    this.setFormType(type);
    document.getElementById('tx-title').value = title;
    document.getElementById('tx-amount').value = amount;
    document.getElementById('tx-amount-display').textContent = this.formatRupiah(amount);
    
    const catSelect = document.getElementById('tx-category');
    if (catSelect) catSelect.value = category;
    this.highlightSelectedCatGrid(category);

    this.showToast(`Form '${title}' terisi otomatis!`);
  }

  addAmount(inc) {
    const input = document.getElementById('tx-amount');
    const display = document.getElementById('tx-amount-display');
    if (!input) return;
    const cur = parseFloat(input.value) || 0;
    const next = cur + inc;
    input.value = next;
    if (display) display.textContent = this.formatRupiah(next);
  }

  resetAmount() {
    const input = document.getElementById('tx-amount');
    const display = document.getElementById('tx-amount-display');
    if (input) input.value = '';
    if (display) display.textContent = 'Rp 0';
  }

  renderActiveFilterLabel() {
    const labelEl = document.getElementById('active-filter-label');
    const countEl = document.getElementById('filtered-count-badge');
    if (!labelEl) return;

    let text = 'Menampilkan: ';
    if (this.filters.preset === 'this_month') {
      text += 'Bulan Ini (' + new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(new Date()) + ')';
    } else if (this.filters.preset === 'last_month') {
      const lm = new Date();
      lm.setMonth(lm.getMonth() - 1);
      text += 'Bulan Lalu (' + new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(lm) + ')';
    } else if (this.filters.preset === 'today') {
      text += 'Hari Ini';
    } else if (this.filters.preset === 'this_year') {
      text += 'Tahun Ini (' + new Date().getFullYear() + ')';
    } else if (this.filters.preset === 'all') {
      text += 'Semua Riwayat Waktu';
    } else if (this.filters.preset === 'custom') {
      text += `Rentang ${this.filters.startDate || 'Awal'} s/d ${this.filters.endDate || 'Sekarang'}`;
    } else if (this.filters.preset === 'dropdown') {
      const monthNames = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
      const mText = this.filters.month !== 'all' ? monthNames[parseInt(this.filters.month)] : 'Semua Bulan';
      const yText = this.filters.year !== 'all' ? this.filters.year : 'Semua Tahun';
      text += `${mText} ${yText}`;
    }

    if (this.filters.type !== 'all') {
      text += ` • Hanya ${this.filters.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}`;
    }
    if (this.filters.category !== 'all') {
      const c = this.getCategoryById(this.filters.category);
      text += ` • Kategori: ${c.name}`;
    }

    labelEl.textContent = text;
    if (countEl) countEl.textContent = `${this.getFilteredTransactions().length} transaksi`;
  }

  renderTransactionList(transactions) {
    const container = document.getElementById('tx-list-container');
    const emptyState = document.getElementById('tx-empty-state');
    if (!container) return;

    if (transactions.length === 0) {
      container.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }
    if (emptyState) emptyState.classList.add('hidden');

    // Grouping transactions by Date (YYYY-MM-DD)
    const grouped = {};
    transactions.forEach(tx => {
      if (!grouped[tx.date]) grouped[tx.date] = [];
      grouped[tx.date].push(tx);
    });

    const now = new Date();
    const todayStr = this.formatDateISO(now);
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = this.formatDateISO(yesterday);

    let html = '';

    Object.keys(grouped).forEach(dateStr => {
      const dayTxList = grouped[dateStr];
      let dayIncome = 0;
      let dayExpense = 0;
      dayTxList.forEach(t => {
        if (t.type === 'income') dayIncome += t.amount;
        else dayExpense += t.amount;
      });

      // Date Header Label
      let dateLabel = '';
      if (dateStr === todayStr) {
        dateLabel = 'Hari Ini';
      } else if (dateStr === yesterdayStr) {
        dateLabel = 'Kemarin';
      } else {
        const dObj = new Date(dateStr + 'T00:00:00');
        dateLabel = new Intl.DateTimeFormat('id-ID', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }).format(dObj);
      }

      html += `
        <div class="mb-5">
          <!-- Date Group Header -->
          <div class="tx-date-group-header flex items-center justify-between px-3.5 py-2.5 rounded-xl mb-2 text-xs font-semibold">
            <span class="tx-date-group-title flex items-center gap-1.5 font-bold">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
              ${dateLabel}
            </span>
            <div class="flex items-center gap-3 font-mono-num font-bold">
              ${dayIncome > 0 ? `<span class="text-emerald-500">+${this.formatRupiah(dayIncome)}</span>` : ''}
              ${dayExpense > 0 ? `<span class="text-rose-500">-${this.formatRupiah(dayExpense)}</span>` : ''}
            </div>
          </div>

          <!-- Transaction Items -->
          <div class="space-y-1.5">
      `;

      dayTxList.forEach(tx => {
        const cat = this.getCategoryById(tx.category);
        const pay = this.getPaymentMethodById(tx.paymentMethod);
        const isIncome = tx.type === 'income';

        html += `
          <div class="tx-item p-3.5 rounded-xl flex items-center justify-between gap-3 group transition-colors" data-id="${tx.id}">
            <div class="flex items-center gap-3.5 min-w-0">
              <!-- Icon -->
              <div class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm" style="background-color: ${cat.bg}; color: ${cat.color}">
                ${ICONS[cat.icon] || ICONS['more-horizontal']}
              </div>
              
              <!-- Info -->
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <h4 class="tx-title font-semibold text-sm truncate group-hover:text-indigo-400 transition-colors">${this.escapeHtml(tx.title)}</h4>
                  <span class="tx-pay-badge text-[10px] px-2 py-0.5 rounded-md font-medium border hidden sm:inline-flex items-center gap-1">
                    ${ICONS[pay.icon] || ''} ${pay.name}
                  </span>
                </div>
                <div class="tx-meta flex items-center gap-2 mt-0.5 text-xs">
                  <span class="inline-block w-2 h-2 rounded-full" style="background-color: ${cat.color}"></span>
                  <span class="font-medium">${cat.name}</span>
                  ${tx.notes ? `<span class="tx-note truncate">• ${this.escapeHtml(tx.notes)}</span>` : ''}
                </div>
              </div>
            </div>

            <!-- Amount & Actions -->
            <div class="flex items-center gap-3 shrink-0">
              <div class="text-right">
                <div class="font-mono-num font-bold text-sm sm:text-base ${isIncome ? 'text-emerald-500' : 'text-rose-500'}">
                  ${isIncome ? '+' : '-'} ${this.formatRupiah(tx.amount)}
                </div>
                <div class="tx-mobile-pay text-[11px] sm:hidden font-medium">
                  ${pay.name}
                </div>
              </div>

              <!-- Quick action buttons -->
              <div class="flex items-center opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity gap-1">
                <button class="btn-edit-tx p-1.5 rounded-lg transition-colors" title="Edit Transaksi" data-id="${tx.id}">
                  ${ICONS.edit}
                </button>
                <button class="btn-delete-tx p-1.5 rounded-lg transition-colors" title="Hapus Transaksi" data-id="${tx.id}">
                  ${ICONS.trash}
                </button>
              </div>
            </div>
          </div>
        `;
      });

      html += `
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  }

  renderCategoryBreakdownList(breakdown, totalExpense) {
    const container = document.getElementById('category-breakdown-list');
    if (!container) return;

    if (breakdown.length === 0 || totalExpense === 0) {
      container.innerHTML = `<div class="text-xs text-slate-500 py-3 text-center">Tidak ada pengeluaran pada periode ini.</div>`;
      return;
    }

    let html = '';
    breakdown.slice(0, 5).forEach(cat => {
      const pct = ((cat.amount / totalExpense) * 100).toFixed(1);
      html += `
        <div class="cat-breakdown-row flex items-center justify-between text-xs py-2 border-b last:border-0">
          <div class="flex items-center gap-2 truncate">
            <span class="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm" style="background-color: ${cat.color}"></span>
            <span class="cat-breakdown-name font-medium truncate">${cat.name}</span>
          </div>
          <div class="flex items-center gap-2 font-mono-num text-right shrink-0">
            <span class="cat-breakdown-amount font-semibold">${this.formatRupiah(cat.amount)}</span>
            <span class="cat-breakdown-pct text-[11px] w-12 text-right">(${pct}%)</span>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  }

  updateCharts(filteredList = null, analytics = null) {
    if (!filteredList) filteredList = this.getFilteredTransactions();
    if (!analytics) analytics = this.calculateAnalytics(filteredList);

    // 1. Data Trend Arus Kas (Grouping per Bulan atau per Hari)
    let labels = [];
    let incomeData = [];
    let expenseData = [];

    if (this.filters.preset === 'this_year' || (this.filters.preset === 'dropdown' && this.filters.year !== 'all' && this.filters.month === 'all')) {
      // Grouping per 12 Bulan dalam setahun
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      labels = monthNames;
      incomeData = new Array(12).fill(0);
      expenseData = new Array(12).fill(0);

      filteredList.forEach(tx => {
        const mIdx = parseInt(tx.date.substring(5, 7)) - 1;
        if (mIdx >= 0 && mIdx < 12) {
          if (tx.type === 'income') incomeData[mIdx] += tx.amount;
          else expenseData[mIdx] += tx.amount;
        }
      });
    } else {
      // Grouping per tanggal yang ada atau 7 hari / 30 hari
      const dateMap = {};
      filteredList.forEach(tx => {
        if (!dateMap[tx.date]) dateMap[tx.date] = { income: 0, expense: 0 };
        if (tx.type === 'income') dateMap[tx.date].income += tx.amount;
        else dateMap[tx.date].expense += tx.amount;
      });

      const sortedDates = Object.keys(dateMap).sort().slice(-14); // Maksimal 14 titik terakhir agar rapi
      if (sortedDates.length === 0) {
        labels = ['Hari Ini'];
        incomeData = [0];
        expenseData = [0];
      } else {
        labels = sortedDates.map(d => {
          const parts = d.split('-');
          return `${parts[2]}/${parts[1]}`;
        });
        incomeData = sortedDates.map(d => dateMap[d].income);
        expenseData = sortedDates.map(d => dateMap[d].expense);
      }
    }

    if (window.chartEngine) {
      window.chartEngine.renderTrendChart('chart-trend', labels, incomeData, expenseData);
      window.chartEngine.renderCategoryChart('chart-category', analytics.categoryBreakdown);
    }
  }

  // -------------------------------------------------------------
  // Modal & Form Handlers
  // -------------------------------------------------------------
  openModal(isEdit = false, txId = null) {
    if (!this.currentUser) {
      this.showAuthModal('login');
      return;
    }

    const modal = document.getElementById('tx-modal');
    const title = document.getElementById('modal-title');
    const form = document.getElementById('tx-form');
    if (!modal || !form) return;

    this.editingTxId = isEdit ? txId : null;
    title.textContent = isEdit ? 'Edit Transaksi' : 'Tambah Transaksi Baru';

    if (isEdit && txId) {
      const tx = this.transactions.find(t => t.id === txId);
      if (tx) {
        this.setFormType(tx.type);
        document.getElementById('tx-title').value = tx.title;
        document.getElementById('tx-amount').value = tx.amount;
        document.getElementById('tx-amount-display').textContent = this.formatRupiah(tx.amount);
        document.getElementById('tx-date').value = tx.date;
        document.getElementById('tx-category').value = tx.category;
        this.highlightSelectedCatGrid(tx.category);
        document.getElementById('tx-payment').value = tx.paymentMethod;
        document.getElementById('tx-notes').value = tx.notes || '';
      }
    } else {
      form.reset();
      this.setFormType('expense');
      const defaultCat = this.categories['expense'][0]?.id;
      if (defaultCat) {
        document.getElementById('tx-category').value = defaultCat;
        this.highlightSelectedCatGrid(defaultCat);
      }
      document.getElementById('tx-date').value = this.formatDateISO(new Date());
      document.getElementById('tx-amount-display').textContent = 'Rp 0';
    }

    modal.classList.add('active');
  }

  closeModal() {
    const modal = document.getElementById('tx-modal');
    if (modal) modal.classList.remove('active');
    this.editingTxId = null;
  }

  setFormType(type) {
    const btnExpense = document.getElementById('tab-type-expense');
    const btnIncome = document.getElementById('tab-type-income');
    const hiddenType = document.getElementById('tx-type');
    if (!hiddenType) return;

    hiddenType.value = type;
    if (type === 'expense') {
      btnExpense.className = 'flex-1 py-2 rounded-xl text-xs font-bold transition-all bg-rose-500 text-white shadow-lg shadow-rose-500/25';
      btnIncome.className = 'flex-1 py-2 rounded-xl text-xs font-bold transition-all text-slate-400 hover:text-slate-200';
    } else {
      btnIncome.className = 'flex-1 py-2 rounded-xl text-xs font-bold transition-all bg-emerald-500 text-white shadow-lg shadow-emerald-500/25';
      btnExpense.className = 'flex-1 py-2 rounded-xl text-xs font-bold transition-all text-slate-400 hover:text-slate-200';
    }

    this.populateCategorySelectOptions(type);
  }

  saveTransactionFromForm(e) {
    e.preventDefault();
    const title = document.getElementById('tx-title').value.trim();
    const rawAmount = document.getElementById('tx-amount').value;
    const amount = parseFloat(rawAmount);
    const type = document.getElementById('tx-type').value;
    const category = document.getElementById('tx-category').value;
    const date = document.getElementById('tx-date').value;
    const paymentMethod = document.getElementById('tx-payment').value;
    const notes = document.getElementById('tx-notes').value.trim();

    if (!title) {
      this.showToast('Silakan masukkan judul transaksi!', 'warning');
      return;
    }
    if (isNaN(amount) || amount <= 0) {
      this.showToast('Masukkan nominal transaksi yang valid (> 0)!', 'warning');
      return;
    }
    if (!date) {
      this.showToast('Silakan pilih tanggal transaksi!', 'warning');
      return;
    }

    if (this.editingTxId) {
      const idx = this.transactions.findIndex(t => t.id === this.editingTxId);
      if (idx !== -1) {
        this.transactions[idx] = {
          ...this.transactions[idx],
          title,
          amount,
          type,
          category,
          date,
          paymentMethod,
          notes
        };
        this.showToast('Transaksi berhasil diperbarui!');
      }
    } else {
      const newTx = {
        id: 'tx_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
        title,
        amount,
        type,
        category,
        date,
        paymentMethod,
        notes
      };
      this.transactions.unshift(newTx);
      this.showToast('Transaksi baru berhasil dicatat!');
    }

    this.saveTransactions();
    this.populateYearOptions();
    this.closeModal();
    this.render();
  }

  deleteTransaction(id) {
    if (confirm('Yakin ingin menghapus transaksi ini?')) {
      this.transactions = this.transactions.filter(t => t.id !== id);
      this.saveTransactions();
      this.populateYearOptions();
      this.render();
      this.showToast('Transaksi berhasil dihapus');
    }
  }

  // -------------------------------------------------------------
  // Data Export / Import & Print
  // -------------------------------------------------------------
  exportCSV() {
    const filtered = this.getFilteredTransactions();
    if (filtered.length === 0) {
      this.showToast('Tidak ada data transaksi untuk diekspor.', 'warning');
      return;
    }

    let csvContent = 'ID,Tanggal,Tipe,Judul,Kategori,Nominal,Metode Pembayaran,Catatan\n';
    filtered.forEach(t => {
      const cat = this.getCategoryById(t.category);
      const pay = this.getPaymentMethodById(t.paymentMethod);
      const row = [
        `"${t.id}"`,
        `"${t.date}"`,
        `"${t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}"`,
        `"${t.title.replace(/"/g, '""')}"`,
        `"${cat.name}"`,
        t.amount,
        `"${pay.name}"`,
        `"${(t.notes || '').replace(/"/g, '""')}"`
      ];
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const userSlug = this.currentUser ? this.currentUser.username : 'Keuangan';
    a.download = `Laporan_${userSlug}_ArthaFlow_${this.formatDateISO(new Date())}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('Laporan CSV berhasil diunduh!');
  }

  exportJSON() {
    const dataStr = JSON.stringify(this.transactions, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const userSlug = this.currentUser ? this.currentUser.username : 'ArthaFlow';
    a.download = `Backup_${userSlug}_${this.formatDateISO(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('File backup JSON berhasil disimpan!');
  }

  importJSON(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (Array.isArray(parsed)) {
          this.transactions = parsed;
          this.saveTransactions();
          this.populateYearOptions();
          this.render();
          this.showToast(`Berhasil memulihkan ${parsed.length} transaksi ke akun Anda!`);
        } else {
          this.showToast('Format file JSON tidak sesuai.', 'error');
        }
      } catch (err) {
        this.showToast('Gagal membaca file JSON.', 'error');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  }

  loadSampleData() {
    if (!this.currentUser) return;
    if (confirm(`Muat data contoh transaksi untuk akun "${this.currentUser.fullName}"? Data yang ada saat ini akan digabungkan.`)) {
      // Merge unique sample
      const existingIds = new Set(this.transactions.map(t => t.id));
      INITIAL_SAMPLE_TRANSACTIONS.forEach(st => {
        if (!existingIds.has(st.id)) {
          this.transactions.push({ ...st });
        }
      });
      this.saveTransactions();
      this.populateYearOptions();
      this.render();
      this.showToast(`Data contoh berhasil dimuat ke akun ${this.currentUser.fullName}!`);
    }
  }

  resetAllData() {
    if (!this.currentUser) return;
    if (confirm(`PERINGATAN: Kosongkan seluruh data transaksi milik akun "${this.currentUser.fullName}"? Data yang dihapus tidak bisa dikembalikan.`)) {
      this.transactions = [];
      this.saveTransactions();
      this.populateYearOptions();
      this.render();
      this.showToast('Semua transaksi akun Anda telah dikosongkan.');
    }
  }

  printReport() {
    const printDateEl = document.getElementById('print-date');
    if (printDateEl) {
      printDateEl.textContent = 'Tanggal Cetak: ' + new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'full',
        timeStyle: 'medium'
      }).format(new Date());
    }
    window.print();
  }

  // -------------------------------------------------------------
  // Toast Notifications
  // -------------------------------------------------------------
  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    
    let iconSvg = ICONS['plus-circle'];
    let colorClass = 'text-emerald-400';
    if (type === 'warning') {
      colorClass = 'text-amber-400';
    } else if (type === 'error') {
      colorClass = 'text-rose-400';
    }

    toast.innerHTML = `
      <span class="${colorClass}">${iconSvg}</span>
      <span>${this.escapeHtml(message)}</span>
    `;

    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // -------------------------------------------------------------
  // Event Bindings
  // -------------------------------------------------------------
  bindEvents() {
    // Theme toggle
    document.getElementById('btn-toggle-theme')?.addEventListener('click', () => this.toggleTheme());

    // Modal open / close
    document.getElementById('btn-add-tx')?.addEventListener('click', () => this.openModal(false));
    document.getElementById('btn-add-tx-section')?.addEventListener('click', () => this.openModal(false));
    document.getElementById('btn-add-tx-empty')?.addEventListener('click', () => this.openModal(false));
    document.getElementById('btn-close-modal')?.addEventListener('click', () => this.closeModal());
    document.getElementById('btn-cancel-modal')?.addEventListener('click', () => this.closeModal());
    document.getElementById('tx-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'tx-modal') this.closeModal();
    });

    // Form submission
    document.getElementById('tx-form')?.addEventListener('submit', (e) => this.saveTransactionFromForm(e));

    // Form Type Tabs (Pemasukan vs Pengeluaran)
    document.getElementById('tab-type-expense')?.addEventListener('click', () => this.setFormType('expense'));
    document.getElementById('tab-type-income')?.addEventListener('click', () => this.setFormType('income'));

    // Real-time live Rupiah formatting saat mengetik nominal
    const amountInput = document.getElementById('tx-amount');
    const amountDisplay = document.getElementById('tx-amount-display');
    if (amountInput && amountDisplay) {
      amountInput.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value) || 0;
        amountDisplay.textContent = this.formatRupiah(val);
      });
    }

    // Filter Preset Pills (Semua, Hari ini, Bulan ini, Tahun ini, Kustom)
    const pills = document.querySelectorAll('.filter-pill[data-preset]');
    const filterYear = document.getElementById('filter-year');
    const filterMonth = document.getElementById('filter-month');
    const customContainer = document.getElementById('custom-date-container');

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const preset = pill.getAttribute('data-preset');
        this.filters.preset = preset;

        const now = new Date();
        const curYear = now.getFullYear().toString();
        const curMonth = (now.getMonth() + 1).toString();

        if (preset === 'today') {
          if (filterYear) filterYear.value = curYear;
          if (filterMonth) filterMonth.value = curMonth;
          this.filters.year = curYear;
          this.filters.month = curMonth;
        } else if (preset === 'this_month') {
          if (filterYear) filterYear.value = curYear;
          if (filterMonth) filterMonth.value = curMonth;
          this.filters.year = curYear;
          this.filters.month = curMonth;
        } else if (preset === 'last_month') {
          const lm = new Date(now.getFullYear(), now.getMonth() - 1, 1);
          const lmYear = lm.getFullYear().toString();
          const lmMonth = (lm.getMonth() + 1).toString();
          if (filterYear) filterYear.value = lmYear;
          if (filterMonth) filterMonth.value = lmMonth;
          this.filters.year = lmYear;
          this.filters.month = lmMonth;
        } else if (preset === 'this_year') {
          if (filterYear) filterYear.value = curYear;
          if (filterMonth) filterMonth.value = 'all';
          this.filters.year = curYear;
          this.filters.month = 'all';
        } else if (preset === 'all') {
          if (filterYear) filterYear.value = 'all';
          if (filterMonth) filterMonth.value = 'all';
          this.filters.year = 'all';
          this.filters.month = 'all';
        }

        // Tampilkan rentang tanggal jika kustom
        if (customContainer) {
          if (preset === 'custom') {
            customContainer.classList.remove('hidden');
          } else {
            customContainer.classList.add('hidden');
          }
        }

        this.render();
      });
    });

    // Filter Dropdown Tahun & Bulan
    const handleDropdownFilter = () => {
      this.filters.year = filterYear.value;
      this.filters.month = filterMonth.value;
      this.filters.preset = 'dropdown';

      // Sinkronkan highlight pill jika cocok dengan preset tertentu
      const now = new Date();
      const curYear = now.getFullYear().toString();
      const curMonth = (now.getMonth() + 1).toString();

      pills.forEach(p => p.classList.remove('active'));
      if (this.filters.year === curYear && this.filters.month === curMonth) {
        document.querySelector('.filter-pill[data-preset="this_month"]')?.classList.add('active');
      } else if (this.filters.year === curYear && this.filters.month === 'all') {
        document.querySelector('.filter-pill[data-preset="this_year"]')?.classList.add('active');
      } else if (this.filters.year === 'all' && this.filters.month === 'all') {
        document.querySelector('.filter-pill[data-preset="all"]')?.classList.add('active');
      }

      if (customContainer) customContainer.classList.add('hidden');
      this.render();
    };

    filterYear?.addEventListener('change', handleDropdownFilter);
    filterMonth?.addEventListener('change', handleDropdownFilter);

    // Custom Date Range Inputs
    document.getElementById('filter-start-date')?.addEventListener('change', (e) => {
      this.filters.startDate = e.target.value;
      this.render();
    });
    document.getElementById('filter-end-date')?.addEventListener('change', (e) => {
      this.filters.endDate = e.target.value;
      this.render();
    });

    // Filter Tipe (Semua / Pemasukan / Pengeluaran)
    document.getElementById('filter-type')?.addEventListener('change', (e) => {
      this.filters.type = e.target.value;
      this.render();
    });

    // Filter Kategori
    document.getElementById('filter-category')?.addEventListener('change', (e) => {
      this.filters.category = e.target.value;
      this.render();
    });

    // Search bar instant filter
    document.getElementById('filter-search')?.addEventListener('input', (e) => {
      this.filters.search = e.target.value;
      this.render();
    });

    // Sorting
    document.getElementById('filter-sort')?.addEventListener('change', (e) => {
      this.filters.sortBy = e.target.value;
      this.render();
    });

    // Edit and Delete buttons delegation
    document.getElementById('tx-list-container')?.addEventListener('click', (e) => {
      const btnEdit = e.target.closest('.btn-edit-tx');
      const btnDelete = e.target.closest('.btn-delete-tx');

      if (btnEdit) {
        const id = btnEdit.getAttribute('data-id');
        this.openModal(true, id);
      } else if (btnDelete) {
        const id = btnDelete.getAttribute('data-id');
        this.deleteTransaction(id);
      }
    });

    // FAB Button & Peek Balance
    document.getElementById('fab-add-tx')?.addEventListener('click', () => this.openModal(false));
    document.getElementById('btn-peek-balance')?.addEventListener('click', () => this.togglePeekBalance());

    // Safe mobile scroll - do not run expensive canvas re-renders during active scrolling
    window.addEventListener('scroll', () => {
      // Only clear tooltip if one is actively open, without calling full update
      if (this.chartEngine?.trendChartInstance?.tooltip?._active?.length > 0) {
        this.chartEngine.trendChartInstance.tooltip.setActiveElements([], { x: 0, y: 0 });
        this.chartEngine.trendChartInstance.draw();
      }
      if (this.chartEngine?.categoryChartInstance?.tooltip?._active?.length > 0) {
        this.chartEngine.categoryChartInstance.tooltip.setActiveElements([], { x: 0, y: 0 });
        this.chartEngine.categoryChartInstance.draw();
      }
    }, { passive: true });

    // Keyboard Shortcuts: 'N' to add transaction, 'Escape' to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
        if (this.currentUser) {
          this.hideAuthModal();
        }
      } else if ((e.key === 'n' || e.key === 'N') && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        this.openModal(false);
      }
    });
  }
}

// Inisialisasi Aplikasi Saat Halaman Selesai Dimuat
document.addEventListener('DOMContentLoaded', () => {
  window.app = new ArthaFlowApp();
});
