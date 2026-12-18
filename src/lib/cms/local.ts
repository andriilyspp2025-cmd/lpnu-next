import { CAMPUS_BUILDINGS } from '@/data/campus';
import { resolveCompliancePage } from '@/data/compliance';
import { getDepartmentMeta } from '@/data/departments-meta';
import { ERASMUS_PROJECTS } from '@/data/erasmus';
import { ADMISSIONS_FAQ } from '@/data/faq';
import { getInstituteDetail, INSTITUTE_DETAILS } from '@/data/institutes-detail';
import { EVENTS_LIST, getNewsArticle, NEWS_ITEMS } from '@/data/news-full';
import { NMT_PROGRAMS } from '@/data/nmt-coefficients';
import { RANKING_ENTRIES, resolveHubPage } from '@/data/pages';
import { PROGRAMS } from '@/data/programs';
import { CORE_SERVICES, INSTITUTES } from '@/lib/data/institutes';
import type { CmsProvider, Locale, SearchEntry, SearchGroupLabels } from './types';

function degLabel(degree: string, uk: boolean): string {
  if (degree === 'bachelor') return uk ? 'Бакалавр' : 'Bachelor';
  if (degree === 'master') return uk ? 'Магістр' : 'Master';
  return 'PhD';
}

const STATIC_SEARCH_PAGES = [
  { slug: '/institutes', u: 'Усі 17 інститутів', e: 'All 17 Institutes', du: 'Повний каталог інститутів, кафедр і деканатів', de: 'Directory of all 17 institutes, departments & offices' },
  { slug: '/programs', u: 'Каталог освітніх програм', e: 'Degree Program Directory', du: 'Бакалаврат, магістратура, аспірантура (PhD)', de: 'Bachelor, Master, and Doctoral degree programs' },
  { slug: '/admissions', u: 'Вступнику 2027 · Калькулятор НМТ', e: 'Admissions 2027 · NMT Calculator', du: 'Етапи вступу, правила прийому, калькулятор балу', de: 'Admission stages, rules, and competitive score calculator' },
  { slug: '/students', u: 'Студенту · Розклад і ВНС', e: 'Students · Timetables & VNS', du: 'Особистий кабінет, стипендії, гуртожитки, самоврядування', de: 'Student cabinet, scholarships, dormitories & board' },
  { slug: '/staff', u: 'Працівнику університету', e: 'Faculty & Staff', du: 'Нормативні документи, Вчена рада, підвищення кваліфікації', de: 'Governance, Academic Senate, and staff services' },
  { slug: '/alumni', u: 'Випускнику та спільноті', e: 'Alumni Community', du: 'Асоціація випускників, верифікація дипломів, менторство', de: 'Alumni association, diploma verification & mentorship' },
  { slug: '/about', u: 'Про Львівську політехніку', e: 'About Lviv Polytechnic', du: 'Історія від 1816 року, керівництво, стратегія та ISO 9001', de: 'Heritage since 1816, leadership, strategy & ISO 9001' },
  { slug: '/rankings', u: 'Рейтинги університету (THE WUR, QS)', e: 'University Rankings (THE WUR, QS)', du: 'Позиції у світових та національних академічних рейтингах', de: 'International & national academic rankings' },
  { slug: '/science', u: 'Наука і дослідження', e: 'Science & Research', du: 'Наукові школи, лабораторії, спецради, архів ENA', de: 'Research schools, labs, dissertation councils & ENA' },
  { slug: '/projects', u: 'Проєкти, гранти та Tech Startup School', e: 'Projects, Grants & SID City', du: 'Horizon Europe, Erasmus+, інноваційна екосистема', de: 'Horizon Europe, Erasmus+, Tech Startup School & SID City' },
  { slug: '/news', u: 'Новини університету', e: 'University Newsroom', du: 'Редакційні матеріали, міжнародні партнерства, кампус', de: 'Editorial coverage, alliances & campus updates' },
  { slug: '/events', u: 'Календар подій', e: 'Events Calendar', du: 'Конференції, дні відкритих дверей, наукові семінари', de: 'Conferences, open days & academic seminars' },
  { slug: '/memory', u: 'Книга пам’яті та стійкості', e: 'Memory Book & Resilience', du: '«Книга пам’яті» та «Політехніки – для перемоги»', de: 'In memoriam and university resilience initiatives' },
  { slug: '/transparency', u: 'Публічна інформація та прозорість', e: 'Public Information & Transparency', du: 'Статут, ліцензії, кошторис, закупівлі (ст. 30 ЗУ «Про освіту»)', de: 'Charter, licenses, financial reports, tenders (Art. 30)' },
  { slug: '/accessibility', u: 'Заява про цифрову доступність', e: 'Digital Accessibility Statement', du: 'Відповідність ДСТУ EN 301 549:2022, WCAG 2.1 AA', de: 'EN 301 549:2022 & WCAG 2.1 AA compliance' },
  { slug: '/privacy', u: 'Політика конфіденційності та cookie', e: 'Privacy & Cookie Policy', du: 'Захист персональних даних (№ 2297-VI, EU GDPR)', de: 'Data protection notice under GDPR & Law No. 2297-VI' }
];

