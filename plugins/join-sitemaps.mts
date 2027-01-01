/**
 * Docusaurus writes one sitemap for each language. This puts them into the one at the root, every address with its ten
 * sisters beside it, and removes the others. `yarn build` runs it straight after the build.
 */
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import LANGUAGES from '../src/data/language-names.json' with { type: 'json' };

const SITE = 'https://tilawah-docs.aoneahsan.com';
const locales = Object.keys(LANGUAGES) as (keyof typeof LANGUAGES)[];
const fileOf = (locale: string) => path.join('build', locale === 'en' ? '' : locale, 'sitemap.xml');
const homeOf = (locale: string) => `${SITE}${locale === 'en' ? '' : `/${locale}`}`;

/** Each address without its language, and the day it last changed. */
const read = (locale: string) =>
  new Map(
    [...readFileSync(fileOf(locale), 'utf8').matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(([, loc = '', day = '']) => [
      loc.slice(homeOf(locale).length),
      day,
    ])
  );
const maps = new Map(locales.map((locale) => [locale, read(locale)]));
const pages = [...(maps.get('en')?.keys() ?? [])];
if (pages.length === 0) throw new Error('join-sitemaps: the English sitemap lists nothing.');
for (const [locale, map] of maps)
  if (map.size !== pages.length || pages.some((page) => !map.has(page)))
    throw new Error(`join-sitemaps: ${locale} lists ${map.size} pages and English ${pages.length}, or other ones.`);

const urls = locales.flatMap((locale) =>
  pages.map((page) => {
    const sisters = [...locales.map((other) => [LANGUAGES[other].htmlLang, homeOf(other)]), ['x-default', SITE]]
      .map(([tag, home]) => `<xhtml:link rel="alternate" hreflang="${tag}" href="${home}${page}"/>`)
      .join('');
    return `<url><loc>${homeOf(locale)}${page}</loc><lastmod>${maps.get(locale)?.get(page)}</lastmod>${sisters}</url>`;
  })
);
writeFileSync(
  fileOf('en'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
);
for (const locale of locales) if (locale !== 'en' && existsSync(fileOf(locale))) rmSync(fileOf(locale));
process.stdout.write(`join-sitemaps: ${urls.length} addresses in ${locales.length} languages\n`);
