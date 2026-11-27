// Routing hash + seluruh logika tampilan situs Statistik Indonesia.
var ROUTES = ['home', 'population', 'economy', 'employment', 'data'];
var rendered = {};

function $(id) { return document.getElementById(id); }

function currentRoute() {
  var h = (location.hash || '#/').replace(/^#\/?/, '');
  return ROUTES.indexOf(h) === -1 ? 'home' : h;
}

function show(route) {
  ROUTES.forEach(function (r) {
    var sec = $('page-' + r);
    if (sec) sec.classList.toggle('active', r === route);
  });
  document.querySelectorAll('.main-nav a').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('data-route') === route);
  });
  window.scrollTo(0, 0);
  drawRouteCharts(route);
}

function drawRouteCharts(route) {
  if (route === 'home') drawHomeChart();
  if (route === 'economy') { drawGdpChart(); drawInflationChart(); }
  if (route === 'employment') { drawUnemploymentChart(); drawPovertyChart(); }
}

// ---------- Beranda ----------
function renderHome() {
  var indicators = [
    { label: 'Jumlah Penduduk', value: fmt(DATA.population.total, 1) + ' juta', note: 'Estimasi 2024' },
    { label: 'PDB', value: fmtTriliun(DATA.gdp.total), note: 'Harga berlaku 2024' },
    { label: 'PDB per Kapita', value: 'Rp ' + fmt(DATA.gdp.perCapita, 1) + ' juta', note: 'Per tahun 2024' },
    { label: 'Inflasi', value: fmt(DATA.inflation[5].value, 2) + '%', note: 'y-on-y, Des 2024' },
    { label: 'Pengangguran Terbuka', value: fmt(DATA.unemployment[5].value, 2) + '%', note: 'Agustus 2024' },
    { label: 'Penduduk Miskin', value: fmt(DATA.poverty[5].value, 2) + '%', note: 'September 2024' },
    { label: 'Indeks Pembangunan Manusia', value: fmt(DATA.hdi.national, 2), note: 'IPM 2024' }
  ];
  $('indicator-cards').innerHTML = indicators.map(function (c) {
    return '<div class="stat-card"><div class="stat-label">' + c.label + '</div>' +
      '<div class="stat-value">' + c.value + '</div>' +
      '<div class="stat-note">' + c.note + '</div></div>';
  }).join('');

  var top = DATA.provinces.slice().sort(function (a, b) { return b.pop - a.pop; }).slice(0, 5);
  $('top-provinces').innerHTML = top.map(function (p, i) {
    var pct = (p.pop / DATA.population.total * 100).toFixed(1).replace('.', ',');
    return '<li><span class="rank">' + (i + 1) + '</span><span class="prov-name">' + p.name + '</span>' +
      '<span class="prov-pop">' + fmt(p.pop, 1) + ' jt (' + pct + '%)</span></li>';
  }).join('');
}

function drawHomeChart() {
  var c = $('chart-gdp-mini');
  if (!c) return;
  var labels = DATA.gdp.growth.map(function (g) { return g.year; });
  var values = DATA.gdp.growth.map(function (g) { return g.value; });
  drawBarChart(c, labels, values, { decimals: 2, suffix: '%', height: 240 });
}

// ---------- Penduduk ----------
function renderPopulation() {
  // Kartu ringkasan
  $('pop-total').textContent = fmt(DATA.population.total, 1) + ' juta';
  $('pop-growth').textContent = fmt(DATA.population.growth, 2) + '%';
  $('pop-density').textContent = fmt(DATA.population.density, 0) + ' jiwa/km²';
  $('pop-sex').textContent = fmt(DATA.population.male, 1) + ' jt : ' + fmt(DATA.population.female, 1) + ' jt';

  // Struktur umur
  $('age-bars').innerHTML = DATA.ageGroups.map(function (g) {
    return '<div class="age-row"><div class="age-label">' + g.label + '</div>' +
      '<div class="age-track"><div class="age-fill" style="width:' + g.share + '%"></div></div>' +
      '<div class="age-value">' + fmt(g.value, 1) + ' jt · ' + fmt(g.share, 1) + '%</div></div>';
  }).join('');

  // Isi filter pulau
  var islands = ['Semua'];
  DATA.provinces.forEach(function (p) { if (islands.indexOf(p.island) === -1) islands.push(p.island); });
  $('pop-island').innerHTML = islands.map(function (i) {
    return '<option value="' + i + '">' + (i === 'Semua' ? 'Semua pulau' : i) + '</option>';
  }).join('');

  filterPopulation();
}

