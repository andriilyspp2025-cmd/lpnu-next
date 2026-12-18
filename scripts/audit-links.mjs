import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.AUDIT_BASE || 'http://127.0.0.1:4321';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function extractAttr(tag, name) {
  const m = tag.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)')`, 'i'));
  return m ? (m[1] ?? m[2] ?? '') : null;
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function normPath(href) {
  const u = href.split('#')[0].split('?')[0];
  return u.length > 1 && u.endsWith('/') ? u.slice(0, -1) : u;
}

async function main() {
  const errors = [];
  const warnings = [];

  const robotsRes = await fetch(`${BASE}/robots.txt`);
  if (robotsRes.status !== 200) errors.push(`robots.txt returned ${robotsRes.status}`);

  const smRes = await fetch(`${BASE}/sitemap.xml`);
  if (smRes.status !== 200) throw new Error(`sitemap.xml returned ${smRes.status}`);
  const smXml = await smRes.text();
  const locs = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
    const u = new URL(m[1]);
    return u.pathname;
  });
  console.log(`Sitemap URLs discovered: ${locs.length}`);

  const requiredHeaders = [
    'x-content-type-options',
    'x-frame-options',
    'referrer-policy',
    'permissions-policy',
    'content-security-policy'
  ];

  const seenTitles = new Map();
  const mainEdgeMap = new Map();
  const internalTargets = new Set();
  const routeCache = new Map();

  for (let idx = 0; idx < locs.length; idx++) {
    const route = locs[idx];
    const res = await fetch(`${BASE}${route}`);
    if (res.status !== 200) {
      errors.push(`Sitemap route ${route} returned HTTP ${res.status}`);
      continue;
    }
    if (idx === 0) {
      for (const h of requiredHeaders) {
        if (!res.headers.get(h)) errors.push(`Missing security header on /: ${h}`);
      }
    }
    const html = await res.text();
    routeCache.set(route, html);

    const isEn = route === '/en' || route.startsWith('/en/');
    const htmlTag = (html.match(/<html\b[^>]*>/i) || [''])[0];
    const lang = extractAttr(htmlTag, 'lang');
    if (lang !== (isEn ? 'en' : 'uk')) errors.push(`${route}: expected lang="${isEn ? 'en' : 'uk'}", got "${lang}"`);

    if (!/<a[^>]+class="skip-link"[^>]+href="#main-content"/i.test(html)) {
      errors.push(`${route}: missing skip-link to #main-content`);
    }

    const title = ((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
    if (!title) errors.push(`${route}: empty <title>`);
    else if (seenTitles.has(title)) errors.push(`${route}: duplicate <title> with ${seenTitles.get(title)} ("${title}")`);
    else seenTitles.set(title, route);

    const descMatch = html.match(/<meta\b[^>]*name="description"[^>]*>/i);
    const desc = descMatch ? extractAttr(descMatch[0], 'content') : '';
    if (!desc || desc.length < 20) errors.push(`${route}: missing or short meta description`);

    for (const rel of ['canonical', 'alternate']) {
      if (rel === 'canonical' && !/<link\b[^>]*rel="canonical"/i.test(html)) errors.push(`${route}: missing canonical`);
    }
    for (const hl of ['uk', 'en', 'x-default']) {
      if (!new RegExp(`<link\\b[^>]*hreflang="${hl}"`, 'i').test(html)) errors.push(`${route}: missing hreflang="${hl}"`);
    }

    const mainHtml = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i) || ['', ''])[1];
    const footerHtml = (html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i) || ['', ''])[1];
    const headerHtml = ((html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/i) || ['', ''])[1]).replace(/<dialog\b[\s\S]*?<\/dialog>/gi, '');

    const h1Count = (mainHtml.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1) errors.push(`${route}: expected 1 <h1> in <main>, found ${h1Count}`);

    let prevLevel = 0;
    for (const hm of mainHtml.matchAll(/<h([1-6])\b[^>]*>/gi)) {
      const lvl = Number(hm[1]);
      if (prevLevel > 0 && lvl > prevLevel + 1) {
        errors.push(`${route}: heading skip h${prevLevel} -> h${lvl}`);
      }
      prevLevel = lvl;
    }

    for (const am of headerHtml.matchAll(/<a\b[^>]*>/gi)) {
      const href = extractAttr(am[0], 'href') || '';
      if (href === '' || href === '#') errors.push(`${route}: empty/hash href in header: ${href}`);
      if (href.startsWith('/') && normPath(href) === route && !href.includes('#')) {
        // Brand home link in header naturally points to '/' or '/en' on homepages; allow brand logo home link only
        const isBrand = am[0].includes('shrink-0 group');
        if (!isBrand) errors.push(`${route}: non-brand header self-link to ${href}`);
      }
    }

    const mainTargets = new Set();
    for (const area of [
      { name: 'main', chunk: mainHtml },
      { name: 'footer', chunk: footerHtml }
    ]) {
      for (const am of area.chunk.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)) {
        const tag = am[0];
        const href = extractAttr(tag, 'href');
        if (href === null || href === '' || href === '#') {
          errors.push(`${route} (${area.name}): empty or "#" link`);
          continue;
        }
        if (href.startsWith('mailto:') || href.startsWith('tel:')) continue;
        if (href.startsWith('http://') || href.startsWith('https://')) {
          const target = extractAttr(tag, 'target');
          const rel = extractAttr(tag, 'rel') || '';
          if (target !== '_blank' || !rel.includes('noopener') || !rel.includes('noreferrer')) {
            errors.push(`${route} (${area.name}): external link missing target="_blank" or rel="noopener noreferrer": ${href}`);
          }
          continue;
        }
        if (href.startsWith('/')) {
          const p = normPath(href);
          internalTargets.add(p);
          if (area.name === 'main') {
            if (p === route && !href.includes('#')) {
              errors.push(`${route}: <main> contains self-link to ${href} ("${stripTags(am[1])}")`);
            }
            mainTargets.add(p);
          }
        }
      }
    }
    mainEdgeMap.set(route, mainTargets);
  }

  // Verify any internal targets discovered in links not directly in sitemap (e.g., /.well-known/security.txt, /images/CREDITS.md)
  for (const t of internalTargets) {
    if (routeCache.has(t) || t === '/sitemap.xml') continue;
    const r = await fetch(`${BASE}${t}`);
    if (r.status !== 200) errors.push(`Internal target ${t} returned HTTP ${r.status}`);
  }

  // Check 2-node mutual loops in <main> across non-hierarchical pages
  const isDept = (p) => /^\/(?:en\/)?institutes\/[^/]+\/[^/]+$/.test(p);
  const deptInst = (p) => p.replace(/^\/en/, '').split('/').slice(0, 3).join('/');
  const isInst = (p) => /^\/(?:en\/)?institutes\/[^/]+$/.test(p);
  const isNewsDetail = (p) => /^\/(?:en\/)?news\/[^/]+$/.test(p);
  const isPrograms = (p) => p === '/programs' || p === '/en/programs';
  const isAdmissions = (p) => p === '/admissions' || p === '/en/admissions';
  const reportedPairs = new Set();
  for (const [a, targetsA] of mainEdgeMap.entries()) {
    for (const b of targetsA) {
      if (a === b) continue;
      if ((isInst(a) && isDept(b)) || (isDept(a) && isInst(b))) continue;
      if (isDept(a) && isDept(b) && deptInst(a) === deptInst(b)) continue;
      if ((isInst(a) && (b === '/institutes' || b === '/en/institutes')) || ((a === '/institutes' || a === '/en/institutes') && isInst(b))) continue;
      if ((isNewsDetail(a) && (b === '/news' || b === '/en/news')) || ((a === '/news' || a === '/en/news') && isNewsDetail(b))) continue;
      if (isNewsDetail(a) && isNewsDetail(b)) continue;
      if ((isInst(a) && isPrograms(b)) || (isPrograms(a) && isInst(b))) continue;
      if ((isInst(a) && isAdmissions(b)) || (isAdmissions(a) && isInst(b))) continue;
      const targetsB = mainEdgeMap.get(b);
      if (targetsB && targetsB.has(a)) {
        const key = [a, b].sort().join(' <-> ');
        if (!reportedPairs.has(key)) {
          reportedPairs.add(key);
          errors.push(`2-node <main> link loop detected: ${key}`);
        }
      }
    }
  }

  // Check external lpnu.ua links added in compliance/community/pages data
  if (process.env.CHECK_EXTERNAL === '1') {
    const extUrls = new Set();
    for (const f of ['src/data/compliance.ts', 'src/data/pages-community.ts', 'src/data/pages.ts', 'src/data/erasmus.ts']) {
      const txt = fs.readFileSync(path.join(process.cwd(), f), 'utf8');
      for (const m of txt.matchAll(/https:\/\/lpnu\.ua[^\s'"`]+/g)) extUrls.add(m[0]);
    }
    console.log(`Checking ${extUrls.size} external lpnu.ua compliance/community URLs...`);
    let checked = 0;
    for (const u of extUrls) {
      await sleep(180);
      checked += 1;
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 8000);
        let r = await fetch(u, { method: 'HEAD', signal: ctrl.signal, headers: { 'User-Agent': UA, 'Accept-Language': 'uk-UA,uk;q=0.9' } });
        if (r.status === 405 || r.status === 403 || r.status === 501) {
          r = await fetch(u, { method: 'GET', signal: ctrl.signal, headers: { 'User-Agent': UA, 'Accept-Language': 'uk-UA,uk;q=0.9' } });
        }
        clearTimeout(t);
        await r.body?.cancel();
        if (r.status >= 400) errors.push(`External lpnu.ua URL returned ${r.status}: ${u}`);
      } catch (err) {
        warnings.push(`External check warning for ${u}: ${err.message}`);
      }
      if (checked % 15 === 0) console.log(`...checked ${checked}/${extUrls.size}`);
    }
  }

  console.log(`Checked ${locs.length} pages, ${internalTargets.size} unique internal targets.`);
  if (warnings.length) {
    console.warn('Warnings:');
    for (const w of warnings) console.warn(' -', w);
  }
  if (errors.length) {
    console.error(`FAILED with ${errors.length} error(s):`);
    for (const e of errors) console.error(' -', e);
    process.exit(1);
  }
  console.log('AUDIT PASSED: 0 broken links, 0 loops, 0 compliance errors.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
