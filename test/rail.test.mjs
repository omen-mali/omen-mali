import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderRail, railAltText } from '../src/rail.mjs';

for (const theme of ['dark', 'light']) {
  test(`${theme} rail draws all four stops safely`, async () => {
    const svg = await renderRail({ theme });
    assert.match(svg, /viewBox="0 0 846 180"/);
    for (const s of ['Siemens Healthineers', 'SEP – DEC 2026', 'B.Eng., Carleton', 'WHERE THE CODE RAN'])
      assert.ok(svg.includes(s), s);
    assert.equal((svg.match(/<circle[^>]*stroke-dasharray/g) || []).length, 1);
    assert.doesNotMatch(svg, /<script|<animate|https?:\/\/(?!www\.w3\.org)/);
  });
}

test('alt text names the stops in time order', () => {
  const alt = railAltText();
  const i = ['Siemens Healthineers', 'Canada Revenue Agency', 'Magnet Forensics', 'B.Eng.'].map(s => alt.indexOf(s));
  assert.ok(i.every((x, k) => x >= 0 && (k === 0 || x > i[k - 1])), alt);
});
