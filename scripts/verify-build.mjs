#!/usr/bin/env node
// scripts/verify-build.mjs
// Mandatory post-build verification gate enforcing T1 (internal PDF/brochure targets),
// T6 (Latin slugs), T7/T8/T11 (non-empty metadata, single brand, absolute canonical, og:image),
// T9 (sitemap & robots), and T10 (valid JSON-LD with exactly one Organization per page).

import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { spawn, execSync } from 'node:child_process';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const SRC_DIR = path.join(ROOT, 'src');
const SITE_ORIGIN = 'https://ugw.sa';
const BRAND_NAME = 'الغربية الذهبية';
const NOT_FOUND_DEFAULT_DESC =
  'الصفحة المطلوبة غير متوفرة حالياً — تصفح المشاريع والوحدات السكنية المتاحة من شركة الغربية الذهبية للتطوير العقاري.';

const failures = [];
function fail(scope, field, reason) {
  failures.push(`[FAIL] ${scope} -> ${field}: ${reason}`);
}

// ---------------------------------------------------------------------------
// 1. T1 Static Check: verify all internal .pdf links in src/ exist in public/
// ---------------------------------------------------------------------------
function walkFiles(dir, exts, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, out);
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

function verifyStaticPdfReferences() {
  const files = walkFiles(SRC_DIR, ['.ts', '.tsx']);
  const pdfRegex = /['"`](\/[a-zA-Z0-9_\-./]+\.pdf)['"`]/g;
  const checkedPaths = new Set();

  for (const file of files) {
    const relFile = path.relative(ROOT, file).replace(/\\/g, '/');
    const content = fs.readFileSync(file, 'utf8');

    // In src/lib/slugs.ts, legacy redirect map keys intentionally name old paths that 301-redirect;
    // strip only the object keys (`'...':`) so every destination value is still checked against /public.
    const scanText =
      relFile === 'src/lib/slugs.ts'
        ? content.replace(/['"`][^'"`]+['"`]\s*:/g, ':')
        : content;

    let match;
    while ((match = pdfRegex.exec(scanText)) !== null) {
      const pdfRel = match[1];
      if (pdfRel.includes('${')) continue;
      checkedPaths.add(pdfRel);
      const diskPath = path.join(PUBLIC_DIR, pdfRel.replace(/^\//, ''));
      if (!fs.existsSync(diskPath)) {
        fail(relFile, pdfRel, 'Missing PDF file in /public');
      } else {
        const header = fs.readFileSync(diskPath).subarray(0, 5).toString('ascii');
        if (header !== '%PDF-') {
          fail(relFile, pdfRel, 'File exists but does not have valid %PDF- header');
        }
      }
    }

    // Ensure zero root-relative dead /brochure-${...}.pdf template literals remain in src/
    if (/['"`]\/brochure-\$\{/.test(content)) {
      fail(relFile, 'brochure link', 'Found legacy dead /brochure-${...}.pdf template');
    }
  }

  console.log(`[T1] Checked ${checkedPaths.size} internal PDF asset reference(s) in src/`);
}

// ---------------------------------------------------------------------------
// 2. Helper: find an available local TCP port & boot built Next.js server
// ---------------------------------------------------------------------------
function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 4173;
      srv.close(() => resolve(port));
    });
  });
}

async function waitForServer(baseUrl, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${baseUrl}/robots.txt`);
      if (res.status < 500) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for next start at ${baseUrl}`);
}

function killServer(child) {
  if (!child || child.killed) return;
  try {
    if (process.platform === 'win32') {
      execSync(`taskkill /pid ${child.pid} /T /F`, { stdio: 'ignore' });
    } else {
      child.kill('SIGTERM');
    }
  } catch {
    // ignore
  }
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'");
}

function extractTagAttr(html, tagRegex, attrName) {
  const match = html.match(tagRegex);
  if (!match) return '';
  const tag = match[0];
  const attrRegex = new RegExp(`${attrName}=["']([^"']*)["']`, 'i');
  const attrMatch = tag.match(attrRegex);
  return attrMatch ? decodeHtmlEntities(attrMatch[1]) : '';
}

function countOccurrences(haystack, needle) {
  if (!needle) return 0;
  let count = 0;
  let idx = 0;
  while ((idx = haystack.indexOf(needle, idx)) !== -1) {
    count++;
    idx += needle.length;
  }
  return count;
}

