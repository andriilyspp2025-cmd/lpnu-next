import type { Locale } from '@/lib/i18n/navigation';
import {
  createEmptyFacets,
  type SearchApiResponse,
  type SearchDocument,
  type SearchFilterType,
  type SearchHit
} from './types';

const SYNONYM_GROUPS: string[][] = [
  ['ікні', 'icsit', 'компютерні', 'комп\'ютерні'],
  ['ікта', 'icta'],
  ['ікте', 'icte'],
  ['іпмт', 'ipmt', 'уад', 'uad', 'друкарства'],
  ['ші', 'ai', 'штучний', 'інтелект', 'artificial'],
  ['пз', 'software', 'програмного', 'програмування'],
  ['нмт', 'nmt', 'зно', 'бали', 'коефіцієнти'],
  ['брюховичі', 'брюховичах', 'briukhovychi'],
  ['гуртожиток', 'гуртожитки', 'dorm', 'dormitory', 'студмістечко'],
  ['корпус', 'building', 'н.к.'],
  ['бібліотека', 'нтб', 'library'],
  ['вступ', 'вступнику', 'абітурієнт', 'admissions'],
  ['інженерія', 'інженер', 'engineering'],
  ['укриття', 'бомбосховище', 'shelter']
];

function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’ʼ'`]/g, '')
    .replace(/[^\p{L}\p{N}\s/.-]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function expandToken(tok: string): string[] {
  const out = new Set<string>([tok]);
  for (const grp of SYNONYM_GROUPS) {
    if (grp.some((w) => norm(w) === tok)) {
      for (const w of grp) out.add(norm(w));
    }
  }
  return [...out];
}

function isOneEditAway(a: string, b: string): boolean {
  if (a === b) return true;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < la && j < lb) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
    } else {
      edits += 1;
      if (edits > 1) return false;
      if (la > lb) i += 1;
      else if (lb > la) j += 1;
      else {
        i += 1;
        j += 1;
      }
    }
  }
  if (i < la || j < lb) edits += 1;
  return edits <= 1;
}

function fuzzyMatchWord(targetWords: string[], queryTok: string): boolean {
  if (queryTok.length < 4) return false;
  for (const w of targetWords) {
    if (w.length < 4) continue;
    if (w.startsWith(queryTok)) return true;
    if (isOneEditAway(w, queryTok)) return true;
    if (w.length > queryTok.length && isOneEditAway(w.slice(0, queryTok.length), queryTok)) return true;
  }
  return false;
}

function scoreDoc(doc: SearchDocument, rawQuery: string, tokenGroups: string[][]): number {
  const nBadge = norm(doc.badge);
  const nTitle = norm(doc.title);
  const nDesc = norm(doc.description);
  const nKw = norm(doc.keywords);
  const titleWords = nTitle.split(' ');
  const kwWords = nKw.split(' ');
  const allWords = `${nBadge} ${nTitle} ${nKw}`.split(' ');

  let score = 0;
  if (nBadge === rawQuery) score += 120;
  else if (nBadge.includes(rawQuery)) score += 60;
  if (nTitle.startsWith(rawQuery)) score += 80;
  else if (nTitle.includes(rawQuery)) score += 45;

  for (const variants of tokenGroups) {
    let bestToken = 0;
    for (const v of variants) {
      if (nBadge === v) bestToken = Math.max(bestToken, 50);
      else if (nTitle.includes(v)) bestToken = Math.max(bestToken, 28);
      else if (nKw.includes(v)) bestToken = Math.max(bestToken, 18);
      else if (nDesc.includes(v)) bestToken = Math.max(bestToken, 12);
      else if (fuzzyMatchWord(titleWords, v)) bestToken = Math.max(bestToken, 14);
      else if (fuzzyMatchWord(kwWords, v) || fuzzyMatchWord(allWords, v)) bestToken = Math.max(bestToken, 8);
    }
    if (bestToken === 0) return 0;
    score += bestToken;
  }

  return score + doc.priority * 0.1;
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

export function searchFallback(
  docs: SearchDocument[],
  query: string,
  locale: Locale,
  type: SearchFilterType,
  limit: number
): SearchApiResponse {
  const started = performance.now();
  const nq = norm(query);
  const facets = createEmptyFacets();

  if (!nq) {
    const sorted = [...docs].sort((a, b) => b.priority - a.priority);
    for (const d of sorted) facets[d.type] += 1;
    const filtered = type === 'all' ? sorted : sorted.filter((d) => d.type === type);
    return {
      query: query.trim(),
      locale,
      type,
      engine: 'fallback',
      processingTimeMs: Math.round((performance.now() - started) * 100) / 100,
      totalHits: filtered.length,
      facets,
      hits: filtered.slice(0, limit).map(toHit)
    };
  }

  const tokens = nq.split(' ').filter(Boolean);
  const tokenGroups = tokens.map(expandToken);
  const scored: { doc: SearchDocument; score: number }[] = [];

  for (const doc of docs) {
    const s = scoreDoc(doc, nq, tokenGroups);
    if (s > 0) {
      scored.push({ doc, score: s });
      facets[doc.type] += 1;
    }
  }

  scored.sort((a, b) => b.score - a.score || b.doc.priority - a.doc.priority);
  const filtered = type === 'all' ? scored : scored.filter((item) => item.doc.type === type);

  return {
    query: query.trim(),
    locale,
    type,
    engine: 'fallback',
    processingTimeMs: Math.round((performance.now() - started) * 100) / 100,
    totalHits: filtered.length,
    facets,
    hits: filtered.slice(0, limit).map((item) => toHit(item.doc))
  };
}
