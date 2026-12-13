import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderBanner, bannerAltText } from '../src/banner.mjs';
import { phrases } from '../src/content.mjs';
import { themes } from '../src/tokens.mjs';

for (const theme of ['dark', 'light']) for (const animated of [true, false]) {
  test(`${theme} ${animated ? 'animated' : 'still'} is safe and small`, async () => {
    const svg = await renderBanner({ theme, animated });
    assert.match(svg, /viewBox="0 0 846 300"/);
    assert.doesNotMatch(svg, /<script|<animate|<foreignObject|https?:\/\/(?!www\.w3\.org)/);
    assert.ok(Buffer.byteLength(svg) <= 100_000, `${Buffer.byteLength(svg)} bytes`);
    for (const s of ['Momen Ali', 'OTTAWA, ON', 'momen@momenali: ~', 'WI-FI ANALYZER', themes[theme].windowClose, themes[theme].bg])
      assert.ok(svg.includes(s), s);
    assert.equal(/@keyframes/.test(svg), animated);
  });
}

test('animated banner stops under reduced motion', async () => {
  assert.match(await renderBanner({ theme: 'dark', animated: true }), /prefers-reduced-motion: reduce/);
});

test('one-liner wraps to two lines inside the 326px left column', async () => {
  const svg = await renderBanner({ theme: 'dark', animated: false });
  const lines = [...svg.matchAll(/<tspan class="line" x="36"[^>]*>([^<]+)<\/tspan>/g)].map(m => m[1]);
  assert.equal(lines.length, 2);
  assert.equal(lines.join(' '), 'I build software that holds up, from firmware to the tools around it.');
  for (const l of lines) assert.ok(l.length <= 38, l); // Geist 16px averages ~7.6px per char
});

test('alt text carries every drawn word', () => {
  const alt = bannerAltText().toLowerCase();
  for (const w of ['momen', 'ali', 'systems', 'tooling', 'firmware', 'ottawa', 'stm32h745', 'posix', ...phrases.join(' ').toLowerCase().split(' ')])
    assert.ok(alt.includes(w), w);
});
