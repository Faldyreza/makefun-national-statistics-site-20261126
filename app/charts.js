// STATISTIKA — charts.js
// Menggambar grafik sebagai SVG prosedural dari data.js. Tidak ada library,
// tidak ada gambar luar: semua titik datang dari STAT.

function fmtNum(n, decimals) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals || 0, maximumFractionDigits: decimals || 0 });
}

function svgOpen(w, h, label) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + label + '" preserveAspectRatio="xMidYMid meet">';
}

// Grafik batang vertikal, mendukung nilai negatif (batang turun ke bawah nol).
function barChart(el, opts) {
  var W = 640, H = 252, padL = 46, padR = 12, padT = 26, padB = 34;
  var vals = opts.series.map(function (p) { return p.value; });
  var max = Math.max.apply(null, vals.concat([0]));
  var min = Math.min.apply(null, vals.concat([0]));
  var span = (max - min) || 1;
  var plotH = H - padT - padB, plotW = W - padL - padR;
  var zeroY = padT + (max / span) * plotH;
  var slot = plotW / opts.series.length;
  var bw = Math.min(46, slot * 0.62);
  var out = [svgOpen(W, H, opts.label)];
  // garis nol
  out.push('<line x1="' + padL + '" y1="' + zeroY + '" x2="' + (W - padR) + '" y2="' + zeroY + '" stroke="#0c3b3c" stroke-width="1.5"/>');
  // garis grid atas
  [0.5, 1].forEach(function (f) {
    var y = padT + (1 - f) * plotH;
    out.push('<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="#d8cfba" stroke-width="1"/>');
  });
  opts.series.forEach(function (p, i) {
    var cx = padL + slot * i + slot / 2;
    var h = Math.abs(p.value) / span * plotH;
    var y = p.value >= 0 ? zeroY - h : zeroY;
    var color = p.value < 0 ? '#b3402a' : (opts.color || '#0f766e');
    out.push('<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw + '" height="' + Math.max(h, 2).toFixed(1) + '" rx="3" fill="' + color + '"/>');
    if (p.value < 0) {
      // Nilai negatif: label di dalam batang (putih) supaya tidak menabrak label tahun.
      out.push('<text x="' + cx.toFixed(1) + '" y="' + (y + h - 7).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#fffdf8">' + fmtNum(p.value, opts.decimals == null ? 2 : opts.decimals) + (opts.suffix || '') + '</text>');
    } else {
      out.push('<text x="' + cx.toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2b2b">' + fmtNum(p.value, opts.decimals == null ? 2 : opts.decimals) + (opts.suffix || '') + '</text>');
    }
    out.push('<text x="' + cx.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="12" fill="#5a6b6b">' + p.year + '</text>');
  });
  out.push('</svg>');
  el.innerHTML = out.join('');
}

// Grafik garis dengan titik dan label nilai.
function lineChart(el, opts) {
  var W = 640, H = 252, padL = 46, padR = 16, padT = 30, padB = 34;
  var vals = opts.series.map(function (p) { return p.value; });
  var max = Math.max.apply(null, vals), min = Math.min.apply(null, vals);
  var pad = (max - min) * 0.15 || 1;
  max += pad; min -= pad;
  var plotH = H - padT - padB, plotW = W - padL - padR;
  function X(i) { return padL + (plotW * i) / (opts.series.length - 1); }
  function Y(v) { return padT + plotH * (1 - (v - min) / (max - min)); }
  var out = [svgOpen(W, H, opts.label)];
  [0.25, 0.5, 0.75].forEach(function (f) {
    var y = padT + (1 - f) * plotH;
    out.push('<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="#e3dcc9" stroke-width="1"/>');
  });
  var pts = opts.series.map(function (p, i) { return X(i).toFixed(1) + ',' + Y(p.value).toFixed(1); }).join(' ');
  out.push('<polyline points="' + pts + '" fill="none" stroke="' + (opts.color || '#0f766e') + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>');
  opts.series.forEach(function (p, i) {
    out.push('<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(p.value).toFixed(1) + '" r="4.5" fill="#fffdf8" stroke="' + (opts.color || '#0f766e') + '" stroke-width="2.5"/>');
    out.push('<text x="' + X(i).toFixed(1) + '" y="' + (Y(p.value) - 10).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2b2b">' + fmtNum(p.value, opts.decimals == null ? 2 : opts.decimals) + (opts.suffix || '') + '</text>');
    out.push('<text x="' + X(i).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="12" fill="#5a6b6b">' + p.year + '</text>');
  });
  out.push('</svg>');
  el.innerHTML = out.join('');
}

// Grafik batang berkelompok (dua seri, mis. ekspor vs impor).
function groupedBars(el, opts) {
  var W = 640, H = 268, padL = 52, padR = 12, padT = 30, padB = 52;
  var all = [];
  opts.series.forEach(function (p) { all.push(p.a, p.b); });
  var max = Math.max.apply(null, all) * 1.08;
  var plotH = H - padT - padB, plotW = W - padL - padR;
  var slot = plotW / opts.series.length;
  var bw = Math.min(34, slot * 0.3);
  var out = [svgOpen(W, H, opts.label)];
  out.push('<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#0c3b3c" stroke-width="1.5"/>');
  opts.series.forEach(function (p, i) {
    var cx = padL + slot * i + slot / 2;
    var ha = (p.a / max) * plotH, hb = (p.b / max) * plotH;
    out.push('<rect x="' + (cx - bw - 3).toFixed(1) + '" y="' + (H - padB - ha).toFixed(1) + '" width="' + bw + '" height="' + ha.toFixed(1) + '" rx="3" fill="#0f766e"/>');
    out.push('<rect x="' + (cx + 3).toFixed(1) + '" y="' + (H - padB - hb).toFixed(1) + '" width="' + bw + '" height="' + hb.toFixed(1) + '" rx="3" fill="#d97742"/>');
    out.push('<text x="' + (cx - bw / 2 - 3).toFixed(1) + '" y="' + (H - padB - ha - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2b2b">' + fmtNum(p.a, 0) + '</text>');
    out.push('<text x="' + (cx + bw / 2 + 3).toFixed(1) + '" y="' + (H - padB - hb - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2b2b">' + fmtNum(p.b, 0) + '</text>');
    out.push('<text x="' + cx.toFixed(1) + '" y="' + (H - 28) + '" text-anchor="middle" font-size="12" fill="#5a6b6b">' + p.year + '</text>');
  });
  out.push('<g font-size="12" fill="#1c2b2b"><rect x="' + padL + '" y="' + (H - 14) + '" width="12" height="12" rx="2" fill="#0f766e"/><text x="' + (padL + 17) + '" y="' + (H - 4) + '">' + opts.labelA + '</text><rect x="' + (padL + 120) + '" y="' + (H - 14) + '" width="12" height="12" rx="2" fill="#d97742"/><text x="' + (padL + 137) + '" y="' + (H - 4) + '">' + opts.labelB + '</text></g>');
  out.push('</svg>');
  el.innerHTML = out.join('');
}

// Batang horizontal dengan label persen (struktur umur, sebaran pulau).
function hbarChart(el, rows, opts) {
  var W = 640, rowH = 44, padL = 170, padR = 70, H = rowH * rows.length + 16;
  var out = [svgOpen(W, H, opts.label)];
  rows.forEach(function (r, i) {
    var y = 8 + i * rowH;
    var w = (r.share / 100) * (W - padL - padR);
    out.push('<text x="0" y="' + (y + 22) + '" font-size="13" font-weight="600" fill="#1c2b2b">' + r.name + '</text>');
    out.push('<rect x="' + padL + '" y="' + (y + 6) + '" width="' + Math.max(w, 2).toFixed(1) + '" height="20" rx="4" fill="' + (opts.colors ? opts.colors[i % opts.colors.length] : '#0f766e') + '"/>');
    out.push('<text x="' + (padL + w + 8).toFixed(1) + '" y="' + (y + 22) + '" font-size="13" font-weight="700" fill="#1c2b2b">' + fmtNum(r.share, 1) + '%</text>');
    if (r.extra) out.push('<text x="' + padL + '" y="' + (y + 40) + '" font-size="12" fill="#5a6b6b">' + r.extra + '</text>');
  });
  out.push('</svg>');
  el.innerHTML = out.join('');
}

// Donat sederhana untuk satu pangsa (mis. penduduk perkotaan).
function donut(el, share, label, color) {
  var W = 200, H = 200, r = 78, cx = 100, cy = 100;
  var frac = share / 100;
  var a0 = -Math.PI / 2, a1 = a0 + frac * 2 * Math.PI;
  var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
  var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
  var large = frac > 0.5 ? 1 : 0;
  var out = [svgOpen(W, H, label)];
  out.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#e3dcc9" stroke-width="22"/>');
  out.push('<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '" fill="none" stroke="' + (color || '#0f766e') + '" stroke-width="22"/>');
  out.push('<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" font-size="30" font-weight="800" fill="#0c3b3c">' + fmtNum(share, 1) + '%</text>');
  out.push('<text x="' + cx + '" y="' + (cy + 22) + '" text-anchor="middle" font-size="12" fill="#5a6b6b">' + label + '</text>');
  out.push('</svg>');
  el.innerHTML = out.join('');
}
