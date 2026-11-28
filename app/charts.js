// Europe in Numbers — charts drawn by hand as inline SVG. No libraries, no
// network: every bar is computed from the numbers passed in.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Horizontal bar chart. rows: [{ label, value, display, highlight }].
// Returns an SVG string sized to its container (viewBox 640 wide).
export function hbarChart(rows, opts = {}) {
  const max = Math.max(...rows.map((r) => r.value), 0.0001);
  const barH = opts.barHeight ?? 26;
  const gap = opts.gap ?? 9;
  const labelW = opts.labelWidth ?? 118;
  const valueW = 74;
  const W = 640;
  const H = rows.length * (barH + gap) + 6;
  const barMaxW = W - labelW - valueW - 8;
  const base = opts.color ?? '#1a4a9e';
  const hi = opts.highlightColor ?? '#f2c200';

  let out = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.title ?? 'Bar chart')}">`;
  rows.forEach((r, i) => {
    const y = 6 + i * (barH + gap);
    const w = Math.max(2, (r.value / max) * barMaxW);
    const color = r.highlight ? hi : base;
    const labelColor = r.highlight ? '#0b2a5b' : '#17233a';
    out += `<text class="bar-label" x="0" y="${y + barH / 2 + 4.5}" font-weight="${r.highlight ? 700 : 400}" fill="${labelColor}">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y}" width="${w}" height="${barH}" rx="4" fill="${color}"/>`;
    out += `<text class="bar-value" x="${labelW + w + 8}" y="${y + barH / 2 + 4.5}">${esc(r.display ?? r.value)}</text>`;
  });
  out += '</svg>';
  return out;
}

// Paired bars: one country value against the EU average, for a detail page.
export function vsEuChart(label, countryValue, euValue, display, euDisplay, unit) {
  const max = Math.max(countryValue, euValue, 0.0001);
  const W = 640;
  const barH = 30;
  const H = 2 * (barH + 26) + 8;
  const labelW = 130;
  const valueW = 90;
  const barMaxW = W - labelW - valueW - 8;

  const row = (y, text, value, color, disp) => {
    const w = Math.max(2, (value / max) * barMaxW);
    return `<text class="bar-label" x="0" y="${y + barH / 2 + 4.5}">${esc(text)}</text>` +
      `<rect x="${labelW}" y="${y}" width="${w}" height="${barH}" rx="4" fill="${color}"/>` +
      `<text class="bar-value" x="${labelW + w + 8}" y="${y + barH / 2 + 4.5}">${esc(disp)}</text>`;
  };

  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)} compared with the EU average">` +
    row(8, 'This country', countryValue, '#1a4a9e', display) +
    row(8 + barH + 26, 'EU average', euValue, '#f2c200', euDisplay) +
    `</svg><p class="section-note">Values in ${esc(unit)}.</p>`;
}
