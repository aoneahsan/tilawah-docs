# Manual steps — owner only

Everything in this file needs GitHub/DNS access and can only be done by the repository owner. The
site is already built, committed locally on `main`, and verified (`yarn build` passes, pagefind
indexes). `gh` is not installed on the build machine, so no remote was created or pushed.

## 1. Create the public GitHub repo and push

With the GitHub CLI (run from the repo root, `C:\Users\pcs\Documents\tilawah-docs`):

```bash
gh repo create aoneahsan/tilawah-docs --public --source=. --push
```

Or manually:

```bash
git remote add origin https://github.com/aoneahsan/tilawah-docs.git
git push -u origin main
```

## 2. Enable GitHub Pages (source = GitHub Actions)

- Repo → **Settings → Pages**.
- **Build and deployment → Source: GitHub Actions**.
- The included workflow `.github/workflows/deploy.yml` runs on every push to `main`, builds the site
  (Docusaurus + pagefind), and deploys. Confirm the first run succeeds under the **Actions** tab.

## 3. Point the custom domain (DNS)

- `static/CNAME` already contains `tilawah-docs.aoneahsan.com` (deployed to the site root).
- In the `aoneahsan.com` DNS zone, add a **CNAME** record:
  - **Host/name:** `tilawah-docs`
  - **Value/target:** `aoneahsan.github.io`
- In **Settings → Pages → Custom domain**, enter `tilawah-docs.aoneahsan.com` and, once DNS
  resolves, enable **Enforce HTTPS**.

## 4. Protect `main` (branch ruleset)

Apply a ruleset on `main` matching `CONTRIBUTING.md`:

- Require a **pull request** before merging, with **≥ 1 approving review**.
- Require the **CI status check** (the `Build` job) to pass.
- **Block force-pushes** and **branch deletion**.
- **Bypass = Repository admin only.**

Reference: the public-repo governance rule at `~/.claude/rules/public-repo-governance.md`
(ruleset JSON + `gh api` commands).

## 5. (Optional) Analytics

Analytics are OFF by default. To enable Google Analytics 4, set a repository/Actions variable or a
local `.env` value `GA_TRACKING_ID=G-XXXXXXXXXX` before building. With no value, no analytics script
is emitted.
