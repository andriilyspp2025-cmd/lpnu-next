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
  return [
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
      href: uk ? inst.slug : `/en${inst.slug}`
    })),
    ...FEATURED_PROGRAMS.map((p) => ({
      group: groups.programs,
      badge: uk ? 'Програма' : 'Program',
      title: uk ? p.titleUk : p.titleEn,
      meta: uk ? p.metaUk : p.metaEn,
      href: p.href,
      external: true
    }))
  ];
}
