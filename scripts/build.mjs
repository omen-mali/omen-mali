import { mkdirSync, writeFileSync } from 'node:fs';
import { renderBanner } from '../src/banner.mjs';
import { renderRail } from '../src/rail.mjs';
import { ICONS, renderIcon } from '../src/icons.mjs';
import { renderReadme } from '../src/readme.mjs';

for (const theme of ['dark', 'light']) {
  mkdirSync(`assets/icons/${theme}`, { recursive: true });
  writeFileSync(`assets/banner-${theme}.svg`, await renderBanner({ theme, animated: true }));
  writeFileSync(`assets/banner-still-${theme}.svg`, await renderBanner({ theme, animated: false }));
  writeFileSync(`assets/rail-${theme}.svg`, await renderRail({ theme }));
  for (const slug of ICONS) writeFileSync(`assets/icons/${theme}/${slug}.svg`, await renderIcon(slug, theme));
}
writeFileSync('README.md', renderReadme());
