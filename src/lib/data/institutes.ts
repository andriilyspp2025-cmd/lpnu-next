import { RECORDS_A } from '@/data/institutes-records-a';
import { RECORDS_B } from '@/data/institutes-records-b';
import { NEWS_ITEMS } from '@/data/news-full';
import { PROGRAMS } from '@/data/programs';

export type InstituteCategory = 'computing' | 'engineering' | 'sciences' | 'social';

export interface InstituteItem {
  slug: string;
  acronymUk: string;
  acronymEn: string;
  nameUk: string;
  nameEn: string;
  focusUk: string;
  focusEn: string;
  category: InstituteCategory;
}

export interface ServiceItem {
  titleUk: string;
  titleEn: string;
  descUk: string;
  descEn: string;
  href: string;
  external?: boolean;
}

export interface ProgramItem {
  titleUk: string;
  titleEn: string;
  metaUk: string;
  metaEn: string;
  href: string;
}

export interface SearchEntry {
  group: string;
  badge: string;
  title: string;
  meta: string;
  href: string;
  external?: boolean;
}

export const INSTITUTES: InstituteItem[] = [
  { slug: '/ikni', acronymUk: 'ІКНІ', acronymEn: 'ICSIT', nameUk: 'Інститут комп’ютерних наук та інформаційних технологій', nameEn: 'Computer Science and Information Technologies', focusUk: 'Програмна інженерія, ШІ, системний аналіз', focusEn: 'Software engineering, AI, data science', category: 'computing' },
  { slug: '/ikta', acronymUk: 'ІКТА', acronymEn: 'ICTA', nameUk: 'Інститут комп’ютерних технологій, автоматики та метрології', nameEn: 'Computer Technologies, Automation and Metrology', focusUk: 'Кібербезпека, робототехніка, автоматизація', focusEn: 'Cybersecurity, robotics, automation', category: 'computing' },
  { slug: '/ikte', acronymUk: 'ІКТЕ', acronymEn: 'ICTE', nameUk: 'Інститут інформаційно-комунікаційних технологій та електронної інженерії', nameEn: 'Information and Communication Technologies and Electronic Engineering', focusUk: 'Телекомунікації, мікроелектроніка, мережі', focusEn: 'Telecom systems, microelectronics, networks', category: 'computing' },
  { slug: '/imfn', acronymUk: 'ІМФН', acronymEn: 'IAMFS', nameUk: 'Інститут прикладної математики та фундаментальних наук', nameEn: 'Applied Mathematics and Fundamental Sciences', focusUk: 'Прикладна математика, фізика, моделювання', focusEn: 'Applied math, physics, modeling', category: 'sciences' },
  { slug: '/iard', acronymUk: 'ІАРД', acronymEn: 'IARD', nameUk: 'Інститут архітектури та дизайну', nameEn: 'Architecture and Design', focusUk: 'Архітектура, містобудування, дизайн', focusEn: 'Architecture, urbanism, spatial design', category: 'engineering' },
  { slug: '/ibib', acronymUk: 'ІБІБ', acronymEn: 'ICEE', nameUk: 'Інститут будівництва, інфраструктури та безпеки життєдіяльності', nameEn: 'Civil Engineering, Infrastructure and Life Safety', focusUk: 'Будівництво, мости, інженерія середовища', focusEn: 'Civil engineering, structures, safety', category: 'engineering' },
  { slug: '/igdg', acronymUk: 'ІГДГ', acronymEn: 'IGDG', nameUk: 'Інститут геодезії', nameEn: 'Geodesy', focusUk: 'Геодезія, геоінформатика, землеустрій', focusEn: 'Geodesy, GIS, land management', category: 'sciences' },
  { slug: '/iesk', acronymUk: 'ІЕСК', acronymEn: 'IESC', nameUk: 'Інститут енергетики та систем керування', nameEn: 'Power Engineering and Control Systems', focusUk: 'Відновлювана енергетика, електромережі', focusEn: 'Smart grids, renewable power systems', category: 'engineering' },
  { slug: '/imit', acronymUk: 'ІМІТ', acronymEn: 'IMET', nameUk: 'Інститут механічної інженерії та транспорту', nameEn: 'Mechanical Engineering and Transport', focusUk: 'Машинобудування, транспорт, логістика', focusEn: 'Mechanical systems, transport, logistics', category: 'engineering' },
  { slug: '/ikhkht', acronymUk: 'ІХХТ', acronymEn: 'ICCT', nameUk: 'Інститут хімії та хімічних технологій', nameEn: 'Chemistry and Chemical Technologies', focusUk: 'Фармація, хімічна інженерія, екологія', focusEn: 'Chemical engineering, pharmacy, ecology', category: 'sciences' },
  { slug: '/ipmt', acronymUk: 'ІПМТ', acronymEn: 'IPMT', nameUk: 'Інститут поліграфії та медійних технологій', nameEn: 'Printing Art and Media Technologies', focusUk: 'Графічний дизайн, медіа, видавництво', focusEn: 'Graphic design, media tech, publishing', category: 'computing' },
  { slug: '/inem', acronymUk: 'ІНЕМ', acronymEn: 'IEM', nameUk: 'Інститут економіки і менеджменту', nameEn: 'Economics and Management', focusUk: 'Фінанси, маркетинг, бізнес-аналітика', focusEn: 'Finance, marketing, business analytics', category: 'social' },
  { slug: '/ivbi', acronymUk: 'ІВБІ', acronymEn: 'IGB', nameUk: 'Інститут врядування та бізнесу', nameEn: 'Governance and Business', focusUk: 'Публічне управління, туризм, проєкти', focusEn: 'Public governance, tourism, projects', category: 'social' },
  { slug: '/igsn', acronymUk: 'ІГСН', acronymEn: 'IHSS', nameUk: 'Інститут гуманітарних та соціальних наук', nameEn: 'Humanities and Social Sciences', focusUk: 'Міжнародні відносини, лінгвістика, політологія', focusEn: 'International relations, languages, policy', category: 'social' },
  { slug: '/ippo', acronymUk: 'ІППО', acronymEn: 'ILPIE', nameUk: 'Інститут права, психології та інноваційної освіти', nameEn: 'Law, Psychology and Innovative Education', focusUk: 'Право, психологія, журналістика', focusEn: 'Law, psychology, journalism', category: 'social' },
  { slug: '/ipro', acronymUk: 'ІПРО', acronymEn: 'IPCE', nameUk: 'Інститут професійного розвитку та неперервної освіти', nameEn: 'Professional Development and Continuing Education', focusUk: 'Підвищення кваліфікації, сертифікатні програми', focusEn: 'Executive education, lifelong learning', category: 'social' },
  { slug: '/miok', acronymUk: 'МІОК', acronymEn: 'IIECD', nameUk: 'Міжнародний інститут освіти, культури та зв’язків з діаспорою', nameEn: 'International Institute of Education, Culture and Diaspora Relations', focusUk: 'Україністика, освітня дипломатія, діаспора', focusEn: 'Ukrainian studies, educational diplomacy', category: 'social' }
];

