// Checks that every internal link and asset in a build points to a real file.
// usage: node scripts/check-links.mjs [distDir] [basePath]
//   node scripts/check-links.mjs dist /
//   node scripts/check-links.mjs dist-subfolder /qsecai/
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const dist = process.argv[2] || 'dist';
const base = process.argv[3] || '/';

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

async function exists(p) {
  try { await stat(p); return true; } catch { return false; }
}

const files = (await walk(dist)).filter((f) => f.endsWith('.html'));
const ids = new Map();
let broken = 0;
let checked = 0;

for (const f of files) {
  const html = await readFile(f, 'utf8');
  ids.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

for (const f of files) {
  const html = await readFile(f, 'utf8');
  const refs = [...html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)].flatMap((m) =>
    m[1].split(',').map((s) => s.trim().split(/\s+/)[0]),
  );
  for (const ref of refs) {
    if (!ref || /^(https?:|mailto:|tel:|data:|#$)/.test(ref)) continue;
    checked++;
    if (ref.startsWith('#')) {
      if (!ids.get(f).has(ref.slice(1))) { console.log(`BROKEN anchor ${ref} in ${f}`); broken++; }
      continue;
    }
    if (!ref.startsWith(base)) { console.log(`OUTSIDE BASE ${ref} in ${f}`); broken++; continue; }
    const [p, hash] = ref.slice(base.length).split('#');
    const clean = p.split('?')[0];
    let target = path.join(dist, decodeURIComponent(clean));
    if (clean === '' || clean.endsWith('/')) target = path.join(target, 'index.html');
    if (!(await exists(target))) { console.log(`BROKEN ${ref} in ${f}`); broken++; continue; }
    if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) {
      console.log(`BROKEN anchor ${ref} in ${f}`); broken++;
    }
  }
}
console.log(`${files.length} pages, ${checked} internal links checked, ${broken} broken`);
process.exit(broken ? 1 : 0);
