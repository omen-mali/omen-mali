import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { renderBanner, bannerAltText } from '../src/banner.mjs';
import { renderRail } from '../src/rail.mjs';
import { renderIcon } from '../src/icons.mjs';
import { banner, phrases } from '../src/content.mjs';

test('every font-family names a system fallback after the embedded face', async () => {
  const svgs = [await renderBanner({ theme: 'dark', animated: true }), await renderRail({ theme: 'dark' }), await renderIcon('qnx', 'dark')];
  for (const svg of svgs) {
    const fams = [...svg.matchAll(/font-family="([^"]+)"/g)].map(m => m[1]);
    assert.ok(fams.length > 0);
    for (const f of fams) assert.match(f, /^(J, .*monospace|G, .*sans-serif)$/, f);
  }
});

test('banner alt text contains every word in the banner copy', () => {
  const alt = bannerAltText().toLowerCase();
  const copy = [banner.title, banner.location, banner.kicker, banner.name, banner.line,
    ...banner.bands.flatMap(b => [b.layer, b.stack, b.place]), ...phrases].join(' ');
  for (const w of copy.toLowerCase().split(/[\s·/,.]+/).filter(Boolean)) assert.ok(alt.includes(w), w);
});

test('every embedded font ships its licence', () => {
  assert.ok(existsSync('vendor/fonts/OFL.txt'));
  assert.ok(existsSync('vendor/fonts/OFL-Geist.txt'));
});
