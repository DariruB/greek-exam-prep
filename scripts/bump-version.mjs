// Bump the app version in every place that matters, so cache-busting and the
// service-worker cache name stay in sync. Usage: node scripts/bump-version.mjs 1.3.0
import fs from "node:fs";
import path from "node:path";

const version = process.argv[2];
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  console.error("Usage: node scripts/bump-version.mjs <major.minor.patch>");
  process.exit(1);
}

const root = path.resolve(import.meta.dirname, "..");
const changes = [];

function edit(file, replacer, required = []) {
  const full = path.join(root, file);
  const before = fs.readFileSync(full, "utf8");
  for (const pattern of required) {
    if (!pattern.test(before)) {
      console.error(`✗ ${file}: expected pattern missing (${pattern})`);
      process.exitCode = 1;
      return;
    }
  }
  const after = replacer(before);
  if (after === before) {
    changes.push(`${file}: already at ${version}`);
    return;
  }
  fs.writeFileSync(full, after);
  const old = (before.match(/\d+\.\d+\.\d+/g) || []).slice(0, 3).join(", ");
  changes.push(`${file}: ${old} → ${version}`);
}

edit("index.html", (s) => s
  .replace(/styles\.css\?v=\d+\.\d+\.\d+/g, `styles.css?v=${version}`)
  .replace(/js\/app\.js\?v=\d+\.\d+\.\d+/g, `js/app.js?v=${version}`)
  .replace(/(<meta name="b1-version" content=")\d+\.\d+\.\d+(")/, `$1${version}$2`)
  .replace(/(<span id="appVersion"[^>]*>v)\d+\.\d+\.\d+(<\/span>)/, `$1${version}$2`),
  [/styles\.css\?v=\d+\.\d+\.\d+/, /js\/app\.js\?v=\d+\.\d+\.\d+/, /b1-version/, /id="appVersion"/]
);

edit("sw.js", (s) => s.replace(/const VERSION = "\d+\.\d+\.\d+";/, `const VERSION = "${version}";`),
  [/const VERSION = "\d+\.\d+\.\d+";/]);

edit("package.json", (s) => s.replace(/("version": ")\d+\.\d+\.\d+(")/, `$1${version}$2`),
  [/"version": "\d+\.\d+\.\d+"/]);

console.log(`Version set to ${version}`);
for (const line of changes) console.log(`  ${line}`);
console.log("Redeploy, then run: npm run check");
