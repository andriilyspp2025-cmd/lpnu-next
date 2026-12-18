import fs from 'node:fs/promises';
import path from 'node:path';

const INST_SLUGS = [
  'ikni', 'ikta', 'ikte', 'imfn', 'iard', 'ibib', 'igdg', 'iesk',
  'imit', 'ikhkht', 'ipmt', 'inem', 'ivbi', 'igsn', 'ippo', 'ipro'
];

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const IGNORE_EMAILS = new Set(['coffice@lpnu.ua', 'com.centre@lpnu.ua', 'entrance@lpnu.ua']);
const IGNORE_SOCIAL_PATTERNS = [
  'facebook.com/lvivpolytechnic',
  'instagram.com/lpnu_official',
  'linkedin.com/school/lviv-polytechnic',
  'twitter.com/',
  'youtube.com/user/lpnu'
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function decodeHtml(s) {
  return s
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&apos;/gi, "'")
    .replace(/&laquo;/gi, '«')
    .replace(/&raquo;/gi, '»')
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function stripTags(html) {
  return decodeHtml(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, '\n'));
}

async function fetchText(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml' } });
    if (res.ok) return await res.text();
    if (res.status === 503 || res.status === 429) {
      await sleep(1500 * (attempt + 1));
      continue;
    }
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  throw new Error(`HTTP 503 after retries for ${url}`);
}

