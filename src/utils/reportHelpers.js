export function formatNumber(value) {
  return new Intl.NumberFormat('en-IN').format(value || 0);
}

export function buildCsvRows(rows) {
  return rows.map((row) => row.join(',')).join('\n');
}
