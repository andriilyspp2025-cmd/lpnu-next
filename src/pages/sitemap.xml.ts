import type { APIRoute } from 'astro';
import { getCms } from '@/lib/cms/adapter';

interface SitemapPair {
  uk: string;
  en: string;
}

const STATIC_PAIRS: SitemapPair[] = [
  { uk: '/', en: '/en' },
  { uk: '/about', en: '/en/about' },
  { uk: '/education', en: '/en/education' },
  { uk: '/programs', en: '/en/programs' },
  { uk: '/admissions', en: '/en/admissions' },
  { uk: '/students', en: '/en/students' },
  { uk: '/staff', en: '/en/staff' },
  { uk: '/alumni', en: '/en/alumni' },
  { uk: '/rankings', en: '/en/rankings' },
  { uk: '/science', en: '/en/science' },
  { uk: '/projects', en: '/en/projects' },
  { uk: '/news', en: '/en/news' },
  { uk: '/events', en: '/en/events' },
  { uk: '/institutes', en: '/en/institutes' },
  { uk: '/accessibility', en: '/en/accessibility' },
  { uk: '/transparency', en: '/en/transparency' },
  { uk: '/privacy', en: '/en/privacy' },
  { uk: '/search', en: '/en/search' },
  { uk: '/memory', en: '/en/memory' },
  { uk: '/tsvr', en: '/en/veteran-center' },
  { uk: '/inkliuzyvnyi-osvitnii-tsentr', en: '/en/inclusive-center' },
  { uk: '/ps', en: '/en/psychological-service' },
  { uk: '/tovarystvo-prosvita', en: '/en/prosvita' },
  { uk: '/profspilka-pratsivnykiv', en: '/en/staff-union' },
  { uk: '/kolehiia-studentiv', en: '/en/student-board' },
  { uk: '/ntsa', en: '/en/ntsa' },
  { uk: '/profkom-studentiv-i-aspirantiv', en: '/en/student-union' },
  { uk: '/asotsiatsiia-vypusknykiv', en: '/en/alumni-association' }
];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function entryXml(loc: string, ukUrl: string, enUrl: string): string {
  return [
    '  <url>',
    `    <loc>${esc(loc)}</loc>`,
    `    <xhtml:link rel="alternate" hreflang="uk" href="${esc(ukUrl)}" />`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${esc(enUrl)}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(ukUrl)}" />`,
    '  </url>'
  ].join('\n');
}

export const GET: APIRoute = async ({ site }) => {
  const cms = getCms();
  const [instituteDetails, newsItems] = await Promise.all([cms.getInstituteDetails(), cms.getNews()]);
  const origin = site?.toString().replace(/\/$/, '') ?? 'https://lpnu.ua';
  const pairs: SitemapPair[] = [...STATIC_PAIRS];

  for (const inst of instituteDetails) {
    pairs.push({ uk: `/institutes${inst.slug}`, en: `/en/institutes${inst.slug}` });
    for (const dept of inst.departments) {
      if (dept.slug) {
        pairs.push({
          uk: `/institutes${inst.slug}/${dept.slug}`,
          en: `/en/institutes${inst.slug}/${dept.slug}`
        });
      }
    }
  }

  for (const item of newsItems) {
    pairs.push({ uk: `/news/${item.slug}`, en: `/en/news/${item.slug}` });
  }

  const urls = pairs.flatMap((pair) => {
    const ukUrl = `${origin}${pair.uk}`;
    const enUrl = `${origin}${pair.en}`;
    return [entryXml(ukUrl, ukUrl, enUrl), entryXml(enUrl, ukUrl, enUrl)];
  });

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>'
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
