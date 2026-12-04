#!/usr/bin/env node
// -----------------------------------------------------------------------------
// gen-page-lastmod.mjs
//
// Writes src/data/page-lastmod.json: the last git commit date (YYYY-MM-DD) of
// every page source under src/pages/. src/pages/sitemap.xml.ts uses it for
// <lastmod>.
//
// Why: file mtimes are reset to the checkout time on every Vercel build, so
// the old mtime-based sitemap marked every URL as "changed today" on each
// deploy and Google learned to ignore our lastmod values.
//
// Only runs with full git history. Vercel builds from a shallow clone, where
// this script leaves the committed JSON untouched; the sitemap then combines
// that JSON with whatever history the shallow clone does have.
//
// Commits listed in .lastmod-ignore-revs (style-only changes) are skipped.
//
// Runs as part of `prebuild`. Commit the JSON when it changes.
// -----------------------------------------------------------------------------

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PAGES = path.join(ROOT, 'src', 'pages');
const OUT = path.join(ROOT, 'src', 'data', 'page-lastmod.json');

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
}

try {
  if (git(['rev-parse', '--is-shallow-repository']) !== 'false') {
    console.log('[gen-page-lastmod] shallow clone, keeping committed page-lastmod.json');
    process.exit(0);
  }
} catch {
  console.log('[gen-page-lastmod] git unavailable, keeping committed page-lastmod.json');
  process.exit(0);
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return /\.(astro|md|mdx)$/.test(e.name) ? [p] : [];
  });
}

// Style-only commits listed in .lastmod-ignore-revs do not count as changes.
const ignoreFile = path.join(ROOT, '.lastmod-ignore-revs');
const ignore = new Set(
  fs.existsSync(ignoreFile)
    ? fs.readFileSync(ignoreFile, 'utf8').split('\n').map((l) => l.replace(/#.*/, '').trim()).filter(Boolean)
    : []
);

const out = {};
for (const abs of walk(PAGES).sort()) {
  const rel = path.relative(ROOT, abs).split(path.sep).join('/');
  const line = git(['log', '--format=%H %cs', '--', rel])
    .split('\n')
    .find((l) => l && !ignore.has(l.split(' ')[0]));
  if (line) out[rel] = line.split(' ')[1];
}

const next = JSON.stringify(out, null, 2) + '\n';
const prev = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
if (next !== prev) {
  fs.writeFileSync(OUT, next);
  console.log(`[gen-page-lastmod] updated ${Object.keys(out).length} entries`);
}
