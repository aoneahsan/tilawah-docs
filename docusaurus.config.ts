import { createRequire } from 'node:module';
import type { Config, Plugin } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes } from 'prism-react-renderer';
import { existsSync, readFileSync } from 'node:fs';
import { withLastmod } from './plugins/site-dates';
import sitePages from './plugins/site-pages';
import { appPage, LANGUAGES } from './src/data/languages';
import { APP } from './src/data/platforms';

const SITE_URL = 'https://tilawah-docs.aoneahsan.com';
const BLOG_PATH = '/whats-new';
const PERSON = 'https://aoneahsan.com/#person';
const COMPANY = 'https://zaions.com/#organization';

/** Docusaurus reads this file once for each language it builds. */
const locale = process.env.DOCUSAURUS_CURRENT_LOCALE ?? 'en';
/** The few words that live in this file; every other one goes through Docusaurus's own translation files. */
interface SiteWords { readonly title: string; readonly tagline: string; readonly feedTitle: string; readonly feedDescription: string }
const words: SiteWords = locale === 'en'
  ? {
      title: 'Tilawah docs',
      tagline: 'How to learn the Quran with a teacher on Tilawah, how to teach there, and how to connect your own tools.',
      feedTitle: 'What’s new in Tilawah',
      feedDescription: 'What has changed in Tilawah and in these guides, newest first.',
    }
  : (JSON.parse(readFileSync(`./i18n/${locale}/site.json`, 'utf8')) as SiteWords);
const htmlLang = LANGUAGES[locale as keyof typeof LANGUAGES].htmlLang;
const home = locale === 'en' ? '' : `/${locale}`;
const scriptSheet = `./src/css/scripts/${locale}.css`;
/** What the search splits words with. Urdu is written in letters Persian shares. */
const SEARCH: Readonly<Record<string, string>> = { 'zh-Hans': 'zh', 'pt-BR': 'pt', ur: 'fa' };

/** Analytics stay off unless the build is given an id of the right shape. */
const gaId = process.env.GA_TRACKING_ID?.trim() ?? '';
const gtag = /^G-[A-Z0-9]+$/.test(gaId) ? { gtag: { trackingID: gaId, anonymizeIP: true } } : {};

/** The classic theme sets its code colouring up on every page at the start; `src/theme/CodeBlock` does it where there is code. */
const noEarlyPrism = (): Plugin => ({
  name: 'no-early-prism',
  configureWebpack: () => {
    const early = createRequire(import.meta.url).resolve('@docusaurus/theme-classic/lib/prism-include-languages').replace(/\.js$/, '');
    return { resolve: { alias: { [`${early}$`]: false } } };
  },
});

