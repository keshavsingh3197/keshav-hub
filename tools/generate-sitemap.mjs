#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseAppRoutes } from './routes-manifest.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const BASE_URL = (process.env.SITEMAP_BASE_URL || 'https://keshavsingh.in').replace(/\/$/, '');

function extractSlugs(relPath) {
  const src = readFileSync(resolve(root, relPath), 'utf-8');
  return Array.from(src.matchAll(/slug:\s*'([^']+)'/g)).map((m) => m[1]);
}


// Dynamically read static indexable routes from src/app/app.routes.ts
const staticContentRoutes = parseAppRoutes(root)
  .filter((r) => r.inSitemap)
  .map((r) => r.path);

const toolSlugs = extractSlugs('src/app/data/creators-plans.catalog.ts');
const appSlugs = extractSlugs('src/app/data/apps.catalog.ts');

const dynamicRoutes = [
  ...toolSlugs.map((s) => `tools/${s}`),
  ...appSlugs.map((s) => `apps/${s}`),
];

const allPaths = Array.from(new Set([...staticContentRoutes, ...dynamicRoutes]));
// <lastmod> is the date of the last commit that changed the site's source, never the build date,
// so unchanged pages don't claim fresh edits on every deploy.
function lastSourceChange() {
  try {
    const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', 'src'], { cwd: root, encoding: 'utf-8' }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  } catch {
    // Not a git checkout: fall through.
  }
  return new Date().toISOString().split('T')[0];
}
const lastmod = lastSourceChange();

function priorityFor(path) {
  if (path === '') return '1.0';
  if (path === 'apps' || path.startsWith('apps/')) return '0.9';
  if (path === 'tools' || path.startsWith('tools/') || path === 'creators' || path === 'about') return '0.8';
  return '0.7';
}

const xmlEntries = allPaths
  .map((p) => {
    const loc = p ? `${BASE_URL}/${p}` : `${BASE_URL}/`;
    const freq = p === '' || p === 'apps' || p === 'creators' ? 'weekly' : 'monthly';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priorityFor(p)}</priority>\n  </url>`;
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlEntries}\n</urlset>\n`;
writeFileSync(resolve(root, 'src/sitemap.xml'), sitemap, 'utf-8');
console.log(`Generated src/sitemap.xml dynamically with ${allPaths.length} canonical content URLs for ${BASE_URL}`);