function filterPopulation() {
  var q = ($('pop-search').value || '').toLowerCase();
  var island = $('pop-island').value;
  var rows = DATA.provinces.slice().sort(function (a, b) { return b.pop - a.pop; }).filter(function (p) {
    var okQ = p.name.toLowerCase().indexOf(q) !== -1;
    var okI = island === 'Semua' || p.island === island;
    return okQ && okI;
  });
  var total = 0;
  rows.forEach(function (p) { total += p.pop; });
  $('pop-table-body').innerHTML = rows.map(function (p) {
    var share = (p.pop / DATA.population.total * 100).toFixed(1).replace('.', ',');
    return '<tr><td>' + p.name + '</td><td>' + p.island + '</td>' +
      '<td class="num">' + fmt(p.pop, 1) + '</td>' +
      '<td class="num">' + share + '%</td>' +
      '<td class="num">' + fmt(p.density, 0) + '</td>' +
      '<td class="num">' + fmt(p.ipm, 2) + '</td></tr>';
  }).join('') || '<tr><td colspan="6" class="empty">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>';
  $('pop-count').textContent = rows.length + ' provinsi · total ' + fmt(total, 1) + ' juta jiwa';
}

// ---------- Ekonomi ----------
function renderEconomy() {
  $('eco-gdp').textContent = fmtTriliun(DATA.gdp.total);
  $('eco-percapita').textContent = 'Rp ' + fmt(DATA.gdp.perCapita, 1) + ' juta';
  $('eco-growth').textContent = fmt(DATA.gdp.growth[5].value, 2) + '%';
  $('eco-inflation').textContent = fmt(DATA.inflation[5].value, 2) + '%';

  $('sector-bars').innerHTML = DATA.sectors.map(function (s) {
    return '<div class="sector-row"><div class="sector-label">' + s.name + '</div>' +
      '<div class="sector-track"><div class="sector-fill" style="width:' + s.share + '%"></div></div>' +
      '<div class="sector-value">' + fmt(s.share, 2) + '%</div></div>';
  }).join('');
}

function drawGdpChart() {
  var c = $('chart-gdp');
  if (!c) return;
  drawBarChart(c,
    DATA.gdp.growth.map(function (g) { return g.year; }),
    DATA.gdp.growth.map(function (g) { return g.value; }),
    { decimals: 2, suffix: '%', height: 260 });
}

function drawInflationChart() {
  var c = $('chart-inflation');
  if (!c) return;
  drawLineChart(c,
    DATA.inflation.map(function (g) { return g.year; }),
    DATA.inflation.map(function (g) { return g.value; }),
    { decimals: 2, suffix: '%', color: '#0e7c7b', fill: 'rgba(14, 124, 123, 0.10)', height: 260 });
}

// ---------- Ketenagakerjaan ----------
function renderEmployment() {
  $('emp-tpt').textContent = fmt(DATA.unemployment[5].value, 2) + '%';
  $('emp-poverty').textContent = fmt(DATA.poverty[5].value, 2) + '%';
  $('emp-hdi').textContent = fmt(DATA.hdi.national, 2);
  $('emp-rls').textContent = fmt(DATA.education.rls, 2) + ' tahun';
  $('emp-hls').textContent = fmt(DATA.education.hls, 2) + ' tahun';
  $('emp-literacy').textContent = fmt(DATA.education.literacy, 2) + '%';
  $('poverty-callout').innerHTML = 'Tingkat kemiskinan turun dari <strong>' + fmt(DATA.povertyDetail.mar2024, 2) +
    '% (Maret 2024)</strong> menjadi <strong>' + fmt(DATA.povertyDetail.sep2024, 2) +
    '% (September 2024)</strong> — penurunan 0,46 poin dalam enam bulan.';

  var hdiRows = DATA.provinces.slice().sort(function (a, b) { return b.ipm - a.ipm; }).slice(0, 16);
  $('hdi-table-body').innerHTML = hdiRows.map(function (p, i) {
    var cls = p.ipm >= 80 ? 'badge-high' : (p.ipm >= 70 ? 'badge-mid' : 'badge-low');
    return '<tr><td>' + (i + 1) + '</td><td>' + p.name + '</td>' +
      '<td class="num"><span class="badge ' + cls + '">' + fmt(p.ipm, 2) + '</span></td></tr>';
  }).join('');
}

function drawUnemploymentChart() {
  var c = $('chart-unemployment');
  if (!c) return;
  drawLineChart(c,
    DATA.unemployment.map(function (g) { return g.year; }),
    DATA.unemployment.map(function (g) { return g.value; }),
    { decimals: 2, suffix: '%', color: '#c0392b', fill: 'rgba(192, 57, 43, 0.08)', height: 250 });
}

function drawPovertyChart() {
  var c = $('chart-poverty');
  if (!c) return;
  drawLineChart(c,
    DATA.poverty.map(function (g) { return g.year; }),
    DATA.poverty.map(function (g) { return g.value; }),
    { decimals: 2, suffix: '%', color: '#1f4e79', fill: 'rgba(31, 78, 121, 0.10)', height: 250 });
}

