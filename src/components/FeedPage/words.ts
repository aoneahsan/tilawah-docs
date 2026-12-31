import { translate } from '@docusaurus/Translate';

/**
 * The feed page's words. Each goes through `translate`, so another language needs its own file and no edit here.
 */
export function feedWords() {
  return {
    title: translate({ id: 'docs.feed.title', message: 'Feed' }),
    tab: translate({ id: 'docs.feed.tab', message: 'Feed of new posts' }),
    metaDescription: translate({
      id: 'docs.feed.meta.description',
      message: 'New posts about Tilawah and these guides, newest first. Read them here, or copy the address into your feed reader and let each new one come to you.',
    }),
    intro: translate({ id: 'docs.feed.intro', message: 'What has changed, newest first.' }),
    rssHeading: translate({ id: 'docs.feed.rss.heading', message: 'Follow by RSS' }),
    rssBody: translate({
      id: 'docs.feed.rss.body',
      message:
        'RSS is a plain list of new posts that feed-reader apps check for you. Copy the link below into yours, and new posts show up there on their own.',
    }),
    rssLinkLabel: translate({ id: 'docs.feed.rss.link_label', message: 'RSS link' }),
    copy: translate({ id: 'docs.feed.copy', message: 'Copy link' }),
    copied: translate({ id: 'docs.feed.copied', message: 'Copied' }),
    copyFailed: translate({
      id: 'docs.feed.copy_failed',
      message: 'Couldn’t copy. Select the link and copy it yourself.',
    }),
    atomLabel: translate({ id: 'docs.feed.atom.label', message: 'Atom feed' }),
    atomHint: translate({ id: 'docs.feed.atom.hint', message: 'The same posts in Atom.' }),
    read: translate({ id: 'docs.feed.item.read', message: 'Read the post' }),
    emptyTitle: translate({ id: 'docs.feed.empty.title', message: 'No posts yet' }),
    emptyBody: translate({
      id: 'docs.feed.empty.body',
      message: 'The first one shows up here, and in your feed reader, when it’s published.',
    }),
  };
}
