import { themes } from './tokens.mjs';
import { banner, phrases } from './content.mjs';
import { mark } from './mark.mjs';
import { fontFace } from './fonts.mjs';
import { typewriter } from './typewriter.mjs';
import { esc, monoWidth, MONO, SANS } from './svg.mjs';

const W = 846, H = 300, BAR = 36;

// Greedy wrap by character count: SVG text has no line breaking.
function wrap(text, max) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const cur = lines[lines.length - 1];
    if (cur && (cur + ' ' + word).length > max) lines.push(word);
    else lines[lines.length - 1] = cur ? `${cur} ${word}` : word;
  }
  return lines;
}
const BAND = { x: 402, w: 408, h: 36, ys: [108, 150, 192, 234] };

export async function renderBanner({ theme, animated }) {
  const c = themes[theme];
  const tw = typewriter({ phrases, x: 36, baseline: 264, size: 14, theme, animated });
  const bandText = banner.bands.flatMap((b) => [b.layer, b.stack, b.place]).join('');
  const faces = await Promise.all([
    fontFace('sans', 400, banner.line),
    fontFace('sans', 600, banner.name),
    fontFace('mono', 400, banner.title + banner.location + bandText + '→' + phrases.join('')),
    fontFace('mono', 500, banner.kicker),
  ]);

  const dotX = 832 - monoWidth(banner.location.length, 11, 0.08) - 13;
  // Body ellipse: 75% x 95% of the body box, centred at 70% / 40%.
  const cx = 0.7 * W, cy = BAR + 0.4 * (H - BAR), rx = 0.75 * W, ry = 0.95 * (H - BAR);

  let css = faces.join('') + tw.css
    + '.ping{transform-box:fill-box;transform-origin:center}';
  if (animated) {
    css += '@keyframes ping{0%{transform:scale(1);opacity:.5}100%{transform:scale(2.6);opacity:0}}'
      + '.ping{animation:ping 2.4s cubic-bezier(0,0,.2,1) infinite}'
      + '@media (prefers-reduced-motion: reduce){.ping{animation:none}}';
  }

  const [kSlash, ...kRest] = banner.kicker.split(' ');
  const bands = banner.bands.map((b, i) => {
    const y = BAND.ys[i], ty = y + 22;
    return `<rect x="${BAND.x + 0.5}" y="${y + 0.5}" width="${BAND.w - 1}" height="${BAND.h - 1}" rx="6" fill="${c.bg}" stroke="${c.lineStrong}"/>`
      + `<text x="414" y="${ty}" font-size="13" fill="${c.fg}">${esc(b.layer)}</text>`
      + `<text x="516" y="${ty}" font-size="12" fill="${c.muted}">${esc(b.stack)}</text>`
      + `<text x="798" y="${ty}" font-size="11" letter-spacing="0.66" text-anchor="end" fill="${c.subtle}">${esc(b.place)}</text>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
    + `<style>${css}</style>`
    + '<defs>'
    + `<pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="${c.grid}"/></pattern>`
    + `<radialGradient id="fadeG" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${rx}" gradientTransform="translate(${cx} ${cy}) scale(1 ${(ry / rx).toFixed(4)}) translate(${-cx} ${-cy})">`
    + '<stop offset="0.3" stop-color="#fff"/><stop offset="0.8" stop-color="#fff" stop-opacity="0"/></radialGradient>'
    + `<mask id="fade"><rect x="0" y="${BAR}" width="${W}" height="${H - BAR}" fill="url(#fadeG)"/></mask>`
    + `<clipPath id="win"><rect x="0" y="0" width="${W}" height="${H}" rx="14"/></clipPath>`
    + '</defs>'
    + `<g clip-path="url(#win)">`
    + `<rect width="${W}" height="${H}" fill="${c.bg}"/>`
    + `<rect x="0" y="${BAR}" width="${W}" height="${H - BAR}" fill="url(#grid)" mask="url(#fade)"/>`
    + `<rect width="${W}" height="${BAR}" fill="${c.surface}"/>`
    + `<path d="M0 ${BAR - 0.5}H${W}" stroke="${c.line}"/>`
    + '</g>'
    + `<circle cx="19" cy="18" r="5" fill="${c.windowClose}"/><circle cx="35" cy="18" r="5" fill="${c.windowMinimize}"/><circle cx="51" cy="18" r="5" fill="${c.windowZoom}"/>`
    + `<g font-family="${MONO}">`
    + `<text x="70" y="22" font-size="12" fill="${c.muted}">${esc(banner.title)}</text>`
    + `<text x="832" y="22" font-size="11" letter-spacing="0.88" text-anchor="end" fill="${c.subtle}">${esc(banner.location)}</text>`
    + bands
    + `<text x="36" y="125" font-size="11" font-weight="500" letter-spacing="0.88" fill="${c.subtle}"><tspan fill="${c.muted}">${esc(kSlash)}</tspan> ${esc(kRest.join(' '))}</text>`
    + '</g>'
    + `<circle class="ping" cx="${dotX.toFixed(1)}" cy="18" r="3.5" fill="${c.ok}" opacity=".5"/><circle cx="${dotX.toFixed(1)}" cy="18" r="3.5" fill="${c.ok}"/>`
    + mark({ x: 36, y: 66, width: 92, theme })
    + `<text x="36" y="175" font-family="${SANS}" font-size="48" font-weight="600" letter-spacing="-1.68" fill="${c.fg}">${esc(banner.name)}</text>`
    + `<text font-family="${SANS}" font-size="16" fill="${c.muted}">${wrap(banner.line, 38).map((l, i) => `<tspan class="line" x="36" y="${210 + 24 * i}">${esc(l)}</tspan>`).join('')}</text>`
    + tw.svg
    + `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="${c.lineStrong}"/>`
    + '</svg>';
}

// Built from content so it can't drift: every word the banner draws.
export function bannerAltText() {
  const sentence = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
  const role = sentence(banner.kicker.replace(/^\/\/\s*/, '').replace(' · ', ', '));
  const layers = banner.bands.map((b) => `${b.layer} (${b.stack.replace(/ · /g, ', ')}, ${b.place})`).join(', ');
  return `Terminal window ${banner.title}, ${banner.location}. ${banner.name}. ${role}. ${banner.line} `
    + `Layers: ${layers}. Typing: ${phrases.join(', ')}.`;
}