const config: Config = {
  title: words.title,
  tagline: words.tagline,
  favicon: 'img/favicon.svg',
  url: SITE_URL,
  baseUrl: '/',
  baseUrlIssueBanner: false,
  organizationName: 'aoneahsan',
  projectName: 'tilawah-docs',
  // GitHub Pages sends /x on to /x/. With `false`, every address ending in a slash is a 404.
  trailingSlash: true,
  future: { v4: true },
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',
  markdown: { format: 'detect', mdx1Compat: { comments: false, admonitions: false, headingIds: true }, hooks: { onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw' } },
  i18n: {
    defaultLocale: 'en',
    locales: Object.keys(LANGUAGES),
    // Said outright, because a language that is built alone would otherwise be put at the root.
    localeConfigs: Object.fromEntries(Object.entries(LANGUAGES).map(([tag, words]) => [tag, { ...words, baseUrl: tag === 'en' ? '/' : `/${tag}/` }])),
  },

  headTags: [
    { tagName: 'link', attributes: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Person',
            '@id': PERSON,
            name: 'Ahsan Mahmood',
            alternateName: ['aoneahsan', 'AOne Ahsan'],
            url: 'https://aoneahsan.com',
            jobTitle: 'Founder and developer, Zaions',
            worksFor: { '@id': COMPANY },
            sameAs: ['https://github.com/aoneahsan', 'https://www.linkedin.com/in/aoneahsan'],
          },
          {
            '@type': 'Organization',
            '@id': COMPANY,
            name: 'Zaions',
            url: 'https://zaions.com',
            founder: { '@id': PERSON },
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            name: words.title,
            url: `${SITE_URL}${home}/`,
            inLanguage: htmlLang,
            publisher: { '@id': COMPANY },
            author: { '@id': PERSON },
            about: { '@type': 'SoftwareApplication', name: 'Tilawah', url: APP },
          },
        ],
      }),
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: true,
          onInlineTags: 'throw',
          exclude: ['PACKAGES.md', 'MANUAL-TASKS.md', 'search-consoles/**', 'story/**'],
        },
        blog: {
          routeBasePath: 'whats-new',
          blogTitle: 'What’s new',
          blogDescription: 'What has changed in Tilawah and in these guides, newest first. New parts, new pages and new articles, each with a link to the guide that explains it.',
          blogSidebarTitle: 'Lately',
          showReadingTime: false,
          showLastUpdateTime: true,
          onInlineAuthors: 'ignore',
          onInlineTags: 'throw',
          onUntruncatedBlogPosts: 'throw',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: words.feedTitle,
            description: words.feedDescription,
            language: htmlLang,
          },
        },
        pages: false,
        theme: { customCss: ['./src/css/custom.css', ...(existsSync(scriptSheet) ? [scriptSheet] : [])] },
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
          ignorePatterns: ['/tags/**', `${BLOG_PATH}/tags/**`, `${BLOG_PATH}/archive/`, `${BLOG_PATH}/authors/**`, '/search/'].map((path) => home + path),
          createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) =>
            withLastmod(await defaultCreateSitemapItems(params), BLOG_PATH, home),
        },
        ...gtag,
      } satisfies Preset.Options,
    ],
  ],

  plugins: [noEarlyPrism, sitePages({ blogPath: BLOG_PATH })],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: [SEARCH[locale] ?? locale],
        indexPages: false,
        docsRouteBasePath: '/',
        blogRouteBasePath: BLOG_PATH,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchResultLimits: 8,
      },
    ],
  ],

  themeConfig: {
    image: 'img/tilawah-share-1200x630.png',
    colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
    metadata: [
      { name: 'theme-color', content: '#fef6e8', media: '(prefers-color-scheme: light)' },
      { name: 'theme-color', content: '#1c160b', media: '(prefers-color-scheme: dark)' },
    ],
    prism: { theme: themes.github, darkTheme: themes.vsDark, additionalLanguages: ['bash', 'php', 'json'] },
    navbar: {
      title: 'Tilawah docs',
      logo: { alt: '', src: 'img/logo.svg', srcDark: 'img/logo-dark.svg', width: 32, height: 32 },
      items: [
        { to: '/learn', label: 'Learn', position: 'left' },
        { to: '/teach', label: 'Teach', position: 'left' },
        { to: '/developers', label: 'Developers', position: 'left' },
        { to: '/white-label', label: 'White-label', position: 'left' },
        { type: 'custom-language', position: 'right' },
        { href: appPage('/apps', locale), label: 'Get Tilawah', position: 'right', className: 'navbar-get' },
        { href: appPage('', locale), label: 'Open Tilawah', position: 'right', className: 'navbar-open' },
      ],
    },
    docs: { sidebar: { hideable: true, autoCollapseCategories: true } },
    tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
    footer: {
      links: [
        {
          title: 'Guides',
          items: [
            { label: 'Learn', to: '/learn' },
            { label: 'Teach', to: '/teach' },
            { label: 'Your account', to: '/account' },
            { label: 'Questions', to: '/faq' },
            { label: 'Get help', to: '/help' },
          ],
        },
        {
          title: 'Build',
          items: [
            { label: 'Developers', to: '/developers' },
            { label: 'White-label', to: '/white-label' },
            { label: 'Moving to Tilawah', to: '/moving' },
            { label: 'What’s new', to: BLOG_PATH },
          ],
        },
        {
          title: 'Get Tilawah',
          items: [
            { label: 'In your browser', href: appPage('', locale) },
            { label: 'On your home screen', href: appPage('/apps', locale) },
            { label: 'Pricing', href: appPage('/pricing', locale) },
            { label: 'Privacy Policy', href: appPage('/privacy', locale) },
            { label: 'Terms of Service', href: appPage('/terms', locale) },
          ],
        },
        {
          title: 'This site',
          items: [
            { label: 'About the developer', to: '/about-developer' },
            { label: 'More from Zaions', to: '/ecosystem' },
            { label: 'Sitemap', to: '/sitemap' },
            { label: 'Feed', to: '/feed' },
            { label: 'llms.txt', href: `pathname://${home}/llms.txt` },
          ],
        },
      ],
      copyright: `<a href="https://aoneahsan.com" target="_blank" rel="noopener">developed with love by the Zaions team</a>`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
