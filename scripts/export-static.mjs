/**
 * Copies the built Astro homepage into agencygtm.framer.website/, the folder GitHub Pages publishes,
 * so the live page is an exact copy of the new site instead of a second hand-made version.
 *
 * Run after `npm run build` (or use `npm run export:static`, which builds first).
 * GitHub Pages serves the site from /gramscode-website/, so every root-relative path ("/_astro/…",
 * "/favicon.svg", "/#faq") is rewritten to a relative one.
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const built = 'dist/client';
const target = 'agencygtm.framer.website';
const pagesUrl = 'https://olugbogi23.github.io/gramscode-website/';

if (!existsSync(join(built, 'index.html'))) {
  console.error(`No build found in ${built}. Run "npm run build" first.`);
  process.exit(1);
}

// Fresh copy of the hashed assets (CSS, JS, fonts, images, videos).
rmSync(join(target, '_astro'), { recursive: true, force: true });
cpSync(join(built, '_astro'), join(target, '_astro'), { recursive: true });

// Fonts inside the stylesheet: the CSS sits in _astro/ next to them.
for (const file of readdirSync(join(target, '_astro')).filter((f) => f.endsWith('.css'))) {
  const path = join(target, '_astro', file);
  writeFileSync(path, readFileSync(path, 'utf8').replaceAll('url(/_astro/', 'url('));
}

const html = readFileSync(join(built, 'index.html'), 'utf8')
  // Every /_astro/ path, including the second and later sizes in a srcset (after a comma or space).
  .replace(/(["\s,])\/_astro\//g, '$1_astro/')
  .replaceAll('href="/"', 'href="./"')
  .replaceAll('href="/#', 'href="#')
  // Same favicon and share image the live page already publishes; the deploy step rewrites "../" to "./".
  .replace('href="/favicon.svg"', 'href="../framerusercontent.com/images/ingestlead-mark.svg"')
  .replaceAll('https://olugbogi23.github.io/og-image.png', `${pagesUrl}framerusercontent.com/images/ingestlead-og.png`)
  .replace('<meta property="og:type" content="website">', `<meta property="og:type" content="website"><meta property="og:url" content="${pagesUrl}">`);

const leftovers = html.match(/(?:href|src|srcset)="\/(?!\/)[^"]*"|[\s,"]\/_astro\/[^\s,"]*/g);
if (leftovers) {
  console.error(`Root-relative paths left in the page, which would break on GitHub Pages:\n${leftovers.join('\n')}`);
  process.exit(1);
}

writeFileSync(join(target, 'index.html'), html);
console.log(`Exported the homepage to ${target}/index.html with ${readdirSync(join(target, '_astro')).length} assets.`);
