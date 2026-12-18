import { readCmsEnv } from '@/lib/cms/env';
import type { Locale } from '@/lib/i18n/navigation';
import { getAllLocalesSearchCorpus, getSearchCorpus } from './corpus';
import { searchFallback } from './fallback';
import {
  createEmptyFacets,
  type SearchApiResponse,
  type SearchDocType,
  type SearchDocument,
  type SearchFilterType,
  type SearchHit
} from './types';

interface MeiliSearchPayload {
  hits: SearchDocument[];
  estimatedTotalHits?: number;
  processingTimeMs?: number;
  facetDistribution?: {
    type?: Record<string, number>;
  };
}

let meiliDisabledUntil = 0;

function mapFacets(raw?: Record<string, number>): Record<SearchDocType, number> {
  const f = createEmptyFacets();
  if (!raw) return f;
  for (const key of Object.keys(f) as SearchDocType[]) {
    f[key] = raw[key] ?? 0;
  }
  return f;
}

function toHit(d: SearchDocument): SearchHit {
  return {
    id: d.id,
    type: d.type,
    badge: d.badge,
    title: d.title,
    description: d.description,
    href: d.href,
    ...(d.external ? { external: true } : {})
  };
}

async function queryMeili(
  host: string,
  index: string,
  apiKey: string,
  timeoutMs: number,
  body: Record<string, unknown>
): Promise<MeiliSearchPayload> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  const res = await fetch(`${host.replace(/\/$/, '')}/indexes/${encodeURIComponent(index)}/search`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs)
  });
  if (!res.ok) throw new Error(`Meilisearch HTTP ${res.status}`);
  return (await res.json()) as MeiliSearchPayload;
}

export async function searchSite(params: {
  query: string;
  locale: Locale;
  type?: SearchFilterType;
  limit?: number;
}): Promise<SearchApiResponse> {
  const query = params.query.trim();
  const locale = params.locale;
  const type: SearchFilterType = params.type ?? 'all';
  const limit = Math.max(1, Math.min(60, params.limit ?? 24));

  const host = readCmsEnv('MEILI_HOST');
  const apiKey = readCmsEnv('MEILI_API_KEY');
  const index = readCmsEnv('MEILI_INDEX') || 'lpnu_portal';
  const timeoutRaw = Number(readCmsEnv('MEILI_TIMEOUT_MS'));
  const timeoutMs = Number.isFinite(timeoutRaw) && timeoutRaw > 0 ? timeoutRaw : 1200;

  if (host && Date.now() >= meiliDisabledUntil) {
    try {
      const filters = [`locale = "${locale}"`];
      if (type !== 'all') filters.push(`type = "${type}"`);
      const mainRes = await queryMeili(host, index, apiKey, timeoutMs, {
        q: query,
        limit,
        filter: filters.join(' AND '),
        facets: ['type']
      });
      let facets = mapFacets(mainRes.facetDistribution?.type);
      if (type !== 'all') {
        const facetRes = await queryMeili(host, index, apiKey, timeoutMs, {
          q: query,
          limit: 0,
          filter: `locale = "${locale}"`,
          facets: ['type']
        });
        facets = mapFacets(facetRes.facetDistribution?.type);
      }
      return {
        query,
        locale,
        type,
        engine: 'meilisearch',
        processingTimeMs: mainRes.processingTimeMs ?? 0,
        totalHits: mainRes.estimatedTotalHits ?? mainRes.hits.length,
        facets,
        hits: mainRes.hits.map(toHit)
      };
    } catch {
      meiliDisabledUntil = Date.now() + 30_000;
    }
  }

  const docs = await getSearchCorpus(locale);
  return searchFallback(docs, query, locale, type, limit);
}

export async function exportAllSearchDocuments(): Promise<SearchDocument[]> {
  return getAllLocalesSearchCorpus();
}
