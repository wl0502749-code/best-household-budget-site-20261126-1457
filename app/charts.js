// Charts as inline SVG strings: a spending donut and an income-vs-spending
// bar chart. No library, no canvas, no network — just geometry.

import { moneyShort } from './format.js';

// Donut of spending by category. slices: [{label, value, color}].
// Returns an SVG string with a legend beside it.
export function donut(slices, total) {
  const size = 150;
  const cx = size / 2;
  const cy = size / 2;
  const r = 60;
  const inner = 39;
  let angle = -Math.PI / 2;
  const paths = [];
  for (const s of slices) {
    if (s.value <= 0) continue;
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    paths.push(
      `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${s.color}"><title>${s.label}: ${moneyShort(s.value)}</title></path>`,
    );
    angle = a1;
  }
  const legend = slices
    .map(
      (s) =>
        `<li><span class="dot" style="background:${s.color}"></span>${s.label}<b>${moneyShort(s.value)}</b></li>`,
    )
    .join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category, total ${moneyShort(total)}" width="${size}" height="${size}">
      ${paths.join('')}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total" font-size="18">${moneyShort(total)}</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-label">spent so far</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Grouped bars: months of income (green) vs spending (terracotta).
// months: [{month, income, spent}].
export function bars(months) {
  const w = 560;
  const h = 150;
  const padL = 46;
  const padB = 26;
  const padT = 12;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent))) * 1.08;
  const plotW = w - padL - 8;
  const plotH = h - padT - padB;
  const slot = plotW / months.length;
  const barW = Math.min(26, slot / 3.4);
  const y = (v) => padT + plotH - (v / max) * plotH;
  const grid = [0.25, 0.5, 0.75, 1]
    .map((f) => {
      const gy = padT + plotH - f * plotH;
      return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - 8}" y2="${gy.toFixed(1)}" class="grid"/><text x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" class="axis">${moneyShort(max * f)}</text>`;
    })
    .join('');
  const barsSvg = months
    .map((m, i) => {
      const x = padL + i * slot + slot / 2;
      return `<rect x="${(x - barW - 3).toFixed(1)}" y="${y(m.income).toFixed(1)}" width="${barW}" height="${(padT + plotH - y(m.income)).toFixed(1)}" rx="3" class="bar-income"><title>${m.month} income ${moneyShort(m.income)}</title></rect>
      <rect x="${(x + 3).toFixed(1)}" y="${y(m.spent).toFixed(1)}" width="${barW}" height="${(padT + plotH - y(m.spent)).toFixed(1)}" rx="3" class="bar-spent"><title>${m.month} spent ${moneyShort(m.spent)}</title></rect>
      <text x="${x.toFixed(1)}" y="${h - 8}" text-anchor="middle" class="axis">${m.month}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Income versus spending, last six months" class="bars">
    ${grid}${barsSvg}
  </svg>
  <p class="chart-key"><span><i class="swatch sw-income"></i>Income</span><span><i class="swatch sw-spent"></i>Spending</span></p>`;
}
