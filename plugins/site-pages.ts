/**
 * The pages people use to find everything on the site (`/sitemap`, `/feed`) and the files machines read at its root
 * (`/feed.xml`, `/llms.txt`, `/llms-full.txt`, `/pricing.md`). All of it comes from what the docs and blog plugins
 * loaded, so nothing here can name a page that isn't there.
 */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { BlogContent } from '@docusaurus/plugin-content-blog';
import type { LoadedContent as DocsContent } from '@docusaurus/plugin-content-docs';
import type { AllContent, LoadContext, Plugin, PluginModule } from '@docusaurus/types';
import { writeLlmsFull } from './llms-full';
import { assertNoLocalPaths } from './local-paths';
import { writeRootFeed } from './root-feed';
import { pageUrl, routeKey } from './site-dates';

/** One page as its `/sitemap` card shows it: its own title, description and tag labels. */
export interface SitePage {
  readonly permalink: string;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
}

/** A blog post, with the day it was published (`YYYY-MM-DD`, UTC). */
export interface SitePost extends SitePage {
  readonly date: string;
}

/**
 * Pages in sidebar order. The sidebar's top-level pages share one group (`kind: 'docs'`); each top-level category
 * is its own group and carries the category's own label.
 */
export type SiteGroup =
  | { readonly kind: 'docs'; readonly key: string; readonly pages: readonly SitePage[] }
  | {
      readonly kind: 'category';
      readonly key: string;
      readonly label: string;
      readonly pages: readonly SitePage[];
    };

/** What `/sitemap` and `/feed` draw, written once per language. */
export interface SitePagesData {
  /** The site's name. */
  readonly title: string;
  /** What stands before every address: nothing, or `/fr`. */
  readonly home: string;
  readonly groups: readonly SiteGroup[];
  /** The blog's list page. */
  readonly blog: SitePage;
  /** Every listed post, newest first. */
  readonly posts: readonly SitePost[];
}

export interface SitePagesOptions {
  /** The blog's route from the site root, with a leading slash: the blog plugin's `routeBasePath`. */
  readonly blogPath: string;
}

type DocsVersion = DocsContent['loadedVersions'][number];
type DocMetadata = DocsVersion['docs'][number];
type SidebarItem = DocsVersion['sidebars'][string][number];
type SidebarCategory = Extract<SidebarItem, { type: 'category' }>;

const DOCS_PLUGIN = 'docusaurus-plugin-content-docs';
const BLOG_PLUGIN = 'docusaurus-plugin-content-blog';
/**
 * A doc as its card shows it.
 *
 * @param doc - the docs plugin's metadata for one page
 * @returns the page's permalink, title, description and tag labels
 */
function docPage(doc: DocMetadata): SitePage {
  return {
    permalink: doc.permalink,
    title: doc.title,
    description: doc.description,
    // Topics are front matter and chips on /sitemap, never pages of their own.
    tags: topicsOf(doc.frontMatter),
  };
}

/**
 * Reads the sidebar into groups in the order a reader meets them: the top-level pages together, each top-level
 * category apart (its index page first, then its pages, nested categories included). A listed doc that no sidebar
 * shows still joins the top-level group, so every doc in `sitemap.xml` has a card.
 *
 * @param version - the docs version the site shows
 * @returns the non-empty groups, each page once
 */
function docsGroups(version: DocsVersion): SiteGroup[] {
  const docsById = new Map(version.docs.filter((doc) => !doc.unlisted).map((doc) => [doc.id, doc]));
  const seen = new Set<string>();
  const groups: SiteGroup[] = [];
  let topLevel: SitePage[] | undefined;

  const topLevelPages = (): SitePage[] => {
    if (topLevel === undefined) {
      topLevel = [];
      groups.push({ kind: 'docs', key: 'docs', pages: topLevel });
    }
    return topLevel;
  };
  const add = (page: SitePage, into: SitePage[]): void => {
    if (seen.has(page.permalink)) return;
    seen.add(page.permalink);
    into.push(page);
  };
  const addDoc = (id: string, into: SitePage[]): void => {
    const doc = docsById.get(id);
    if (doc !== undefined) add(docPage(doc), into);
  };
  const addCategory = (category: SidebarCategory, into: SitePage[]): void => {
    const { link } = category;
    if (link?.type === 'generated-index') {
      add(
        {
          permalink: link.permalink,
          title: link.title ?? category.label,
          description: link.description ?? '',
          tags: [],
        },
        into
      );
    } else if (link?.type === 'doc') {
      addDoc(link.id, into);
    }
    for (const item of category.items) {
      if (item.type === 'doc') addDoc(item.id, into);
      else if (item.type === 'category') addCategory(item, into);
    }
  };

  for (const sidebar of Object.values(version.sidebars)) {
    for (const item of sidebar) {
      if (item.type === 'doc') {
        addDoc(item.id, topLevelPages());
      } else if (item.type === 'category') {
        const pages: SitePage[] = [];
        addCategory(item, pages);
        const first = pages[0];
        if (first !== undefined) {
          groups.push({ kind: 'category', key: first.permalink, label: item.label, pages });
        }
      }
    }
  }
  for (const doc of docsById.values()) {
    if (!seen.has(doc.permalink)) add(docPage(doc), topLevelPages());
  }
  return groups.filter((group) => group.pages.length > 0);
}

