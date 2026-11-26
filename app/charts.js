// Grafik DompetKita, digambar langsung di <canvas> — tanpa pustaka grafik.
// Donat: porsi belanja per kategori. Batang: pemasukan vs pengeluaran 6 bulan.

import { fmtRpShort } from './format.js';

function setupCanvas(canvas, width, height) {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);
  return ctx;
}

export function drawDonut(canvas, slices, centerLabel, centerValue) {
  const size = 240;
  const ctx = setupCanvas(canvas, size, size);
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const outer = 112;
  const inner = 72;
  let angle = -Math.PI / 2;
  for (const slice of slices) {
    if (slice.value <= 0) continue;
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.arc(cx, cy, inner, angle + sweep, angle, true);
    ctx.closePath();
    ctx.fillStyle = slice.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.fillStyle = '#1e2b29';
  ctx.font = '800 19px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(centerValue, cx, cy - 10);
  ctx.fillStyle = '#7d8d89';
  ctx.font = '600 12.5px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(centerLabel, cx, cy + 12);
}

export function drawMonthlyBars(canvas, months, width) {
  const height = 300;
  const ctx = setupCanvas(canvas, width, height);
  const padLeft = 56;
  const padRight = 12;
  const padTop = 26;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const maxValue = Math.max(...months.flatMap((m) => [m.income, m.expense])) * 1.12;

  // Garis bantu mendatar + label rupiah.
  ctx.strokeStyle = '#e6ddcd';
  ctx.fillStyle = '#7d8d89';
  ctx.font = '12px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i += 1) {
    const value = (maxValue / 4) * i;
    const y = padTop + plotH - (value / maxValue) * plotH;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - padRight, y);
    ctx.stroke();
    ctx.fillText(fmtRpShort(value), padLeft - 8, y);
  }

  const groupW = plotW / months.length;
  const barW = Math.min(30, (groupW - 18) / 2);
  ctx.textAlign = 'center';
  months.forEach((m, i) => {
    const gx = padLeft + i * groupW + groupW / 2;
    const inH = (m.income / maxValue) * plotH;
    const outH = (m.expense / maxValue) * plotH;
    ctx.fillStyle = '#14655a';
    ctx.fillRect(gx - barW - 2, padTop + plotH - inH, barW, inH);
    ctx.fillStyle = '#d96c4f';
    ctx.fillRect(gx + 2, padTop + plotH - outH, barW, outH);
    ctx.fillStyle = '#4c5d59';
    ctx.font = '600 12px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(m.label, gx, height - 10);
  });

  // Keterangan warna.
  ctx.textAlign = 'left';
  ctx.font = '600 12.5px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#14655a';
  ctx.fillRect(padLeft, 6, 12, 12);
  ctx.fillStyle = '#1e2b29';
  ctx.fillText('Pemasukan', padLeft + 18, 12);
  ctx.fillStyle = '#d96c4f';
  ctx.fillRect(padLeft + 108, 6, 12, 12);
  ctx.fillStyle = '#1e2b29';
  ctx.fillText('Pengeluaran', padLeft + 126, 12);
}
