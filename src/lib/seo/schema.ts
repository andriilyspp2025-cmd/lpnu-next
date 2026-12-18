import type {
  AdmissionsFaqItem,
  EducationalProgram,
  FullEventItem,
  FullNewsItem,
  InstituteItem
} from '@/lib/cms/types';
import type { BreadcrumbItem, Locale } from '@/lib/i18n/navigation';

export type SchemaNode = Record<string, unknown>;

export const LAST_MODIFIED_ISO = '2026-12-18';

const MONTHS_EN: Record<string, string> = {
  jan: '01', january: '01',
  feb: '02', february: '02',
  mar: '03', march: '03',
  apr: '04', april: '04',
  may: '05',
  jun: '06', june: '06',
  jul: '07', july: '07',
  aug: '08', august: '08',
  sep: '09', september: '09',
  oct: '10', october: '10',
  nov: '11', november: '11',
  dec: '12', december: '12'
};

export function serializeJsonLd(node: SchemaNode): string {
  return JSON.stringify(node).replace(/</g, '\\u003c');
}

function absUrl(origin: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`;
}

function parseEnglishDateIso(dateEn: string): string {
  const m = dateEn.trim().match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!m) return LAST_MODIFIED_ISO;
  const month = MONTHS_EN[m[2].toLowerCase()];
  if (!month) return LAST_MODIFIED_ISO;
  return `${m[3]}-${month}-${m[1].padStart(2, '0')}`;
}

function parseEventRange(ev: FullEventItem): { startDate: string; endDate: string } {
  const month = MONTHS_EN[ev.monthEn.trim().toLowerCase()] ?? '12';
  const year = month === '12' ? '2026' : '2027';
  const day = ev.day.padStart(2, '0');
  const times = ev.time.match(/(\d{2}:\d{2})/g) ?? ['09:00', '17:00'];
  const start = times[0] ?? '09:00';
  const end = times[1] ?? start;
  return {
    startDate: `${year}-${month}-${day}T${start}:00+02:00`,
    endDate: `${year}-${month}-${day}T${end}:00+02:00`
  };
}

function degreeLevelLabel(degree: EducationalProgram['degree'], uk: boolean): string {
  if (degree === 'bachelor') return uk ? 'Бакалавр' : 'Bachelor';
  if (degree === 'master') return uk ? 'Магістр' : 'Master';
  return uk ? 'Доктор філософії (PhD)' : 'Doctor of Philosophy (PhD)';
}

function isoDurationFromDegree(degree: EducationalProgram['degree']): string {
  if (degree === 'bachelor') return 'P3Y10M';
  if (degree === 'master') return 'P1Y4M';
  return 'P4Y';
}

export function buildUniversitySchema(origin: string, locale: Locale): SchemaNode {
  const uk = locale === 'uk';
  return {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    '@id': `${origin}/#organization`,
    name: uk ? 'Національний університет «Львівська політехніка»' : 'Lviv Polytechnic National University',
    alternateName: ['НУ «ЛП»', 'LPNU', 'Lviv Polytechnic'],
    url: origin,
    foundingDate: '1816',
    logo: {
      '@type': 'ImageObject',
      url: absUrl(origin, uk ? '/images/nulp-logo-ukr.svg' : '/images/nulp-logo-eng.svg')
    },
    image: absUrl(origin, '/images/lpnu-main-building.jpg'),
    telephone: '+380322582009',
    email: 'coffice@lpnu.ua',
    address: {
      '@type': 'PostalAddress',
      streetAddress: uk ? 'вул. Степана Бандери, 12' : '12 Stepana Bandery St.',
      addressLocality: uk ? 'Львів' : 'Lviv',
      postalCode: '79013',
      addressCountry: 'UA'
    },
    sameAs: [
      'https://lpnu.ua',
      'https://uk.wikipedia.org/wiki/%D0%9D%D0%B0%D1%86%D1%96%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D0%B8%D0%B9_%D1%83%D0%BD%D1%96%D0%B2%D0%B5%D1%80%D1%81%D0%B8%D1%82%D0%B5%D1%82_%C2%AB%D0%9B%D1%8C%D0%B2%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D0%BF%D0%BE%D0%BB%D1%96%D1%82%D0%B5%D1%85%D0%BD%D1%96%D0%BA%D0%B0%C2%BB',
      'https://en.wikipedia.org/wiki/Lviv_Polytechnic',
      'https://www.youtube.com/@lpnu_official'
    ],
    dateModified: LAST_MODIFIED_ISO
  };
}

