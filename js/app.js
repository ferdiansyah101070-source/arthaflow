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

function normalizeDeletedIds(ids) {
  if (!Array.isArray(ids)) return [];
  const seen = new Set();
  const out = [];
  for (const raw of ids) {
    if (raw === null || raw === undefined) continue;
    const id = String(raw).trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push(id);
  }
  return out.length > 2000 ? out.slice(-2000) : out;
}

function filterOutDeletedTransactions(list, deletedIds) {
  if (!Array.isArray(list)) return [];
  const delSet = new Set(normalizeDeletedIds(deletedIds));
  if (delSet.size === 0) return list;
  return list.filter(t => t && !delSet.has(String(t.id)));
}

function resolveCloudSyncState({
  localTx = [],
  localDeletedIds = [],
  localUpdatedAt = 0,
  localDirty = false,
  remoteTx = null,
  remoteDeletedIds = [],
  remoteUpdatedAt = 0,
  now = Date.now()
}) {
  const normLocalDel = normalizeDeletedIds(localDeletedIds);
  const normRemoteDel = normalizeDeletedIds(remoteDeletedIds);
  const mergedDeletedIds = normalizeDeletedIds([...normLocalDel, ...normRemoteDel]);
  const cleanLocalTx = filterOutDeletedTransactions(localTx, mergedDeletedIds);
  const localWasDirty = Boolean(localDirty);

  if (remoteTx === null) {
    const localChanged = cleanLocalTx.length !== localTx.length || mergedDeletedIds.length !== normLocalDel.length;
    return {
      transactions: cleanLocalTx,
      deletedIds: mergedDeletedIds,
      updatedAt: localUpdatedAt,
      shouldUpdateLocal: localChanged,
      shouldPush: cleanLocalTx.length > 0 || mergedDeletedIds.length > 0 || localWasDirty
    };
  }

  const cleanRemoteTx = filterOutDeletedTransactions(remoteTx, mergedDeletedIds);
  const remoteHadZombie = cleanRemoteTx.length !== remoteTx.length;
  const remoteMissingDeletes = mergedDeletedIds.length !== normRemoteDel.length;

  if (localWasDirty || localUpdatedAt > remoteUpdatedAt) {
    return {
      transactions: cleanLocalTx,
      deletedIds: mergedDeletedIds,
      updatedAt: Math.max(now, localUpdatedAt, remoteUpdatedAt + 1),
      shouldUpdateLocal: cleanLocalTx.length !== localTx.length || mergedDeletedIds.length !== normLocalDel.length,
      shouldPush: true
    };
  }

  if (remoteUpdatedAt > localUpdatedAt) {
    const needsCloudPurge = remoteHadZombie || remoteMissingDeletes;
    return {
      transactions: cleanRemoteTx,
      deletedIds: mergedDeletedIds,
      updatedAt: needsCloudPurge ? Math.max(now, remoteUpdatedAt + 1) : remoteUpdatedAt,
      shouldUpdateLocal: true,
      shouldPush: needsCloudPurge
    };
  }

  const needsCloudPurge = remoteHadZombie || remoteMissingDeletes;
  return {
    transactions: cleanLocalTx,
    deletedIds: mergedDeletedIds,
    updatedAt: needsCloudPurge ? Math.max(now, localUpdatedAt + 1) : localUpdatedAt,
    shouldUpdateLocal: cleanLocalTx.length !== localTx.length || mergedDeletedIds.length !== normLocalDel.length,
    shouldPush: needsCloudPurge
  };
}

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
    this.deletedIds = [];
    this.categories = DEFAULT_CATEGORIES;
    this.editingTxId = null;
    this.isBalanceHidden = false;
    this.dockScrollLockUntil = 0;
    this.deferredInstallPrompt = null;

    // Cloud Real-Time Sync State
    this.cloudDb = null;
    this.isCloudConnected = false;
    this.cloudTxRef = null;
    this.cloudUsersRef = null;
    this.pendingPushes = 0;
    this.localUpdatedAt = 0;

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
    this.initPWA();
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
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#EDF3F0' : '#041515');
    }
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
  // Progressive Web App (Install & Service Worker)
  // -------------------------------------------------------------
  initPWA() {
    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost')) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    const installBtn = document.getElementById('btn-install-pwa');
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

    if (isStandalone) {
      installBtn?.classList.add('hidden');
      return;
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredInstallPrompt = e;
      installBtn?.classList.remove('hidden');
    });

    if (isIOS && installBtn) {
      installBtn.classList.remove('hidden');
    }

    installBtn?.addEventListener('click', async () => {
      if (this.deferredInstallPrompt) {
        this.deferredInstallPrompt.prompt();
        const choice = await this.deferredInstallPrompt.userChoice;
        this.deferredInstallPrompt = null;
        if (choice?.outcome === 'accepted') {
          installBtn.classList.add('hidden');
        }
      } else if (isIOS) {
        this.showToast('Ketuk tombol Bagikan (Share) di Safari lalu pilih "Tambahkan ke Layar Utama"', 'info');
      }
    });

    window.addEventListener('appinstalled', () => {
      this.deferredInstallPrompt = null;
      installBtn?.classList.add('hidden');
      this.showToast('ArthaFlow berhasil dipasang di HP!');
    });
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

  getUserMetaKey() {
    if (this.currentUser && this.currentUser.id) {
      return `arthaflow_tx_meta_${this.currentUser.id}`;
    }
    return 'arthaflow_tx_meta_default';
  }

  getUserDeletedKey() {
    if (this.currentUser && this.currentUser.id) {
      return `arthaflow_tx_deleted_${this.currentUser.id}`;
    }
    return 'arthaflow_tx_deleted_default';
  }

  getUserDirtyKey() {
    if (this.currentUser && this.currentUser.id) {
      return `arthaflow_tx_dirty_${this.currentUser.id}`;
    }
    return 'arthaflow_tx_dirty_default';
  }

  normalizeDeletedIds(ids) {
    return normalizeDeletedIds(ids);
  }

  loadDeletedIds() {
    try {
      const raw = localStorage.getItem(this.getUserDeletedKey());
      return raw ? normalizeDeletedIds(JSON.parse(raw)) : [];
    } catch (e) {
      return [];
    }
  }

  saveDeletedIds(ids) {
    this.deletedIds = normalizeDeletedIds(ids);
    localStorage.setItem(this.getUserDeletedKey(), JSON.stringify(this.deletedIds));
  }

  markDeletedIds(ids) {
    if (!Array.isArray(ids) || ids.length === 0) return;
    this.saveDeletedIds([...this.deletedIds, ...ids]);
  }

  unmarkDeletedIds(ids) {
    if (!Array.isArray(ids) || ids.length === 0) return;
    const restoreSet = new Set(ids.map(String));
    this.saveDeletedIds(this.deletedIds.filter(id => !restoreSet.has(String(id))));
  }

  hasLocalDirty() {
    return localStorage.getItem(this.getUserDirtyKey()) === '1';
  }

  setLocalDirty(flag) {
    localStorage.setItem(this.getUserDirtyKey(), flag ? '1' : '0');
  }

  filterOutDeleted(list, deletedIds = this.deletedIds) {
    return filterOutDeletedTransactions(list, deletedIds);
  }

  getLocalUpdatedAt() {
    const raw = localStorage.getItem(this.getUserMetaKey());
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  }

  setLocalUpdatedAt(ts) {
    const val = Number(ts) || 0;
    this.localUpdatedAt = val;
    localStorage.setItem(this.getUserMetaKey(), String(val));
  }

  loadTransactions() {
    if (!this.currentUser) {
      this.transactions = [];
      this.deletedIds = [];
      this.localUpdatedAt = 0;
      return;
    }
    this.deletedIds = this.loadDeletedIds();
    const key = this.getUserTxKey();
    const raw = localStorage.getItem(key);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        this.transactions = Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        console.error('Error parsing stored transactions:', e);
        this.transactions = [];
      }
      this.localUpdatedAt = this.getLocalUpdatedAt();
    } else {
      // Migrasi dari legacy key saja bila ada; jangan auto-seed data dummy/test ke cloud
      if (this.currentUser.username === 'ferdiansyah' || this.currentUser.id === 'usr_ferdiansyah') {
        const legacyRaw = localStorage.getItem(this.storageKey);
        if (legacyRaw) {
          try {
            const parsed = JSON.parse(legacyRaw);
            this.transactions = Array.isArray(parsed) ? parsed : [];
          } catch (e) {
            this.transactions = [];
          }
        } else {
          this.transactions = [];
        }
      } else {
        this.transactions = [];
      }
      this.localUpdatedAt = 0;
    }

    const cleaned = this.filterOutDeleted(this.transactions, this.deletedIds);
    if (cleaned.length !== this.transactions.length) {
      this.transactions = cleaned;
      localStorage.setItem(key, JSON.stringify(this.transactions));
      if (this.currentUser.username === 'ferdiansyah' || this.currentUser.id === 'usr_ferdiansyah') {
        localStorage.setItem(this.storageKey, JSON.stringify(this.transactions));
      }
    }
  }

  saveTransactions() {
    if (!this.currentUser) return;
    const key = this.getUserTxKey();
    const now = Math.max(Date.now(), (this.localUpdatedAt || 0) + 1);
    this.transactions = this.filterOutDeleted(this.transactions, this.deletedIds);
    localStorage.setItem(key, JSON.stringify(this.transactions));
    if (this.currentUser.username === 'ferdiansyah' || this.currentUser.id === 'usr_ferdiansyah') {
      localStorage.setItem(this.storageKey, JSON.stringify(this.transactions));
    }
    this.saveDeletedIds(this.deletedIds);
    this.setLocalUpdatedAt(now);
    this.setLocalDirty(true);
    // Sinkronisasi otomatis ke cloud jika database cloud aktif
    this.pushTransactionsToCloud(now);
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
    localStorage.removeItem(this.sessionKey);
    const isLocked = document.documentElement.classList.contains('auth-locked');
    const sessionRaw = sessionStorage.getItem(this.sessionKey);
    if (!isLocked && sessionRaw) {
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

    // Belum login atau baru membuka link -> bersihkan sesi sementara & tampilkan login
    sessionStorage.removeItem(this.sessionKey);
    this.currentUser = null;
    this.updateUserUI(null);
    this.showAuthModal('login');
    return false;
  }

  login(username, pin) {
    const uname = (username || '').trim().toLowerCase();
    const upin = (pin || '').trim();

    if (!uname) {
      this.showAuthError('Silakan masukkan username Anda.');
      return false;
    }

    const user = this.users.find(u => 
      u.username.toLowerCase() === uname || 
      u.fullName.toLowerCase() === uname
    );

    if (!user) {
      this.showAuthError(`Akun "${username}" tidak ditemukan.`);
      return false;
    }

    if (user.pin && user.pin !== upin) {
      this.showAuthError('Password salah!');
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
      this.showAuthError('Username minimal 3 karakter.');
      return false;
    }

    if (upin.length < 4) {
      this.showAuthError('Password minimal 4 karakter.');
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
    localStorage.removeItem(this.sessionKey);
    sessionStorage.setItem(this.sessionKey, JSON.stringify({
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
    window.musicPlayer?.tryAutoPlay?.();
    this.populateYearOptions();
    this.render();

    // Sinkronkan transaksi akun ini dari Cloud API & Firebase (jika aktif)
    this.syncUserTxWithCloud(user.id);
    if (this.cloudDb) {
      this.attachUserTxListener(user.id);
    }

    if (notify) {
      this.showToast(`Selamat datang, ${user.fullName}! Data keuangan Anda siap digunakan.`);
    }

    if (new URLSearchParams(window.location.search).get('action') === 'add') {
      window.history.replaceState({}, '', window.location.pathname);
      setTimeout(() => this.openModal(false), 120);
    }
  }

  logout() {
    if (this.cloudTxRef) {
      this.cloudTxRef.off();
      this.cloudTxRef = null;
    }

    sessionStorage.removeItem(this.sessionKey);
    localStorage.removeItem(this.sessionKey);
    this.currentUser = null;
    this.transactions = [];
    this.deletedIds = [];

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
      if (userInitials) userInitials.textContent = 'MF';
      if (dropdownFullName) dropdownFullName.textContent = 'Belum Masuk';
      if (dropdownUsername) dropdownUsername.textContent = '@tamu';
    }
  }

  getInitials(name) {
    if (!name) return 'MF';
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
    if (!this.currentUser) document.documentElement.classList.add('auth-locked');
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
    document.documentElement.classList.remove('auth-locked');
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
      if (title) title.textContent = 'Portal Akses Keuangan';
      if (subtitle) subtitle.textContent = 'Daftar akun baru untuk membuka dashboard, catatan transaksi, dan kartu Titanium pribadi.';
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
  // CLOUD REAL-TIME SYNCHRONIZATION ENGINE (ZERO-CONFIG AUTO-SYNC)
  // -------------------------------------------------------------
  initCloudSync() {
    this.isCloudConnected = true;
    this.updateCloudStatusUI('connected');

    // 1. Sinkronkan database akun pengguna dari Cloud API
    this.syncUsersWithCloud();

    // 2. Jika sudah ada sesi login, segera sinkronkan transaksi akun tersebut
    if (this.currentUser) {
      this.syncUserTxWithCloud(this.currentUser.id);
    }

    // 3. Polling latar belakang otomatis setiap 30 detik (hanya saat tab aktif)
    if (this.syncPollTimer) clearInterval(this.syncPollTimer);
    this.syncPollTimer = setInterval(() => {
      if (!document.hidden && this.currentUser && !this.isSyncing) {
        this.pullTransactionsFromCloud(this.currentUser.id, true);
      }
    }, 30000);

    // 4. Sinkronisasi instan saat tab browser dibuka/difokuskan di HP maupun PC
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this.currentUser) {
        this.pullTransactionsFromCloud(this.currentUser.id, true);
      }
    });
    window.addEventListener('focus', () => {
      if (this.currentUser) {
        this.pullTransactionsFromCloud(this.currentUser.id, true);
      }
    });

    // 5. Cek jika pengguna memasang konfigurasi Firebase eksternal secara kustom
    const savedConfigRaw = localStorage.getItem(this.cloudConfigKey);
    if (savedConfigRaw) {
      try {
        const config = JSON.parse(savedConfigRaw);
        if (config && config.databaseURL) {
          this.connectFirebaseExternal(config, false);
        }
      } catch (e) {}
    }
  }

  // --- API Sync Methods (Vercel Blob / Local Server) ---

  async pullTransactionsFromCloud(userId, silent = false) {
    if (!userId || this.isSyncing || this.pendingPushes > 0) return;
    const startUpdatedAt = this.localUpdatedAt || this.getLocalUpdatedAt();
    const startDirty = this.hasLocalDirty();
    try {
      this.isSyncing = true;
      const res = await fetch(`/api/sync?userId=${encodeURIComponent(userId)}&t=${Date.now()}`, {
        cache: 'no-store'
      });
      if (!res.ok) return;
      const result = await res.json();

      // Abaikan hasil GET bila ada perubahan/push lokal yang terjadi saat request berjalan
      if (this.pendingPushes > 0 || (this.localUpdatedAt || 0) > startUpdatedAt) return;

      const rawData = result ? result.data : null;
      let remoteTx = null;
      let remoteDeletedIds = [];
      let remoteUpdatedAt = 0;

      if (Array.isArray(rawData)) {
        remoteTx = rawData;
        remoteUpdatedAt = result.lastUpdated ? new Date(result.lastUpdated).getTime() || 0 : 0;
      } else if (rawData && Array.isArray(rawData.transactions)) {
        remoteTx = rawData.transactions;
        remoteDeletedIds = Array.isArray(rawData.deletedIds) ? rawData.deletedIds : [];
        remoteUpdatedAt = Number(rawData.updatedAt) || (result.lastUpdated ? new Date(result.lastUpdated).getTime() || 0 : 0);
      }

      const prevTxStr = JSON.stringify(this.transactions || []);
      const resolved = resolveCloudSyncState({
        localTx: this.transactions || [],
        localDeletedIds: this.deletedIds || [],
        localUpdatedAt: startUpdatedAt,
        localDirty: startDirty,
        remoteTx,
        remoteDeletedIds,
        remoteUpdatedAt,
        now: Date.now()
      });

      if (resolved.shouldUpdateLocal) {
        const nextTxStr = JSON.stringify(resolved.transactions);
        this.transactions = resolved.transactions;
        this.saveDeletedIds(resolved.deletedIds);
        localStorage.setItem(this.getUserTxKey(), nextTxStr);
        if (this.currentUser && (this.currentUser.username === 'ferdiansyah' || this.currentUser.id === 'usr_ferdiansyah')) {
          localStorage.setItem(this.storageKey, nextTxStr);
        }
        this.setLocalUpdatedAt(resolved.updatedAt);
        if (prevTxStr !== nextTxStr) {
          this.populateYearOptions();
          this.render();
          if (!silent) this.showToast('Data otomatis tersinkronisasi dari Cloud ☁️', 'info');
        }
      }

      if (resolved.shouldPush) {
        if (resolved.updatedAt > (this.localUpdatedAt || 0)) {
          this.setLocalUpdatedAt(resolved.updatedAt);
        }
        this.pushTransactionsToCloud(resolved.updatedAt);
      }
    } catch (e) {
      // Endpoint belum tersedia atau offline
    } finally {
      this.isSyncing = false;
    }
  }

  async pushTransactionsToCloud(updatedAt) {
    if (!this.currentUser) return;
    const userId = this.currentUser.id;
    const ts = updatedAt || this.localUpdatedAt || Date.now();
    const cleanTx = this.filterOutDeleted(this.transactions, this.deletedIds);

    // 1. Push ke API Serverless / Local Sync (keepalive agar tidak terpotong saat tab ditutup)
    this.pendingPushes += 1;
    try {
      const res = await fetch('/api/sync', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userId,
          data: {
            transactions: cleanTx,
            deletedIds: this.deletedIds,
            updatedAt: ts
          }
        })
      }).catch(() => null);
      if (res && res.ok && (this.localUpdatedAt || 0) <= ts) {
        this.setLocalDirty(false);
      }
    } catch (e) {
    } finally {
      this.pendingPushes = Math.max(0, this.pendingPushes - 1);
    }

    // 2. Push ke Firebase eksternal jika dikonfigurasi
    if (this.cloudDb) {
      const txPath = `arthaflow_data/${userId}/transactions`;
      const lastUpdatePath = `arthaflow_data/${userId}/lastUpdated`;
      const now = new Date().toISOString();
      this.cloudDb.ref(txPath).set(cleanTx).catch(() => {});
      this.cloudDb.ref(lastUpdatePath).set(now);
    }
  }

  async syncUsersWithCloud() {
    try {
      const res = await fetch('/api/sync?type=users');
      if (!res.ok) return;
      const result = await res.json();
      const remoteUsers = result && result.data;

      if (Array.isArray(remoteUsers) && remoteUsers.length > 0) {
        let updated = false;
        remoteUsers.forEach(ru => {
          const idx = this.users.findIndex(u => u.id === ru.id || u.username.toLowerCase() === ru.username.toLowerCase());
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

        // Jika ada pengguna lokal yang belum ada di remote, kirim daftar lengkap ke cloud
        if (this.users.length > remoteUsers.length) {
          this.pushUsersListToCloud();
        }
      } else if (this.users && this.users.length > 0) {
        this.pushUsersListToCloud();
      }
    } catch (e) {}
  }

  pushUsersListToCloud() {
    if (!this.users || this.users.length === 0) return;
    try {
      fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'users',
          data: this.users
        })
      }).catch(() => {});
    } catch (e) {}
  }

  pushUserToCloud(user) {
    if (!user) return;
    this.pushUsersListToCloud();

    if (this.cloudDb && user.id) {
      this.cloudDb.ref(`arthaflow_users/${user.id}`).set(user).catch(() => {});
    }
  }

  syncUserTxWithCloud(userId) {
    this.pullTransactionsFromCloud(userId, false);
  }

  async manualCloudSync() {
    const spinIcon = document.getElementById('icon-sync-spin');
    if (spinIcon) spinIcon.classList.add('animate-spin');

    await this.syncUsersWithCloud();
    if (this.currentUser) {
      await this.pullTransactionsFromCloud(this.currentUser.id, false);
    }

    if (spinIcon) spinIcon.classList.remove('animate-spin');
    this.showToast('Sinkronisasi cloud berhasil! Data terupdate 🟢', 'success');
  }

  // --- Opsional Firebase Eksternal ---
  connectFirebaseExternal(config, showToastOnSuccess = true) {
    if (typeof firebase === 'undefined') return;
    try {
      let appConfig = typeof config === 'string' ? { databaseURL: config.trim() } : config;
      if (!appConfig.databaseURL) return;
      appConfig.databaseURL = appConfig.databaseURL.replace(/\/+$/, '');
      if (!appConfig.projectId) {
        const match = appConfig.databaseURL.match(/https?:\/\/([a-zA-Z0-9-]+)(?:-default-rtdb)?\.firebaseio\.com/);
        appConfig.projectId = match ? match[1] : 'arthaflow-cloud';
      }

      if (firebase.apps && firebase.apps.length > 0) {
        Promise.all(firebase.apps.map(app => app.delete())).then(() => {
          firebase.initializeApp(appConfig);
          this.cloudDb = firebase.database();
          if (showToastOnSuccess) this.showToast('Firebase tersambung! 🟢', 'success');
        });
      } else {
        firebase.initializeApp(appConfig);
        this.cloudDb = firebase.database();
        if (showToastOnSuccess) this.showToast('Firebase tersambung! 🟢', 'success');
      }
    } catch (e) {
      console.warn('Firebase init error:', e);
    }
  }

  updateCloudStatusUI(status) {
    const dot = document.getElementById('cloud-status-dot');
    const text = document.getElementById('cloud-status-text');
    const modalDot = document.getElementById('cloud-modal-status-dot');
    const modalTitle = document.getElementById('cloud-modal-status-title');
    const modalDesc = document.getElementById('cloud-modal-status-desc');

    if (dot) dot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse';
    if (text) text.textContent = 'Cloud Aktif';
    if (modalDot) modalDot.className = 'w-3 h-3 rounded-full bg-emerald-400 animate-pulse';
    if (modalTitle) modalTitle.textContent = '🟢 Auto-Sync Cloud Aktif';
    if (modalDesc) modalDesc.textContent = 'Data otomatis sinkron instan antara browser PC & HP Android setiap ada input transaksi baru.';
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

    localStorage.setItem(this.cloudConfigKey, JSON.stringify(config));
    this.connectFirebaseExternal(config, true);
    setTimeout(() => this.hideCloudModal(), 1200);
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
      let filterOpts = '<option value="all">Semua Transaksi</option>';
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

      // 3. Filter Search (Judul / Catatan / Kategori)
      if (this.filters.search.trim() !== '') {
        const q = this.filters.search.toLowerCase();
        const titleMatch = tx.title.toLowerCase().includes(q);
        const notesMatch = tx.notes ? tx.notes.toLowerCase().includes(q) : false;
        const catMatch = this.getCategoryById(tx.category).name.toLowerCase().includes(q);
        if (!titleMatch && !notesMatch && !catMatch) return false;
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

    this.renderSummaryCards(analytics, filtered);
    this.renderActiveFilterLabel();
    this.renderTransactionList(filtered);
    this.renderCategoryBreakdownList(analytics.categoryBreakdown, analytics.totalExpense);
    this.updateCharts(filtered, analytics);
  }

  renderSummaryCards(analytics, filteredList = []) {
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

    // Update Wealth Portfolio Balance Panel & Live Sparkline
    this.updateHeroCardUI(analytics, filteredList);
  }

  updateHeroCardUI(analytics, filteredList = []) {
    const heroCardBalance = document.getElementById('hero-card-balance');
    const miniIncome = document.getElementById('hero-mini-income');
    const miniExpense = document.getElementById('hero-mini-expense');
    const txCountEl = document.getElementById('hero-tx-count');
    const barIn = document.getElementById('hero-flow-bar-in');
    const barOut = document.getElementById('hero-flow-bar-out');

    if (heroCardBalance) {
      heroCardBalance.classList.toggle('balance-masked', this.isBalanceHidden);
      heroCardBalance.textContent = this.isBalanceHidden
        ? 'Rp ••••••••'
        : this.formatRupiah(analytics.netBalance);
    }

    if (miniIncome) {
      miniIncome.textContent = this.isBalanceHidden
        ? 'Rp ••••••'
        : this.formatRupiah(analytics.totalIncome);
    }

    if (miniExpense) {
      miniExpense.textContent = this.isBalanceHidden
        ? 'Rp ••••••'
        : this.formatRupiah(analytics.totalExpense);
    }

    if (txCountEl) {
      txCountEl.textContent = `${filteredList.length} Transaksi`;
    }

    if (barIn && barOut) {
      const totalFlow = (analytics.totalIncome || 0) + (analytics.totalExpense || 0);
      if (totalFlow <= 0) {
        barIn.style.width = '50%';
        barOut.style.width = '0%';
      } else {
        const inPct = Math.round(((analytics.totalIncome || 0) / totalFlow) * 100);
        const outPct = 100 - inPct;
        barIn.style.width = `${inPct}%`;
        barOut.style.width = `${outPct}%`;
      }
    }

    this.renderHeroSparkline(filteredList);
  }

  renderHeroSparkline(filteredList = []) {
    const lineEl = document.getElementById('hero-sparkline-line');
    const areaEl = document.getElementById('hero-sparkline-area');
    const dotEl = document.getElementById('hero-sparkline-dot');
    if (!lineEl || !areaEl || !dotEl) return;

    const fallbackLine = 'M 0 42 Q 80 35, 160 40 T 320 34';
    if (this.isBalanceHidden || !Array.isArray(filteredList) || filteredList.length === 0) {
      lineEl.setAttribute('d', fallbackLine);
      areaEl.setAttribute('d', `${fallbackLine} L 320 64 L 0 64 Z`);
      dotEl.setAttribute('cx', '316');
      dotEl.setAttribute('cy', '34');
      return;
    }

    const dailyMap = {};
    filteredList.forEach((tx) => {
      if (!tx || !tx.date) return;
      const amt = Number(tx.amount) || 0;
      const signed = tx.type === 'income' ? amt : -amt;
      dailyMap[tx.date] = (dailyMap[tx.date] || 0) + signed;
    });

    const dates = Object.keys(dailyMap).sort().slice(-14);
    if (dates.length < 2) {
      lineEl.setAttribute('d', fallbackLine);
      areaEl.setAttribute('d', `${fallbackLine} L 320 64 L 0 64 Z`);
      dotEl.setAttribute('cx', '316');
      dotEl.setAttribute('cy', '34');
      return;
    }

    let running = 0;
    const values = dates.map((d) => {
      running += dailyMap[d];
      return running;
    });

    const minV = Math.min(...values);
    const maxV = Math.max(...values);
    const span = maxV - minV;

    const pts = values.map((v, idx) => {
      const x = Number(((idx / (values.length - 1)) * 314 + 3).toFixed(1));
      const norm = span === 0 ? 0.5 : (v - minV) / span;
      const y = Number((52 - norm * 40).toFixed(1));
      return [x, y];
    });

    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      const cx = Number(((x0 + x1) / 2).toFixed(1));
      d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
    }

    const last = pts[pts.length - 1];
    lineEl.setAttribute('d', d);
    areaEl.setAttribute('d', `${d} L ${last[0]} 64 L ${pts[0][0]} 64 Z`);
    dotEl.setAttribute('cx', String(last[0]));
    dotEl.setAttribute('cy', String(last[1]));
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
    this.updateHeroCardUI(analytics, filtered);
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

    const now = new Date();
    const todayStr = this.formatDateISO(now);
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = this.formatDateISO(yesterday);

    let html = '';

    transactions.forEach(tx => {
      // Date Header Label per transaksi
      let dateLabel = '';
      if (tx.date === todayStr) {
        dateLabel = 'Hari Ini';
      } else if (tx.date === yesterdayStr) {
        dateLabel = 'Kemarin';
      } else {
        const dObj = new Date(tx.date + 'T00:00:00');
        dateLabel = new Intl.DateTimeFormat('id-ID', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }).format(dObj);
      }

      const isIncome = tx.type === 'income';
      const cat = this.getCategoryById(tx.category);
      const pay = this.getPaymentMethodById(tx.paymentMethod);

      html += `
        <div class="mb-4">
          <!-- Date & Nominal Bar per Transaksi -->
          <div class="tx-date-group-header flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl mb-1.5 text-xs font-semibold">
            <span class="tx-date-group-title flex items-center gap-1.5 font-bold">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
              ${dateLabel}
            </span>
            <span class="font-mono-num font-bold shrink-0 whitespace-nowrap ${isIncome ? 'text-emerald-500' : 'text-rose-500'}">
              ${isIncome ? '+' : '-'}${this.formatRupiah(tx.amount)}
            </span>
          </div>

          <!-- Transaction Item -->
          <div class="tx-item p-3.5 rounded-xl flex items-center justify-between gap-3 group transition-colors" data-id="${tx.id}">
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <!-- Icon -->
              <div class="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm" style="background-color: ${cat.bg}; color: ${cat.color}">
                ${ICONS[cat.icon] || ICONS['more-horizontal']}
              </div>
              
              <!-- Info -->
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 min-w-0">
                  <h4 class="tx-title font-semibold text-sm truncate group-hover:text-indigo-400 transition-colors">${this.escapeHtml(tx.title)}</h4>
                  <span class="tx-pay-badge text-[10px] px-2 py-0.5 rounded-md font-medium border hidden sm:inline-flex items-center gap-1 shrink-0">
                    ${ICONS[pay.icon] || ''} ${pay.name}
                  </span>
                </div>
                <div class="tx-meta flex items-center flex-wrap gap-x-1.5 gap-y-0.5 mt-0.5 text-xs">
                  <span class="inline-block w-2 h-2 rounded-full shrink-0" style="background-color: ${cat.color}"></span>
                  <span class="font-medium truncate">${cat.name}</span>
                  <span class="tx-mobile-pay sm:hidden text-[11px]">• ${pay.name}</span>
                  ${tx.notes ? `<span class="tx-note truncate">• ${this.escapeHtml(tx.notes)}</span>` : ''}
                </div>
              </div>
            </div>

            <!-- Quick action buttons -->
            <div class="flex items-center shrink-0 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity gap-1">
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
      this.setFormType('income');
      const defaultCat = this.categories['income'][0]?.id;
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
      this.markDeletedIds([String(id)]);
      this.transactions = this.transactions.filter(t => String(t.id) !== String(id));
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
          this.unmarkDeletedIds(parsed.map(t => t && t.id).filter(Boolean));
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
      this.unmarkDeletedIds(INITIAL_SAMPLE_TRANSACTIONS.map(st => st.id));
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
      this.markDeletedIds(this.transactions.map(t => String(t.id)));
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

  setActiveDockButton(targetId = 'section-hero') {
    document.querySelectorAll('#floating-nav-dock .dock-nav-btn[data-dock-target]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-dock-target') === targetId);
    });
  }

  navigateToSection(targetId = 'section-hero', shouldScroll = true) {
    const allowed = ['section-hero', 'section-history', 'section-analytics'];
    const target = allowed.includes(targetId) ? targetId : 'section-hero';

    this.setActiveDockButton(target);

    const targetEl = document.getElementById(target);
    if (shouldScroll) {
      this.dockScrollLockUntil = Date.now() + 750;
      if (target === 'section-hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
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

    // Floating Dock Scroll-Connected Navigation & Peek Balance
    document.getElementById('fab-add-tx')?.addEventListener('click', () => this.openModal(false));
    document.getElementById('btn-peek-balance')?.addEventListener('click', () => this.togglePeekBalance());

    document.querySelectorAll('#floating-nav-dock .dock-nav-btn[data-dock-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.navigateToSection(btn.getAttribute('data-dock-target'), true);
      });
    });

    // Safe mobile scroll - clear tooltips and sync active dock pill without re-rendering charts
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

      if (Date.now() < (this.dockScrollLockUntil || 0)) return;

      const historyRect = document.getElementById('section-history')?.getBoundingClientRect();
      const analyticsRect = document.getElementById('section-analytics')?.getBoundingClientRect();
      if (!historyRect?.height && !analyticsRect?.height) return;

      const atBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 24);
      let activeSection = 'section-hero';
      if (atBottom || (analyticsRect && analyticsRect.top <= 160)) {
        activeSection = 'section-analytics';
      } else if (historyRect && historyRect.top <= 160) {
        activeSection = 'section-history';
      }
      this.setActiveDockButton(activeSection);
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

ArthaFlowApp.resolveCloudSyncState = resolveCloudSyncState;

// Inisialisasi Aplikasi Saat Halaman Selesai Dimuat
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    window.app = new ArthaFlowApp();
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ArthaFlowApp, resolveCloudSyncState, normalizeDeletedIds, filterOutDeletedTransactions };
}
