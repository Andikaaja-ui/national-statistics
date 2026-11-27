// Grafik canvas sederhana: batang dan garis. Tanpa pustaka, tanpa jaringan.
var CHART_COLORS = {
  blue: '#1f4e79',
  teal: '#0e7c7b',
  lightBlue: '#5b9bd5',
  red: '#c0392b',
  grid: '#e3e8ef',
  text: '#334155'
};

function setupCanvas(canvas, height) {
  var dpr = window.devicePixelRatio || 1;
  var width = canvas.clientWidth || canvas.parentElement.clientWidth;
  if (!width) width = 640;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  var ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx: ctx, width: width, height: height };
}

function niceMax(values) {
  var max = Math.max.apply(null, values);
  var min = Math.min.apply(null, values);
  var span = max - min;
  if (span <= 0) span = Math.abs(max) || 1;
  var step = Math.pow(10, Math.floor(Math.log10(span)));
  var top = Math.ceil(max / step) * step;
  var bottom = Math.floor(min / step) * step;
  if (bottom > 0 && min >= 0) bottom = 0;
  return { top: top, bottom: bottom };
}

// Grafik batang vertikal dengan label nilai di atas batang.
function drawBarChart(canvas, labels, values, opts) {
  var o = opts || {};
  var h = o.height || 260;
  var s = setupCanvas(canvas, h);
  var ctx = s.ctx, W = s.width, H = s.height;
  var padL = 44, padR = 10, padT = 26, padB = 30;
  var plotW = W - padL - padR, plotH = H - padT - padB;
  var range = niceMax(values.concat([0]));
  var top = range.top, bottom = range.bottom;
  var y0 = padT + plotH * (top / (top - bottom)); // posisi garis nol
  var scale = plotH / (top - bottom);

  ctx.clearRect(0, 0, W, H);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = CHART_COLORS.text;

  // Garis grid dan label sumbu y
  ctx.strokeStyle = CHART_COLORS.grid;
  ctx.lineWidth = 1;
  var steps = 4;
  for (var i = 0; i <= steps; i++) {
    var v = bottom + (top - bottom) * i / steps;
    var y = padT + plotH - (v - bottom) * scale;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(W - padR, y);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(fmt(v, o.decimals === undefined ? 1 : o.decimals), padL - 6, y + 4);
  }

  // Garis nol
  ctx.strokeStyle = '#94a3b8';
  ctx.beginPath();
  ctx.moveTo(padL, y0);
  ctx.lineTo(W - padR, y0);
  ctx.stroke();

  var n = values.length;
  var slot = plotW / n;
  var barW = Math.min(52, slot * 0.6);
  for (var j = 0; j < n; j++) {
    var v2 = values[j];
    var x = padL + j * slot + (slot - barW) / 2;
    var barTop = y0 - v2 * scale;
    var barH = Math.abs(v2 * scale);
    ctx.fillStyle = v2 < 0 ? CHART_COLORS.red : (o.color || CHART_COLORS.blue);
    ctx.fillRect(x, Math.min(barTop, y0), barW, Math.max(barH, 1));
    // Label nilai
    ctx.fillStyle = CHART_COLORS.text;
    ctx.textAlign = 'center';
    var ly = v2 >= 0 ? barTop - 6 : y0 + 14;
    ctx.fillText(fmt(v2, o.decimals === undefined ? 2 : o.decimals) + (o.suffix || ''), x + barW / 2, ly);
    // Label sumbu x
    ctx.fillText(String(labels[j]), x + barW / 2, H - 10);
  }
}

// Grafik garis dengan titik dan label nilai.
function drawLineChart(canvas, labels, values, opts) {
  var o = opts || {};
  var h = o.height || 260;
  var s = setupCanvas(canvas, h);
  var ctx = s.ctx, W = s.width, H = s.height;
  var padL = 44, padR = 16, padT = 26, padB = 30;
  var plotW = W - padL - padR, plotH = H - padT - padB;
  var range = niceMax(values);
  var top = range.top, bottom = range.bottom;
  if (top - bottom < 1) { top += 0.5; bottom -= 0.5; }
  var scale = plotH / (top - bottom);
  function yOf(v) { return padT + plotH - (v - bottom) * scale; }
  function xOf(i) { return padL + (values.length === 1 ? plotW / 2 : i * plotW / (values.length - 1)); }

  ctx.clearRect(0, 0, W, H);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = CHART_COLORS.text;

  ctx.strokeStyle = CHART_COLORS.grid;
  ctx.lineWidth = 1;
  var steps = 4;
  for (var i = 0; i <= steps; i++) {
    var v = bottom + (top - bottom) * i / steps;
    var y = yOf(v);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(W - padR, y);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(fmt(v, o.decimals === undefined ? 1 : o.decimals), padL - 6, y + 4);
  }

  // Isi area di bawah garis
  ctx.beginPath();
  ctx.moveTo(xOf(0), yOf(values[0]));
  for (var j = 1; j < values.length; j++) ctx.lineTo(xOf(j), yOf(values[j]));
  ctx.lineTo(xOf(values.length - 1), padT + plotH);
  ctx.lineTo(xOf(0), padT + plotH);
  ctx.closePath();
  ctx.fillStyle = o.fill || 'rgba(31, 78, 121, 0.10)';
  ctx.fill();

  // Garis
  ctx.beginPath();
  ctx.moveTo(xOf(0), yOf(values[0]));
  for (var k = 1; k < values.length; k++) ctx.lineTo(xOf(k), yOf(values[k]));
  ctx.strokeStyle = o.color || CHART_COLORS.blue;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Titik dan label
  for (var m = 0; m < values.length; m++) {
    var px = xOf(m), py = yOf(values[m]);
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = o.color || CHART_COLORS.blue;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = CHART_COLORS.text;
    ctx.textAlign = 'center';
    ctx.fillText(fmt(values[m], o.decimals === undefined ? 2 : o.decimals) + (o.suffix || ''), px, py - 10);
    ctx.fillText(String(labels[m]), px, H - 10);
  }
}