const deptTasks = [];
for (const inst of INST_SLUGS) {
  const html = await fetchText(`https://lpnu.ua/${inst}`);
  const m = html.match(/(?:Кафедри інституту|Підрозділи інституту)([\s\S]*?)(?:<h2[^>]*>\s*Новини|<footer|Розбивка на сторінки)/i);
  const seg = m ? m[1] : '';
  const links = [...seg.matchAll(/<a[^>]+href="(https?:\/\/lpnu\.ua\/[^"#?]+|\/[^"#?]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
  const seen = new Set();
  for (const lm of links) {
    const rawHref = (lm[1].startsWith('http') ? lm[1] : `https://lpnu.ua${lm[1]}`).trim();
    const deptSlug = rawHref.replace(/^https?:\/\/lpnu\.ua\//i, '').replace(/\/+$/, '').trim();
    if (!deptSlug || deptSlug.includes('/') || deptSlug === inst || seen.has(deptSlug)) continue;
    seen.add(deptSlug);
    deptTasks.push({ instSlug: `/${inst}`, deptSlug, officialUrl: `https://lpnu.ua/${deptSlug}` });
  }
  await sleep(180);
}

console.log(`Discovered ${deptTasks.length} department URLs.`);

let okCount = 0;
const mapObj = {};

for (let idx = 0; idx < deptTasks.length; idx++) {
  const item = deptTasks[idx];
  const key = `${item.instSlug}/${item.deptSlug}`;
  try {
    const html = await fetchText(item.officialUrl);
    const mainMatch = html.match(/<div[^>]+class="[^"]*main-container[^"]*"[^>]*>([\s\S]*?)(?:<h2[^>]*>\s*Новини|<footer)/i);
    const body = mainMatch ? mainMatch[1] : html;
    const textLines = stripTags(body).split('\n').map((l) => l.trim()).filter(Boolean);

    const headLine = textLines.find((l) => /(?:Завідувач|В\.о\. завідувача|Директор|Керівник)\s*(?:кафедри|центру|лабораторії|навчального центру)?\s*[:—-]/i.test(l)) || '';
    const headUk = headLine.replace(/^(?:Завідувач|В\.о\. завідувача|Директор|Керівник)[^:—-]*[:—-]\s*/i, '').trim();

    let addressUk = '';
    const addrIdx = textLines.findIndex((l) => /^Адреса$/i.test(l));
    if (addrIdx >= 0 && textLines[addrIdx + 1] && !/^(?:E-mail|Телефон|Номер)/i.test(textLines[addrIdx + 1])) {
      addressUk = textLines[addrIdx + 1];
    }

    const emails = Array.from(
      new Set(
        (body.match(/[A-Za-z0-9._%+-]+@(?:lpnu\.ua|lp\.edu\.ua)/gi) || [])
          .map((e) => e.trim())
          .filter((e) => !IGNORE_EMAILS.has(e.toLowerCase()))
      )
    );

    const phoneSet = new Set();
    const pIdx = textLines.findIndex((l) => /^Номер\(и\) телефону/i.test(l));
    const slice = pIdx >= 0 ? textLines.slice(pIdx + 1, pIdx + 12) : textLines.slice(0, 30);
    for (const l of slice) {
      if (/^(?:Вебсайт|Facebook|Instagram|LinkedIn|YouTube|Wiki|Кафедри|Напрями)/i.test(l)) break;
      const pm = l.match(/(?:\+?\d[\d\s()-]{6,}\d)/);
      if (pm && l.replace(/\D/g, '').length >= 7) phoneSet.add(l);
    }

    const socials = [];
    const seenUrls = new Set();
    for (const am of body.matchAll(/<a[^>]+href="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
      const u = am[1];
      if (/lpnu\.ua\/sites|lpnu\.ua\/(?:uk|en)\/|wiki\.lpnu\.ua|^https?:\/\/lpnu\.ua\/[a-z0-9-]+$/i.test(u)) continue;
      if (IGNORE_SOCIAL_PATTERNS.some((pat) => u.toLowerCase().includes(pat))) continue;
      if (seenUrls.has(u)) continue;
      seenUrls.add(u);
      const low = u.toLowerCase();
      let label = 'Website';
      if (low.includes('facebook.com')) label = 'Facebook';
      else if (low.includes('instagram.com')) label = 'Instagram';
      else if (low.includes('linkedin.com')) label = 'LinkedIn';
      else if (low.includes('youtube.com') || low.includes('youtu.be')) label = 'YouTube';
      else if (low.includes('t.me/')) label = 'Telegram';
      else {
        try { label = new URL(u).hostname.replace(/^www\./, ''); } catch {}
      }
      if (socials.length < 6) socials.push({ label, url: u });
    }

    const pMatches = [...body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((pm) => stripTags(pm[1]).replace(/\s+/g, ' ').trim())
      .filter((t) => t.length >= 65 && !/lpnu\.ua|Адреса|E-mail|Номер/i.test(t));
    const summaryUk = pMatches[0] || '';

    okCount++;
    mapObj[key] = {
      key,
      instituteSlug: item.instSlug,
      slug: item.deptSlug,
      officialUrl: item.officialUrl,
      headUk,
      addressUk,
      emails,
      phones: Array.from(phoneSet),
      socials,
      summaryUk
    };
  } catch (err) {
    console.warn(`WARN failed ${item.officialUrl}: ${err.message}`);
    mapObj[key] = {
      key,
      instituteSlug: item.instSlug,
      slug: item.deptSlug,
      officialUrl: item.officialUrl,
      headUk: '',
      addressUk: '',
      emails: [],
      phones: [],
      socials: [],
      summaryUk: ''
    };
  }
  await sleep(220);
}

const ts = `export interface DepartmentMeta {
  key: string;
  instituteSlug: string;
  slug: string;
  officialUrl: string;
  headUk: string;
  addressUk: string;
  emails: string[];
  phones: string[];
  socials: { label: string; url: string }[];
  summaryUk: string;
}

export const DEPARTMENTS_META: Record<string, DepartmentMeta> = ${JSON.stringify(mapObj, null, 2)};

export function getDepartmentMeta(instSlug: string, deptSlug: string): DepartmentMeta | undefined {
  const normInst = instSlug.startsWith('/') ? instSlug : '/' + instSlug;
  return DEPARTMENTS_META[normInst + '/' + deptSlug];
}
`;

await fs.writeFile(path.resolve('src/data/departments-meta.ts'), ts, 'utf8');
console.log(`FETCHED_DEPTS=${okCount}/${deptTasks.length}`);
