import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes } from 'prism-react-renderer';
import { withLastmod } from './plugins/site-dates';
import sitePages from './plugins/site-pages';
import { APP } from './src/data/platforms';

const SITE_URL = 'https://tilawah-docs.aoneahsan.com';
const BLOG_PATH = '/whats-new';
const PERSON = 'https://aoneahsan.com/#person';
const COMPANY = 'https://zaions.com/#organization';

/** Analytics stay off unless the build is given an id of the right shape. */
const gaId = process.env.GA_TRACKING_ID?.trim() ?? '';
const gtag = /^G-[A-Z0-9]+$/.test(gaId) ? { gtag: { trackingID: gaId, anonymizeIP: true } } : {};

const config: Config = {
  title: 'Tilawah docs',
  tagline: 'How to learn the Quran with a teacher on Tilawah, how to teach there, and how to connect your own tools.',
  favicon: 'img/favicon.svg',
  url: SITE_URL,
  baseUrl: '/',
  organizationName: 'aoneahsan',
  projectName: 'tilawah-docs',
  // GitHub Pages sends /x on to /x/. With `false`, every address ending in a slash is a 404.
  trailingSlash: true,
  future: { v4: true },
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',
  markdown: { format: 'detect', mdx1Compat: { comments: false, admonitions: false, headingIds: true }, hooks: { onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw' } },
  i18n: { defaultLocale: 'en', locales: ['en'], localeConfigs: { en: { label: 'English', htmlLang: 'en-GB' } } },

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
            name: 'Tilawah docs',
            url: `${SITE_URL}/`,
            inLanguage: 'en-GB',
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
            title: 'What’s new in Tilawah',
            description: 'What has changed in Tilawah and in these guides, newest first.',
            language: 'en-GB',
          },
        },
        pages: false,
        theme: { customCss: './src/css/custom.css' },
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
          ignorePatterns: ['/tags/**', `${BLOG_PATH}/tags/**`, `${BLOG_PATH}/archive/`, `${BLOG_PATH}/authors/**`, '/search/'],
          createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) =>
            withLastmod(await defaultCreateSitemapItems(params), BLOG_PATH),
        },
        ...gtag,
      } satisfies Preset.Options,
    ],
  ],

  plugins: [sitePages({ blogPath: BLOG_PATH })],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en'],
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
        { href: `${APP}/apps`, label: 'Get Tilawah', position: 'right' },
        { href: APP, label: 'Open Tilawah', position: 'right', className: 'navbar-open' },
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
            { label: 'In your browser', href: APP },
            { label: 'On your home screen', href: `${APP}/apps` },
            { label: 'Pricing', href: `${APP}/pricing` },
            { label: 'Privacy Policy', href: `${APP}/privacy` },
            { label: 'Terms of Service', href: `${APP}/terms` },
          ],
        },
        {
          title: 'This site',
          items: [
            { label: 'About the developer', to: '/about-developer' },
            { label: 'More from Zaions', to: '/ecosystem' },
            { label: 'Sitemap', to: '/sitemap' },
            { label: 'Feed', to: '/feed' },
            { label: 'llms.txt', href: 'pathname:///llms.txt' },
          ],
        },
      ],
      copyright: `<a href="https://aoneahsan.com" target="_blank" rel="noopener">developed with love by the Zaions team</a>`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
