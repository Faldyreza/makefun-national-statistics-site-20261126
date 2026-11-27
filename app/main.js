// STATISTIKA — main.js
// Satu pekerjaan: menghidupkan tiap halaman dari data.js — kartu KPI, grafik,
// tabel, dan tombol pengalih dataset. Tidak mengambil data dari mana pun.

function el(id) { return document.getElementById(id); }

function fmtID(n) { return n.toLocaleString('id-ID'); }

function renderKpis() {
  var box = el('kpis');
  if (!box) return;
  box.innerHTML = STAT.headline.map(function (k, i) {
    return '<div class="kpi' + (i === 0 ? ' accent' : '') + '">' +
      '<div class="k-label">' + k.label + '</div>' +
      '<div class="k-value">' + k.value + '</div>' +
      '<div class="k-note">' + k.note + '</div>' +
      '<div class="k-src">Sumber: ' + k.source + '</div></div>';
  }).join('');
}

function setPressed(btns, active) {
  btns.forEach(function (b) { b.setAttribute('aria-pressed', b === active ? 'true' : 'false'); });
}

function pageIndex() {
  renderKpis();
  var pop = el('chart-population');
  if (pop) barChart(pop, { label: 'Jumlah penduduk Indonesia 2020–2025 (juta jiwa)', series: STAT.population.series, decimals: 1, suffix: '', color: '#0f766e' });
  var isl = el('chart-islands');
  if (isl) hbarChart(isl, STAT.islands.map(function (s) { return { name: s.island, share: s.share }; }), { label: 'Pangsa penduduk menurut pulau, persen, 2025', colors: ['#0f766e', '#12837a', '#2a9d8f', '#5aa79b', '#8fbdb3', '#c2d8d2', '#d97742'] });
}

function pageEkonomi() {
  var box = el('chart-gdp');
  var src = el('gdp-src');
  var bG = el('btn-growth'), bN = el('btn-nominal');
  function showGrowth() {
    barChart(box, { label: 'Pertumbuhan PDB Indonesia 2019–2025 (persen)', series: STAT.gdpGrowth.series, decimals: 2, suffix: '%', color: '#0f766e' });
    src.innerHTML = '<strong>Sumber:</strong> BPS — pertumbuhan PDB 2019–2025. Kontraksi 2020 (-2,07%) adalah dampak pandemi COVID-19.';
  }
  function showNominal() {
    barChart(box, { label: 'PDB nominal Indonesia 2021–2025 (miliar US$)', series: STAT.gdpNominal.series, decimals: 1, suffix: '', color: '#12837a' });
    src.innerHTML = '<strong>Sumber:</strong> World Bank WDI — PDB harga berlaku 2021–2025. BPS mencatat PDB 2025 sebesar Rp 23.821,1 triliun (US$ 5.083 per kapita).';
  }
  if (box) {
    showGrowth();
    bG.addEventListener('click', function () { setPressed([bG, bN], bG); showGrowth(); });
    bN.addEventListener('click', function () { setPressed([bG, bN], bN); showNominal(); });
  }
  var trade = el('chart-trade');
  if (trade) groupedBars(trade, { label: 'Ekspor dan impor Indonesia 2021–2025 (miliar US$)', labelA: 'Ekspor', labelB: 'Impor', series: STAT.trade.series.map(function (p) { return { year: p.year, a: p.exports, b: p.imports }; }) });
}

function pagePenduduk() {
  var age = el('chart-age');
  if (age) hbarChart(age, STAT.ageGroups.map(function (g) { return { name: g.group, share: g.share, extra: g.count + ' jiwa · ' + g.desc }; }), { label: 'Struktur umur penduduk 2025, persen', colors: ['#0f766e', '#12837a', '#d97742'] });
  var urb = el('chart-urban');
  if (urb) donut(urb, STAT.urbanShare.value, 'di perkotaan', '#0f766e');
  var tbody = document.querySelector('#tbl-population tbody');
  if (tbody) {
    tbody.innerHTML = STAT.population.series.map(function (p) {
      return '<tr><td data-value="' + p.year + '">' + p.year + '</td><td data-value="' + p.value + '" class="num">' + fmtID(p.value) + '</td><td>' + p.measure + '</td><td>BPS</td></tr>';
    }).join('');
    makeSortable('tbl-population');
  }
}

function pageDaerah() {
  var tbody = document.querySelector('#tbl-province tbody');
  if (tbody) {
    tbody.innerHTML = STAT.provinces.map(function (p) {
      return '<tr><td><strong>' + p.name + '</strong></td><td>' + p.capital + '</td><td>' + p.island + '</td>' +
        '<td data-value="' + p.pop + '" class="num">' + fmtID(p.pop) + '</td>' +
        '<td data-value="' + p.density + '" class="num">' + fmtID(p.density) + '</td>' +
        '<td data-value="' + p.area + '" class="num">' + fmtID(p.area) + '</td></tr>';
    }).join('');
    makeSortable('tbl-province');
    makeFilter('q-province', 'tbl-province', 'count-province');
    el('count-province').textContent = STAT.provinces.length + ' dari ' + STAT.provinces.length + ' baris';
  }
}

function pageHarga() {
  var box = el('chart-prices');
  var src = el('prices-src');
  var bI = el('btn-inflation'), bU = el('btn-unemployment'), bP = el('btn-poverty');
  function show(which) {
    var data = which === 'inf' ? STAT.inflation : which === 'unemp' ? STAT.unemployment : STAT.poverty;
    lineChart(box, { label: data.source + ' 2021–2025', series: data.series, decimals: 2, suffix: '%', color: which === 'inf' ? '#0f766e' : which === 'unemp' ? '#d97742' : '#0c3b3c' });
    src.innerHTML = '<strong>Sumber:</strong> ' + data.source + ' — ' + (which === 'inf' ? 'inflasi CPI rata-rata tahunan 2021–2025.' : which === 'unemp' ? 'tingkat pengangguran terbuka, Agustus 2021–2025.' : 'tingkat kemiskinan, September 2021–2025.');
  }
  if (box) {
    show('inf');
    bI.addEventListener('click', function () { setPressed([bI, bU, bP], bI); show('inf'); });
    bU.addEventListener('click', function () { setPressed([bI, bU, bP], bU); show('unemp'); });
    bP.addEventListener('click', function () { setPressed([bI, bU, bP], bP); show('pov'); });
  }
  var tbody = document.querySelector('#tbl-wage tbody');
  if (tbody) {
    tbody.innerHTML = STAT.wages.map(function (w) {
      return '<tr><td><strong>' + w.province + '</strong></td>' +
        '<td data-value="' + w.ump + '" class="num">Rp ' + fmtID(w.ump) + '</td>' +
        '<td data-value="' + w.change + '" class="num">+' + w.change.toLocaleString('id-ID', { minimumFractionDigits: 1 }) + '%</td></tr>';
    }).join('');
    makeSortable('tbl-wage');
  }
}

function pageSumber() {
  var list = el('source-list');
  if (list) {
    list.innerHTML = SOURCES.map(function (s) {
      return '<li><span class="pub">' + s.publisher + '</span><br>' + s.items + '</li>';
    }).join('');
  }
}

document.addEventListener('DOMContentLoaded', function () {
  var page = document.body.getAttribute('data-page');
  if (page === 'index') pageIndex();
  else if (page === 'ekonomi') pageEkonomi();
  else if (page === 'penduduk') pagePenduduk();
  else if (page === 'daerah') pageDaerah();
  else if (page === 'harga') pageHarga();
  else if (page === 'sumber') pageSumber();
});
