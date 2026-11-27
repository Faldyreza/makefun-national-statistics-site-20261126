// STATISTIKA — data.js
// Satu-satunya tempat angka tinggal. Setiap angka di bawah ini angka riil
// dari publikasi resmi, lengkap dengan sumber dan tahunnya. Tidak ada angka
// karangan: angka yang tidak terverifikasi tidak masuk ke file ini.
// Sumber utama: BPS (Badan Pusat Statistik), World Bank WDI, Kemendagri,
// Kementerian Ketenagakerjaan (Kemnaker) / SK Gubernur.

const STAT = {
  country: 'Indonesia',
  updated: '27 November 2026',

  // ---- Ringkasan utama (dashboard) ----
  headline: [
    { key: 'populasi', label: 'Penduduk', value: '284,4 jt', note: 'Proyeksi tengah tahun 2025', source: 'BPS' },
    { key: 'pdb', label: 'PDB nominal', value: 'US$ 1,45 tn', note: '2025, harga berlaku', source: 'World Bank WDI' },
    { key: 'pdbKapita', label: 'PDB per kapita', value: 'US$ 5.083', note: '2025', source: 'BPS' },
    { key: 'tumbuh', label: 'Pertumbuhan ekonomi', value: '5,11%', note: '2025 (y-on-y)', source: 'BPS' },
    { key: 'inflasi', label: 'Inflasi (rata-rata)', value: '1,9%', note: '2025', source: 'World Bank WDI' },
    { key: 'pengangguran', label: 'Pengangguran terbuka', value: '4,85%', note: 'Agustus 2025', source: 'BPS Sakernas' },
  ],

  // ---- Penduduk (BPS, proyeksi tengah tahun; 2020 = Sensus Penduduk) ----
  population: {
    unit: 'juta jiwa',
    series: [
      { year: 2020, value: 270.2, measure: 'Sensus Penduduk' },
      { year: 2021, value: 273.0, measure: 'Proyeksi tengah tahun' },
      { year: 2022, value: 276.0, measure: 'Proyeksi tengah tahun' },
      { year: 2023, value: 278.7, measure: 'Proyeksi tengah tahun' },
      { year: 2024, value: 281.6, measure: 'Proyeksi tengah tahun' },
      { year: 2025, value: 284.4, measure: 'Proyeksi tengah tahun' },
    ],
    source: 'BPS',
    note: 'Angka dibulatkan ke 0,1 juta jiwa.',
  },

  // ---- Struktur umur 2025 (BPS, proyeksi umur-jenis kelamin) ----
  ageGroups: [
    { group: '0–14 tahun', share: 23.5, count: '66,7 jt', desc: 'Anak-anak' },
    { group: '15–64 tahun', share: 69.0, count: '196,1 jt', desc: 'Usia kerja' },
    { group: '65+ tahun', share: 7.6, count: '21,6 jt', desc: 'Lansia' },
  ],
  ageSource: 'BPS, proyeksi umur 2025',

  lifeExpectancy: { total: 71.3, male: 69.2, female: 73.4, year: 2024, source: 'World Bank WDI' },
  urbanShare: { value: 59.4, year: 2025, source: 'World Bank WDI' },
  populationGrowth: { value: 0.78, year: 2025, source: 'World Bank WDI' },
  fertility: { value: 2.12, year: 2024, source: 'World Bank WDI' },

  // ---- Sebaran pulau (Kemendagri, Data Kependudukan Bersih Sem II 2025) ----
  islands: [
    { island: 'Jawa', share: 55.6 },
    { island: 'Sumatera', share: 21.9 },
    { island: 'Sulawesi', share: 7.4 },
    { island: 'Kalimantan', share: 6.2 },
    { island: 'Bali & Nusa Tenggara', share: 5.6 },
    { island: 'Papua', share: 2.0 },
    { island: 'Maluku', share: 1.2 },
  ],
  islandSource: 'Kemendagri, DKB Semester II 2025',

  // ---- Ekonomi: pertumbuhan PDB (BPS, % y-on-y) ----
  gdpGrowth: {
    unit: '% per tahun',
    series: [
      { year: 2019, value: 5.02 },
      { year: 2020, value: -2.07 },
      { year: 2021, value: 3.69 },
      { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 },
      { year: 2025, value: 5.11 },
    ],
    source: 'BPS',
  },

  // ---- PDB nominal (World Bank WDI, miliar US$ harga berlaku) ----
  gdpNominal: {
    unit: 'miliar US$',
    series: [
      { year: 2021, value: 1186.5 },
      { year: 2022, value: 1319.1 },
      { year: 2023, value: 1371.2 },
      { year: 2024, value: 1396.3 },
      { year: 2025, value: 1445.6 },
    ],
    source: 'World Bank WDI',
  },
  gdpRupiah: { value: 'Rp 23.821,1 triliun', year: 2025, source: 'BPS' },

  // ---- Sektor terbesar 2025 (BPS): lima sektor, bersama 63,92% PDB ----
  sectors: [
    'Industri pengolahan',
    'Perdagangan besar dan eceran',
    'Pertanian, kehutanan, dan perikanan',
    'Konstruksi',
    'Pertambangan dan penggalian',
  ],
  sectorShare: '63,92% dari PDB',
  sectorSource: 'BPS, 2025',

  // ---- Perdagangan (BPS, miliar US$) ----
  trade: {
    unit: 'miliar US$',
    series: [
      { year: 2021, exports: 231.5, imports: 196.2 },
      { year: 2022, exports: 292.0, imports: 237.4 },
      { year: 2023, exports: 258.9, imports: 221.9 },
      { year: 2024, exports: 264.7, imports: 233.7 },
      { year: 2025, exports: 282.9, imports: 241.9 },
    ],
    surplus2025: 'US$ 41,05 miliar',
    source: 'BPS',
    note: 'Surplus perdagangan tercatat 68 bulan berturut-turut sejak Mei 2020 (per Des 2025).',
  },

  // ---- Inflasi CPI rata-rata tahunan (BPS / World Bank WDI) ----
  inflation: {
    unit: '% per tahun',
    series: [
      { year: 2021, value: 1.87 },
      { year: 2022, value: 5.51 },
      { year: 2023, value: 2.61 },
      { year: 2024, value: 1.57 },
      { year: 2025, value: 1.9 },
    ],
    source: 'BPS / World Bank WDI',
    note: 'Rata-rata tahunan. Inflasi akhir tahun (Des 2025, y-on-y) 2,9%.',
  },

  // ---- Pengangguran terbuka, Agustus (BPS Sakernas) ----
  unemployment: {
    unit: '% angkatan kerja',
    series: [
      { year: 2021, value: 6.49 },
      { year: 2022, value: 5.86 },
      { year: 2023, value: 5.32 },
      { year: 2024, value: 4.91 },
      { year: 2025, value: 4.85 },
    ],
    source: 'BPS Sakernas (Agustus)',
  },

  // ---- Kemiskinan, September (BPS) ----
  poverty: {
    unit: '% penduduk',
    series: [
      { year: 2021, value: 9.71 },
      { year: 2022, value: 9.57 },
      { year: 2023, value: 9.36 },
      { year: 2024, value: 8.57 },
      { year: 2025, value: 8.25 },
    ],
    source: 'BPS (September)',
    latest: { value: 8.07, people: '22,93 jt jiwa', when: 'Maret 2026', source: 'BPS' },
  },

  // ---- Tenaga kerja ----
  labour: {
    participation: { value: 68.0, year: 2025, source: 'World Bank WDI', label: 'Tingkat partisipasi angkatan kerja' },
    informal: { value: 57.8, when: 'Agustus 2025', source: 'BPS Sakernas', label: 'Pekerja informal' },
    avgWage: { value: 'Rp 3,33 jt', when: 'Agustus 2025', source: 'BPS Sakernas', label: 'Upah rata-rata buruh/karyawan per bulan' },
  },

  // ---- Provinsi (BPS, proyeksi tengah 2025) ----
  provinces: [
    { name: 'Jawa Barat', capital: 'Bandung', island: 'Jawa', pop: 50759003, density: 1370, area: 37053 },
    { name: 'Jawa Timur', capital: 'Surabaya', island: 'Jawa', pop: 42089271, density: 876, area: 48056 },
    { name: 'Jawa Tengah', capital: 'Semarang', island: 'Jawa', pop: 38233933, density: 1113, area: 34347 },
    { name: 'Sumatera Utara', capital: 'Medan', island: 'Sumatera', pop: 15785800, density: 218, area: 72438 },
    { name: 'Banten', capital: 'Serang', island: 'Jawa', pop: 12537400, density: 1341, area: 9356 },
    { name: 'DKI Jakarta', capital: 'Jakarta', island: 'Jawa', pop: 10678000, density: 16155, area: 662 },
    { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatera', pop: 9522900, density: 284, area: 33571 },
    { name: 'Sumatera Selatan', capital: 'Palembang', island: 'Sumatera', pop: 8928500, density: 103, area: 86772 },
    { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatera', pop: 6811200, density: 76, area: 89901 },
    { name: 'Sumatera Barat', capital: 'Padang', island: 'Sumatera', pop: 5914300, density: 140, area: 42108 },
    { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatera', pop: 5626000, density: 99, area: 56835 },
    { name: 'DI Yogyakarta', capital: 'Yogyakarta', island: 'Jawa', pop: 3781549, density: 1193, area: 3170 },
  ],
  provinceSource: 'BPS, proyeksi tengah 2025',
  provinceNote: '12 provinsi terbesar dari 38 provinsi. Provinsi terkecil: Papua Selatan, 549.651 jiwa (2025, BPS).',

  // ---- UMP 2026 (Kemnaker / SK Gubernur, PP 49/2025) ----
  wages: [
    { province: 'DKI Jakarta', ump: 5729876, change: 6.2 },
    { province: 'Aceh', ump: 3932552, change: 6.7 },
    { province: 'Sumatera Utara', ump: 3228949, change: 7.9 },
    { province: 'Bali', ump: 3207459, change: 7.0 },
    { province: 'Sumatera Barat', ump: 3182955, change: 6.3 },
    { province: 'Banten', ump: 3100881, change: 6.7 },
    { province: 'Jawa Timur', ump: 2446880, change: 6.1 },
    { province: 'DI Yogyakarta', ump: 2417495, change: 6.8 },
    { province: 'Jawa Tengah', ump: 2327386, change: 7.3 },
    { province: 'Jawa Barat', ump: 2317601, change: 5.8 },
  ],
  wageSource: 'Kemnaker / SK Gubernur, berlaku 1 Jan 2026 (PP 49/2025)',
  wageNote: 'UMP tertinggi: DKI Jakarta Rp 5.729.876. UMP terendah: Jawa Barat Rp 2.317.601. UMK tertinggi: Kota Bekasi Rp 5.999.443.',
};

// Daftar sumber lengkap untuk halaman Sumber.
const SOURCES = [
  { publisher: 'BPS — Badan Pusat Statistik', items: 'Proyeksi penduduk tengah tahun 2020–2025; Sensus Penduduk 2020; pertumbuhan PDB 2019–2025; PDB harga berlaku 2025; pengangguran terbuka (Sakernas, Agustus); kemiskinan (September); struktur umur 2025; lima sektor terbesar PDB; ekspor-impor dan neraca perdagangan; upah rata-rata; provinsi tengah 2025.', site: 'bps.go.id' },
  { publisher: 'World Bank — World Development Indicators', items: 'PDB nominal US$ 2021–2025; PDB per kapita; inflasi rata-rata; harapan hidup 2024; pangsa penduduk perkotaan 2025; pertumbuhan penduduk 2025; fertilitas 2024; partisipasi angkatan kerja 2025.', site: 'data.worldbank.org' },
  { publisher: 'Kemendagri — Ditjen Dukcapil', items: 'Data Kependudukan Bersih Semester II 2025: penduduk 288,3 juta jiwa (31 Des 2025); sebaran pulau — Jawa 55,55%, Sumatera 21,88%.', site: 'dukcapil.kemendagri.go.id' },
  { publisher: 'Kementerian Ketenagakerjaan (Kemnaker)', items: 'UMP 2026 untuk 38 provinsi, ditetapkan lewat SK Gubernur berdasarkan PP 49/2025, berlaku 1 Januari 2026.', site: 'kemnaker.go.id' },
  { publisher: 'Catatan metode', items: 'Angka BPS dan World Bank bisa berbeda karena definisi dan metode: BPS memakai proyeksi tengah tahun, World Bank memakai estimasi WDI. Tahun dan sumber ditulis di setiap angka agar tidak tercampur. Angka dibulatkan mengikuti sumbernya.', site: '—' },
];
