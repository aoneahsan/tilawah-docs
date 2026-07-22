# Contributing to Tilawah Docs

Thanks for helping improve the Tilawah documentation. This is a public docs site; contributions are
welcome through pull requests.

## Governance

`main` is a **protected branch**:

- All changes land through a **pull request** — no direct pushes to `main`.
- A PR needs **at least one approving review** and a **green CI build** before it can merge.
- **Force-pushes and branch deletion are blocked.**
- **Only a repository admin may bypass** these rules (to maintain the site). Everyone else — including
  contributors with write access — goes through review.

The branch ruleset that enforces this is applied by the repository owner after the repo is created
(see `MANUAL-STEPS.md`).

## How to contribute

1. **Fork** the repository (no access needed) — or, if you have collaborator access, create a branch.
2. Make your change. Keep docs **brief, honest, and public-safe** — no secrets, no internal
   infrastructure details, no unconfirmed links.
3. Verify locally:
   ```bash
   yarn install
   yarn build     # must pass with zero errors — this also checks every internal link
   ```
4. Open a **pull request** against `main` with a clear description. CI runs on your PR.
5. Address review feedback; once approved and green, a maintainer merges it.

## Writing conventions

- Every doc page needs `title` and `description` front matter (and `tags` where useful) — a page
  without them is invisible to search.
- Add new pages to `sidebars.ts` **in the same change**.
- Link between pages with relative Markdown links; the build fails on any broken link.
- Organise content by topic under `docs/`.

## Commit style

Use clear, conventional commit messages (for example `docs: clarify booking approval flow`).

## Support

If you have a question about the app itself rather than the docs, see the
[Support page](https://tilawah-docs.aoneahsan.com/docs/support).
