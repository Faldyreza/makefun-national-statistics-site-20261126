[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Faldyreza/makefun-national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Faldyreza/makefun-national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# STATISTIKA — Indonesia dalam Angka

Situs statistik nasional statis untuk satu negara, **Indonesia**: penduduk, ekonomi, daerah, harga, dan tenaga kerja — semua angka riil dengan sumber dan tahunnya. Entri untuk bounty make.fun [best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539) ($50, top 10 berbagi $50).

## Yang ada di dalamnya

- **Beranda** — dashboard 6 indikator utama (penduduk, PDB, PDB per kapita, pertumbuhan, inflasi, pengangguran) + tren penduduk 2020–2025 + sebaran pulau.
- **Ekonomi** — grafik pertumbuhan PDB 2019–2025 dengan tombol alih ke PDB nominal, grafik ekspor-impor 2021–2025, dan lima sektor terbesar.
- **Penduduk** — struktur umur 2025, harapan hidup, pangsa perkotaan, dan tabel tren penduduk yang bisa diurutkan.
- **Daerah** — tabel 12 provinsi terbesar (penduduk, kepadatan, luas, ibu kota) yang bisa diurutkan dan dicari.
- **Harga & Kerja** — satu grafik dengan tiga dataset yang bisa dialihkan (inflasi, pengangguran, kemiskinan) + tabel UMP 2026 yang bisa diurutkan.
- **Sumber** — daftar lengkap penerbit setiap angka (BPS, World Bank WDI, Kemendagri, Kemnaker) beserta catatan metode.

## Angka-angka kunci (2025, kecuali disebut lain)

| Indikator | Nilai | Sumber |
|---|---|---|
| Penduduk | 284,4 juta jiwa | BPS, proyeksi tengah tahun |
| PDB nominal | US$ 1,45 triliun | World Bank WDI |
| PDB per kapita | US$ 5.083 | BPS |
| Pertumbuhan PDB | 5,11% | BPS |
| Inflasi (rata-rata) | 1,9% | World Bank WDI |
| Pengangguran terbuka | 4,85% (Agu 2025) | BPS Sakernas |
| Kemiskinan | 8,25% (Sep 2025) | BPS |
| Ekspor / impor | US$ 282,9 / 241,9 miliar | BPS |

## Menjalankan

Situs statis tanpa build step dan tanpa jaringan — seluruh data ada di `app/data.js`, grafik digambar sebagai SVG oleh `app/charts.js`, tabel diurutkan/disaring oleh `app/tables.js`:

```sh
# layani app/ di http://localhost:8080
python3 -m http.server 8080 --directory app
```

atau `node serve.ts` bila tersedia. Buka di desktop Chrome maupun HP.

## Menyerahkan (program/v1)

`main.ts` di root menyalin `app/` + `screenshots/` ke `/output` dan menulis `/output/dossier.json` via `buildDossier` dari `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Struktur

```
app/
  index.html       Beranda / dashboard
  ekonomi.html     PDB, perdagangan, sektor
  penduduk.html    Struktur umur, harapan hidup, urbanisasi
  daerah.html      Tabel provinsi
  harga.html       Inflasi, pengangguran, kemiskinan, UMP
  sumber.html      Daftar sumber lengkap
  style.css        Teal dalam + kertas hangat, responsif
  data.js          Semua angka + sumber + tahun
  charts.js        Grafik SVG prosedural (batang, garis, donat)
  tables.js        Urut + saring tabel
  main.js          Menghidupkan tiap halaman dari data.js
screenshots/      4 render browser asli (desktop + HP)
main.ts            Entrypoint program/v1
vendor/
  makefun-frontend.ts  Library make.fun (salinan kit, tidak diubah)
```

## Lisensi

MIT — lihat `LICENSE`.
