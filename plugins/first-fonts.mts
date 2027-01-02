/**
 * Asks for the two typefaces of the first screen from each page's head (`yarn build` runs this after the pages are
 * finished). Found through the stylesheet alone they arrive one after the other, and a phone lays the whole page out
 * again for each. Docusaurus names them by hash, so they are read from the built stylesheet.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FACES = ['readex-pro-latin-wght-normal', 'reem-kufi-latin-wght-normal'];
const SHEET = /<link[^>]*rel=["']?stylesheet["']?[^>]*href=["']?([^"'\s>]+)["']?[^>]*>/;
const build = join(import.meta.dirname, '..', 'build');
const linksOf = new Map<string, string>();

/** The preload links for the faces one stylesheet draws with. */
function links(sheet: string): string {
  const known = linksOf.get(sheet);
  if (known !== undefined) return known;
  const css = readFileSync(join(build, sheet), 'utf8');
  const found = FACES.map((face) => {
    const url = new RegExp(`url\\(["']?([^"')]*${face}-[^"')]*\\.woff2)`).exec(css)?.[1];
    if (!url) throw new Error(`${sheet} has no ${face}`);
    return `<link rel="preload" as="font" type="font/woff2" href="${url}" crossorigin>`;
  }).join('');
  linksOf.set(sheet, found);
  return found;
}

let pages = 0;
for (const name of readdirSync(build, { recursive: true, encoding: 'utf8' })) {
  if (!name.endsWith('.html')) continue;
  const file = join(build, name);
  const html = readFileSync(file, 'utf8');
  const sheet = SHEET.exec(html);
  if (!sheet?.[1] || html.includes(FACES[0]!)) continue;
  writeFileSync(file, html.replace(sheet[0], links(sheet[1]) + sheet[0]));
  pages += 1;
}
if (!pages) throw new Error('No page was given its fonts');
console.log(`first fonts: ${pages} pages`);