// ---------------------------------------------------------------------------
// 3. T1 / T6 / T7 / T8 / T9 / T10 / T11 Runtime Audit over Built Server
// ---------------------------------------------------------------------------
async function verifyBuiltRoutes() {
  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = path.join(ROOT, 'node_modules', 'next', 'dist', 'bin', 'next');

  // Force SEO dashboard/record fields blank for T11 fallback resilience check
  const child = spawn(process.execPath, [nextBin, 'start', '-H', '127.0.0.1', '-p', String(port)], {
    cwd: ROOT,
    env: { ...process.env, UGW_FORCE_BLANK_SEO: '1', NODE_ENV: 'production' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let stderrBuf = '';
  child.stderr.on('data', (chunk) => {
    stderrBuf += chunk.toString();
  });

  try {
    await waitForServer(baseUrl);

    // T9: Verify /robots.txt
    const robotsRes = await fetch(`${baseUrl}/robots.txt`);
    const robotsText = await robotsRes.text();
    if (robotsRes.status !== 200) {
      fail('/robots.txt', 'status', `Expected 200, got ${robotsRes.status}`);
    }
    if (!robotsText.includes(`${SITE_ORIGIN}/sitemap.xml`)) {
      fail('/robots.txt', 'sitemap', `Missing absolute sitemap URL ${SITE_ORIGIN}/sitemap.xml`);
    }

    // T9: Verify /sitemap.xml
    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    const sitemapXml = await sitemapRes.text();
    const sitemapCt = sitemapRes.headers.get('content-type') || '';
    if (sitemapRes.status !== 200) {
      fail('/sitemap.xml', 'status', `Expected 200, got ${sitemapRes.status}`);
      return;
    }
    if (!sitemapCt.includes('xml')) {
      fail('/sitemap.xml', 'content-type', `Expected XML content-type, got ${sitemapCt}`);
    }

    const locs = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());
    if (locs.length === 0) {
      fail('/sitemap.xml', 'entries', 'Sitemap contains 0 URLs');
      return;
    }

    const seenLocs = new Set();
    const routesToCheck = [];
    for (const loc of locs) {
      if (seenLocs.has(loc)) {
        fail('/sitemap.xml', loc, 'Duplicate URL in sitemap');
      }
      seenLocs.add(loc);
      const u = new URL(loc);
      const segments = u.pathname.split('/').filter(Boolean);
      for (const seg of segments) {
        if (!/^[a-z0-9-]+$/.test(seg)) {
          fail(u.pathname, 'slug (T6)', `Non-Latin/invalid slug segment "${seg}"`);
        }
      }
      routesToCheck.push(u.pathname || '/');
    }

    console.log(`[T9/T11] Auditing ${routesToCheck.length} sitemap route(s) with UGW_FORCE_BLANK_SEO=1...`);

    const pdfHrefsFound = new Set();

    for (const routePath of routesToCheck) {
      const res = await fetch(`${baseUrl}${routePath}`, { redirect: 'manual' });
      if (res.status !== 200) {
        fail(routePath, 'status', `Expected 200, got ${res.status}`);
        continue;
      }
      const html = await res.text();

      // Title check (T7, T8, T11)
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const title = titleMatch ? decodeHtmlEntities(titleMatch[1]).trim() : '';
      if (!title) {
        fail(routePath, 'title', 'Empty or whitespace-only <title>');
      } else {
        const brandCount = countOccurrences(title, BRAND_NAME);
        if (brandCount !== 1) {
          fail(routePath, 'title (T8)', `Expected brand "${BRAND_NAME}" once, found ${brandCount}x in "${title}"`);
        }
      }

      // Meta description check (T7, T11)
      const desc = extractTagAttr(html, /<meta\s+[^>]*name=["']description["'][^>]*>/i, 'content').trim();
      if (!desc) {
        fail(routePath, 'meta[name="description"]', 'Empty or missing meta description');
      } else if (desc === NOT_FOUND_DEFAULT_DESC) {
        fail(routePath, 'meta[name="description"]', 'Page inherited the 404 default description');
      }

      // Canonical check (T7, T11)
      const canonical = extractTagAttr(html, /<link\s+[^>]*rel=["']canonical["'][^>]*>/i, 'href').trim();
      if (!canonical) {
        fail(routePath, 'link[rel="canonical"]', 'Missing canonical link');
      } else if (!canonical.startsWith(`${SITE_ORIGIN}/`) && canonical !== SITE_ORIGIN) {
        fail(routePath, 'link[rel="canonical"]', `Canonical is not absolute under ${SITE_ORIGIN}: "${canonical}"`);
      }

      // OG Image check (T7, T11)
      const ogImage = extractTagAttr(html, /<meta\s+[^>]*property=["']og:image["'][^>]*>/i, 'content').trim();
      if (!ogImage || (!ogImage.startsWith('https://') && !ogImage.startsWith('http://'))) {
        fail(routePath, 'meta[property="og:image"]', `Missing or non-absolute og:image ("${ogImage}")`);
      }

      // JSON-LD check (T10)
      const ldMatches = Array.from(
        html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)
      );
      let orgCount = 0;
      const listingIds = new Set();
      for (const m of ldMatches) {
        try {
          const parsed = JSON.parse(m[1]);
          const nodes = Array.isArray(parsed) ? parsed : [parsed];
          for (const node of nodes) {
            if (node['@type'] === 'Organization') orgCount++;
            if (node['@type'] === 'RealEstateListing') {
              const id = node['@id'] || node.url;
              if (listingIds.has(id)) {
                fail(routePath, 'json-ld', `Duplicate RealEstateListing node for ${id}`);
              }
              listingIds.add(id);
            }
          }
        } catch (err) {
          fail(routePath, 'json-ld', `Invalid JSON-LD: ${err.message}`);
        }
      }
      if (orgCount !== 1) {
        fail(routePath, 'json-ld (T10)', `Expected exactly 1 Organization node, found ${orgCount}`);
      }

      // T1: Collect every internal .pdf anchor on rendered pages
      for (const m of html.matchAll(/href=["'](\/[^"']+\.pdf)["']/gi)) {
        pdfHrefsFound.add(m[1]);
      }
    }

    // T1: Verify every internal PDF href returns 200 application/pdf
    for (const pdfHref of pdfHrefsFound) {
      const headRes = await fetch(`${baseUrl}${pdfHref}`, { method: 'HEAD' });
      const ct = headRes.headers.get('content-type') || '';
      if (headRes.status !== 200 || !ct.includes('application/pdf')) {
        fail(pdfHref, 'pdf (T1)', `Expected 200 application/pdf, got ${headRes.status} ${ct}`);
      }
    }
    console.log(`[T1] Verified ${pdfHrefsFound.size} live rendered PDF brochure URL(s) returned 200 application/pdf`);

    // T6: Verify legacy Arabic URLs & old brochure paths return 301 to valid 200 destinations
    const legacyRedirectsToCheck = [
      '/projects/' + encodeURIComponent('هايل-فيو-166-1c1cf'),
      '/property/' + encodeURIComponent('شقه-راقيه-غرفتين-هايل-فيو-14msm'),
      '/property/' + encodeURIComponent('شقه-فاخره-غرفتين-هايل-فيو-ofgm9'),
      '/brochure-abu-hail-avenue.pdf',
      '/brochure-salama-114.pdf',
      '/brochure-' + encodeURIComponent('هايل-فيو-166-1c1cf') + '.pdf',
    ];
    for (const legacyPath of legacyRedirectsToCheck) {
      const redRes = await fetch(`${baseUrl}${legacyPath}`, { redirect: 'manual' });
      const loc = redRes.headers.get('location') || '';
      if (redRes.status !== 301 || !loc) {
        fail(legacyPath, 'redirect (T6)', `Expected 301 with Location header, got ${redRes.status} (location="${loc}")`);
        continue;
      }
      const destUrl = loc.startsWith('http') ? loc : `${baseUrl}${loc}`;
      const destRes = await fetch(destUrl, { method: 'HEAD', redirect: 'manual' });
      if (destRes.status !== 200) {
        fail(legacyPath, 'redirect destination (T6)', `Destination "${loc}" returned ${destRes.status} instead of 200`);
      }
    }
    console.log(`[T6] Verified ${legacyRedirectsToCheck.length} legacy 301 redirect(s) -> 200`);
  } finally {
    killServer(child);
    if (stderrBuf && failures.length > 0) {
      console.error('Server stderr excerpt:', stderrBuf.slice(0, 600));
    }
  }
}

async function main() {
  verifyStaticPdfReferences();
  await verifyBuiltRoutes();

  if (failures.length > 0) {
    console.error('\nBuild verification FAILED with', failures.length, 'issue(s):');
    for (const msg of failures) console.error('  ', msg);
    process.exit(1);
  }

  console.log('\n[PASS] Build verification gate succeeded (T1, T6, T7, T8, T9, T10, T11).');
}

main().catch((err) => {
  console.error('[ERROR] verify-build.mjs crashed:', err);
  process.exit(1);
});
