# Packages — Tilawah docs

**Last Updated:** 2026-11-16

Node 26.13.1 LTS (`.nvmrc`, `engines.node >=26.13.1`), Yarn 4.18.1 (`packageManager`, `.yarnrc.yml`:
`nodeLinker: node-modules`, `npmMinimalAgeGate: 0`). Upgrade with `npx -y npm-check-updates -u --reject typescript`,
latest stable, then `yarn typecheck` and `yarn build`. This file is excluded from the published site
(`docusaurus.config.ts` → docs `exclude`).

| Package | Range | Kind | Purpose |
|---|---|---|---|
| `@docusaurus/core`, `faster`, `plugin-client-redirects`, `preset-classic`, `theme-mermaid` | 3.10.2 | runtime | The site generator, Rspack build, redirects, theme and Mermaid diagrams |
| `@getcanary/docusaurus-theme-search-pagefind` · `@getcanary/web` | ^1.0.2 · ^1.0.12 | runtime | The search UI over the Pagefind index |
| `@mdx-js/react` | ^3.1.1 | runtime | MDX rendering |
| `clsx` | ^2.1.1 | runtime | Class names in the custom components |
| `dotenv` | ^18.0.10 | runtime | Loads the optional `GA_TRACKING_ID` from `.env` into the config |
| `prism-react-renderer` | ^2.4.1 | runtime | Code highlighting |
| `react` / `react-dom` | ^19.3.1 | runtime | The UI runtime |
| `@docusaurus/module-type-aliases`, `types` | 3.10.2 | dev | Types for `yarn typecheck` |
| `@types/react` | ^19.3.0 | dev | React types |
| `pagefind` | ^1.6.0 | dev | Builds the static search index after `docusaurus build` |
| `typescript` | ~6.0.3 | dev | `yarn typecheck` |

## Pins, workarounds and notices

- `typescript ~6.0.3`: the fleet holds TypeScript 6 (ledger `~/.claude/rules-detail/package-version-known-issues.md`).
  `tsconfig.json` already carries no `baseUrl` (the `@docusaurus/tsconfig` extend was replaced by its own options),
  so a move to 7 needs no config change.
- `build` sets `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG touches Node 26's disabled `localStorage`
  and prints an ExperimentalWarning. Upstream has no option; re-check on each Docusaurus minor and remove the flag
  when a build without it prints nothing.
- `@getcanary/docusaurus-theme-search-pagefind` 1.0.2 (its latest) peers `react ^18`; the site runs React 19 and
  builds and indexes cleanly. Re-check on its next release.

## History

- 2026-11-16 — Node 26.13.1 LTS pass: moved from Yarn 1 to Yarn 4.18.1 (lockfile converted, `.yarnrc.yml` added,
  `.yarn/` ignored); `.nvmrc` created; `engines.node` `>=20.0` → `>=26.13.1`. Major: `dotenv` 17 → 18 (the
  `dotenv/config` import is unchanged). Also moved: `@getcanary/web`, `@mdx-js/react`, `clsx`, `prism-react-renderer`,
  `react`, `react-dom`, `@types/react`, `pagefind` to their latest stable. `@docusaurus/tsconfig` removed (its options
  now live in `tsconfig.json`, without the deprecated `baseUrl` and `ignoreDeprecations`).
