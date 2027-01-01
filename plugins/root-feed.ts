/** `/feed.xml`: the blog's own RSS file, made to live at the root of the site. */
import { access, copyFile, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const ATOM = 'http://www.w3.org/2005/Atom';
const WAIT_MS = 30_000;
const LOOK_EVERY_MS = 25;

/** Docusaurus runs every `postBuild` at once, so the blog may still be writing. A file that ends in `</rss>` is whole. */
async function readWhole(file: string): Promise<string> {
  const deadline = Date.now() + WAIT_MS;
  for (;;) {
    const text = await readFile(file, 'utf8').catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return '';
      throw error;
    });
    if (text.trimEnd().endsWith('</rss>')) return text;
    if (Date.now() >= deadline) throw new Error(`root-feed: ${file} was not written. The blog's RSS must stay on.`);
    await delay(LOOK_EVERY_MS);
  }
}

/**
 * The feed with a stylesheet address that works from the root and one self link of its own.
 *
 * @throws when the blog's file has another shape, so a broken feed is never written
 */
export function rootFeed(rss: string, selfUrl: string, blogPath: string): string {
  const self = `<atom:link href="${selfUrl}" rel="self" type="application/rss+xml"/>`;
  const feed = rss
    .replace(
      /(<\?xml-stylesheet\b[^?]*?\bhref=)(["'])(.*?)\2/g,
      (_all, head: string, quote: string, href: string) =>
        `${head}${quote}${/^(?:[a-z][a-z\d+.-]*:|\/)/i.test(href) ? href : `${blogPath}/${href}`}${quote}`
    )
    .replace(/<rss\b(?![^>]*xmlns:atom=)([^>]*)>/, `<rss$1 xmlns:atom="${ATOM}">`)
    .replace(/\s*<atom:link\b[^>]*\brel="self"[^>]*\/>/g, '')
    .replace(/<channel>/, `<channel>\n        ${self}`);
  if (feed.split('rel="self"').length !== 2 || !feed.includes('xmlns:atom=')) {
    throw new Error('root-feed: the blog’s RSS has another shape; feed.xml was not written.');
  }
  return feed;
}

/** Writes `/feed.xml`, and the stylesheet's own css beside it so it looks the same as the blog's. */
export async function writeRootFeed(outDir: string, siteUrl: string, blogPath: string, home = ''): Promise<void> {
  const rss = await readWhole(path.join(outDir, blogPath, 'rss.xml'));
  await writeFile(path.join(outDir, 'feed.xml'), rootFeed(rss, `${siteUrl}${home}/feed.xml`, home + blogPath), 'utf8');
  const css = path.join(outDir, blogPath, 'rss.css');
  if (await access(css).then(() => true, () => false)) await copyFile(css, path.join(outDir, 'rss.css'));
}
