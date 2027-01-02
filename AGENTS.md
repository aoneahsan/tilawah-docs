# Tilawah docs

**Last Updated:** 2027-01-02

Public Docusaurus site at `https://tilawah-docs.aoneahsan.com`. 🔴 **Everything in this repository is public**: no
secret, account detail, private plan or open security finding, in a page, a comment or a commit message.
`CLAUDE.md` and `AGENTS.md` are identical; read one.

- Branch `main`, remote `o`. Yarn 4 only, Node from `.nvmrc`. Packages and pins: `docs/PACKAGES.md` (not published).
- Gates: `yarn typecheck`, then `yarn build`. The build dates pages from Git, so commit a new page first.
- Host: GitHub Pages, from the `gh-pages` branch. No Actions and no `docusaurus deploy` (it force-pushes). Build, look at
  it at 1440 and 390, copy `build/` into a worktree of `gh-pages`, commit and push in the ordinary way. Keep `CNAME`
  and `.nojekyll`.

## Writing

- A page describes what the app does today. Use the words on its buttons, and try the steps before you publish them.
- British spelling, short sentences, `title` and `description` on every page, an id on every heading (`{#id}`).
- Prices live on `tilawah.aoneahsan.com`; link there. The one exception is another company's price, which comes from
  `src/data/compare-facts.json` with its source and date. Refresh that file from the app's copy, never by hand.
- `static/openapi.json` is a copy of the live description. Fetch it again when the API changes.
- Links to our own sites are followed; every other outside link is `nofollow`. `src/theme/MDXComponents/A.tsx` does it.
- A page that moves gets a redirect in the same commit; no published address is dropped.

## Ten languages

- The list and its order: `src/data/languages.ts`. English is at the root, the others under `/<code>/`.
- Pages: `i18n/<code>/docusaurus-plugin-content-docs/current/`, the same paths as `docs/`. Words in components and data:
  `i18n/<code>/code.json`, keyed by the English. A changed English sentence is changed in all ten in the same commit.
- Words, register and names that stay in Latin script follow `docs/i18n/GLOSSARY.md` in the app's repository. No machine
  translation service.
- `yarn build` builds the languages one after the other; `node plugins/build-languages.mts ja ur` does only those two,
  into the pages already in `build/`. `yarn build` afterwards, before publishing: it joins the sitemaps and checks.

## Where things are

| Path | What |
|---|---|
| `plugins/site-pages.ts` | `/sitemap`, `/feed`, `llms.txt`, `llms-full.txt`, `pricing.md`, `feed.xml` |
| `plugins/site-dates.ts` | `lastmod` of every address |
| `plugins/seo-contract.mts` | The last check of the built pages |
| `src/components/ApiResource`, `RivalFacts`, `Ecosystem` | Pages drawn from data |

## Guide size

| | |
| --- | --- |
| Last optimized | 2027-01-02 |
| Next routine optimization eligible | 2027-02-01 |
| Guide bytes | 2,918 B |
| Covered subtree | this repository |
| Method | Within every limit; nothing had to move |