export function buildWebsiteSchema(origin: string, locale: Locale): SchemaNode {
  const uk = locale === 'uk';
  const pre = uk ? '' : '/en';
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: `${origin}${uk ? '/' : '/en'}`,
    name: uk ? 'Національний університет «Львівська політехніка»' : 'Lviv Polytechnic National University',
    inLanguage: uk ? 'uk-UA' : 'en-US',
    publisher: { '@id': `${origin}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${origin}${pre}/search?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    },
    dateModified: LAST_MODIFIED_ISO
  };
}

export function buildBreadcrumbSchema(
  origin: string,
  locale: Locale,
  items: BreadcrumbItem[],
  currentUrl: string
): SchemaNode {
  const uk = locale === 'uk';
  const homeHref = uk ? '/' : '/en';
  const homeLabel = uk ? 'Головна' : 'Home';
  const trail: BreadcrumbItem[] = [{ label: homeLabel, href: homeHref }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, idx) => {
      const isLast = idx === trail.length - 1;
      const itemUrl = item.href ? absUrl(origin, item.href) : isLast ? currentUrl : undefined;
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: item.label,
        ...(itemUrl ? { item: itemUrl } : {})
      };
    })
  };
}

export function buildProgramsSchema(
  origin: string,
  locale: Locale,
  programs: EducationalProgram[],
  institutes: InstituteItem[]
): SchemaNode {
  const uk = locale === 'uk';
  const pre = uk ? '' : '/en';
  const instMap = new Map(institutes.map((i) => [i.slug, i]));

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: uk ? 'Освітні програми Львівської політехніки' : 'Degree Programs at Lviv Polytechnic',
    numberOfItems: programs.length,
    dateModified: LAST_MODIFIED_ISO,
    itemListElement: programs.map((p, idx) => {
      const inst = instMap.get(p.instituteSlug);
      const instName = inst
        ? uk ? `${inst.acronymUk} — ${inst.nameUk}` : `${inst.acronymEn} — ${inst.nameEn}`
        : uk ? 'НУ «Львівська політехніка»' : 'Lviv Polytechnic National University';
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Course',
          name: uk ? p.titleUk : p.titleEn,
          courseCode: p.code,
          description: uk ? p.summaryUk : p.summaryEn,
          educationalLevel: degreeLevelLabel(p.degree, uk),
          timeRequired: isoDurationFromDegree(p.degree),
          inLanguage: uk ? 'uk' : 'en',
          url: `${origin}${pre}/programs?q=${encodeURIComponent(p.code)}`,
          provider: {
            '@type': 'CollegeOrUniversity',
            name: instName,
            sameAs: absUrl(origin, `${pre}/institutes${p.instituteSlug}`)
          },
          offers: {
            '@type': 'Offer',
            category: uk ? 'Контрактна форма навчання (за рік)' : 'Annual tuition fee',
            price: p.tuitionUahPerYear,
            priceCurrency: 'UAH'
          }
        }
      };
    })
  };
}

export function buildFaqSchema(locale: Locale, items: AdmissionsFaqItem[]): SchemaNode {
  const uk = locale === 'uk';
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: uk ? 'uk-UA' : 'en-US',
    dateModified: LAST_MODIFIED_ISO,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: uk ? item.questionUk : item.questionEn,
      acceptedAnswer: {
        '@type': 'Answer',
        text: uk ? item.answerUk : item.answerEn
      }
    }))
  };
}

export function buildNewsArticleSchema(
  origin: string,
  locale: Locale,
  article: FullNewsItem
): SchemaNode {
  const uk = locale === 'uk';
  const pre = uk ? '' : '/en';
  const articleUrl = `${origin}${pre}/news/${article.slug}`;
  const published = parseEnglishDateIso(article.dateEn);
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: uk ? article.titleUk : article.titleEn,
    description: uk ? article.summaryUk : article.summaryEn,
    image: [absUrl(origin, article.image)],
    articleSection: uk ? article.badgeUk : article.badgeEn,
    datePublished: published,
    dateModified: published,
    inLanguage: uk ? 'uk-UA' : 'en-US',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl
    },
    author: {
      '@type': 'CollegeOrUniversity',
      '@id': `${origin}/#organization`,
      name: uk ? 'Національний університет «Львівська політехніка»' : 'Lviv Polytechnic National University',
      url: origin
    },
    publisher: {
      '@type': 'CollegeOrUniversity',
      '@id': `${origin}/#organization`,
      name: uk ? 'Національний університет «Львівська політехніка»' : 'Lviv Polytechnic National University',
      logo: {
        '@type': 'ImageObject',
        url: absUrl(origin, uk ? '/images/nulp-logo-ukr.svg' : '/images/nulp-logo-eng.svg')
      }
    }
  };
}

export function buildEventsGraphSchema(
  origin: string,
  locale: Locale,
  events: FullEventItem[]
): SchemaNode {
  const uk = locale === 'uk';
  const pre = uk ? '' : '/en';
  return {
    '@context': 'https://schema.org',
    '@graph': events.map((ev) => {
      const { startDate, endDate } = parseEventRange(ev);
      const locationText = uk ? ev.locationUk : ev.locationEn;
      const isOnline = /онлайн|online/i.test(locationText);
      const url = /^https?:\/\//i.test(ev.href) ? ev.href : absUrl(origin, `${pre}${ev.href}`);
      return {
        '@type': 'Event',
        name: uk ? ev.titleUk : ev.titleEn,
        description: uk ? ev.summaryUk : ev.summaryEn,
        startDate,
        endDate,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: isOnline
          ? 'https://schema.org/MixedEventAttendanceMode'
          : 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: locationText,
          address: {
            '@type': 'PostalAddress',
            addressLocality: uk ? 'Львів' : 'Lviv',
            addressCountry: 'UA'
          }
        },
        organizer: {
          '@type': 'CollegeOrUniversity',
          '@id': `${origin}/#organization`,
          name: uk ? 'Національний університет «Львівська політехніка»' : 'Lviv Polytechnic National University',
          url: origin
        },
        url
      };
    })
  };
}
