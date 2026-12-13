import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mark } from '../src/mark.mjs';

test('mark is scaled from the 74-unit grid in theme colours', () => {
  const g = mark({ x: 0, y: 0, width: 92, theme: 'dark' });
  assert.ok(g.includes('fill="#ededed"'));
  assert.ok(g.includes('fill="#52a8ff"'));
  assert.ok(g.includes('scale(1.2432'));
});
