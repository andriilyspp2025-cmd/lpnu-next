import { getCms } from '@/lib/cms/adapter';
import type { Locale } from '@/lib/i18n/navigation';
import type { SearchDocument } from './types';

interface CacheEntry {
  expiresAt: number;
  docs: SearchDocument[];
}

const CACHE_TTL_MS = 60_000;
const cache = new Map<string, CacheEntry>();

const STATIC_SECTIONS = [
  { slug: '/institutes', u: 'Усі 17 інститутів', e: 'All 17 Institutes', du: 'Повний каталог інститутів, кафедр і деканатів', de: 'Directory of all 17 institutes, departments & offices', kw: 'інститути факультети кафедри institutes' },
  { slug: '/programs', u: 'Каталог освітніх програм', e: 'Degree Program Directory', du: 'Бакалаврат, магістратура, аспірантура (PhD)', de: 'Bachelor, Master, and Doctoral degree programs', kw: 'програми спеціальності бакалавр магістр phd tuition' },
  { slug: '/admissions', u: 'Вступнику 2027 · Калькулятор НМТ', e: 'Admissions 2027 · NMT Calculator', du: 'Етапи вступу, правила прийому, калькулятор балу', de: 'Admission stages, rules, and competitive score calculator', kw: 'вступ абітурієнт нмт калькулятор admissions' },
  { slug: '/students', u: 'Студенту · Розклад і ВНС', e: 'Students · Timetables & VNS', du: 'Особистий кабінет, стипендії, гуртожитки, карта кампусу', de: 'Student cabinet, scholarships, dormitories & campus map', kw: 'студент розклад внс гуртожиток кампус dorms' },
  { slug: '/staff', u: 'Працівнику університету', e: 'Faculty & Staff', du: 'Нормативні документи, Вчена рада, підвищення кваліфікації', de: 'Governance, Academic Senate, and staff services', kw: 'працівник викладач вчена рада staff faculty' },
  { slug: '/alumni', u: 'Випускнику та спільноті', e: 'Alumni Community', du: 'Асоціація випускників, верифікація дипломів, менторство', de: 'Alumni association, diploma verification & mentorship', kw: 'випускник асоціація диплом alumni' },
  { slug: '/about', u: 'Про Львівську політехніку', e: 'About Lviv Polytechnic', du: 'Історія від 1816 року, керівництво, карта кампусу та ISO 9001', de: 'Heritage since 1816, leadership, campus map & ISO 9001', kw: 'університет історія ректор керівництво about' },
  { slug: '/rankings', u: 'Рейтинги університету (THE WUR, QS)', e: 'University Rankings (THE WUR, QS)', du: 'Позиції у світових та національних академічних рейтингах', de: 'International & national academic rankings', kw: 'рейтинг qs the wur rankings' },
  { slug: '/science', u: 'Наука і дослідження', e: 'Science & Research', du: 'Наукові школи, лабораторії, спецради, архів ENA', de: 'Research schools, labs, dissertation councils & ENA', kw: 'наука дослідження лабораторія архів ena science' },
  { slug: '/projects', u: 'Проєкти, гранти та Tech Startup School', e: 'Projects, Grants & SID City', du: 'Horizon Europe, Erasmus+, інноваційна екосистема', de: 'Horizon Europe, Erasmus+, Tech Startup School & SID City', kw: 'гранти erasmus horizon стартап sid city projects' },
  { slug: '/news', u: 'Новини університету', e: 'University Newsroom', du: 'Редакційні матеріали, міжнародні партнерства, кампус', de: 'Editorial coverage, alliances & campus updates', kw: 'новини преса newsroom' },
  { slug: '/events', u: 'Календар подій', e: 'Events Calendar', du: 'Конференції, дні відкритих дверей, наукові семінари', de: 'Conferences, open days & academic seminars', kw: 'події конференції календар events' },
  { slug: '/memory', u: 'Книга пам’яті та стійкості', e: 'Memory Book & Resilience', du: '«Книга пам’яті» та «Політехніки – для перемоги»', de: 'In memoriam and university resilience initiatives', kw: 'пам’ять перемога ветерани memory' },
  { slug: '/transparency', u: 'Публічна інформація та прозорість', e: 'Public Information & Transparency', du: 'Статут, ліцензії, кошторис, закупівлі (ст. 30 ЗУ «Про освіту»)', de: 'Charter, licenses, financial reports, tenders (Art. 30)', kw: 'публічна інформація статут ліцензії закупівлі transparency' },
  { slug: '/accessibility', u: 'Заява про цифрову доступність', e: 'Digital Accessibility Statement', du: 'Відповідність ДСТУ EN 301 549:2022, WCAG 2.1 AA', de: 'EN 301 549:2022 & WCAG 2.1 AA compliance', kw: 'доступність інклюзія wcag accessibility' },
  { slug: '/privacy', u: 'Політика конфіденційності та cookie', e: 'Privacy & Cookie Policy', du: 'Захист персональних даних (№ 2297-VI, EU GDPR)', de: 'Data protection notice under GDPR & Law No. 2297-VI', kw: 'конфіденційність дані gdpr cookie privacy' }
];

