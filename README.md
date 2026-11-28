# 💎 ArthaFlow - Smart Income & Expense Tracker

Aplikasi web modern, elegan, dan interaktif untuk mencatat dan mengelola **pengeluaran dan pemasukan** keuangan pribadi maupun usaha secara lengkap dengan filter **tanggal, bulan, dan tahun**.

---

## ✨ Fitur Utama & Keunggulan Desain

### 1. 🎨 Desain Modern & Estetik Kelas FinTech
- **Dark Mode & Light Mode**: Desain bertema gelap (Dark Mode) modern dengan aksen *glassmorphism* dan gradasi warna yang nyaman di mata, serta opsi beralih ke Mode Terang (Light Mode).
- **💳 Kartu Virtual ArthaFlow Titanium**: Kartu metalik virtual interaktif lengkap dengan gold chip EMV, nomor kartu bertopeng, tombol intip/sembunyikan saldo (`👁️`), dan tombol cepat aksi langsung.
- **⚡ Pencatatan Ekspres 1-Klik**: Tombol cepat untuk pengeluaran umum (Kopi, Makan Siang, Bensin, Belanja) yang langsung mengisi form tanpa perlu ketik manual.
- **🎯 Chip Nominal Cepat & Grid Kategori Visual**: Modal transaksi dilengkapi tombol tambah nominal instan (+10rb, +50rb, +100rb, +500rb, +1jt) dan grid kategori visual berikon warna-warni.
- **⌨️ Pintasan Keyboard**: Tekan tombol `N` di keyboard untuk langsung membuka form pencatatan transaksi dari mana saja, dan `Escape` untuk menutup dialog.
- **Tipografi & Angka Tabular**: Format angka mata uang Rupiah menggunakan font khusus numerik yang presisi dan mudah dibaca.
- **Responsif di Semua Perangkat**: Tampilan optimal di PC desktop, laptop, tablet, hingga smartphone dengan tombol aksi mengambang (FAB).

### 2. 📅 Filter Lengkap (Tanggal / Bulan / Tahun)
- **Tombol Pintas Periode**:
  - `Bulan Ini`
  - `Hari Ini`
  - `Bulan Lalu`
  - `Tahun Ini`
  - `Semua Waktu`
  - `Rentang Kustom` (Pilih tanggal mulai & tanggal akhir sesuka hati)
- **Dropdown Bulan & Tahun Mandiri**: Pilih kombinasi bulan (Januari - Desember) dan tahun (2024, 2025, 2026, dst.) secara fleksibel.
- **Pencarian Cepat & Filter Kategori**: Cari transaksi berdasarkan nama atau catatan, serta filter tipe (Hanya Pemasukan / Hanya Pengeluaran).
- **Pengurutan (Sort)**: Berdasarkan tanggal terbaru/terlama atau nominal terbesar/terkecil.

### 3. 📊 Statistik & Grafik Visual Interaktif
- **Ringkasan Kartu Eksekutif**:
  - Total Saldo Bersih (*Surplus* / *Defisit* indicator)
  - Total Pemasukan (+ Rp)
  - Total Pengeluaran (- Rp)
  - Rasio Efisiensi Pengeluaran terhadap Pemasukan dengan progress bar dinamis
- **Grafik Tren Arus Kas**: Diagram batang komparasi pemasukan vs pengeluaran.
- **Grafik Donut Kategori**: Proporsi dan persentase pengeluaran berdasarkan kategori.
- *Dukungan Offline Resilient*: Grafik tetap tampil indah meskipun tanpa koneksi internet berkat mesin Canvas fallback bawaan.

### 4. 📝 Riwayat Transaksi Rapi & Terkelompok
- Transaksi dikelompokkan otomatis per tanggal (Hari Ini, Kemarin, Tanggal Lengkap).
- Menampilkan subtotal pemasukan dan pengeluaran harian.
- Dilengkapi ikon kategori berwarna dan badge metode pembayaran (Bank, QRIS, E-Wallet, Tunai, Kartu Kredit).
- Tombol edit dan hapus langsung di setiap transaksi.

### 5. 💾 Penyimpanan Lokal & Manajemen Data Lengkap
- **Penyimpanan Otomatis**: Data tersimpan aman di `LocalStorage` browser Anda (tidak hilang saat halaman di-refresh atau browser ditutup).
- **Unduh Spreadsheet CSV**: Ekspor seluruh atau data terfilter ke format CSV yang kompatibel dengan Microsoft Excel dan Google Sheets.
- **Cadangkan & Pulihkan (Backup & Restore JSON)**: Ekspor database untuk disimpan atau dipindahkan ke perangkat lain.
- **Cetak Laporan / PDF**: Format tampilan khusus cetak (*print-friendly stylesheet*) untuk membuat laporan keuangan fisik atau PDF.
- **Tombol Data Contoh**: 1-klik untuk memuat sampel transaksi realistis agar Anda dapat langsung mencoba seluruh fitur.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini dibuat dengan prinsip **Zero-Dependency** sehingga dapat dijalankan dengan beberapa cara mudah:

### Cara 1: Menggunakan File Batch (Paling Mudah di Windows)
Cukup klik ganda (**double-click**) file:
```
buka-aplikasi.bat
```
Browser default Anda akan otomatis terbuka.

### Cara 2: Menjalankan Server Node.js
Buka terminal/PowerShell di direktori ini, lalu jalankan:
```bash
npm start
```
atau:
```bash
node server.js
```
Kemudian buka browser di alamat:
[http://localhost:3000](http://localhost:3000)

### Cara 3: Langsung Buka File HTML (Tanpa Server)
Anda juga dapat langsung membuka file:
```
index.html
```
Klik ganda file tersebut untuk langsung membukanya di Google Chrome, Microsoft Edge, Mozilla Firefox, atau browser lainnya.

---

## 📂 Struktur Direktori

```
d:\Muhammad Ferdiansyah\
├── index.html          # Struktur halaman web utama
├── buka-aplikasi.bat   # Shortcut peluncur di Windows
├── server.js           # Server HTTP ringan Node.js (Built-in)
├── package.json        # Konfigurasi npm script
├── README.md           # Panduan lengkap penggunaan
├── css/
│   └── style.css       # Design system, glassmorphism, & print stylesheet
└── js/
    ├── app.js          # Logika aplikasi, state, kalkulasi, & filter
    ├── charts.js       # Mesin grafik interaktif & canvas fallback
    └── sample-data.js  # Kategori bawaan & data contoh transaksi
```

---

Dibuat dengan ❤️ untuk kemudahan pengelolaan keuangan pribadi & bisnis Anda.
