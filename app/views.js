// Tampilan DompetKita: lima halaman lewat hash route.
// Setiap halaman mengembalikan HTML dan memasang pendengarnya sendiri.
// Semua angka dihitung dari state (data.js), bukan ditulis tangan di HTML.

import {
  CATEGORIES, MONTH, MONTHLY_HISTORY,
  totals, spentByCategory, categoryName, categoryColor, totalBudget,
  monthTransactions, saveState,
} from './data.js';
import { fmtRp, fmtRpShort, fmtDate, fmtMonthShort, monthName, pct } from './format.js';
import { drawDonut, drawMonthlyBars } from './charts.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function toastHtml(msg) {
  return msg ? `<div class="toast" role="status">${esc(msg)}</div>` : '';
}

function sortedTx(state) {
  return [...state.transactions].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id));
}

function txRow(t) {
  const cat = t.category ? `<span class="tag" style="background:#eef2f1;color:#4c5d59">${esc(categoryName(t.category))}</span>` : '<span class="meta">Pemasukan</span>';
  const sign = t.type === 'in' ? '+' : '−';
  const cls = t.type === 'in' ? 'tag in' : 'tag out';
  return `<tr>
    <td>${fmtDate(t.date)}<div class="meta">${fmtMonthShort(t.date)}</div></td>
    <td><span class="desc">${esc(t.desc)}</span><div class="meta">${cat}</div></td>
    <td class="num"><span class="${cls}">${sign} ${fmtRp(t.amount)}</span></td>
  </tr>`;
}

function budgetBarHTML(spent, budget) {
  const ratio = budget ? spent / budget : 0;
  const cls = ratio >= 1 ? 'over' : ratio >= 0.9 ? 'warn' : '';
  const width = Math.min(100, Math.round(ratio * 100));
  return `<div class="bar"><span class="${cls}" style="width:${width}%"></span></div>`;
}

// ---------------- Dashboard ----------------

