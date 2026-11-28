/**
 * ARTHAFLOW - INITIAL SAMPLE TRANSACTIONS
 * Realistis dengan variasi tanggal, bulan, dan tahun (2025 & 2026)
 */

const DEFAULT_CATEGORIES = {
  expense: [
    { id: 'cat_fnb', name: 'Makanan & Minuman', icon: 'utensils', color: '#F59E0B', bg: '#FEF3C7' },
    { id: 'cat_transport', name: 'Transportasi', icon: 'car', color: '#3B82F6', bg: '#DBEAFE' },
    { id: 'cat_housing', name: 'Tempat Tinggal & Utilitas', icon: 'home', color: '#8B5CF6', bg: '#EDE9FE' },
    { id: 'cat_groceries', name: 'Belanja Kebutuhan', icon: 'shopping-cart', color: '#10B981', bg: '#D1FAE5' },
    { id: 'cat_entertainment', name: 'Hiburan & Liburan', icon: 'film', color: '#EC4899', bg: '#FCE7F3' },
    { id: 'cat_health', name: 'Kesehatan & Obat', icon: 'heart-pulse', color: '#EF4444', bg: '#FEE2E2' },
    { id: 'cat_education', name: 'Edukasi & Buku', icon: 'book-open', color: '#06B6D4', bg: '#CFFAFE' },
    { id: 'cat_shopping', name: 'Belanja Pakaian/Gadget', icon: 'shopping-bag', color: '#6366F1', bg: '#E0E7FF' },
    { id: 'cat_other_exp', name: 'Lain-lain', icon: 'more-horizontal', color: '#64748B', bg: '#F1F5F9' }
  ],
  income: [
    { id: 'cat_salary', name: 'Gaji Pokok', icon: 'briefcase', color: '#10B981', bg: '#D1FAE5' },
    { id: 'cat_bonus', name: 'Bonus & Insentif', icon: 'award', color: '#059669', bg: '#A7F3D0' },
    { id: 'cat_sidehustle', name: 'Freelance & Usaha', icon: 'laptop', color: '#3B82F6', bg: '#DBEAFE' },
    { id: 'cat_investment', name: 'Investasi & Dividen', icon: 'trending-up', color: '#8B5CF6', bg: '#EDE9FE' },
    { id: 'cat_gift', name: 'Hadiah / Rezeki', icon: 'gift', color: '#F59E0B', bg: '#FEF3C7' },
    { id: 'cat_other_inc', name: 'Pemasukan Lainnya', icon: 'plus-circle', color: '#64748B', bg: '#F1F5F9' }
  ]
};

const PAYMENT_METHODS = [
  { id: 'transfer', name: 'Transfer Bank', icon: 'credit-card' },
  { id: 'qris', name: 'QRIS / E-Wallet', icon: 'smartphone' },
  { id: 'cash', name: 'Uang Tunai', icon: 'banknote' },
  { id: 'credit', name: 'Kartu Kredit', icon: 'credit-card' }
];

