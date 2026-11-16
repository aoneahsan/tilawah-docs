# Tilawah docs

<!-- fleet:node-26-13-1 v1 --> Node 26.13.1 LTS (.nvmrc), packages latest — 2026-11-16

Public Docusaurus site for Tilawah, served at `https://tilawah-docs.aoneahsan.com` (`static/CNAME`). The app is
`../tilawah/`; the redevelopment records live in `../` (`tilawah-root/`). `CLAUDE.md` and `AGENTS.md` are identical;
read one.

- Branch `main`, remote `o`. Yarn 4 only (`yarn install`), Node from `.nvmrc`.
- Gates: `yarn typecheck`, then `yarn build` (Docusaurus, then the Pagefind index; a broken internal link fails it).
- Dependencies and pins: `docs/PACKAGES.md` (excluded from the published site).
- GitHub Pages is the host. The Actions workflow named in `README.md` was removed on 2026-10-31 (no Actions in these
  repos), so a push no longer publishes; the site is published by hand from a fresh `yarn build`.
