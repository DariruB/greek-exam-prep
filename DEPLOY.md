# Publishing the trainer

The app is a **static site**: HTML, CSS, ES modules and images. There is no server code, no database and no login. That means you can put it on any free static host, and every visitor's progress stays in their own browser.

## The short version

| Option | Cost | Best for | Updates |
|---|---|---|---|
| **Cloudflare Pages** (recommended) | Free, unlimited bandwidth | A public link for anyone | Upload again / push |
| **GitHub Pages** | Free for public repos | If the code already lives on GitHub | `git push` |
| **Netlify Drop** | Free tier | Fastest first deploy (drag & drop) | Drag again |
| **Local copy** | Free | Offline classroom / USB stick | Replace the folder |

All four give you HTTPS, which the app needs for the microphone and service worker.

## What visitors get

- A normal URL — no account, no email, no password.
- **Their own progress**, stored with `localStorage` on their device.
- An **installable app** (Chrome/Edge: install icon in the address bar; Android: “Install app”; iPhone/iPad: Share → Add to Home Screen) that opens full-screen and **works offline** after the first visit.
- Export/import of progress as a JSON file if they change device or browser.

---

## Option A — Cloudflare Pages (recommended)

Free, no bandwidth cap, global CDN, automatic HTTPS, and no build step.

1. Create a free account at <https://dash.cloudflare.com>.
2. Go to **Workers & Pages → Create → Pages → Upload assets**.
3. Give the project a name, e.g. `greek-exam-prep` (the URL becomes `https://greek-exam-prep.pages.dev`).
4. Drag **the contents of this folder** (or the folder itself) into the upload area and deploy.
5. Open the URL on your phone and desktop; test a quiz, the reading timer and the listening player.

There is no build command and no output directory to configure — the files are the site. To update, upload a new deployment.

> The site works from a subpath too (`/some/folder/`), because every path is relative and routing uses `#/…`.

## Option B — GitHub Pages

1. Create a **public** repository (free Pages requires public), e.g. `greek-exam-prep`.
2. Put the **contents** of this folder at the repository root — `index.html` must sit next to `js/`, not inside an extra folder. Either push with git:

   ```bash
   git init -b main
   git add .
   git commit -m "Greek B1 trainer"
   git remote add origin https://github.com/YOUR-USER/greek-exam-prep.git
   git push -u origin main
   ```

   …or use **Add file → Upload files**, open this folder, select everything (`Ctrl+A`, including `.nojekyll`), and drag it into the upload area.
3. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Wait a minute; the site appears at `https://YOUR-USER.github.io/greek-exam-prep/`.

The project is served from a **subpath**. That is already handled: all asset paths are relative and the service worker registers at `/greek-exam-prep/sw.js` with that scope (verified in a browser). Keep the repository name if you want a stable URL; renaming it changes the origin and therefore everyone's local progress.

The included `.nojekyll` file stops GitHub from running Jekyll over the folder. Push changes to update. GitHub Pages sets its own cache headers (about 10 minutes), which is why the app registers the worker with `updateViaCache: "none"`, checks for updates on every load and shows a reload banner when a new version is waiting.

## Option C — Netlify Drop

1. Open <https://app.netlify.com/drop>.
2. Drag the project folder onto the page.
3. Create a free account to keep the site, then rename it under **Site configuration**.
4. HTTPS is automatic.

## Option D — a local copy for a classroom or USB stick

Zip the folder and copy it. The app must be served over HTTP; double-clicking `index.html` (`file://`) will not work because ES modules and the service worker need an origin.

```bash
python serve.py          # then open http://localhost:5173
```

This is the most reliable setup for an offline exam lab with no internet at all.

---

## Releasing an update

Browsers cache aggressively, so the app carries an explicit version. Bump it in one step:

```bash
node scripts/bump-version.mjs 1.3.0
npm run check
```

That updates the version in `index.html` (asset URLs, meta tag, sidebar label) and in `sw.js` (cache name). Redeploy. Visitors with the app open get a small **“A new version is available — Reload”** banner; a normal reload after that picks up the new files. Offline users keep the old cached version until they are online again.

## Custom domain (optional)

Buy a domain (~€10/year) and add it to the host:

- **Cloudflare Pages:** project → Custom domains → add the domain; point DNS to Cloudflare.
- **GitHub Pages:** Settings → Pages → Custom domain; add a `CNAME` record at your DNS provider.

Keep the domain stable: `localStorage` is tied to the origin, so changing from `name.pages.dev` to `learn.example.com` gives visitors a fresh, empty progress store (they can import their exported backup).

---

## How the data model works

| Thing | Where it lives | Consequence |
|---|---|---|
| Progress, drafts, scores, SRS schedule | `localStorage`, key prefix `b1g.` | Clearing site data deletes it |
| Settings (language, theme, optional AI key) | `localStorage` | Per browser, per device |
| Backup | JSON file the user downloads | Move between devices/browsers |
| AI feedback | Sent only when the user presses the button, with **their** key | No server of yours involved |

Practical implications to tell your users:

- **No sync.** Phone and laptop have separate progress; use Export/Import.
- **Private/incognito windows** lose progress when closed.
- **Clearing browsing data** deletes progress — the Progress page warns when no backup exists.
- **iOS** may evict storage for sites that go unused for a long time; installing to the home screen and exporting backups protects against this.

## Privacy

- No cookies, no analytics, no tracking scripts, no third-party requests during normal use.
- The only network calls are to your static host, plus the AI provider **if** a user adds a key and asks for a correction.
- Your host (Cloudflare/GitHub/Netlify) keeps standard request logs, as any web server does.

## Things this architecture deliberately does not do

- No accounts, so no cross-device sync and no “teacher dashboard”.
- No shared leaderboards or class management — that would need a backend and a privacy policy.
- No uploads or cloud storage of user answers.

If you later need a teacher view, the cleanest path is to keep this app as-is and let students export their progress JSON, or add a small backend then.

## Pre-flight checklist

- [ ] `npm run check` is green (content + translations).
- [ ] `node scripts/bump-version.mjs x.y.z` before deploying.
- [ ] The sidebar shows the new version after a reload.
- [ ] Test on a phone: quiz, reading timer, listening playback.
- [ ] Test install (“Add to Home Screen”) and then open it offline.
- [ ] Test the microphone on the deployed HTTPS URL.
- [ ] Confirm Export/Import works.
- [ ] Share the URL (optionally as a QR code) and mention that progress is local.

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| Old build after an update | Normal reload; check the sidebar version. The update banner appears when a new worker is waiting. |
| “Offline cache not ready yet” | First visit: wait a moment; the badge changes to “Ready offline” once the worker activates. Requires HTTPS or localhost. |
| Microphone does nothing | HTTPS required, and the browser must be allowed to use the microphone. Recording is optional. |
| No audio in Listening | No Greek `el-GR` voice installed. Windows: Settings → Time & language → Language → add Greek speech. The app falls back to transcripts. |
| Assets 404 on GitHub Pages | Deploy the folder root (not its parent), keep relative paths, and keep `.nojekyll`. |
| AI review fails | Check the key, provider and model in Settings, and that the provider allows browser requests. |
