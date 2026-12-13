import { test } from 'node:test';
import assert from 'node:assert/strict';
import { timeline, typewriter } from '../src/typewriter.mjs';
import { phrases } from '../src/content.mjs';

const opts = { phrases, x: 36, baseline: 264, size: 14, theme: 'dark' };

test('cycle', () => {
  const t = timeline(phrases);
  assert.equal(t.slots.length, 5);
  assert.ok(Math.abs(t.cycle - (0.11 * 135 + 5 * 2.13)) < 1e-9);
  assert.equal(t.slots[1].start, t.slots[0].start + 0.11 * 26 + 2.13);
});

test('longest phrase plus caret ends before the bands', () => {
  const adv = 0.6 * 14, end = 36 + 2 * adv + Math.max(...phrases.map(p => p.length)) * adv + 8;
  assert.ok(end <= 398, `ends at ${end}`);
});

test('one keyframes per visible char plus caret', () => {
  const { css } = typewriter({ ...opts, animated: true });
  const chars = phrases.join('').replace(/ /g, '').length;
  assert.equal((css.match(/@keyframes/g) || []).length, chars + 2);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(css, /@keyframes (?!tw-)/);
});

test('still has no animation and shows phrase 0', () => {
  const { css, svg } = typewriter({ ...opts, animated: false });
  assert.doesNotMatch(css, /@keyframes|animation/);
  assert.match(svg, />e</);
});

test('only phrase 0 is visible without animation', () => {
  const { css, svg } = typewriter({ ...opts, animated: false });
  const visible = [...svg.matchAll(/<text class="(tw-c\d+)"[^>]*>([^<]+)</g)]
    .filter(([, cls]) => !new RegExp(`\\.${cls}\\{opacity:0`).test(css))
    .map(([, , ch]) => ch).join('');
  assert.equal(visible, phrases[0].replace(/ /g, ''));
});

test('special characters are escaped', () => {
  const { svg } = typewriter({ ...opts, animated: true });
  assert.match(svg, />&amp;</);
  assert.doesNotMatch(svg, />&</);
});
