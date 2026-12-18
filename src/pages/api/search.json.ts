import type { APIRoute } from 'astro';
import { exportAllSearchDocuments, searchSite } from '@/lib/search/meili';
import { normalizeSearchType } from '@/lib/search/types';

export const GET: APIRoute = async ({ url }) => {
  if (url.searchParams.get('export') === '1') {
    const documents = await exportAllSearchDocuments();
    return new Response(
      JSON.stringify({ totalDocuments: documents.length, documents }),
      {
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store'
        }
      }
    );
  }

  const query = url.searchParams.get('q') ?? '';
  const rawLocale = (url.searchParams.get('locale') ?? 'uk').toLowerCase();
  const locale = rawLocale === 'en' ? 'en' : 'uk';
  const type = normalizeSearchType(url.searchParams.get('type'));
  const rawLimit = Number(url.searchParams.get('limit') ?? '24');
  const limit = Number.isFinite(rawLimit) ? rawLimit : 24;

  const result = await searchSite({ query, locale, type, limit });
  return new Response(JSON.stringify(result), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
    }
  });
};
