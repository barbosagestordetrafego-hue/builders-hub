function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

export function dateRange(startDate, endDate, days = 30) {
  const end = endDate ? new Date(`${endDate}T00:00:00Z`) : new Date();
  const start = startDate ? new Date(`${startDate}T00:00:00Z`) : new Date(end.getTime() - Math.max(days - 1, 0) * 86_400_000);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end) {
    throw new Error('Período inválido. Use datas no formato YYYY-MM-DD e startDate <= endDate.');
  }
  return { start: isoDate(start), end: isoDate(end) };
}

export function googleDateFilter(range) {
  return `segments.date BETWEEN '${range.start}' AND '${range.end}'`;
}

export function metaDateRange(range) {
  return { since: range.start, until: range.end };
}