export class LocalCmsProvider implements CmsProvider {
  readonly name = 'local' as const;

  async getInstitutes() {
    return INSTITUTES;
  }

  async getInstituteDetails() {
    return INSTITUTE_DETAILS;
  }

  async getInstituteBySlug(slug: string) {
    return getInstituteDetail(slug);
  }

  async getDepartmentMeta(instituteSlug: string, deptSlug: string) {
    return getDepartmentMeta(instituteSlug, deptSlug);
  }

  async getPrograms(instituteSlug?: string) {
    if (!instituteSlug) return PROGRAMS;
    const norm = instituteSlug.startsWith('/') ? instituteSlug : `/${instituteSlug}`;
    return PROGRAMS.filter((p) => p.instituteSlug === norm);
  }

  async getNmtRules() {
    return NMT_PROGRAMS;
  }

  async getNews() {
    return NEWS_ITEMS;
  }

  async getNewsBySlug(slug: string) {
    return getNewsArticle(slug);
  }

  async getEvents() {
    return EVENTS_LIST;
  }

  async getCoreServices() {
    return CORE_SERVICES;
  }

  async getRankings() {
    return RANKING_ENTRIES;
  }

  async getHubPage(slug: string, locale: Locale) {
    return resolveHubPage(slug, locale);
  }

  async getCompliancePage(slug: string) {
    return resolveCompliancePage(slug);
  }

  async getCampusBuildings() {
    return CAMPUS_BUILDINGS;
  }

  async getAdmissionsFaq() {
    return ADMISSIONS_FAQ;
  }

  async getErasmusProjects() {
    return ERASMUS_PROJECTS;
  }

  async getSearchEntries(locale: Locale, groups: SearchGroupLabels): Promise<SearchEntry[]> {
    const uk = locale === 'uk';
    const pre = uk ? '' : '/en';

    const pages: SearchEntry[] = STATIC_SEARCH_PAGES.map((p) => ({
      group: groups.services,
      badge: uk ? 'Розділ' : 'Section',
      title: uk ? p.u : p.e,
      meta: uk ? p.du : p.de,
      href: `${pre}${p.slug}`
    }));

    return [
      ...pages,
      ...CORE_SERVICES.map((s) => ({
        group: groups.services,
        badge: uk ? 'Сервіс' : 'Service',
        title: uk ? s.titleUk : s.titleEn,
        meta: uk ? s.descUk : s.descEn,
        href: s.href,
        external: s.external
      })),
      ...INSTITUTES.map((inst) => ({
        group: groups.institutes,
        badge: uk ? inst.acronymUk : inst.acronymEn,
        title: uk ? inst.nameUk : inst.nameEn,
        meta: uk ? inst.focusUk : inst.focusEn,
        href: `${pre}/institutes${inst.slug}`
      })),
      ...PROGRAMS.map((p) => ({
        group: groups.programs,
        badge: `${p.code} · ${degLabel(p.degree, uk)}`,
        title: uk ? p.titleUk : p.titleEn,
        meta: uk ? p.summaryUk : p.summaryEn,
        href: `${pre}/programs?q=${encodeURIComponent(p.code)}`
      })),
      ...INSTITUTE_DETAILS.flatMap((inst) => {
        const acr = uk ? inst.acronymUk : inst.acronymEn;
        return inst.departments
          .filter((d) => Boolean(d.slug))
          .map((d) => ({
            group: groups.institutes,
            badge: `${d.code} · ${acr}`,
            title: uk ? d.nameUk : d.nameEn,
            meta: `${acr} — ${uk ? inst.nameUk : inst.nameEn}`,
            href: `${pre}/institutes${inst.slug}/${d.slug}`
          }));
      }),
      ...NEWS_ITEMS.map((n) => ({
        group: groups.services,
        badge: uk ? n.badgeUk : n.badgeEn,
        title: uk ? n.titleUk : n.titleEn,
        meta: `${uk ? n.dateUk : n.dateEn} — ${uk ? n.summaryUk : n.summaryEn}`,
        href: `${pre}/news/${n.slug}`
      }))
    ];
  }
}

export const localCms = new LocalCmsProvider();
