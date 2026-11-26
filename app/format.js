// Format angka dan tanggal untuk DompetKita. Satu-satunya pekerjaan berkas ini:
// mengubah angka mentah menjadi teks Rupiah dan tanggal yang enak dibaca.

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function fmtRp(amount) {
  return rupiah.format(amount);
}

export function fmtRpShort(amount) {
  if (amount >= 1000000) {
    const juta = amount / 1000000;
    const text = juta % 1 === 0 ? String(juta) : juta.toFixed(1).replace('.', ',');
    return `Rp ${text} jt`;
  }
  if (amount >= 1000) return `Rp ${Math.round(amount / 1000)} rb`;
  return rupiah.format(amount);
}

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function fmtDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${MONTHS_ID[month - 1]} ${year}`;
}

export function fmtMonthShort(isoDate) {
  const [, month, day] = isoDate.split('-').map(Number);
  return `${day} ${MONTHS_ID[month - 1].slice(0, 3)}`;
}

export function monthName(yearMonth) {
  const [year, month] = yearMonth.split('-').map(Number);
  return `${MONTHS_ID[month - 1]} ${year}`;
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
