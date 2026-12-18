import type { FullEventItem, FullNewsItem } from '@/lib/cms/types';
import type { Locale } from '@/lib/i18n/navigation';

export interface NewsArticle {
  badge: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  href: string;
}

export interface UniversityEvent {
  day: string;
  month: string;
  category: string;
  title: string;
  href: string;
}

export interface HeritageLink {
  label: string;
  href: string;
  external?: boolean;
}

export function formatNewsCards(items: FullNewsItem[], locale: Locale): NewsArticle[] {
  const uk = locale === 'uk';
  const pre = uk ? '' : '/en';
  return items.slice(0, 3).map((item) => ({
    badge: uk ? item.badgeUk : item.badgeEn,
    date: uk ? item.dateUk : item.dateEn,
    title: uk ? item.titleUk : item.titleEn,
    summary: uk ? item.summaryUk : item.summaryEn,
    image: item.image,
    alt: uk ? item.altUk : item.altEn,
    href: `${pre}/news/${item.slug}`
  }));
}

export function formatEventCards(items: FullEventItem[], locale: Locale): UniversityEvent[] {
  const uk = locale === 'uk';
  const pre = uk ? '' : '/en';
  return items.slice(0, 4).map((ev) => ({
    day: ev.day,
    month: uk ? ev.monthUk : ev.monthEn,
    category: uk ? ev.categoryUk : ev.categoryEn,
    title: uk ? ev.titleUk : ev.titleEn,
    href: ev.href.startsWith('/') ? `${pre}${ev.href}` : ev.href
  }));
}

export function getHeritageLinks(locale: Locale): HeritageLink[] {
  const uk = locale === 'uk';
  return [
    { label: '«Книга пам\'яті»', href: uk ? '/memory#book' : '/en/memory#book' },
    { label: '«Політехніки – для перемоги»', href: uk ? '/memory#victory' : '/en/memory#victory' },
    { label: uk ? '«Зимовий вступ» та підготовка' : 'Winter Admissions Track', href: uk ? '/admissions#winter' : '/en/admissions#winter' },
    { label: 'Tech Startup School · SID City', href: uk ? '/projects#sid-city' : '/en/projects#sid-city' }
  ];
}
