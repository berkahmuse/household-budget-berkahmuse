// Data awal DompetKita: keluarga Mahesa, November 2026.
// Semua total dihitung dari daftar transaksi ini, jadi angka di setiap halaman
// selalu cocok. Perubahan pengguna disimpan di localStorage dan menimpa data awal.

export const MONTH = '2026-11';

export const FAMILY = {
  name: 'Keluarga Mahesa',
  members: 'Budi, Sari & Nisa (9 tahun)',
  home: 'Bekasi, Jawa Barat',
};

export const CATEGORIES = [
  { id: 'belanja', name: 'Belanja Harian', color: '#2e7d6b', budget: 2800000 },
  { id: 'makan-luar', name: 'Makan di Luar', color: '#e8a33d', budget: 700000 },
  { id: 'transport', name: 'Transportasi', color: '#4a7fb5', budget: 900000 },
  { id: 'tagihan', name: 'Tagihan Rumah', color: '#7a6bb5', budget: 950000 },
  { id: 'pendidikan', name: 'Pendidikan', color: '#c65d7b', budget: 1300000 },
  { id: 'kesehatan', name: 'Kesehatan', color: '#5aa9a0', budget: 500000 },
  { id: 'hiburan', name: 'Hiburan', color: '#d96c4f', budget: 450000 },
  { id: 'pakaian', name: 'Pakaian', color: '#8a6d3b', budget: 600000 },
];

export const SEED_TRANSACTIONS = [
  // Pemasukan November 2026 — total Rp 13.000.000
  { id: 't01', date: '2026-11-01', desc: 'Gaji Budi — PT Nusantara Jaya', category: null, type: 'in', amount: 8500000 },
  { id: 't02', date: '2026-11-05', desc: 'Usaha katering Sari — 3 pesanan', category: null, type: 'in', amount: 3250000 },
  { id: 't03', date: '2026-11-15', desc: 'Bonus proyek akhir tahun', category: null, type: 'in', amount: 1000000 },
  { id: 't04', date: '2026-11-20', desc: 'Jual sepeda bekas Nisa', category: null, type: 'in', amount: 250000 },
  // Belanja Harian — total Rp 2.620.000
  { id: 't05', date: '2026-11-03', desc: 'Pasar Minggu — sayur & buah', category: 'belanja', type: 'out', amount: 450000 },
  { id: 't06', date: '2026-11-08', desc: 'Supermarket — kebutuhan dapur', category: 'belanja', type: 'out', amount: 380000 },
  { id: 't07', date: '2026-11-12', desc: 'Pasar Minggu — daging & ikan', category: 'belanja', type: 'out', amount: 520000 },
  { id: 't08', date: '2026-11-17', desc: 'Supermarket — stok mingguan', category: 'belanja', type: 'out', amount: 410000 },
  { id: 't09', date: '2026-11-22', desc: 'Pasar Minggu — sayur & lauk', category: 'belanja', type: 'out', amount: 465000 },
  { id: 't10', date: '2026-11-26', desc: 'Supermarket — kebutuhan dapur', category: 'belanja', type: 'out', amount: 395000 },
  // Makan di Luar — total Rp 610.000
  { id: 't11', date: '2026-11-04', desc: 'Makan siang keluarga — Warung Sederhana', category: 'makan-luar', type: 'out', amount: 125000 },
  { id: 't12', date: '2026-11-10', desc: 'Ayam geprek — makan malam', category: 'makan-luar', type: 'out', amount: 180000 },
  { id: 't13', date: '2026-11-16', desc: 'Bakso & es teh — jajan sore', category: 'makan-luar', type: 'out', amount: 95000 },
  { id: 't14', date: '2026-11-23', desc: 'Restoran — traktiran ulang tahun Sari', category: 'makan-luar', type: 'out', amount: 210000 },
  // Transportasi — total Rp 805.000
  { id: 't15', date: '2026-11-02', desc: 'Bensin Pertalite', category: 'transport', type: 'out', amount: 200000 },
  { id: 't16', date: '2026-11-09', desc: 'Parkir & tol', category: 'transport', type: 'out', amount: 85000 },
  { id: 't17', date: '2026-11-14', desc: 'Bensin Pertalite', category: 'transport', type: 'out', amount: 200000 },
  { id: 't18', date: '2026-11-18', desc: 'Ojek online — antar Nisa les', category: 'transport', type: 'out', amount: 120000 },
  { id: 't19', date: '2026-11-24', desc: 'Bensin Pertalite', category: 'transport', type: 'out', amount: 200000 },
  // Tagihan Rumah — total Rp 879.000
  { id: 't20', date: '2026-11-06', desc: 'Listrik PLN', category: 'tagihan', type: 'out', amount: 385000 },
  { id: 't21', date: '2026-11-07', desc: 'Air PDAM', category: 'tagihan', type: 'out', amount: 145000 },
  { id: 't22', date: '2026-11-08', desc: 'Internet rumah', category: 'tagihan', type: 'out', amount: 299000 },
  { id: 't23', date: '2026-11-10', desc: 'Iuran RT & keamanan', category: 'tagihan', type: 'out', amount: 50000 },
  // Pendidikan — total Rp 1.235.000
  { id: 't24', date: '2026-11-03', desc: 'SPP sekolah — Nisa', category: 'pendidikan', type: 'out', amount: 750000 },
  { id: 't25', date: '2026-11-11', desc: 'Buku & alat tulis', category: 'pendidikan', type: 'out', amount: 185000 },
  { id: 't26', date: '2026-11-13', desc: 'Les piano — Nisa', category: 'pendidikan', type: 'out', amount: 300000 },
  // Kesehatan — total Rp 370.000
  { id: 't27', date: '2026-11-09', desc: 'Apotek — vitamin & obat', category: 'kesehatan', type: 'out', amount: 120000 },
  { id: 't28', date: '2026-11-19', desc: 'Dokter gigi — Nisa', category: 'kesehatan', type: 'out', amount: 250000 },
  // Hiburan — total Rp 349.000
  { id: 't29', date: '2026-11-05', desc: 'Langganan streaming', category: 'hiburan', type: 'out', amount: 54000 },
  { id: 't30', date: '2026-11-15', desc: 'Nonton bioskop keluarga', category: 'hiburan', type: 'out', amount: 160000 },
  { id: 't31', date: '2026-11-21', desc: 'Mainan edukasi — Nisa', category: 'hiburan', type: 'out', amount: 135000 },
  // Pakaian — total Rp 595.000
  { id: 't32', date: '2026-11-12', desc: 'Baju seragam & harian Nisa', category: 'pakaian', type: 'out', amount: 275000 },
  { id: 't33', date: '2026-11-25', desc: 'Sepatu sekolah baru', category: 'pakaian', type: 'out', amount: 320000 },
];

