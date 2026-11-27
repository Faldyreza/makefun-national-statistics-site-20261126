// STATISTIKA — tables.js
// Satu pekerjaan: membuat tabel bisa diurutkan dan difilter, tanpa dependensi.

// Klik pada <th data-sort> mengurutkan baris; klik lagi membalik arah.
// data-type="num" membandingkan angka, selain itu teks (id-ID).
function makeSortable(tableId) {
  var table = document.getElementById(tableId);
  if (!table) return;
  var tbody = table.querySelector('tbody');
  var headers = table.querySelectorAll('thead th[data-sort]');
  var dir = 1, lastCol = -1;
  headers.forEach(function (th, idx) {
    th.setAttribute('tabindex', '0');
    th.setAttribute('role', 'button');
    th.setAttribute('aria-sort', 'none');
    function sort() {
      var col = idx, type = th.getAttribute('data-type') || 'text';
      if (lastCol === col) dir = -dir; else { dir = 1; lastCol = col; }
      headers.forEach(function (h) { h.setAttribute('aria-sort', 'none'); h.classList.remove('sorted-asc', 'sorted-desc'); });
      th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
      th.classList.add(dir === 1 ? 'sorted-asc' : 'sorted-desc');
      var rows = Array.prototype.slice.call(tbody.querySelectorAll('tr'));
      rows.sort(function (a, b) {
        var av = a.cells[col].getAttribute('data-value') || a.cells[col].textContent.trim();
        var bv = b.cells[col].getAttribute('data-value') || b.cells[col].textContent.trim();
        if (type === 'num') return (parseFloat(av) - parseFloat(bv)) * dir;
        return av.localeCompare(bv, 'id-ID') * dir;
      });
      rows.forEach(function (r) { tbody.appendChild(r); });
    }
    th.addEventListener('click', sort);
    th.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sort(); } });
  });
}

// Kotak pencari menyaring baris tabel berdasarkan teks di baris itu.
function makeFilter(inputId, tableId, countId) {
  var input = document.getElementById(inputId);
  var table = document.getElementById(tableId);
  if (!input || !table) return;
  var tbody = table.querySelector('tbody');
  input.addEventListener('input', function () {
    var q = input.value.trim().toLowerCase();
    var shown = 0;
    tbody.querySelectorAll('tr').forEach(function (tr) {
      var hit = q === '' || tr.textContent.toLowerCase().indexOf(q) !== -1;
      tr.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    var count = document.getElementById(countId);
    if (count) count.textContent = shown + ' dari ' + tbody.querySelectorAll('tr').length + ' baris';
  });
}
