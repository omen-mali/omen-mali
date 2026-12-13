import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as si from 'simple-icons';
import { themes } from './tokens.mjs';
import { markPaths } from './mark.mjs';
import { fontFace } from './fonts.mjs';
import { esc, MONO } from './svg.mjs';

const SIMPLE = {
  c: si.siC, cplusplus: si.siCplusplus, stm32: si.siStmicroelectronics, arm: si.siArm,
  raspberrypi: si.siRaspberrypi, linux: si.siLinux, dotnet: si.siDotnet, typescript: si.siTypescript,
  nodejs: si.siNodedotjs, python: si.siPython, sqlite: si.siSqlite, nextjs: si.siNextdotjs,
  mongodb: si.siMongodb, git: si.siGit, githubactions: si.siGithubactions, cmake: si.siCmake,
  jenkins: si.siJenkins, vitest: si.siVitest, jfrog: si.siJfrog,
};
const DEVICON = ['csharp', 'java', 'azuredevops']; // simple-icons dropped these brands
const TEXT = { qnx: 'QNX', xunit: 'xUnit' }; // no usable mark anywhere

// momenali.com src/components/sections/Contact.tsx
const LINKEDIN = 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.5h-4v-4.9c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6v5h-4z';
// Lucide file-text
const RESUME = '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>';

export const ICONS = [...Object.keys(SIMPLE), ...DEVICON, ...Object.keys(TEXT), 'mark', 'linkedin', 'resume'];

const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;

export async function renderIcon(slug, theme) {
  const { fg, accent } = themes[theme];
  if (SIMPLE[slug]) return svg(24, 24, `<path fill="${fg}" d="${SIMPLE[slug].path}"/>`);
  if (DEVICON.includes(slug)) {
    const src = readFileSync(fileURLToPath(new URL(`../vendor/icons/${slug}.svg`, import.meta.url)), 'utf8');
    const d = [...src.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]).join(' ');
    return svg(128, 128, `<path fill="${fg}" d="${d}"/>`);
  }
  if (TEXT[slug]) {
    const name = TEXT[slug];
    const size = Math.min(9, +(22 / (0.6 * name.length)).toFixed(2));
    return svg(24, 24, `<style>${await fontFace('mono', 500, name)}</style>`
      + `<text x="12" y="${(12 + size * 0.36).toFixed(2)}" text-anchor="middle" font-family="${MONO}" font-weight="500" font-size="${size}" fill="${fg}">${esc(name)}</text>`);
  }
  // 4 units of right padding: the 24-unit icons have built-in padding, the mark's ink runs to its edge.
  if (slug === 'mark') return svg(78, 24, `<path fill="${fg}" d="${markPaths.fg}"/><path fill="${accent}" d="${markPaths.accent}"/>`);
  if (slug === 'linkedin') return svg(24, 24, `<path fill="${fg}" d="${LINKEDIN}"/>`);
  if (slug === 'resume') return svg(24, 24, `<g fill="none" stroke="${fg}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${RESUME}</g>`);
  throw new Error(`unknown icon ${slug}`);
}
