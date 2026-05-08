# Summit Act 1 Demo

Frontend-only OpenShift-inspired mock console using PatternFly 6. This app is intentionally fake (no cluster, no backend) and optimized for onstage demo reliability.

## Sharing the demo

- **`/`** — Landing page with a short pitch, feature cards, and **Open console demo** (good URL to send stakeholders).
- **`/overview`** onward — Full mock console with sidebar (same as before).

After `npm run build`, deploy the `dist/` folder to any static host. For client-side routes, configure **fallback to `index.html`** (e.g. GitLab Pages `artifacts: paths` + SPA note, Netlify `_redirects`, S3 website error document, etc.).

## Run and deploy locally

Use this when you want the app on your machine for development or a dry-run of the static build (same output CI uses for GitLab Pages).

### Prerequisites

- **Node.js 20+** (LTS recommended). Check with `node -v`.
- This repo root: the folder that contains `package.json` (e.g. `Summit-act1-demo`).

### 1. Install dependencies

From the repo root:

```bash
cd /path/to/Summit-act1-demo
npm install
```

For a clean install matching lockfile (closer to CI): `npm ci`.

### 2. Development server (hot reload)

```bash
npm run dev
```

- Vite prints a **Local** URL (often `http://localhost:5173`). If **5173** is in use, it picks another port (e.g. **49211**) — use whatever URL the terminal shows.
- Open **`/`** for the landing page, or go straight to the console (e.g. **`/overview`**, **`/networking/networkpolicies`**).
- Edits under `src/` reload in the browser while this process is running. If something looks stale, save files, hard-refresh the page, or restart `npm run dev`.

### 3. Production-like static build (offline demo)

Builds to **`dist/`** (no dev server, no source maps emphasis—good match for “what we ship”):

```bash
npm run build
npm run demo
```

- **`npm run demo`** serves **`dist/`** with SPA fallback (via `serve -s`) on **port 4173** by default.
- Open **`http://localhost:4173`** (or the URL printed in the terminal).

**Alternative** (same idea):

```bash
npm run build
npx --yes serve dist -s -l 4173
```

### 4. Simulate a GitLab Pages path locally (optional)

Only if you use a **path-based** Pages URL (see **GitLab Pages** below). Otherwise a normal `npm run build` uses base `/`.

```bash
GITLAB_CI=true CI_PAGES_SUBPATH=1 CI_PROJECT_NAME=summit-act1 npm run build
npx --yes serve dist -s -l 4173
```

Then open **`http://127.0.0.1:4173/summit-act1/`** (path must match your `CI_PROJECT_NAME`).

### Troubleshooting

| Issue | What to try |
|--------|----------------|
| Blank or old UI | Confirm `npm run dev` was started from **this** repo folder; restart dev server; hard refresh (`Cmd+Shift+R`). |
| Wrong port | Always use the **Local** URL from the terminal, not a guessed port. |
| `npm run build` fails | Read the TypeScript / Vite error in the terminal; fix errors, then rebuild. |

### Push to GitLab (on your machine)

This repo’s agent/CI shell **cannot** use your SSH keys; you run one command locally:

```bash
cd /path/to/Summit-act1-demo
npm run push:gitlab
```

That runs `scripts/push-to-origin.sh`: sets `origin` to `git@gitlab.cee.redhat.com:mcarleto/summit-act1.git`, commits any changes on `main`, and `git push -u origin main`. Override the URL: `GITLAB_REMOTE='git@…' npm run push:gitlab`.

### GitLab Pages (deploy)

The repo includes **`.gitlab-ci.yml`**: on the **default branch** it sets **`VITE_BASE`** from GitLab’s **`CI_PAGES_URL`** (pathname) so script URLs match how Pages is actually served, runs `npm ci` / `npm run build`, copies `index.html` to **`404.html`** for SPA routing, and publishes **`public/`** as Pages.

After the pipeline succeeds: open the **exact** “Visit site” / live URL from **Deploy → Pages**. If you use a different URL (wrong path, old bookmark), you can get GitLab’s **404** page even when the site is fine.

**If the root of your Pages host still 404s:** in the last **pages** job log, check the `VITE_BASE=…` and `ls -la public` lines — you should see `index.html` in `public/`. Also confirm **Settings → General → Visibility** (and Pages access) allow you to view the site.

**Verify a Pages build locally:** use **Run and deploy locally → Production-like static build** (`npm run build` then `npm run demo` or `serve -s dist`). CI sets `VITE_BASE` from `CI_PAGES_URL`; for path-only simulation see **Simulate a GitLab Pages path locally** in that section.

## What it includes

- Console-style nav shell and route structure
- Seeded mock resources (projects, workloads, configmaps, events)
- Believable interactions:
  - create configmap
  - toggle workload health
  - delete workload
- Scenario controls:
  - load healthy state
  - load degraded state
  - reset state
- Local persistence using browser storage

## Demo laptop handoff

1. Copy this folder to the demo laptop.
2. Install Node.js 20+.
3. Follow **Run and deploy locally**: install dependencies, then **Production-like static build** (`npm run build` and `npm run demo`).
4. Open **`http://localhost:4173`** (or the URL the terminal prints).
5. Turn off Wi-Fi and verify all pages and interactions still work.

## Suggested stage flow

1. Overview page
2. Workloads page (toggle health)
3. ConfigMaps page (create configmap)
4. Workloads page (delete workload)
5. Events page (show generated history)
6. Scenario bar (load degraded then reset)
