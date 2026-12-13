import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fontFace, missingGlyphs } from '../src/fonts.mjs';
import { phrases, banner, rail } from '../src/content.mjs';

test('every glyph the SVGs draw exists', async () => {
  const mono = ['→ //·–', banner.title, banner.location, banner.kicker, ...phrases,
    ...banner.bands.flatMap(b => [b.layer, b.stack, b.place]),
    ...rail.flatMap(r => [r.dates, r.detail]), 'QNX xUnit'].join('');
  assert.deepEqual(await missingGlyphs('mono', 400, mono), []);
  assert.deepEqual(await missingGlyphs('mono', 500, banner.kicker + 'QNX xUnit'), []);
  assert.deepEqual(await missingGlyphs('sans', 400, banner.line), []);
  assert.deepEqual(await missingGlyphs('sans', 500, rail.map(r => r.org).join('')), []);
  assert.deepEqual(await missingGlyphs('sans', 600, banner.name), []);
});

test('missingGlyphs reports a glyph the font lacks', async () => {
  assert.deepEqual(await missingGlyphs('sans', 400, 'a\u{1F600}'), ['\u{1F600}']);
});

test('subset is small and woff2', async () => {
  const css = await fontFace('mono', 400, phrases.join(''));
  assert.match(css, /font-family:J;font-weight:400;src:url\(data:font\/woff2;base64,/);
  assert.ok(css.length < 30_000, `mono subset ${css.length} bytes`);
});
