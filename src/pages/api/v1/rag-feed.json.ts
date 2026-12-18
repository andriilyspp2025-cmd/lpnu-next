import type { APIRoute } from 'astro';
import { buildRagFeed } from '@/lib/seo/geo';

export const GET: APIRoute = async ({ site, url }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'https://lpnu.ua';
  const rawLocale = (url.searchParams.get('locale') ?? 'all').toLowerCase();
  const locale = rawLocale === 'uk' || rawLocale === 'en' ? rawLocale : 'all';
  const type = url.searchParams.get('type') ?? undefined;
  const payload = await buildRagFeed(origin, { locale, type });

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=1800'
    }
  });
};