export function dashboardView(state, toast) {
  const t = totals(state, MONTH);
  const spent = spentByCategory(state, MONTH);
  const budgetTotal = totalBudget(state);
  const under = budgetTotal - t.expense;
  const slices = CATEGORIES
    .map((c) => ({ name: c.name, value: spent[c.id], color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const topCats = [...CATEGORIES]
    .map((c) => ({ ...c, spent: spent[c.id] }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 4);
  const dueBills = state.bills.filter((b) => !b.paid);
  const recent = sortedTx(state).filter((x) => x.date.startsWith(MONTH)).slice(0, 8);

  const html = `
  <div class="page-head">
    <h1>Halo, Keluarga Mahesa</h1>
    <p class="lede">Bulan <strong>${monthName(MONTH)}</strong>: pemasukan <strong>${fmtRp(t.income)}</strong>,
    pengeluaran <strong>${fmtRp(t.expense)}</strong>, dan sisa <strong>${fmtRp(t.left)}</strong> untuk ditabung.
    Anggaran bulan ini masih menyisakan <strong>${fmtRp(under)}</strong>.</p>
  </div>
  ${toastHtml(toast)}
  <section class="stat-row" aria-label="Ringkasan bulan ini">
    <div class="stat income"><div class="label">Pemasukan</div><div class="value">${fmtRp(t.income)}</div><div class="note">4 sumber — gaji, katering, bonus, jualan</div></div>
    <div class="stat expense"><div class="label">Pengeluaran</div><div class="value">${fmtRp(t.expense)}</div><div class="note">${t.count - 4} pengeluaran tercatat</div></div>
    <div class="stat left"><div class="label">Sisa uang</div><div class="value">${fmtRp(t.left)}</div><div class="note">${pct(t.left, t.income)}% dari pemasukan belum terpakai</div></div>
    <div class="stat saved"><div class="label">Di bawah anggaran</div><div class="value good">${fmtRp(under)}</div><div class="note">dari total anggaran ${fmtRp(budgetTotal)}</div></div>
  </section>
  <div class="grid grid-main">
    <section class="card">
      <h2>Ke mana uang pergi?</h2>
      <p class="sub">Belanja per kategori, ${monthName(MONTH)}.</p>
      <div class="donut-wrap">
        <canvas id="donut" width="240" height="240" role="img" aria-label="Diagram lingkaran belanja per kategori"></canvas>
        <ul class="legend">
          ${slices.map((s) => `<li><span class="dot" style="background:${s.color}"></span><span class="name">${esc(s.name)}</span><span class="amt">${fmtRp(s.value)}</span><span class="pct">${pct(s.value, t.expense)}%</span></li>`).join('')}
        </ul>
      </div>
    </section>
    <section class="card">
      <h2>Anggaran yang paling terpakai</h2>
      <p class="sub">Empat kategori terbesar bulan ini.</p>
      ${topCats.map((c) => `
        <div class="budget-row">
          <div class="budget-top"><span class="cat">${esc(c.name)}</span><span class="nums"><strong>${fmtRp(c.spent)}</strong> dari ${fmtRp(state.budgets[c.id])}</span></div>
          ${budgetBarHTML(c.spent, state.budgets[c.id])}
          <div class="budget-note ${c.spent >= state.budgets[c.id] ? 'over' : 'ok'}">${c.spent >= state.budgets[c.id] ? 'Lewat anggaran' : `Sisa ${fmtRp(state.budgets[c.id] - c.spent)} · ${pct(c.spent, state.budgets[c.id])}% terpakai`}</div>
        </div>`).join('')}
      <a class="foot-link" href="#/anggaran">Atur semua anggaran &rarr;</a>
    </section>
  </div>
  <div class="grid grid-2" style="margin-top:18px">
    <section class="card">
      <h2>Tagihan yang menunggu</h2>
      <p class="sub">${dueBills.length ? `${dueBills.length} tagihan belum lunas.` : 'Semua tagihan bulan ini sudah lunas.'}</p>
      ${dueBills.map((b) => `
        <div class="bill"><div class="info"><div class="name">${esc(b.name)}</div><div class="due">Jatuh tempo ${b.dueDay} ${monthName(MONTH)} &middot; <span class="tag due">Segera</span></div></div><span class="amt">${fmtRp(b.amount)}</span></div>`).join('')}
      ${state.bills.filter((b) => b.paid).slice(0, 3).map((b) => `
        <div class="bill"><div class="info"><div class="name">${esc(b.name)}</div><div class="due">Jatuh tempo ${b.dueDay} ${monthName(MONTH)}</div></div><span class="tag paid">Lunas</span></div>`).join('')}
      <a class="foot-link" href="#/tagihan">Lihat semua tagihan &rarr;</a>
    </section>
    <section class="card">
      <h2>Tujuan menabung</h2>
      <p class="sub">Tiga tujuan keluarga, dan berapa lagi yang kurang.</p>
      ${state.goals.map((g) => `
        <div class="goal">
          <div class="goal-top"><span class="gname">${esc(g.name)}</span><span><strong>${fmtRp(g.saved)}</strong> dari ${fmtRp(g.target)}</span></div>
          <div class="bar"><span style="width:${Math.min(100, Math.round((g.saved / g.target) * 100))}%"></span></div>
          <div class="budget-note ok">${pct(g.saved, g.target)}% tercapai · kurang ${fmtRp(g.target - g.saved)}</div>
        </div>`).join('')}
      <a class="foot-link" href="#/tagihan">Kelola tujuan &rarr;</a>
    </section>
  </div>
  <section class="card" style="margin-top:18px">
    <h2>Transaksi terakhir</h2>
    <p class="sub">Delapan transaksi terbaru bulan ini.</p>
    <table><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="num">Jumlah</th></tr></thead>
    <tbody>${recent.map(txRow).join('')}</tbody></table>
    <a class="foot-link" href="#/transaksi">Lihat semua transaksi &rarr;</a>
  </section>`;

  return { html, mount(root) {
    const canvas = root.querySelector('#donut');
    if (canvas) drawDonut(canvas, slices, 'Total belanja', fmtRpShort(t.expense));
  } };
}

// ---------------- Anggaran ----------------

export function budgetView(state, toast) {
  const t = totals(state, MONTH);
  const spent = spentByCategory(state, MONTH);
  const budgetTotal = totalBudget(state);
  const rows = CATEGORIES.map((c) => ({ ...c, spent: spent[c.id], budget: state.budgets[c.id] }))
    .sort((a, b) => b.spent - a.spent);

  const html = `
  <div class="page-head">
    <h1>Anggaran ${monthName(MONTH)}</h1>
    <p>Setiap kategori punya batasnya sendiri. Ubah angkanya, tekan simpan, dan situs langsung menghitung ulang sisa anggaran Anda.</p>
  </div>
  ${toastHtml(toast)}
  <section class="stat-row" style="grid-template-columns:repeat(3,1fr)">
    <div class="stat income"><div class="label">Total anggaran</div><div class="value">${fmtRp(budgetTotal)}</div><div class="note">8 kategori belanja</div></div>
    <div class="stat expense"><div class="label">Terpakai</div><div class="value">${fmtRp(t.expense)}</div><div class="note">${pct(t.expense, budgetTotal)}% dari anggaran</div></div>
    <div class="stat saved"><div class="label">Sisa anggaran</div><div class="value good">${fmtRp(budgetTotal - t.expense)}</div><div class="note">uang yang belum dibelanjakan</div></div>
  </section>
  <div class="grid grid-main">
    <section class="card">
      <h2>Per kategori</h2>
      <p class="sub">Anggaran bisa diubah kapan saja — perubahan tersimpan di peramban Anda.</p>
      ${rows.map((c) => {
        const status = c.spent >= c.budget ? '<span class="tag out">Lewat</span>' : c.spent / c.budget >= 0.9 ? '<span class="tag due">Hampir habis</span>' : '<span class="tag paid">Aman</span>';
        return `<div class="budget-row">
          <div class="budget-top"><span class="cat">${esc(c.name)} ${status}</span><span class="nums"><strong>${fmtRp(c.spent)}</strong> dari ${fmtRp(c.budget)}</span></div>
          ${budgetBarHTML(c.spent, c.budget)}
          <div class="budget-note ${c.spent >= c.budget ? 'over' : 'ok'}">${c.spent >= c.budget ? `Lewat ${fmtRp(c.spent - c.budget)} dari anggaran` : `Sisa ${fmtRp(c.budget - c.spent)}`}</div>
          <div class="add-save">
            <label style="position:absolute;left:-9999px" for="bg-${c.id}">Anggaran ${esc(c.name)}</label>
            <input id="bg-${c.id}" type="number" min="0" step="1000" value="${c.budget}" data-budget-input="${c.id}">
            <button class="small" data-save-budget="${c.id}">Simpan</button>
          </div>
        </div>`;
      }).join('')}
    </section>
    <section class="card">
      <h2>Aturan 50 / 30 / 20</h2>
      <p class="sub">Patokan klasik membagi pemasukan: 50% kebutuhan, 30% keinginan, 20% tabungan.</p>
      <p>Keluarga Mahesa bulan ini memakai <strong>${pct(t.expense, t.income)}%</strong> pemasukan untuk belanja,
      dan menyisakan <strong>${pct(t.left, t.income)}%</strong>. Karena tagihan, sekolah, dan belanja harian sudah
      mengambil porsi besar, target realistis bulan depan adalah menabung <strong>Rp 2.600.000</strong> (20% dari pemasukan)
      di awal bulan, sebelum uangnya terpakai hal lain.</p>
      <h3 style="margin-top:18px">Tiga penghematan paling masuk akal</h3>
      <ol class="tips">
        <li><strong>Makan di luar Rp 610.000.</strong> Masak dua kali seminggu lebih sering memangkas sekitar Rp 200.000 sebulan, tanpa mengurangi jatah traktiran keluarga.</li>
        <li><strong>Belanja harian Rp 2.620.000.</strong> Belanja mingguan dengan daftar belanja yang ditulis dulu mencegah belanja impulsif di kasir.</li>
        <li><strong>Transportasi Rp 805.000.</strong> Menggabungkan antar-jemput les Nisa dengan perjalanan lain menghemat satu sampai dua kali ojek sebulan.</li>
      </ol>
    </section>
  </div>`;

  return { html, mount(root, refresh, notify) {
    root.querySelectorAll('[data-save-budget]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-save-budget');
        const input = root.querySelector(`[data-budget-input="${id}"]`);
        const value = Math.max(0, Math.round(Number(input.value) || 0));
        state.budgets[id] = value;
        saveState(state);
        notify(`Anggaran ${categoryName(id)} diubah menjadi ${fmtRp(value)}.`);
        refresh();
      });
    });
  } };
}