function degLabel(degree: string, uk: boolean): string {
  if (degree === 'bachelor') return uk ? 'Бакалавр' : 'Bachelor';
  if (degree === 'master') return uk ? 'Магістр' : 'Master';
  return 'PhD';
}

export async function getSearchCorpus(locale: Locale): Promise<SearchDocument[]> {
  const cms = getCms();
  const key = `${cms.name}:${locale}`;
  const now = Date.now();
  const hit = cache.get(key);
  if (hit && hit.expiresAt > now) return hit.docs;

  const uk = locale === 'uk';
  const pre = uk ? '' : '/en';

  const [
    institutes,
    instituteDetails,
    programs,
    news,
    events,
    campus,
    services,
    faqItems,
    erasmus
  ] = await Promise.all([
    cms.getInstitutes(),
    cms.getInstituteDetails(),
    cms.getPrograms(),
    cms.getNews(),
    cms.getEvents(),
    cms.getCampusBuildings(),
    cms.getCoreServices(),
    cms.getAdmissionsFaq(),
    cms.getErasmusProjects()
  ]);

  const docs: SearchDocument[] = [];

  for (const s of STATIC_SECTIONS) {
    docs.push({
      id: `${locale}:section:${s.slug.slice(1)}`,
      type: 'service',
      locale,
      badge: uk ? 'Розділ' : 'Section',
      title: uk ? s.u : s.e,
      description: uk ? s.du : s.de,
      href: `${pre}${s.slug}`,
      keywords: `${s.u} ${s.e} ${s.kw}`,
      priority: 95
    });
  }

  for (const svc of services) {
    docs.push({
      id: `${locale}:svc:${svc.href.replace(/[^a-z0-9]+/gi, '-')}`,
      type: 'service',
      locale,
      badge: uk ? 'Сервіс' : 'Service',
      title: uk ? svc.titleUk : svc.titleEn,
      description: uk ? svc.descUk : svc.descEn,
      href: svc.href,
      external: svc.external,
      keywords: `${svc.titleUk} ${svc.titleEn} ${svc.descUk} ${svc.descEn}`,
      priority: 90
    });
  }

  for (const f of faqItems) {
    docs.push({
      id: `${locale}:faq:${f.id}`,
      type: 'service',
      locale,
      badge: 'FAQ',
      title: uk ? f.questionUk : f.questionEn,
      description: uk ? f.answerUk : f.answerEn,
      href: `${pre}/admissions#faq`,
      keywords: `${f.questionUk} ${f.questionEn} ${f.answerUk} ${f.answerEn} вступ нмт admissions`,
      priority: 62
    });
  }

  for (const pr of erasmus) {
    docs.push({
      id: `${locale}:erasmus:${pr.id}`,
      type: 'service',
      locale,
      badge: `Erasmus+ · ${pr.acronym}`,
      title: uk ? pr.titleUk : pr.titleEn,
      description: `${pr.program} — ${uk ? pr.focusUk : pr.focusEn}`,
      href: `${pre}/projects#erasmus`,
      keywords: `${pr.acronym} erasmus ${pr.titleUk} ${pr.titleEn} ${pr.program}`,
      priority: 60
    });
  }

  for (const inst of institutes) {
    docs.push({
      id: `${locale}:inst:${inst.slug.slice(1)}`,
      type: 'institute',
      locale,
      badge: uk ? inst.acronymUk : inst.acronymEn,
      title: uk ? inst.nameUk : inst.nameEn,
      description: uk ? inst.focusUk : inst.focusEn,
      href: `${pre}/institutes${inst.slug}`,
      keywords: `${inst.acronymUk} ${inst.acronymEn} ${inst.nameUk} ${inst.nameEn} ${inst.focusUk} ${inst.focusEn} ${inst.slug.slice(1)}`,
      instituteSlug: inst.slug,
      priority: 92
    });
  }

  for (const inst of instituteDetails) {
    const acr = uk ? inst.acronymUk : inst.acronymEn;
    for (const d of inst.departments) {
      if (!d.slug) continue;
      docs.push({
        id: `${locale}:dept:${inst.slug.slice(1)}:${d.slug}`,
        type: 'department',
        locale,
        badge: `${d.code} · ${acr}`,
        title: uk ? d.nameUk : d.nameEn,
        description: `${acr} — ${uk ? inst.nameUk : inst.nameEn}`,
        href: `${pre}/institutes${inst.slug}/${d.slug}`,
        keywords: `${d.code} ${d.slug} ${d.nameUk} ${d.nameEn} ${inst.acronymUk} ${inst.acronymEn}`,
        instituteSlug: inst.slug,
        priority: 75
      });
    }
  }

  for (const p of programs) {
    docs.push({
      id: `${locale}:prog:${p.id}`,
      type: 'program',
      locale,
      badge: `${p.code} · ${degLabel(p.degree, uk)}`,
      title: uk ? p.titleUk : p.titleEn,
      description: `${uk ? p.summaryUk : p.summaryEn} (${p.tuitionUahPerYear.toLocaleString(uk ? 'uk-UA' : 'en-US')} ${uk ? 'грн/рік' : 'UAH/yr'})`,
      href: `${pre}/programs?q=${encodeURIComponent(p.code)}`,
      keywords: `${p.code} ${p.titleUk} ${p.titleEn} ${p.summaryUk} ${p.summaryEn} ${p.degree} ${p.instituteSlug.slice(1)}`,
      instituteSlug: p.instituteSlug,
      priority: 86
    });
  }

  for (const n of news) {
    docs.push({
      id: `${locale}:news:${n.slug}`,
      type: 'news',
      locale,
      badge: uk ? n.badgeUk : n.badgeEn,
      title: uk ? n.titleUk : n.titleEn,
      description: `${uk ? n.dateUk : n.dateEn} — ${uk ? n.summaryUk : n.summaryEn}`,
      href: `${pre}/news/${n.slug}`,
      keywords: `${n.titleUk} ${n.titleEn} ${n.summaryUk} ${n.summaryEn} ${n.badgeUk} ${n.badgeEn}`,
      priority: 78
    });
  }

  for (const ev of events) {
    const external = !ev.href.startsWith('/');
    docs.push({
      id: `${locale}:event:${ev.id}`,
      type: 'news',
      locale,
      badge: `${ev.day} ${uk ? ev.monthUk : ev.monthEn} · ${uk ? ev.categoryUk : ev.categoryEn}`,
      title: uk ? ev.titleUk : ev.titleEn,
      description: `${uk ? ev.locationUk : ev.locationEn} — ${uk ? ev.summaryUk : ev.summaryEn}`,
      href: external ? ev.href : `${pre}${ev.href}`,
      external,
      keywords: `${ev.titleUk} ${ev.titleEn} ${ev.locationUk} ${ev.locationEn} ${ev.categoryUk} ${ev.categoryEn}`,
      priority: 74
    });
  }

  for (const b of campus) {
    const typeLabel =
      b.type === 'dormitory'
        ? uk ? 'Гуртожиток' : 'Dormitory'
        : b.type === 'library'
          ? uk ? 'Бібліотека' : 'Library'
          : uk ? 'Корпус' : 'Building';
    docs.push({
      id: `${locale}:campus:${b.id}`,
      type: 'campus',
      locale,
      badge: uk ? b.codeUk : b.codeEn,
      title: uk ? b.nameUk : b.nameEn,
      description: `${uk ? b.addressUk : b.addressEn} — ${uk ? b.summaryUk : b.summaryEn}`,
      href: `${pre}/students#campus-map`,
      keywords: `${typeLabel} ${b.codeUk} ${b.codeEn} ${b.nameUk} ${b.nameEn} ${b.addressUk} ${b.addressEn} ${b.summaryUk} ${b.summaryEn} ${b.shelterNoteUk} ${b.hasShelter ? 'укриття shelter' : ''}`,
      priority: b.id === 'main' ? 85 : b.id === 'bldg-20' || b.id === 'dorm-19' ? 76 : 68
    });
  }

  cache.set(key, { expiresAt: now + CACHE_TTL_MS, docs });
  return docs;
}

export async function getAllLocalesSearchCorpus(): Promise<SearchDocument[]> {
  const [ukDocs, enDocs] = await Promise.all([getSearchCorpus('uk'), getSearchCorpus('en')]);
  return [...ukDocs, ...enDocs];
}
