# Tilawah Docs

Public documentation for **Tilawah** — a free, mobile-first Quran-learning app with recorded Tajweed
& Tafseer lessons and live one-on-one recitation sessions.

- **App:** https://tilawah.aoneahsan.com
- **Docs:** https://tilawah-docs.aoneahsan.com
- Built with [Docusaurus](https://docusaurus.io/) (TypeScript). Local search via **pagefind**
  (built after the site, over the emitted HTML). Package manager: **yarn**.

## Develop

```bash
yarn install
yarn start      # dev server — NOTE: search is empty in dev (the pagefind index only exists after a build)
```

## Build

```bash
yarn build      # docusaurus build, then `pagefind --site build` to generate the search index
yarn serve      # verify the real build, including search, at http://localhost:3000
```

`yarn build` fails on any broken internal link — the build is the link checker.

## Deploy

Deployment is automated: pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes to **GitHub Pages**. The custom domain is set by `static/CNAME`
(`tilawah-docs.aoneahsan.com`).

One-time owner setup (repo creation, enabling Pages, DNS, branch protection) is in
[`MANUAL-STEPS.md`](./MANUAL-STEPS.md).

## Contributing & governance

`main` is protected — changes land through a reviewed pull request. See
[`CONTRIBUTING.md`](./CONTRIBUTING.md).

## Analytics

Analytics are **off by default**. They activate only when the optional `GA_TRACKING_ID` env var is
set at build time (see `.env.example`). No key ⇒ no analytics script is emitted.
