# Packages — Tilawah docs

**Last Updated:** 2026-12-31

Node 26.13.1 LTS (`.nvmrc`, `engines.node >=26.13.1`), Yarn 4.18.1 (`packageManager`, `.yarnrc.yml`:
`nodeLinker: node-modules`, `npmMinimalAgeGate: 0`). Upgrade with `npx -y npm-check-updates -u --reject typescript`,
latest stable, then `yarn typecheck` and `yarn build`. This file is excluded from the published site
(`docusaurus.config.ts` → docs `exclude`).

| Package | Range | Kind | Purpose |
|---|---|---|---|
| `@docusaurus/core`, `faster`, `preset-classic`, `theme-common` | 3.10.2 | runtime | The site generator, its fast build, docs, blog, sitemap and theme |
| `@easyops-cn/docusaurus-search-local` | ^0.55.3 | runtime | Search in the browser, from an index made at build time |
| `@fontsource-variable/readex-pro`, `reem-kufi` | ^6.0.2 | runtime | The app's two typefaces, served from this site |
| `@mdx-js/react` | ^3.1.1 | runtime | MDX pages |
| `prism-react-renderer` | ^2.4.1 | runtime | Code colours |
| `react`, `react-dom` | ^19.3.1 | runtime | The pages themselves |
| `@docusaurus/module-type-aliases`, `types`, `plugin-content-docs`, `plugin-content-blog` | 3.10.2 | dev | Types for `yarn typecheck` |
| `@types/node`, `@types/react` | ^26.6.6, ^19.3.0 | dev | Types |
| `typescript` | ~6.0.3 | dev | `yarn typecheck` |

## Pins, workarounds and notices

- `typescript ~6.0.3`: the fleet holds TypeScript 6 (ledger `~/.claude/rules-detail/package-version-known-issues.md`).
  `tsconfig.json` already carries no `baseUrl` (the `@docusaurus/tsconfig` extend was replaced by its own options),
  so a move to 7 needs no config change.
- `build` sets `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG touches Node 26's disabled `localStorage`
  and prints an ExperimentalWarning. Upstream has no option; re-check on each Docusaurus minor and remove the flag
  when a build without it prints nothing.
- `markdown.mdx1Compat.headingIds` stays on: `future.v4` turns it off, and every page writes its section ids as `{#id}`.

## History

- 2026-12-31 — Site written again. Out: Pagefind and its search theme, Mermaid, client redirects, `clsx`, `dotenv`. In: local search,
  the two typefaces, `theme-common` and the content plugins' types.
- 2026-11-16 — Node 26.13.1 LTS pass: moved from Yarn 1 to Yarn 4.18.1 (lockfile converted, `.yarnrc.yml` added,
  `.yarn/` ignored); `.nvmrc` created; `engines.node` `>=20.0` → `>=26.13.1`. Major: `dotenv` 17 → 18 (the
  `dotenv/config` import is unchanged). Also moved: `@getcanary/web`, `@mdx-js/react`, `clsx`, `prism-react-renderer`,
  `react`, `react-dom`, `@types/react`, `pagefind` to their latest stable. `@docusaurus/tsconfig` removed (its options
  now live in `tsconfig.json`, without the deprecated `baseUrl` and `ignoreDeprecations`).