const INITIAL_SAMPLE_TRANSACTIONS = [
  // 2026 November (Bulan Ini)
  {
    id: 'tx_001',
    type: 'income',
    title: 'Gaji Bulanan PT Maju Terus',
    amount: 12500000,
    category: 'cat_salary',
    date: '2026-11-01',
    paymentMethod: 'transfer',
    notes: 'Gaji pokok bulanan masuk tepat waktu'
  },
  {
    id: 'tx_002',
    type: 'expense',
    title: 'Sewa Apartemen / Kost Bulanan',
    amount: 2500000,
    category: 'cat_housing',
    date: '2026-11-02',
    paymentMethod: 'transfer',
    notes: 'Termasuk iuran kebersihan dan air'
  },
  {
    id: 'tx_003',
    type: 'expense',
    title: 'Belanja Mingguan Supermarket',
    amount: 680000,
    category: 'cat_groceries',
    date: '2026-11-05',
    paymentMethod: 'qris',
    notes: 'Bahan masakan, susu, telur, dan buah'
  },
  {
    id: 'tx_004',
    type: 'expense',
    title: 'Token Listrik PLN & Tagihan WiFi',
    amount: 750000,
    category: 'cat_housing',
    date: '2026-11-07',
    paymentMethod: 'transfer',
    notes: 'PLN 400rb + IndiHome 350rb'
  },
  {
    id: 'tx_005',
    type: 'income',
    title: 'Honor Desain UI/UX Freelance',
    amount: 3500000,
    category: 'cat_sidehustle',
    date: '2026-11-10',
    paymentMethod: 'transfer',
    notes: 'Proyek landing page klien Jakarta'
  },
  {
    id: 'tx_006',
    type: 'expense',
    title: 'Kopi Kenangan & Makan Siang',
    amount: 85000,
    category: 'cat_fnb',
    date: '2026-11-12',
    paymentMethod: 'qris',
    notes: 'Meeting santai bareng tim'
  },
  {
    id: 'tx_007',
    type: 'expense',
    title: 'Bensin Pertamax Mobil & Tol',
    amount: 450000,
    category: 'cat_transport',
    date: '2026-11-15',
    paymentMethod: 'cash',
    notes: 'Full tank perjalanan ke Bandung'
  },
  {
    id: 'tx_008',
    type: 'expense',
    title: 'Nonton Bioskop XXI & Popcorn',
    amount: 190000,
    category: 'cat_entertainment',
    date: '2026-11-18',
    paymentMethod: 'qris',
    notes: 'Weekend movie with family'
  },
  {
    id: 'tx_009',
    type: 'expense',
    title: 'Buku Pemrograman Web Modern',
    amount: 220000,
    category: 'cat_education',
    date: '2026-11-20',
    paymentMethod: 'transfer',
    notes: 'Upgrade skill front-end development'
  },
  {
    id: 'tx_010',
    type: 'expense',
    title: 'Makan Malam Seafood Bersama',
    amount: 380000,
    category: 'cat_fnb',
    date: '2026-11-22',
    paymentMethod: 'qris',
    notes: 'Makan malam santai seafood'
  },

  // 2026 Oktober
  {
    id: 'tx_011',
    type: 'income',
    title: 'Gaji Bulanan PT Maju Terus',
    amount: 12500000,
    category: 'cat_salary',
    date: '2026-10-01',
    paymentMethod: 'transfer',
    notes: 'Gaji pokok Oktober'
  },
  {
    id: 'tx_012',
    type: 'expense',
    title: 'Sewa Kost & Utilitas',
    amount: 2500000,
    category: 'cat_housing',
    date: '2026-10-02',
    paymentMethod: 'transfer',
    notes: 'Sewa tempat tinggal'
  },
  {
    id: 'tx_013',
    type: 'income',
    title: 'Dividen Reksadana & Saham',
    amount: 1800000,
    category: 'cat_investment',
    date: '2026-10-15',
    paymentMethod: 'transfer',
    notes: 'Pembagian dividen kuartal III'
  },
  {
    id: 'tx_014',
    type: 'expense',
    title: 'Belanja Pakaian Formal Kerja',
    amount: 1200000,
    category: 'cat_shopping',
    date: '2026-10-18',
    paymentMethod: 'credit',
    notes: 'Kemeja & celana bahan Uniqlo'
  },
  {
    id: 'tx_015',
    type: 'expense',
    title: 'Pemeriksaan Kesehatan & Vitamin',
    amount: 450000,
    category: 'cat_health',
    date: '2026-10-25',
    paymentMethod: 'qris',
    notes: 'Beli vitamin C, Zinc dan suplemen'
  },

  // 2026 September
  {
    id: 'tx_016',
    type: 'income',
    title: 'Gaji Bulanan PT Maju Terus',
    amount: 12500000,
    category: 'cat_salary',
    date: '2026-09-01',
    paymentMethod: 'transfer',
    notes: 'Gaji September'
  },
  {
    id: 'tx_017',
    type: 'income',
    title: 'Bonus Proyek Tahunan Q3',
    amount: 4500000,
    category: 'cat_bonus',
    date: '2026-09-15',
    paymentMethod: 'transfer',
    notes: 'Apresiasi performa proyek'
  },
  {
    id: 'tx_018',
    type: 'expense',
    title: 'Liburan Singkat Akhir Pekan',
    amount: 2800000,
    category: 'cat_entertainment',
    date: '2026-09-20',
    paymentMethod: 'transfer',
    notes: 'Hotel & kuliner di Puncak'
  },

  // 2025 Historical Data (Untuk testing filter tahun)
  {
    id: 'tx_019',
    type: 'income',
    title: 'Gaji Akhir Tahun 2025',
    amount: 11000000,
    category: 'cat_salary',
    date: '2025-12-01',
    paymentMethod: 'transfer',
    notes: 'Gaji pokok Desember 2025'
  },
  {
    id: 'tx_020',
    type: 'income',
    title: 'Bonus Akhir Tahun 2025',
    amount: 7500000,
    category: 'cat_bonus',
    date: '2025-12-20',
    paymentMethod: 'transfer',
    notes: 'Annual Performance Bonus 2025'
  },
  {
    id: 'tx_021',
    type: 'expense',
    title: 'Hadiah & Liburan Tahun Baru 2026',
    amount: 4200000,
    category: 'cat_entertainment',
    date: '2025-12-28',
    paymentMethod: 'credit',
    notes: 'Tiket & perayaan tahun baru bersama'
  }
];
