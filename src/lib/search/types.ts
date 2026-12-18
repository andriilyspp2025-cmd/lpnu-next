import type { Locale } from '@/lib/i18n/navigation';

export type SearchDocType =
  | 'institute'
  | 'department'
  | 'program'
  | 'news'
  | 'campus'
  | 'service';

export type SearchFilterType = 'all' | SearchDocType;

export interface SearchDocument {
  id: string;
  type: SearchDocType;
  locale: Locale;
  badge: string;
  title: string;
  description: string;
  href: string;
  external?: boolean;
  keywords: string;
  instituteSlug?: string;
  priority: number;
}

export interface SearchHit {
  id: string;
  type: SearchDocType;
  badge: string;
  title: string;
  description: string;
  href: string;
  external?: boolean;
}

export interface SearchApiResponse {
  query: string;
  locale: Locale;
  type: SearchFilterType;
  engine: 'meilisearch' | 'fallback';
  processingTimeMs: number;
  totalHits: number;
  facets: Record<SearchDocType, number>;
  hits: SearchHit[];
}

export const SEARCH_DOC_TYPES: SearchDocType[] = [
  'institute',
  'department',
  'program',
  'news',
  'campus',
  'service'
];

export function normalizeSearchType(raw: string | null | undefined): SearchFilterType {
  const v = (raw ?? 'all').trim().toLowerCase();
  if ((SEARCH_DOC_TYPES as string[]).includes(v)) return v as SearchDocType;
  return 'all';
}

export function createEmptyFacets(): Record<SearchDocType, number> {
  return {
    institute: 0,
    department: 0,
    program: 0,
    news: 0,
    campus: 0,
    service: 0
  };
}

export interface SearchTabDef {
  id: SearchFilterType;
  label: string;
}

export function getSearchFilterTabs(locale: Locale): SearchTabDef[] {
  const uk = locale === 'uk';
  return [
    { id: 'all', label: uk ? 'Усі' : 'All' },
    { id: 'institute', label: uk ? 'Інститути' : 'Institutes' },
    { id: 'department', label: uk ? 'Кафедри' : 'Departments' },
    { id: 'program', label: uk ? 'Програми' : 'Programs' },
    { id: 'news', label: uk ? 'Новини та події' : 'News & Events' },
    { id: 'campus', label: uk ? 'Кампус' : 'Campus' },
    { id: 'service', label: uk ? 'Сервіси та розділи' : 'Services & Hubs' }
  ];
}