/**
 * Collects what both pages draw from the docs and blog plugins' content.
 *
 * @param allContent - every plugin's loaded content
 * @param blogPermalink - the blog list page's permalink
 * @returns the groups, the blog's list page and the posts, newest first
 * @throws when the docs or blog plugin is off: both pages list their pages
 */
function collect(allContent: AllContent, blogPermalink: string, home: string, title: string): SitePagesData {
  const docs = allContent[DOCS_PLUGIN]?.['default'] as DocsContent | undefined;
  const blog = allContent[BLOG_PLUGIN]?.['default'] as BlogContent | undefined;
  if (docs === undefined || blog === undefined) {
    throw new Error('site-pages: /sitemap and /feed list the docs and the blog, so both plugins (id "default") must be on.');
  }
  const version = docs.loadedVersions.find((loaded) => loaded.isLast) ?? docs.loadedVersions[0];
  const posts = blog.blogPosts
    .filter((post) => !post.metadata.unlisted)
    .map(({ metadata }) => ({
      permalink: metadata.permalink,
      title: metadata.title,
      description: metadata.description,
      tags: [],
      date: metadata.date.toISOString().slice(0, 10),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
  return {
    title,
    home,
    groups: version === undefined ? [] : docsGroups(version),
    blog: { permalink: blogPermalink, title: blog.blogTitle, description: blog.blogDescription, tags: [] },
    posts,
  };
}

/** A page's topics, from its `topics:` front matter. */
function topicsOf(frontMatter: object): string[] {
  const topics = (frontMatter as { topics?: unknown }).topics;
  return Array.isArray(topics) ? topics.map(String) : [];
}

/** `/llms.txt`: every page once, in the sidebar's order, with its own description. */
function llmsIndex(data: SitePagesData, siteUrl: string, tagline: string, say: (message: string) => string): string {
  const line = (page: SitePage) => `- [${page.title}](${pageUrl(page.permalink, siteUrl).href}): ${page.description}`;
  return [
    `# ${data.title}`,
    '',
    `> ${tagline}`,
    '',
    `Tilawah: https://tilawah.aoneahsan.com${data.home} · https://tilawah.aoneahsan.com/llms.txt`,
    '',
    ...data.groups.flatMap((group) => [
      `## ${group.kind === 'docs' ? say('Start here') : group.label}`,
      '',
      ...group.pages.map(line),
      '',
    ]),
    `## ${data.blog.title}`,
    '',
    ...data.posts.map(line),
    '',
    `## ${say('For programs')}`,
    '',
    `- [openapi.json](${siteUrl}/openapi.json): ${say('the API, described for machines')}`,
    `- [llms-full.txt](${siteUrl}${data.home}/llms-full.txt): ${say('every page above in one file')}`,
    '',
  ].join('\n');
}

/** The plugin, for a blog served at `blogPath` (with its leading slash). */
export default function sitePages({ blogPath }: SitePagesOptions): PluginModule {
  return function sitePagesPlugin(context: LoadContext): Plugin {
    let data: SitePagesData | null = null;
    const home = context.baseUrl.replace(/\/$/, '');
    return {
      name: 'site-pages',

      async allContentLoaded({ allContent, actions }) {
        data = collect(allContent, home + blogPath, home, context.siteConfig.title);
        const file = await actions.createData('site-pages.json', JSON.stringify(data));
        // An absolute path here would publish this computer's folders in the client bundle.
        const site = `@generated/${path.relative(context.generatedFilesDir, file).split(path.sep).join('/')}`;
        for (const [route, component] of [
          ['/sitemap', 'SitemapPage'],
          ['/feed', 'FeedPage'],
        ])
          actions.addRoute({
            path: home + route,
            component: `@site/src/components/${component}`,
            exact: true,
            modules: { site },
          });
      },

      async postBuild({ outDir, siteConfig, codeTranslations }) {
        if (data === null) throw new Error('site-pages: nothing was loaded.');
        const { groups, posts } = data;
        const plans = groups
          .flatMap((group) => group.pages)
          .find((page) => routeKey(page.permalink) === `${home}/teach/plans`);
        if (plans === undefined) throw new Error('site-pages: the page about plans is missing.');
        await writeLlmsFull(outDir, home, siteConfig.url, data);
        await writeFile(path.join(outDir, 'llms.txt'), llmsIndex(data, siteConfig.url, siteConfig.tagline, (message) => codeTranslations[message] ?? message), 'utf8');
        await writeFile(
          path.join(outDir, 'pricing.md'),
          `# ${plans.title}\n\n> ${plans.description}\n\n- [${plans.title}](${new URL(plans.permalink, siteConfig.url).href})\n- [Tilawah](https://tilawah.aoneahsan.com${home}/pricing)\n`,
          'utf8'
        );
        if (posts.length > 0) await writeRootFeed(outDir, siteConfig.url, blogPath, home);
        await assertNoLocalPaths(outDir, context.siteDir);
      },
    };
  };
}
