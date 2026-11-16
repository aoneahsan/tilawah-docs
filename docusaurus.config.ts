import 'dotenv/config';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// Runs in Node.js — no browser APIs or JSX here.

const SITE_URL = 'https://tilawah-docs.aoneahsan.com';
const APP_URL = 'https://tilawah.aoneahsan.com';
const GITHUB_REPO = 'https://github.com/aoneahsan/tilawah-docs';

// Analytics are env-gated: an absent key skips the provider entirely (OFF by default).
const GA_TRACKING_ID = process.env.GA_TRACKING_ID || '';
// eslint-disable-next-line no-console
console.log(`[tilawah-docs] GA4: ${GA_TRACKING_ID ? 'SET' : 'NOT SET (analytics off)'}`);

const config: Config = {
  title: 'Tilawah Docs',
  tagline: 'Learn the Quran — recorded Tajweed & Tafseer lessons and live one-on-one recitation.',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: SITE_URL,
  baseUrl: '/',

  organizationName: 'aoneahsan',
  projectName: 'tilawah-docs',

  onBrokenLinks: 'throw',

  markdown: {
    mermaid: true,
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          // docs/PACKAGES.md is the fleet's fixed-path dependency record, never a published page.
          // `exclude` replaces the defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'PACKAGES.md',
          ],
          editUrl: `${GITHUB_REPO}/tree/main/`,
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: 'Tilawah Docs Blog',
            description: 'Updates and guides for the Tilawah Quran-learning app.',
            copyright: `Copyright © ${new Date().getFullYear()} Ahsan Mahmood.`,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        ...(GA_TRACKING_ID
          ? {gtag: {trackingID: GA_TRACKING_ID, anonymizeIP: true}}
          : {}),
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    '@getcanary/docusaurus-theme-search-pagefind',
  ],

  plugins: [
    // Silence the one known, benign warning: the Canary search theme loads the
    // pagefind runtime via a dynamic import (webpackIgnore), which the bundler
    // flags as a "Critical dependency". It's expected for this search setup.
    function ignoreCanaryPagefindWarning() {
      return {
        name: 'ignore-canary-pagefind-warning',
        configureWebpack() {
          return {
            ignoreWarnings: [
              (warning: Error) =>
                /Critical dependency: the request of a dependency is an expression/.test(
                  warning.message || '',
                ),
            ],
          };
        },
      };
    },
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Redirect moved URLs here (never delete a live URL).
        redirects: [],
      },
    ],
  ],

  themeConfig: {
    image: 'img/logo.svg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    metadata: [
      {name: 'keywords', content: 'Quran, Tajweed, Tafseer, Quran learning, recitation, Islamic education'},
    ],
    navbar: {
      title: 'Tilawah',
      logo: {
        alt: 'Tilawah logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Docs',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/docs/faq', label: 'FAQ', position: 'left'},
        {
          href: APP_URL,
          label: 'Open the app',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Getting started',
          items: [
            {label: 'Overview', to: '/docs/getting-started/overview'},
            {label: 'For students', to: '/docs/getting-started/for-students'},
            {label: 'For parents', to: '/docs/getting-started/for-parents'},
            {label: 'For teachers', to: '/docs/getting-started/for-teachers'},
          ],
        },
        {
          title: 'Guides',
          items: [
            {label: 'Courses & enrolment', to: '/docs/guides/courses-enrolment'},
            {label: 'Booking a live session', to: '/docs/guides/booking-live-session'},
            {label: 'Quizzes & certificates', to: '/docs/guides/quizzes-certificates'},
            {label: 'FAQ', to: '/docs/faq'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'Open the app', href: APP_URL},
            {label: 'Support the project', href: 'https://aoneahsan.com/payment?project-id=tilawah&project-identifier=com.aoneahsan.tilawah'},
            {label: 'Blog', to: '/blog'},
            // Absolute URLs: emitted after MDX compile, invisible to the link checker.
            {label: 'RSS feed', href: `${SITE_URL}/blog/rss.xml`},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Tilawah — built by Ahsan Mahmood. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
