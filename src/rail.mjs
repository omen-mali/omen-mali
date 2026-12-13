import { themes } from './tokens.mjs';
import { rail, railKicker } from './content.mjs';
import { fontFace } from './fonts.mjs';
import { esc, MONO, SANS } from './svg.mjs';

const W = 846, H = 180, COL = 195.5, Y = 74.5;

export async function renderRail({ theme }) {
  const c = themes[theme];
  const faces = await Promise.all([
    fontFace('mono', 400, rail.map((r) => r.dates + r.detail).join('')),
    fontFace('mono', 500, railKicker),
    fontFace('sans', 500, rail.map((r) => r.org).join('')),
  ]);
  const [slash, ...rest] = railKicker.split(' ');
  const stops = rail.map((r, i) => {
    const x = 32 + COL * i;
    const marker = r.future
      ? `<circle cx="${x + 5.5}" cy="${Y}" r="5" fill="${c.bg}" stroke="${c.lineStrong}" stroke-dasharray="2 2"/>`
      : `<circle cx="${x + 5.5}" cy="${Y}" r="5.5" fill="${c.fg}"/>`;
    return marker
      + `<text x="${x}" y="104" font-family="${MONO}" font-size="11" letter-spacing="0.88" fill="${c.subtle}">${esc(r.dates)}</text>`
      + `<text x="${x}" y="126" font-family="${SANS}" font-size="15" font-weight="500" fill="${r.future ? c.muted : c.fg}">${esc(r.org)}</text>`
      + `<text x="${x}" y="146" font-family="${MONO}" font-size="12" fill="${c.muted}">${esc(r.detail)}</text>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
    + `<style>${faces.join('')}</style>`
    + `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${c.bg}" stroke="${c.line}"/>`
    + `<text x="32" y="44" font-family="${MONO}" font-size="11" font-weight="500" letter-spacing="0.88" fill="${c.subtle}"><tspan fill="${c.muted}">${esc(slash)}</tspan> ${esc(rest.join(' '))}</text>`
    + `<path d="M32 ${Y}H423" stroke="${c.lineStrong}"/>`
    + `<path d="M423 ${Y}H618.5" stroke="${c.lineStrong}" stroke-dasharray="4 4"/>`
    + stops
    + '</svg>';
}

export function railAltText() {
  return 'Where the code ran, 2025 to 2028: '
    + rail.map((r) => `${r.org} (${r.dates.toLowerCase()}, ${r.detail})`).join(', then ') + '.';
}
