/**
 * ARTHAFLOW - DANA ANDROID NOTIFICATION PARSER
 * Mengubah teks notifikasi DANA (pemasukan, top up, QRIS, transfer) menjadi transaksi ArthaFlow.
 */

const PROMO_KEYWORDS_RE =
  /(diskon|voucher|promo|menantimu|klaim sekarang|kesempatan|undang teman|ajak teman|gratis ongkir|hemat hingga|s\/d|cashback hingga|dapatkan)/i;

const COMPLETION_KEYWORDS_RE =
  /(berhasil|sukses|terima uang|kamu menerima|anda menerima|dibayar|terkirim|dikirim|saldo masuk|isi saldo berhasil|top up berhasil)/i;

const INCOME_RE =
  /(berhasil\s+terima|kamu\s+menerima|anda\s+menerima|terima\s+uang|saldo\s+masuk|transfer\s+masuk|uang\s+masuk|top\s*up\s+berhasil|isi\s+saldo\s+berhasil|isi\s+saldo\s+sebesar|dana\s+kaget.*?(berhasil|masuk|diterima)|refund|pengembalian|cashback\s+(berhasil|masuk|diterima))/i;

const AMOUNT_RE =
  /(?:Rp\.?|IDR)\s*([0-9]{1,3}(?:[.,][0-9]{3})+|[0-9]+)(?:[.,](\d{1,2}))?/i;

function normalizeText(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanEntity(raw) {
  return normalizeText(raw)
    .replace(/^[:\-\s]+/, '')
    .replace(/[\s.,!?:;-]+$/, '')
    .slice(0, 50);
}

function extractMerchant(combined, type) {
  if (/(top\s*up|isi\s+saldo)/i.test(combined)) {
    return 'DANA • Top Up Saldo';
  }

  if (type === 'income') {
    const fromMatch = combined.match(
      /dari\s+([A-Za-z0-9@._\-\s&/'()]{2,50}?)(?=\s+(?:berhasil|sukses|sebesar|senilai|via|ke\s+saldo|masuk|pada|tanggal|di\s+dana)\b|[.,!?\n]|$)/i
    );
    if (fromMatch && fromMatch[1]) {
      const sender = cleanEntity(fromMatch[1]);
      if (sender && !/^(rp|idr|\d+)/i.test(sender)) {
        return `DANA • Terima dari ${sender}`;
      }
    }
    return 'DANA • Pemasukan';
  }

  const destMatch = combined.match(
    /(?:ke|di|untuk)\s+([A-Za-z0-9@._\-\s&/'()]{2,50}?)(?=\s+(?:berhasil|sukses|sebesar|senilai|dengan|menggunakan|via|pada|tanggal|saldo)\b|[.,!?\n]|$)/i
  );
  if (destMatch && destMatch[1]) {
    const merchant = cleanEntity(destMatch[1]);
    if (merchant && !/^(rp|idr|\d+|dana)$/i.test(merchant)) {
      if (/(kirim\s+uang|transfer)/i.test(combined)) {
        return `DANA • Kirim ke ${merchant}`;
      }
      return `DANA • ${merchant}`;
    }
  }

  return 'DANA • Pembayaran';
}

function detectCategory(combined, type) {
  if (type === 'income') {
    if (/(bonus|insentif|cashback|dana\s*kaget|hadiah)/i.test(combined)) return 'cat_bonus';
    if (/(grab|gojek|ojol|maxim|shopee|freelance|usaha|jualan|bayaran|order)/i.test(combined)) return 'cat_sidehustle';
    if (/(gaji|payroll|salary)/i.test(combined)) return 'cat_salary';
    return 'cat_other_inc';
  }

  if (/(kopi|coffee|kenangan|janji jiwa|starbucks|makan|restoran|warung|cafe|kafe|bakso|mie|ayam|nasi|food|gofood|grabfood|shopeefood|kfc|mcd|pizza|boba|minum)/i.test(combined)) {
    return 'cat_fnb';
  }
  if (/(bensin|pertamax|pertalite|spbu|pertamina|tol|parkir|grab|gojek|goride|gocar|maxim|bluebird|transjakarta|kereta|kai|mrt|lrt|tiket|ojek)/i.test(combined)) {
    return 'cat_transport';
  }
  if (/(listrik|pln|token|pdam|air|wifi|internet|indihome|biznet|kost|kontrakan|sewa|pulsa|paket data|telkomsel|indosat|xl|tri|smartfren|tagihan|bpjs)/i.test(combined)) {
    return 'cat_housing';
  }
  if (/(indomaret|alfamart|alfamidi|supermarket|minimarket|mart|hypermart|superindo|carrefour|transmart|belanja|kebutuhan|sabun|beras)/i.test(combined)) {
    return 'cat_groceries';
  }
  if (/(bioskop|xxi|cgv|netflix|spotify|youtube|game|steam|mlbb|pubg|valorant|liburan|hotel|traveloka|tiket\.com|hiburan)/i.test(combined)) {
    return 'cat_entertainment';
  }
  if (/(apotek|kimia farma|halodoc|klinik|rumah sakit|\brs\b|dokter|obat|vitamin|kesehatan)/i.test(combined)) {
    return 'cat_health';
  }
  if (/(tokopedia|shopee|lazada|blibli|tiktok\s*shop|baju|pakaian|sepatu|gadget|uniqlo|erigo)/i.test(combined)) {
    return 'cat_shopping';
  }
  return 'cat_other_exp';
}

function resolveDate(inputDate) {
  if (typeof inputDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(inputDate.trim())) {
    return inputDate.trim();
  }
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Makassar' }).format(new Date());
}

function parseDanaNotification({ title = '', text = '', source = 'DANA', date = '' } = {}) {
  const cleanTitle = normalizeText(title);
  const cleanText = normalizeText(text);
  const combined =
    cleanTitle && cleanText && cleanTitle.toLowerCase() !== cleanText.toLowerCase()
      ? `${cleanTitle} - ${cleanText}`
      : cleanText || cleanTitle;

  if (!combined) {
    return { ignored: true, reason: 'Isi notifikasi kosong' };
  }

  if (PROMO_KEYWORDS_RE.test(combined) && !COMPLETION_KEYWORDS_RE.test(combined)) {
    return { ignored: true, reason: 'Notifikasi promo diabaikan' };
  }

  const amountMatch = combined.match(AMOUNT_RE);
  if (!amountMatch || !amountMatch[1]) {
    return { ignored: true, reason: 'Nominal transaksi tidak ditemukan' };
  }

  const digitsOnly = amountMatch[1].replace(/[.,]/g, '');
  const amount = parseInt(digitsOnly, 10);
  if (!Number.isFinite(amount) || amount <= 0) {
    return { ignored: true, reason: 'Nominal transaksi tidak ditemukan' };
  }

  const type = INCOME_RE.test(combined) ? 'income' : 'expense';
  const txTitle = extractMerchant(combined, type);
  const category = detectCategory(combined, type);
  const txDate = resolveDate(date);
  const nowMs = Date.now();
  const suffix = Math.random().toString(36).slice(2, 6);

  return {
    ignored: false,
    transaction: {
      id: `tx_dana_${nowMs}_${suffix}`,
      type,
      title: txTitle,
      amount,
      category,
      date: txDate,
      paymentMethod: 'qris',
      notes: `[Auto ${normalizeText(source) || 'DANA'}] ${combined.slice(0, 140)}`,
      createdAtMs: nowMs
    }
  };
}

module.exports = { parseDanaNotification };
