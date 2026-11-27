// Formatting helpers: money and dates, one small job each.

const moneyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const moneyShortFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

// $1,234.56 — used for exact amounts in tables and forms.
export function money(n) {
  return moneyFmt.format(Number(n) || 0);
}

// $1,235 — used for big summary cards where cents add noise.
export function moneyShort(n) {
  return moneyShortFmt.format(Math.round(Number(n) || 0));
}

// 2026-11-24 -> Nov 24
export function shortDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// 2026-11-24 -> Mon, Nov 24
export function longDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

// Whole days from today (2026-11-24 in the demo month) until an ISO date.
export function daysUntil(iso, todayIso) {
  const a = new Date(todayIso + 'T12:00:00');
  const b = new Date(iso + 'T12:00:00');
  return Math.round((b - a) / 86400000);
}

// 0.42 -> 42%
export function pct(n) {
  return Math.round(n * 100) + '%';
}

// Escape text that came from a form before it goes into innerHTML.
export function esc(s) {
  return String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
