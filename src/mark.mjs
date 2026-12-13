import { themes } from './tokens.mjs';

// From momenali.com public/icon.svg: 4-unit cells on a 5-unit pitch, 74 x 24.
export const markPaths = {
  fg: 'M20 0h4v4h-4zM25 0h4v4h-4zM35 0h4v4h-4zM20 5h4v4h-4zM30 5h4v4h-4zM40 5h4v4h-4zM20 10h4v4h-4zM30 10h4v4h-4zM40 10h4v4h-4zM20 15h4v4h-4zM30 15h4v4h-4zM40 15h4v4h-4zM20 20h4v4h-4zM30 20h4v4h-4zM40 20h4v4h-4zM55 0h4v4h-4zM60 0h4v4h-4zM65 0h4v4h-4zM70 5h4v4h-4zM55 10h4v4h-4zM60 10h4v4h-4zM65 10h4v4h-4zM70 10h4v4h-4zM50 15h4v4h-4zM70 15h4v4h-4zM55 20h4v4h-4zM60 20h4v4h-4zM65 20h4v4h-4zM70 20h4v4h-4z',
  accent: 'M0 0h4v4h-4zM5 5h4v4h-4zM10 10h4v4h-4zM5 15h4v4h-4zM0 20h4v4h-4z',
};

export function mark({ x, y, width, theme }) {
  const c = themes[theme];
  const s = (width / 74).toFixed(4);
  return `<g transform="translate(${x} ${y}) scale(${s})"><path fill="${c.fg}" d="${markPaths.fg}"/><path fill="${c.accent}" d="${markPaths.accent}"/></g>`;
}
