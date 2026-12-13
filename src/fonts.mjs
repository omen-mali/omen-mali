import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';
import { openSync } from 'fontkit';

const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const geist = (w) => root(`node_modules/geist/dist/fonts/geist-sans/Geist-${w}.ttf`);

// JetBrains Mono is vendored from the official release: the npm latin subset lacks "→".
export const FONT_FILES = {
  'sans-400': geist('Regular'),
  'sans-500': geist('Medium'),
  'sans-600': geist('SemiBold'),
  'mono-400': root('vendor/fonts/JetBrainsMono-Regular.ttf'),
  'mono-500': root('vendor/fonts/JetBrainsMono-Medium.ttf'),
};

const NAMES = { sans: 'G', mono: 'J' };
const uniq = (text) => [...new Set(text)].join('');
const fileFor = (family, weight) => {
  const f = FONT_FILES[`${family}-${weight}`];
  if (!f) throw new Error(`no font for ${family} ${weight}`);
  return f;
};

export async function fontFace(family, weight, text) {
  const buf = await subsetFont(readFileSync(fileFor(family, weight)), uniq(text), { targetFormat: 'woff2' });
  return `@font-face{font-family:${NAMES[family]};font-weight:${weight};src:url(data:font/woff2;base64,${buf.toString('base64')}) format("woff2")}`;
}

export async function missingGlyphs(family, weight, text) {
  const font = openSync(fileFor(family, weight));
  return [...uniq(text)].filter((ch) => ch.trim() && !font.hasGlyphForCodePoint(ch.codePointAt(0)));
}
