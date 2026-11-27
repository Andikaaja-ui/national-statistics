// Format angka gaya Indonesia: koma untuk desimal, titik untuk ribuan.
function fmt(n, decimals) {
  if (n === null || n === undefined || Number.isNaN(n)) return '—';
  var d = decimals || 0;
  return Number(n).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
}

function fmtJuta(n) {
  return fmt(n, 1) + ' jt';
}

function fmtPersen(n) {
  return fmt(n, 2) + '%';
}

function fmtRibu(n) {
  return fmt(n, 0);
}

function fmtTriliun(n) {
  return 'Rp ' + fmt(n, 0) + ' triliun';
}