export const CORE_SERVICES: ServiceItem[] = [
  { titleUk: 'Портал вступу', titleEn: 'Admissions Portal', descUk: 'Правила прийому, конкурсні пропозиції та калькулятор НМТ', descEn: 'Admissions rules, degree tracks, and score requirements', href: 'https://vstup.lpnu.ua', external: true },
  { titleUk: 'Каталог програм', titleEn: 'Program Catalog', descUk: 'Освітні програми, силабуси та вибіркові блоки', descEn: 'Accredited curricula, syllabi, and elective tracks', href: 'https://directory.lpnu.ua', external: true },
  { titleUk: 'Кабінет студента', titleEn: 'Student Portal', descUk: 'Розклад занять, ВНС, індивідуальний навчальний план', descEn: 'Timetables, VNS learning environment, and records', href: 'https://student.lpnu.ua', external: true },
  { titleUk: 'Науковий архів ENA', titleEn: 'Research Archive ENA', descUk: 'Дисертації, монографії та наукові публікації університету', descEn: 'Institutional open-access theses and publications', href: 'https://ena.lpnu.ua', external: true },
  { titleUk: 'Науково-технічна бібліотека', titleEn: 'Scientific Library', descUk: 'Електронний каталог, цифрові бази та читальні зали', descEn: 'Electronic catalog, databases, and reading rooms', href: 'https://library.lpnu.ua', external: true }
];

export const FEATURED_PROGRAMS: ProgramItem[] = [
  { titleUk: 'Комп’ютерні науки та штучний інтелект', titleEn: 'Computer Science and Artificial Intelligence', metaUk: 'Інститут комп’ютерних наук (ІКНІ)', metaEn: 'Institute of Computer Science (ICSIT)', href: 'https://directory.lpnu.ua' },
  { titleUk: 'Інженерія програмного забезпечення', titleEn: 'Software Engineering', metaUk: 'Інститут комп’ютерних наук (ІКНІ)', metaEn: 'Institute of Computer Science (ICSIT)', href: 'https://directory.lpnu.ua' },
  { titleUk: 'Кібербезпека та захист інформації', titleEn: 'Cybersecurity and Information Protection', metaUk: 'Інститут комп’ютерних технологій (ІКТА)', metaEn: 'Institute of Computer Technologies (ICTA)', href: 'https://directory.lpnu.ua' },
  { titleUk: 'Архітектура та містобудування', titleEn: 'Architecture and Urban Planning', metaUk: 'Інститут архітектури та дизайну (ІАРД)', metaEn: 'Institute of Architecture & Design (IARD)', href: 'https://directory.lpnu.ua' },
  { titleUk: 'Електроенергетика та розумні мережі', titleEn: 'Electrical Power Engineering and Smart Grids', metaUk: 'Інститут енергетики та систем керування (ІЕСК)', metaEn: 'Institute of Power Engineering (IESC)', href: 'https://directory.lpnu.ua' }
];

export function buildSearchEntries(
  locale: 'uk' | 'en',
  groups: { services: string; institutes: string; programs: string }
): SearchEntry[] {
  const uk = locale === 'uk';
  const pre = uk ? '' : '/en';
  const degLabel = (d: string) =>
    d === 'bachelor' ? (uk ? 'Бакалавр' : 'Bachelor') : d === 'master' ? (uk ? 'Магістр' : 'Master') : 'PhD';

  const pages: SearchEntry[] = [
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
  ].map((p) => ({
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
      badge: `${p.code} · ${degLabel(p.degree)}`,
      title: uk ? p.titleUk : p.titleEn,
      meta: uk ? p.summaryUk : p.summaryEn,
      href: `${pre}/programs?q=${encodeURIComponent(p.code)}`
    })),
    ...INSTITUTES.flatMap((inst) => {
      const acr = uk ? inst.acronymUk : inst.acronymEn;
      const rec = RECORDS_A[inst.slug] ?? RECORDS_B[inst.slug];
      return (rec?.departments ?? [])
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
