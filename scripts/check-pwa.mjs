// PWA packaging checks: manifest, icons, service-worker shell and version sync.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
let checks = 0;
let failures = 0;

function ok(cond, label, detail = "") {
  checks++;
  if (!cond) {
    failures++;
    console.error(`✗ ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const exists = (file) => fs.existsSync(path.join(root, file)) && fs.statSync(path.join(root, file)).size > 0;

/* manifest */
const manifest = JSON.parse(read("manifest.json"));
ok(!!manifest.name && !!manifest.short_name, "manifest has names");
ok(manifest.start_url === "./" && manifest.scope === "./", "manifest start_url/scope are relative");
ok(manifest.display === "standalone", "manifest display standalone");
ok(Array.isArray(manifest.icons) && manifest.icons.length >= 3, "manifest has at least three icons");
for (const icon of manifest.icons || []) {
  ok(exists(icon.src), `icon exists: ${icon.src}`);
  ok(/^\d+x\d+$/.test(icon.sizes), `icon size declared: ${icon.src}`);
}
ok(manifest.icons.some((i) => i.purpose === "maskable"), "manifest has a maskable icon");
ok((manifest.shortcuts || []).length >= 2, "manifest shortcuts present");

/* index */
const index = read("index.html");
ok(/rel="manifest"/.test(index), "index links the manifest");
ok(/apple-touch-icon/.test(index), "index links an apple touch icon");
ok(/name="theme-color"/.test(index), "index has a theme colour");
ok(/name="b1-version"/.test(index), "index exposes the version meta");
for (const match of index.matchAll(/(?:src|href)="([^"]+)"/g)) {
  const url = match[1];
  if (/^(https?:|data:|#|mailto:)/.test(url)) continue;
  ok(!url.startsWith("/"), `relative asset path (${url})`);
}

/* versions agree */
const sw = read("sw.js");
const swVersion = sw.match(/const VERSION = "(\d+\.\d+\.\d+)"/)?.[1];
const metaVersion = index.match(/name="b1-version" content="(\d+\.\d+\.\d+)"/)?.[1];
const pkgVersion = JSON.parse(read("package.json")).version;
ok(!!swVersion, "service worker has a version");
ok(swVersion === metaVersion, "SW version matches index meta", `${swVersion} vs ${metaVersion}`);
ok(metaVersion === pkgVersion, "index meta matches package.json", `${metaVersion} vs ${pkgVersion}`);
ok(index.includes(`styles.css?v=${metaVersion}`), "styles are cache-busted");
ok(index.includes(`js/app.js?v=${metaVersion}`), "app.js is cache-busted");

/* service-worker shell */
const shellBlock = sw.match(/const SHELL = \[([\s\S]*?)\];/)?.[1] || "";
const shell = [...shellBlock.matchAll(/"\.\/([^"]*)"/g)].map((m) => m[1]);
ok(shell.length >= 20, "service worker pre-caches the app", `${shell.length} entries`);
for (const entry of shell) {
  const file = entry === "" ? "index.html" : entry;
  ok(exists(file), `pre-cached file exists: ${file}`);
}

/* every runtime module must be available offline */
const walk = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((d) => {
  const rel = path.posix.join(dir, d.name);
  return d.isDirectory() ? walk(rel) : [rel];
});
for (const file of walk("js").filter((f) => f.endsWith(".js"))) {
  ok(shell.includes(file), `module pre-cached: ${file}`);
}
ok(shell.includes("icons/icon-192.png"), "192px icon pre-cached");
ok(shell.includes("icons/icon-512.png"), "512px icon pre-cached");

/* hosting */
ok(fs.existsSync(path.join(root, ".nojekyll")), ".nojekyll present for GitHub Pages");
ok(exists("DEPLOY.md"), "deployment guide present");

console.log(`\n${checks - failures}/${checks} packaging checks passed`);
if (failures) process.exit(1);
