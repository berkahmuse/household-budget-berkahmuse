[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/berkahmuse/household-budget-berkahmuse/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/berkahmuse/household-budget-berkahmuse/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

# DompetKita — Anggaran Rumah Tangga

DompetKita adalah situs anggaran rumah tangga untuk Keluarga Mahesa (Budi, Sari, dan Nisa, 9 tahun) di Bekasi. Situs statis tanpa langkah build dan tanpa permintaan jaringan: buka `app/index.html` lewat server statis mana pun dan semuanya jalan di peramban, di desktop maupun di ponsel.

## Yang bisa dilakukan

- **Dashboard** — ringkasan November 2026: pemasukan Rp 13.000.000, pengeluaran Rp 7.463.000, sisa Rp 5.537.000, dan Rp 737.000 masih di bawah anggaran. Diagram donat menunjukkan ke mana uang pergi per kategori.
- **Anggaran** — delapan kategori belanja dengan batas masing-masing. Anggaran bisa diubah dan disimpan; bilah progres dan status Aman / Hampir habis / Lewat dihitung ulang langsung.
- **Transaksi** — 33 transaksi tercatat dengan pencarian, filter jenis dan kategori, formulir tambah transaksi, dan tombol hapus. Setiap perubahan langsung mengubah total di semua halaman.
- **Tagihan & Tujuan** — delapan tagihan rutin bulanan yang bisa ditandai lunas, plus tiga tujuan menabung (dana darurat, liburan, DP motor) yang bisa ditambah setorannya.
- **Laporan** — diagram batang pemasukan vs pengeluaran enam bulan (Juni–November 2026), rincian per kategori, dan lima kebiasaan yang menjaga anggaran.

Semua perubahan tersimpan di `localStorage` peramban — tidak ada data yang dikirim ke mana pun.

## Menjalankan

```sh
node serve.ts        # lalu buka http://localhost:8080
```

## Menyerahkan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori keluaran dan menulis `dossier.json` dengan `vendor/makefun-frontend.ts` dari kit.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