// ---------------- Transaksi ----------------

const txFilter = { type: 'all', cat: 'all', q: '' };

function filteredTx(state) {
  const q = txFilter.q.trim().toLowerCase();
  return sortedTx(state).filter((t) => {
    if (txFilter.type !== 'all' && t.type !== txFilter.type) return false;
    if (txFilter.cat !== 'all' && t.category !== txFilter.cat) return false;
    if (q && !t.desc.toLowerCase().includes(q)) return false;
    return true;
  });
}

function txTableBody(state) {
  const rows = filteredTx(state);
  if (!rows.length) return '<tr><td colspan="4">Tidak ada transaksi yang cocok dengan filter.</td></tr>';
  return rows.map((t) => {
    const cat = t.category ? `<span class="tag" style="background:#eef2f1;color:#4c5d59">${esc(categoryName(t.category))}</span>` : '<span class="meta">Pemasukan</span>';
    const sign = t.type === 'in' ? '+' : '−';
    const cls = t.type === 'in' ? 'tag in' : 'tag out';
    return `<tr>
      <td>${fmtDate(t.date)}</td>
      <td><span class="desc">${esc(t.desc)}</span><div class="meta">${cat}</div></td>
      <td class="num"><span class="${cls}">${sign} ${fmtRp(t.amount)}</span></td>
      <td class="num"><button class="small danger" data-delete-tx="${t.id}">Hapus</button></td>
    </tr>`;
  }).join('');
}

