#!/usr/bin/env node
/* data/manifest.js listesini data/deltas/*.js dosyalarından kurar.
   Üyelik her zaman diskteki dosyalardır: dosyasız id yazılmaz, dosyası olan
   id atlanmaz. Sıra: eldeki manifestteki göreli sıra korunur; eksik id'ler
   tarih sırasına (aynı günde sonek, locale) yerleştirilir. Manifest yoksa,
   window.MANIFEST kullanılmışsa veya hiç id okunamazsa disk listesi
   kronolojik sıralanır.

   Kullanım (repo kökünden):
     node arac/manifest-uret.js            # data/manifest.js yazar
     node arac/manifest-uret.js --stdout   # yazmadan listeyi basar
     node arac/manifest-uret.js --dogrula  # disk ile üretilen kümeyi doğrular
*/

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const MANIFEST = path.join(ROOT, "data", "manifest.js");
const DELTA_DIR = path.join(ROOT, "data", "deltas");
const ID_RE = /^\d{4}-\d{2}-\d{2}(-[a-z0-9-]+)?$/;

function diskIds() {
  return fs
    .readdirSync(DELTA_DIR)
    .filter((name) => name.endsWith(".js"))
    .map((name) => name.slice(0, -3))
    .filter((id) => ID_RE.test(id));
}

function parseManifest(code) {
  if (!code || code.includes("PLACEHOLDER_MANIFEST") || code.includes("$(cat")) {
    return [];
  }
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  try {
    vm.runInContext(code, sandbox, { filename: "data/manifest.js" });
    const files = sandbox.window.DELTA_FILES || sandbox.window.MANIFEST;
    if (Array.isArray(files)) {
      return files.filter((id) => typeof id === "string");
    }
  } catch {
    /* regex yedegi */
  }
  return [...code.matchAll(/"(\d{4}-\d{2}-\d{2}(?:-[a-z0-9-]+)?)"/g)].map((m) => m[1]);
}

function cmpId(a, b) {
  const da = a.slice(0, 10);
  const db = b.slice(0, 10);
  if (da !== db) return da < db ? -1 : 1;
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

function insertMissing(list, id) {
  let at = list.length;
  for (let i = 0; i < list.length; i++) {
    if (cmpId(id, list[i]) < 0) {
      at = i;
      break;
    }
  }
  list.splice(at, 0, id);
}

function buildList(manifestCode) {
  const onDisk = diskIds();
  const diskSet = new Set(onDisk);
  const fromManifest = parseManifest(manifestCode);
  const seen = new Set();
  const kept = [];
  for (const id of fromManifest) {
    if (!diskSet.has(id) || seen.has(id)) continue;
    seen.add(id);
    kept.push(id);
  }
  if (kept.length === 0) {
    return onDisk.slice().sort(cmpId);
  }
  const missing = onDisk.filter((id) => !seen.has(id)).sort(cmpId);
  for (const id of missing) insertMissing(kept, id);
  return kept;
}

function render(ids) {
  const body = ids.map((id) => `  "${id}"`).join(",\n");
  return `window.DELTA_FILES = [\n${body}\n];\n`;
}

function main() {
  const args = new Set(process.argv.slice(2));
  for (const arg of args) {
    if (arg !== "--stdout" && arg !== "--dogrula") {
      console.error("Kullanım: node arac/manifest-uret.js [--stdout] [--dogrula]");
      process.exit(2);
    }
  }

  let code = "";
  try {
    code = fs.readFileSync(MANIFEST, "utf8");
  } catch {
    code = "";
  }

  const ids = buildList(code);
  const onDisk = diskIds();
  if (ids.length !== onDisk.length || ids.some((id) => !onDisk.includes(id))) {
    console.error("HATA: üretilen liste diskteki delta dosyalarıyla örtüşmüyor");
    process.exit(1);
  }

  if (args.has("--dogrula")) {
    const current = parseManifest(code);
    const currentSet = new Set(current);
    const diskSet = new Set(onDisk);
    const sameSet =
      current.length === onDisk.length &&
      current.every((id) => diskSet.has(id)) &&
      onDisk.every((id) => currentSet.has(id));
    if (sameSet && current.join("\0") !== ids.join("\0")) {
      console.error("HATA: geçerli manifest sırası üretilen sıradan farklı");
      process.exit(1);
    }
    console.log(`Üretim tamam: ${ids.length} delta dosyası`);
    return;
  }

  const text = render(ids);
  if (args.has("--stdout")) {
    process.stdout.write(text);
    return;
  }

  fs.writeFileSync(MANIFEST, text);
  console.log(`manifest yazıldı: ${ids.length} girdi`);
}

main();
