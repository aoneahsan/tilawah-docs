/** The dates in `sitemap.xml`, and the one form routes are compared in. */

/** A pathname without its trailing slash (`/` stays `/`): under `trailingSlash: true` every address ends in one. */
export function routeKey(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
}

/** A page's whole address, with the slash GitHub Pages serves it under. */
export function pageUrl(permalink: string, siteUrl: string): URL {
  return new URL(`${permalink.replace(/\/+$/, '')}/`, siteUrl);
}

/**
 * Gives every sitemap address a true date. A page git can date keeps it; a page that lists others takes the newest date
 * of what it lists: `/sitemap` every page, `/feed` and the blog's list the posts, any other the pages under it.
 *
 * @throws naming the address, when nothing dates it
 */
export function withLastmod<Item extends { readonly url: string; readonly lastmod?: string | null }>(
  items: readonly Item[],
  blogPath: string,
  home = ''
): Item[] {
  // An address of another language is read without its prefix.
  const placeOf = (url: string) => routeKey(new URL(url).pathname.slice(home.length) || '/');
  const dated = items.flatMap((item) =>
    item.lastmod ? [{ path: placeOf(item.url), lastmod: item.lastmod }] : []
  );
  const newest = (inside: (pathname: string) => boolean): string | undefined =>
    dated
      .filter((entry) => inside(entry.path))
      .map((entry) => entry.lastmod)
      .sort()
      .at(-1);
  const isPost = (pathname: string) => pathname.startsWith(`${blogPath}/`);

  return items.map((item) => {
    if (item.lastmod) return item;
    const pathname = placeOf(item.url);
    const lastmod =
      pathname === '/sitemap'
        ? newest(() => true)
        : pathname === '/feed' || pathname === blogPath
          ? newest(isPost)
          : newest((other) => other.startsWith(`${pathname}/`));
    if (lastmod === undefined) throw new Error(`site-dates: nothing dates ${item.url}. Commit the page first.`);
    return { ...item, lastmod };
  });
}