// ---------- Data & Sumber ----------
function renderData() {
  var opts = DATA.provinces.slice().sort(function (a, b) { return b.pop - a.pop; }).map(function (p) {
    return '<option value="' + p.name + '">' + p.name + '</option>';
  }).join('');
  $('cmp-a').innerHTML = opts;
  $('cmp-b').innerHTML = opts;
  $('cmp-a').value = 'Jawa Barat';
  $('cmp-b').value = 'DKI Jakarta';
  updateComparison();

  // Tabel lengkap penduduk
  var all = DATA.provinces.slice().sort(function (a, b) { return b.pop - a.pop; });
  var total = 0;
  all.forEach(function (p) { total += p.pop; });
  $('data-pop-body').innerHTML = all.map(function (p) {
    var share = (p.pop / DATA.population.total * 100).toFixed(1).replace('.', ',');
    return '<tr data-name="' + p.name.toLowerCase() + '"><td>' + p.name + '</td><td>' + p.island + '</td>' +
      '<td class="num">' + fmt(p.pop, 1) + '</td><td class="num">' + share + '%</td>' +
      '<td class="num">' + fmt(p.density, 0) + '</td><td class="num">' + fmt(p.ipm, 2) + '</td></tr>';
  }).join('');
  $('data-pop-total').innerHTML = '<td><strong>Total 38 provinsi (jumlah pembulatan)</strong></td><td></td>' +
    '<td class="num"><strong>' + fmt(total, 1) + '</strong></td><td></td><td></td><td></td>';

  $('data-gdp-body').innerHTML = DATA.gdp.growth.map(function (g) {
    return '<tr><td>' + g.year + '</td><td class="num">' + fmt(g.value, 2) + '%</td></tr>';
  }).join('');
  $('data-inf-body').innerHTML = DATA.inflation.map(function (g) {
    return '<tr><td>' + g.year + '</td><td class="num">' + fmt(g.value, 2) + '%</td></tr>';
  }).join('');
}

function findProvince(name) {
  for (var i = 0; i < DATA.provinces.length; i++) {
    if (DATA.provinces[i].name === name) return DATA.provinces[i];
  }
  return null;
}

function updateComparison() {
  var a = findProvince($('cmp-a').value);
  var b = findProvince($('cmp-b').value);
  if (!a || !b) return;
  function row(label, va, vb, unit) {
    var better = va === vb ? '' : (va > vb ? 'a' : 'b');
    return '<tr><td>' + label + '</td>' +
      '<td class="num' + (better === 'a' ? ' winner' : '') + '">' + va + unit + '</td>' +
      '<td class="num' + (better === 'b' ? ' winner' : '') + '">' + vb + unit + '</td></tr>';
  }
  var shareA = (a.pop / DATA.population.total * 100).toFixed(1).replace('.', ',');
  var shareB = (b.pop / DATA.population.total * 100).toFixed(1).replace('.', ',');
  $('cmp-result').innerHTML =
    '<table class="data-table"><thead><tr><th>Indikator</th><th>' + a.name + '</th><th>' + b.name + '</th></tr></thead><tbody>' +
    row('Penduduk (juta jiwa)', fmt(a.pop, 1), fmt(b.pop, 1), '') +
    row('Pangsa penduduk nasional', shareA, shareB, '%') +
    row('Kepadatan (jiwa/km²)', fmt(a.density, 0), fmt(b.density, 0), '') +
    row('IPM 2024', fmt(a.ipm, 2), fmt(b.ipm, 2), '') +
    '</tbody></table>' +
    '<p class="cmp-note">Angka yang lebih besar ditandai tebal. Perbandingan memakai angka BPS 2024 yang dibulatkan.</p>';
}

function filterDataTable() {
  var q = ($('data-search').value || '').toLowerCase();
  var rows = document.querySelectorAll('#data-pop-body tr');
  var shown = 0;
  rows.forEach(function (tr) {
    var ok = tr.getAttribute('data-name').indexOf(q) !== -1;
    tr.style.display = ok ? '' : 'none';
    if (ok) shown++;
  });
  $('data-count').textContent = shown + ' dari 38 provinsi';
}

// ---------- Mulai ----------
document.addEventListener('DOMContentLoaded', function () {
  renderHome();
  renderPopulation();
  renderEconomy();
  renderEmployment();
  renderData();

  $('pop-search').addEventListener('input', filterPopulation);
  $('pop-island').addEventListener('change', filterPopulation);
  $('data-search').addEventListener('input', filterDataTable);
  $('cmp-a').addEventListener('change', updateComparison);
  $('cmp-b').addEventListener('change', updateComparison);

  window.addEventListener('hashchange', function () { show(currentRoute()); });
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { drawRouteCharts(currentRoute()); }, 200);
  });

  show(currentRoute());
});
