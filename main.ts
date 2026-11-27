// STATISTIKA — main.ts (entrypoint program/v1, Node 22, stdlib saja)
//
// Tugas program ini satu: menyerahkan situs statis di app/ beserta
// screenshots/ ke /output, plus dossier.json yang ditulis library make.fun.
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Aturannya: vendor/makefun-frontend.ts dibiarkan apa adanya — scorer
// membangun ulang dossier dengan salinannya sendiri dan membandingkan
// byte demi byte. app/ berisi berkas biasa saja (tanpa symlink), dan
// screenshots/ berisi 3–4 gambar hasil render browser atas situs ini.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(repoRoot, 'app');
const shotsDir = join(repoRoot, 'screenshots');

// Gagal cepat dengan pesan yang jelas bila situsnya belum lengkap,
// daripada membiarkan buildDossier gagal di tengah jalan.
if (!existsSync(join(appDir, 'index.html'))) {
  throw new Error('app/index.html tidak ditemukan di ' + repoRoot);
}
if (!existsSync(shotsDir)) {
  throw new Error('screenshots/ tidak ditemukan di ' + repoRoot);
}

// Bersihkan keluaran lama supaya dua run menghasilkan byte yang sama.
// JANGAN rmSync outDir itu sendiri: di grader, /output writable tapi
// parent-nya (/) read-only, jadi menghapus direktorinya gagal (exit 1).
// Hapus hanya isi outDir — itu cuma butuh tulis di dalam outDir.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

cpSync(appDir, join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
}

// Batas diambil dari gate scorer: teks dossier maks 160 KiB, maks 4
// screenshot @ 256 KiB, app/ maks 993 berkas dan 16 MiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