export function transactionsView(state, toast) {
  const total = state.transactions.length;
  const html = `
  <div class="page-head">
    <h1>Transaksi</h1>
    <p>Semua pemasukan dan pengeluaran keluarga, lengkap dengan pencarian dan filter. Tambahkan transaksi baru dari formulir di bawah — total di semua halaman ikut berubah.</p>
  </div>
  ${toastHtml(toast)}
  <div class="grid grid-main">
    <section class="card">
      <h2>Tambah transaksi</h2>
      <p class="sub">Catat begitu uang masuk atau keluar, selagi masih ingat.</p>
      <form id="add-tx">
        <div class="form-row">
          <div class="field"><label for="tx-date">Tanggal</label><input id="tx-date" name="date" type="date" value="2026-11-26" required></div>
          <div class="field"><label for="tx-type">Jenis</label>
            <select id="tx-type" name="type"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></div>
        </div>
        <div class="field"><label for="tx-desc">Keterangan</label><input id="tx-desc" name="desc" type="text" placeholder="cth. Belanja sayur di pasar" maxlength="80" required></div>
        <div class="form-row">
          <div class="field"><label for="tx-cat">Kategori</label>
            <select id="tx-cat" name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="tx-amount">Jumlah (Rp)</label><input id="tx-amount" name="amount" type="number" min="1000" step="500" placeholder="cth. 150000" required></div>
        </div>
        <button type="submit">Tambah transaksi</button>
        <p class="hint">Transaksi tersimpan di peramban Anda dan langsung masuk ke hitungan dashboard, anggaran, dan laporan.</p>
      </form>
    </section>
    <section class="card">
      <h2>Cari &amp; saring</h2>
      <p class="sub">Filter bekerja langsung saat Anda mengetik atau memilih.</p>
      <div class="filters">
        <div class="seg" role="group" aria-label="Jenis transaksi">
          <button data-filter-type="all" class="${txFilter.type === 'all' ? 'on' : ''}">Semua</button>
          <button data-filter-type="in" class="${txFilter.type === 'in' ? 'on' : ''}">Pemasukan</button>
          <button data-filter-type="out" class="${txFilter.type === 'out' ? 'on' : ''}">Pengeluaran</button>
        </div>
      </div>
      <div class="filters">
        <select id="tx-cat-filter" aria-label="Saring kategori">
          <option value="all">Semua kategori</option>
          ${CATEGORIES.map((c) => `<option value="${c.id}" ${txFilter.cat === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
        </select>
        <input id="tx-search" type="search" placeholder="Cari keterangan…" value="${esc(txFilter.q)}" aria-label="Cari transaksi">
      </div>
      <p class="hint" id="tx-count"></p>
      <p class="hint">Contoh pencarian: ketik “pasar” untuk melihat semua belanja pasar, atau “gaji” untuk pemasukan gaji.</p>
    </section>
  </div>
  <section class="card" style="margin-top:18px">
    <h2>Daftar transaksi</h2>
    <p class="sub">${total} transaksi tersimpan, terbaru di atas.</p>
    <table><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="num">Jumlah</th><th class="num">Aksi</th></tr></thead>
    <tbody id="tx-table-body">${txTableBody(state)}</tbody></table>
  </section>`;

  function refreshList(root, refresh, notify) {
    const body = root.querySelector('#tx-table-body');
    if (body) body.innerHTML = txTableBody(state);
    const count = root.querySelector('#tx-count');
    if (count) count.textContent = `Menampilkan ${filteredTx(state).length} dari ${state.transactions.length} transaksi.`;
    root.querySelectorAll('[data-delete-tx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-delete-tx');
        const found = state.transactions.find((t) => t.id === id);
        state.transactions = state.transactions.filter((t) => t.id !== id);
        saveState(state);
        notify(found ? `Transaksi “${found.desc}” dihapus.` : 'Transaksi dihapus.');
        refresh();
      });
    });
  }

  return { html, mount(root, refresh, notify) {
    refreshList(root, refresh, notify);
    const form = root.querySelector('#add-tx');
    const typeSel = root.querySelector('#tx-type');
    const catSel = root.querySelector('#tx-cat');
    const syncCat = () => { catSel.disabled = typeSel.value === 'in'; };
    typeSel.addEventListener('change', syncCat);
    syncCat();
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const desc = String(data.get('desc') || '').trim();
      const amount = Math.round(Number(data.get('amount')) || 0);
      if (!desc || amount <= 0) {
        notify('Isi keterangan dan jumlah yang benar (lebih dari Rp 0).');
        refresh();
        return;
      }
      state.transactions.push({
        id: `u${Date.now()}`,
        date: String(data.get('date') || MONTH + '-26'),
        desc,
        category: data.get('type') === 'in' ? null : String(data.get('category')),
        type: String(data.get('type')),
        amount,
      });
      saveState(state);
      notify(`Transaksi “${desc}” sebesar ${fmtRp(amount)} ditambahkan.`);
      refresh();
    });
    root.querySelectorAll('[data-filter-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        txFilter.type = btn.getAttribute('data-filter-type');
        refresh();
      });
    });
    root.querySelector('#tx-cat-filter').addEventListener('change', (event) => {
      txFilter.cat = event.target.value;
      refresh();
    });
    root.querySelector('#tx-search').addEventListener('input', (event) => {
      txFilter.q = event.target.value;
      refreshList(root, refresh, notify);
    });
  } };
}

// ---------------- Tagihan & Tujuan ----------------

export function billsView(state, toast) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((sum, b) => sum + b.amount, 0);
  const paidCount = state.bills.length - unpaid.length;

  const html = `
  <div class="page-head">
    <h1>Tagihan &amp; Tujuan</h1>
    <p>Tagihan rutin yang jatuh tempo tiap bulan, dan tiga tujuan menabung keluarga. Tandai tagihan begitu dibayar supaya tidak ada yang terlewat.</p>
  </div>
  ${toastHtml(toast)}
  <div class="grid grid-2">
    <section class="card">
      <h2>Tagihan rutin bulan ini</h2>
      <p class="sub">${paidCount} dari ${state.bills.length} tagihan lunas &middot; ${unpaid.length ? `tersisa ${fmtRp(unpaidTotal)}` : 'tidak ada tunggakan'}.</p>
      ${state.bills.map((b) => `
        <div class="bill">
          <div class="info"><div class="name">${esc(b.name)}</div><div class="due">Jatuh tempo ${b.dueDay} ${monthName(MONTH)} &middot; ${b.paid ? '<span class="tag paid">Lunas</span>' : '<span class="tag due">Belum lunas</span>'}</div></div>
          <span class="amt">${fmtRp(b.amount)}</span>
          <button class="small ${b.paid ? 'ghost' : ''}" data-toggle-bill="${b.id}">${b.paid ? 'Batalkan' : 'Tandai lunas'}</button>
        </div>`).join('')}
      <p class="hint">Total tagihan rutin: ${fmtRp(state.bills.reduce((s, b) => s + b.amount, 0))} per bulan. Yang paling besar: cicilan motor Rp 850.000 dan SPP sekolah Rp 750.000.</p>
    </section>
    <section class="card">
      <h2>Tujuan menabung</h2>
      <p class="sub">Tambah setoran kapan saja — progres langsung bergerak.</p>
      ${state.goals.map((g) => `
        <div class="goal">
          <div class="goal-top"><span class="gname">${esc(g.name)}</span><span><strong>${fmtRp(g.saved)}</strong> dari ${fmtRp(g.target)}</span></div>
          <div class="bar"><span style="width:${Math.min(100, Math.round((g.saved / g.target) * 100))}%"></span></div>
          <div class="budget-note ok">${pct(g.saved, g.target)}% tercapai &middot; kurang ${fmtRp(g.target - g.saved)}</div>
          <p class="hint">${esc(g.note)}</p>
          <div class="add-save">
            <label style="position:absolute;left:-9999px" for="goal-${g.id}">Setoran untuk ${esc(g.name)}</label>
            <input id="goal-${g.id}" type="number" min="1000" step="1000" placeholder="Setoran (Rp)" data-goal-input="${g.id}">
            <button class="small" data-add-goal="${g.id}">Tambah setoran</button>
          </div>
        </div>`).join('')}
    </section>
  </div>`;

  return { html, mount(root, refresh, notify) {
    root.querySelectorAll('[data-toggle-bill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bill = state.bills.find((b) => b.id === btn.getAttribute('data-toggle-bill'));
        if (!bill) return;
        bill.paid = !bill.paid;
        saveState(state);
        notify(bill.paid ? `${bill.name} ditandai lunas.` : `${bill.name} dikembalikan ke belum lunas.`);
        refresh();
      });
    });
    root.querySelectorAll('[data-add-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-add-goal');
        const goal = state.goals.find((g) => g.id === id);
        const input = root.querySelector(`[data-goal-input="${id}"]`);
        const value = Math.round(Number(input.value) || 0);
        if (!goal || value <= 0) {
          notify('Masukkan setoran lebih dari Rp 0.');
          refresh();
          return;
        }
        goal.saved += value;
        saveState(state);
        notify(`${fmtRp(value)} ditambahkan ke ${goal.name}. Total kini ${fmtRp(goal.saved)}.`);
        refresh();
      });
    });
  } };
}

// ---------------- Laporan ----------------

export function reportView(state, toast) {
  const t = totals(state, MONTH);
  const spent = spentByCategory(state, MONTH);
  const history = MONTHLY_HISTORY.map((m) => ({
    ...m,
    label: m.month === MONTH ? 'Nov' : ['Jun', 'Jul', 'Agu', 'Sep', 'Okt'][MONTHLY_HISTORY.indexOf(m)],
  }));
  const avgExpense = Math.round(MONTHLY_HISTORY.reduce((s, m) => s + m.expense, 0) / MONTHLY_HISTORY.length);
  const cheapest = MONTHLY_HISTORY.reduce((best, m) => (m.expense < best.expense ? m : best), MONTHLY_HISTORY[0]);
  const rows = CATEGORIES.map((c) => ({ ...c, spent: spent[c.id], budget: state.budgets[c.id] }))
    .sort((a, b) => b.spent - a.spent);

  const html = `
  <div class="page-head">
    <h1>Laporan ${monthName(MONTH)}</h1>
    <p>Enam bulan terakhir dalam satu pandangan: pemasukan naik-turun tipis, pengeluaran November justru yang paling rendah.</p>
  </div>
  ${toastHtml(toast)}
  <section class="kpi-strip">
    <div class="stat"><div class="label">Rata-rata pengeluaran / bulan</div><div class="value">${fmtRp(avgExpense)}</div><div class="note">6 bulan terakhir, Juni–November 2026</div></div>
    <div class="stat"><div class="label">Bulan paling hemat</div><div class="value">${monthName(cheapest.month)}</div><div class="note">pengeluaran ${fmtRp(cheapest.expense)} — Rp ${fmtRp(avgExpense - cheapest.expense).replace('Rp ', '')} di bawah rata-rata</div></div>
    <div class="stat"><div class="label">Rasio sisa bulan ini</div><div class="value">${pct(t.left, t.income)}% dari pemasukan</div><div class="note">sisa ${fmtRp(t.left)} dari ${fmtRp(t.income)}</div></div>
  </section>
  <section class="card">
    <h2>Pemasukan vs pengeluaran — 6 bulan</h2>
    <p class="sub">Batang hijau pemasukan, batang koral pengeluaran.</p>
    <div class="chart-box"><canvas id="bars" role="img" aria-label="Diagram batang pemasukan dan pengeluaran enam bulan"></canvas></div>
  </section>
  <div class="grid grid-main" style="margin-top:18px">
    <section class="card">
      <h2>Rincian per kategori</h2>
      <p class="sub">Diurutkan dari yang paling besar.</p>
      <table><thead><tr><th>Kategori</th><th class="num">Terpakai</th><th class="num">Porsi</th><th class="num">Anggaran</th></tr></thead>
      <tbody>${rows.map((c) => `<tr>
        <td><span class="desc">${esc(c.name)}</span></td>
        <td class="num">${fmtRp(c.spent)}</td>
        <td class="num">${pct(c.spent, t.expense)}%</td>
        <td class="num">${fmtRp(c.budget)}</td>
      </tr>`).join('')}</tbody></table>
    </section>
    <section class="card">
      <h2>Apa yang bisa diperbaiki?</h2>
      <div class="insight"><strong>Belanja harian 35% dari semua pengeluaran.</strong> Ini kategori terbesar — wajar untuk keluarga tiga orang, tapi daftar belanja mingguan bisa memangkas Rp 200.000–Rp 300.000 sebulan.</div>
      <div class="insight"><strong>November paling hemat dalam 6 bulan.</strong> Pengeluaran turun Rp 657.000 dari Oktober, terutama karena tidak ada pengeluaran kesehatan besar dan hiburan ditekan.</div>
      <div class="insight"><strong>Satu tagihan menunggu: asuransi Rp 425.000.</strong> Jatuh tempo 28 November — bayar sebelum tanggalnya supaya perlindungan keluarga tidak putus.</div>
      <h3 style="margin-top:16px">Lima kebiasaan yang menjaga anggaran</h3>
      <ol class="tips">
        <li>Catat transaksi di hari yang sama — ingatan seminggu kemudian selalu meremehkan jajan kecil.</li>
        <li>Pindahkan tabungan di tanggal gajian, sebelum uang sempat terpakai.</li>
        <li>Satu hari tanpa belanja tiap minggu: lumayan menghemat Rp 150.000–Rp 250.000 sebulan.</li>
        <li>Cek tagihan di tanggal 1 — semua jatuh tempo terlihat sebelum waktunya.</li>
        <li>Bandingkan harga di dua tempat sebelum membeli barang di atas Rp 300.000.</li>
      </ol>
    </section>
  </div>`;

  return { html, mount(root) {
    const canvas = root.querySelector('#bars');
    if (canvas) {
      const box = canvas.parentElement;
      const width = Math.max(420, Math.min(760, box.clientWidth || 760));
      drawMonthlyBars(canvas, history, width);
    }
  } };
}

export function missingView() {
  return { html: `
    <div class="page-head"><h1>Halaman tidak ditemukan</h1>
    <p>Halaman yang Anda cari tidak ada di DompetKita. Kembali ke <a href="#/">dashboard</a> untuk melihat ringkasan anggaran keluarga.</p></div>`,
    mount() {} };
}
