import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ICONS, renderIcon } from '../src/icons.mjs';
import { stack } from '../src/content.mjs';
import { themes } from '../src/tokens.mjs';

test('ICONS covers every stack slug and the link icons', () => {
  for (const s of [...stack.flatMap(r => r.items.map(i => i.slug)), 'mark', 'linkedin', 'resume'])
    assert.ok(ICONS.includes(s), s);
  assert.equal(ICONS.length, 27);
});

for (const theme of ['dark', 'light']) {
  test(`${theme} icons are monochrome fg and safe`, async () => {
    const { fg, accent } = themes[theme];
    for (const slug of ICONS) {
      const svg = await renderIcon(slug, theme);
      assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, slug);
      assert.ok(svg.includes(fg), `${slug} uses fg`);
      const others = (svg.match(/#[0-9a-fA-F]{6}\b/g) || []).filter(h => h !== fg && !(slug === 'mark' && h === accent));
      assert.deepEqual(others, [], slug);
      assert.doesNotMatch(svg, /<script|<animate|https?:\/\/(?!www\.w3\.org)/, slug);
    }
  });
}

test('mark carries right padding like the 24-unit icons', async () => {
  assert.match(await renderIcon('mark', 'dark'), /viewBox="0 0 78 24"/);
});

test('text icons fit the 24-unit box', async () => {
  for (const [slug, name] of [['qnx', 'QNX'], ['xunit', 'xUnit']]) {
    const svg = await renderIcon(slug, 'dark');
    assert.ok(svg.includes(`>${name}<`), slug);
    const size = Number(svg.match(/font-size="([\d.]+)"/)[1]);
    assert.ok(0.6 * size * name.length <= 22, `${slug} ${size}`);
  }
});