export const SEED_BILLS = [
  { id: 'b1', name: 'Listrik PLN', amount: 385000, dueDay: 20, paid: true },
  { id: 'b2', name: 'Air PDAM', amount: 145000, dueDay: 15, paid: true },
  { id: 'b3', name: 'Internet rumah', amount: 299000, dueDay: 10, paid: true },
  { id: 'b4', name: 'SPP sekolah Nisa', amount: 750000, dueDay: 5, paid: true },
  { id: 'b5', name: 'Iuran RT & keamanan', amount: 50000, dueDay: 10, paid: true },
  { id: 'b6', name: 'Langganan streaming', amount: 54000, dueDay: 5, paid: true },
  { id: 'b7', name: 'Cicilan motor', amount: 850000, dueDay: 25, paid: true },
  { id: 'b8', name: 'Asuransi kesehatan', amount: 425000, dueDay: 28, paid: false },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Dana darurat', target: 15000000, saved: 9750000, note: 'Enam bulan biaya hidup, disimpan di rekening terpisah.' },
  { id: 'g2', name: 'Liburan keluarga ke Yogyakarta', target: 8000000, saved: 3400000, note: 'Berangkat Juni 2027 — tiket kereta, hotel 3 malam, dan jajan.' },
  { id: 'g3', name: 'DP motor baru', target: 12000000, saved: 5200000, note: 'Ganti motor lama yang sudah 9 tahun, target lunas DP Maret 2027.' },
];

export const MONTHLY_HISTORY = [
  { month: '2026-06', income: 12400000, expense: 7980000 },
  { month: '2026-07', income: 12750000, expense: 8210000 },
  { month: '2026-08', income: 13100000, expense: 8540000 },
  { month: '2026-09', income: 12600000, expense: 7890000 },
  { month: '2026-10', income: 12900000, expense: 8120000 },
  { month: '2026-11', income: 13000000, expense: 7463000 },
];

// ---- Penyimpanan lokal ----

const STORAGE_KEY = 'dompetkita-v1';

function seedState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    bills: SEED_BILLS.map((b) => ({ ...b })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions)) return seedState();
    return parsed;
  } catch {
    return seedState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan penuh atau dimatikan: situs tetap jalan dengan data di memori.
  }
}

// ---- Hitungan: satu sumber kebenaran ----

export function monthTransactions(state, yearMonth) {
  return state.transactions.filter((t) => t.date.startsWith(yearMonth));
}

export function totals(state, yearMonth) {
  const rows = monthTransactions(state, yearMonth);
  let income = 0;
  let expense = 0;
  for (const t of rows) {
    if (t.type === 'in') income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, left: income - expense, count: rows.length };
}

export function spentByCategory(state, yearMonth) {
  const spent = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of monthTransactions(state, yearMonth)) {
    if (t.type === 'out' && t.category && t.category in spent) spent[t.category] += t.amount;
  }
  return spent;
}

export function categoryName(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.name : 'Lainnya';
}

export function categoryColor(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.color : '#7d8d89';
}

export function totalBudget(state) {
  return Object.values(state.budgets).reduce((sum, value) => sum + value, 0);
}
