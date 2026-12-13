import { test } from 'node:test';
import assert from 'node:assert/strict';
import { phrases, banner, intro, links, rail, experience, mentoring, stack, projects, more, footer } from '../src/content.mjs';

test('phrases match the site', () => assert.deepEqual(phrases, [
  'embedded firmware on STM32', 'real-time systems on QNX',
  'digital data parsers in C#', 'test & build tooling',
  'RAG and developer tooling in TypeScript']));

test('banner bands top to bottom', () => assert.deepEqual(
  banner.bands.map(b => b.layer), ['tooling', 'application', 'real-time', 'firmware']));

test('experience most recent first, past tense', () => {
  assert.deepEqual(experience.map(e => e.company),
    ['Magnet Forensics', 'Canada Revenue Agency', 'Siemens Healthineers']);
  assert.match(experience[0].bullets[1], /^Recovered evidence/);
});

test('stack rows', () => assert.deepEqual(stack.map(r => r.items.length), [7, 9, 8]));

test('no email, no current role', () => {
  const all = JSON.stringify({ banner, intro, links, rail, experience, mentoring, stack, projects, more, footer });
  assert.doesNotMatch(all, /@gmail|mailto:|\bnow\b|\bcurrent\b|\bpresent\b/i);
});
