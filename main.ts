// DompetKita — program penyerahan (Node 22, pustaka standar saja).
//
// Situsnya adalah berkas statis di app/ (HTML, CSS, dan modul ES tanpa langkah
// build). Program ini menyalin app/ dan screenshots/ dari samping berkas ini
// ke direktori keluaran, lalu menulis /output/dossier.json dengan buildDossier
// dari vendor/makefun-frontend.ts — ringkasan yang dibaca juri: screenshot,
// berkas dan byte pada pemuatan pertama, serta sumber situs.
//
// vendor/makefun-frontend.ts dibiarkan apa adanya: penilai mengharuskan
// dossier.json sama persis dengan yang ditulis salinannya sendiri.
// Di luar wadah penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas penilai (lihat RULES.txt): paling banyak 4 screenshot, masing-masing
// paling besar 256 KiB; app/ paling banyak 993 berkas+direktori dan 16 MiB;
// teks dossier dibatasi 160 KiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
