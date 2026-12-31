# Tilawah docs

The guides to [Tilawah](https://tilawah.aoneahsan.com), an online Quran school where the record of each lesson is kept.
They're published at **[tilawah-docs.aoneahsan.com](https://tilawah-docs.aoneahsan.com)**.

| Part | Folder | For |
|---|---|---|
| Learn | `docs/learn/` | Learners and parents |
| Teach | `docs/teach/` | Teachers and schools |
| Your account | `docs/account/` | Everyone |
| Developers | `docs/developers/` | The API, webhooks and AI assistants |
| White-label | `docs/white-label/` | Schools that want Tilawah under their own name |
| Moving to Tilawah | `docs/moving/` | People coming from another service |
| What's new | `blog/` | Changes, newest first |

Get Tilawah: [in your browser](https://tilawah.aoneahsan.com) · [on your home screen](https://tilawah.aoneahsan.com/apps)

## Run it

You need Node 26.13.1 or later and Yarn 4.

```bash
yarn install
yarn start       # to write; search is empty until you build
yarn typecheck
yarn build       # stops on a broken link, a missing title or description, or a page that isn't in the sitemap
yarn serve       # look at the build as readers get it
```

Page dates come from Git, so commit a new page before you build.

## Where data comes from

| File | From |
|---|---|
| `static/openapi.json` | The live API. The reference pages are drawn from it |
| `src/data/compare-facts.json` | The app's list of other services, each fact with its source and date |
| `src/data/ecosystem.json` | Our list of products |

## Help and corrections

A guide that's wrong: [open an issue](https://github.com/aoneahsan/tilawah-docs/issues). Trouble with Tilawah itself:
[write to the team](https://tilawah.aoneahsan.com/contact). If you'd like to support the work:
[aoneahsan.com/payment](https://aoneahsan.com/payment).

Made by [Ahsan Mahmood](https://aoneahsan.com) and [Zaions](https://zaions.com).
[More of what we make](https://tilawah-docs.aoneahsan.com/ecosystem/).
