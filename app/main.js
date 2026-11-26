// DompetKita — perute hash dan titik masuk situs.
//
//   #/            dashboard
//   #/anggaran    anggaran per kategori
//   #/transaksi   daftar + tambah transaksi
//   #/tagihan     tagihan rutin dan tujuan menabung
//   #/laporan     laporan enam bulan
//
// window.__shotReady bernilai false selama halaman dirender dan true setelah
// tampil, supaya skrip screenshot tahu kapan boleh memotret.

import { loadState } from './data.js';
import {
  dashboardView, budgetView, transactionsView, billsView, reportView, missingView,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.mainnav a')];
const state = loadState();

let toast = '';

function notify(message) {
  toast = message;
}

const ROUTES = {
  '': dashboardView,
  anggaran: budgetView,
  transaksi: transactionsView,
  tagihan: billsView,
  laporan: reportView,
};

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\/?/, '').split('/')[0].split('?')[0];
  const view = ROUTES[route] || missingView;
  const { html, mount } = view(state, toast);
  toast = '';
  app.innerHTML = html;
  for (const link of navLinks) {
    link.classList.toggle('active', link.getAttribute('data-route') === route);
  }
  mount(app, render, notify);
  document.title = route
    ? `${route.charAt(0).toUpperCase() + route.slice(1)} | DompetKita`
    : 'DompetKita — Anggaran Rumah Tangga';
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
