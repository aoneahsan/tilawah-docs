# Contributing to the Tilawah docs

Corrections are welcome, above all from people who followed a guide and got stuck.

## The quick way

[Open an issue](https://github.com/aoneahsan/tilawah-docs/issues) with the page's address, what you did and what you saw.

## Changing a page

1. Fork the repository and make a branch.
2. Edit the page under `docs/`. Keep `title` and `description`, and give a new heading an id: `## Set your times {#times}`.
3. Commit, then run `yarn install`, `yarn typecheck` and `yarn build`. The build stops on a broken link.
4. Open a pull request against `main`. Say which steps you tried in the app yourself.

A maintainer reads it and may change a few words so it sounds like the rest.

## What we don't publish

Keys, private addresses, anybody's personal details, or a feature that isn't live. If you've found a security problem,
please don't open an issue. [Write to the team](https://tilawah.aoneahsan.com/contact).

## The branch

`main` can't be force-pushed or deleted. The site is built and published by the maintainer.
