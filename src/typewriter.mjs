import { esc, MONO } from './svg.mjs';
import { themes } from './tokens.mjs';

const TYPE = 0.055; // seconds per character, typed and deleted
const HOLD = 1.8;

export function timeline(phrases) {
  const slots = [];
  let start = 0;
  for (const p of phrases) {
    slots.push({ start, n: p.length });
    start += 0.11 * p.length + 2.13; // type + hold + delete + 0.33 s gap
  }
  return { cycle: start, slots };
}

// Each character is its own <text> with opacity keyframes, so nothing is painted over the graph paper.
export function typewriter({ phrases, x, baseline, size, theme, animated }) {
  const c = themes[theme];
  const adv = 0.6 * size;
  const x0 = x + 2 * adv;
  const { cycle, slots } = timeline(phrases);
  const pct = (t) => `${((t / cycle) * 100).toFixed(3)}%`;
  const base = [], anim = [], chars = [];
  const caret = [];
  let k = 0;

  phrases.forEach((p, i) => {
    const { start, n } = slots[i];
    const del = start + TYPE * n + HOLD;
    [...p].forEach((ch, j) => {
      if (ch === ' ') return;
      const cls = `tw-c${k++}`;
      chars.push(`<text class="${cls}" x="${(x0 + j * adv).toFixed(1)}" y="${baseline}">${esc(ch)}</text>`);
      if (i > 0) base.push(`.${cls}{opacity:0}`);
      const on = start + (j + 1) * TYPE, off = del + (n - j) * TYPE;
      anim.push(`@keyframes ${cls}{0%{opacity:0}${pct(on)}{opacity:1}${pct(off)}{opacity:0}100%{opacity:0}}.${cls}{animation:${cls} ${cycle.toFixed(3)}s step-end infinite}`);
    });
    const w = (n * adv).toFixed(1);
    caret.push(
      `${pct(start)}{transform:translateX(0);animation-timing-function:steps(${n},end)}`,
      `${pct(start + TYPE * n)}{transform:translateX(${w}px);animation-timing-function:step-end}`,
      `${pct(del)}{transform:translateX(${w}px);animation-timing-function:steps(${n},end)}`,
      `${pct(del + TYPE * n)}{transform:translateX(0);animation-timing-function:step-end}`,
    );
  });

  base.push(`.tw-caret{transform:translateX(${(phrases[0].length * adv).toFixed(1)}px)}`);
  let css = base.join('');
  if (animated) {
    css += anim.join('')
      + `@keyframes tw-caret{${caret.join('')}100%{transform:translateX(0)}}.tw-caret{animation:tw-caret ${cycle.toFixed(3)}s infinite}`
      + '@keyframes tw-blink{0%{opacity:1}50%{opacity:0}100%{opacity:0}}.tw-blink{animation:tw-blink 1.1s step-end infinite}'
      + '@media (prefers-reduced-motion: reduce){*{animation:none!important}}';
  }

  const svg = `<g font-family="${MONO}" font-size="${size}" fill="${c.muted}">`
    + `<text x="${x}" y="${baseline}" fill="${c.subtle}">→</text>${chars.join('')}`
    + `<g class="tw-caret"><rect class="tw-blink" x="${x0.toFixed(1)}" y="${baseline - 13}" width="8" height="16" fill="${c.fg}"/></g></g>`;
  return { css, svg };
}
