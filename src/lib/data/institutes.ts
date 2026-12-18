export type InstituteCategory = 'computing' | 'engineering' | 'sciences' | 'social';

export interface InstituteItem {
  code: string;
  slug: string;
  acronymUk: string;
  acronymEn: string;
  nameUk: string;
  nameEn: string;
  category: InstituteCategory;
}

export interface ServiceItem {
  code: string;
  titleUk: string;
  titleEn: string;
  descUk: string;
  descEn: string;
  href: string;
  external?: boolean;
}

export interface ProgramItem {
  code: string;
  titleUk: string;
  titleEn: string;
  instituteSlug: string;
  href: string;
}

export interface SearchEntry {
  group: string;
  code: string;
  title: string;
  meta: string;
  href: string;
  external?: boolean;
}

export const INSTITUTES: InstituteItem[] = [
  { code: '01', slug: '/ikni', acronymUk: 'ІКНІ', acronymEn: 'ICSIT', nameUk: 'Інститут комп’ютерних наук та інформаційних технологій', nameEn: 'Computer Science and Information Technologies', category: 'computing' },
  { code: '02', slug: '/ikta', acronymUk: 'ІКТА', acronymEn: 'ICTA', nameUk: 'Інститут комп’ютерних технологій, автоматики та метрології', nameEn: 'Computer Technologies, Automation and Metrology', category: 'computing' },
  { code: '03', slug: '/ikte', acronymUk: 'ІКТЕ', acronymEn: 'ICTE', nameUk: 'Інститут інформаційно-комунікаційних технологій та електронної інженерії', nameEn: 'Information and Communication Technologies and Electronic Engineering', category: 'computing' },
  { code: '04', slug: '/imfn', acronymUk: 'ІМФН', acronymEn: 'IAMFS', nameUk: 'Інститут прикладної математики та фундаментальних наук', nameEn: 'Applied Mathematics and Fundamental Sciences', category: 'sciences' },
  { code: '05', slug: '/iard', acronymUk: 'ІАРД', acronymEn: 'IARD', nameUk: 'Інститут архітектури та дизайну', nameEn: 'Architecture and Design', category: 'engineering' },
  { code: '06', slug: '/ibib', acronymUk: 'ІБІБ', acronymEn: 'ICEE', nameUk: 'Інститут будівництва, інфраструктури та безпеки життєдіяльності', nameEn: 'Civil Engineering, Infrastructure and Life Safety', category: 'engineering' },
  { code: '07', slug: '/igdg', acronymUk: 'ІГДГ', acronymEn: 'IGDG', nameUk: 'Інститут геодезії', nameEn: 'Geodesy', category: 'sciences' },
  { code: '08', slug: '/iesk', acronymUk: 'ІЕСК', acronymEn: 'IESC', nameUk: 'Інститут енергетики та систем керування', nameEn: 'Power Engineering and Control Systems', category: 'engineering' },
  { code: '09', slug: '/imit', acronymUk: 'ІМІТ', acronymEn: 'IMET', nameUk: 'Інститут механічної інженерії та транспорту', nameEn: 'Mechanical Engineering and Transport', category: 'engineering' },
  { code: '10', slug: '/ikhkht', acronymUk: 'ІХХТ', acronymEn: 'ICCT', nameUk: 'Інститут хімії та хімічних технологій', nameEn: 'Chemistry and Chemical Technologies', category: 'sciences' },
  { code: '11', slug: '/ipmt', acronymUk: 'ІПМТ', acronymEn: 'IPMT', nameUk: 'Інститут поліграфії та медійних технологій', nameEn: 'Printing Art and Media Technologies', category: 'computing' },
  { code: '12', slug: '/inem', acronymUk: 'ІНЕМ', acronymEn: 'IEM', nameUk: 'Інститут економіки і менеджменту', nameEn: 'Economics and Management', category: 'social' },
  { code: '13', slug: '/ivbi', acronymUk: 'ІВБІ', acronymEn: 'IGB', nameUk: 'Інститут врядування та бізнесу', nameEn: 'Governance and Business', category: 'social' },
  { code: '14', slug: '/igsn', acronymUk: 'ІГСН', acronymEn: 'IHSS', nameUk: 'Інститут гуманітарних та соціальних наук', nameEn: 'Humanities and Social Sciences', category: 'social' },
  { code: '15', slug: '/ippo', acronymUk: 'ІППО', acronymEn: 'ILPIE', nameUk: 'Інститут права, психології та інноваційної освіти', nameEn: 'Law, Psychology and Innovative Education', category: 'social' },
  { code: '16', slug: '/ipro', acronymUk: 'ІПРО', acronymEn: 'IPCE', nameUk: 'Інститут професійного розвитку та неперервної освіти', nameEn: 'Professional Development and Continuing Education', category: 'social' },
  { code: '17', slug: '/miok', acronymUk: 'МІОК', acronymEn: 'IIECD', nameUk: 'Міжнародний інститут освіти, культури та зв’язків з діаспорою', nameEn: 'International Institute of Education, Culture and Diaspora Relations', category: 'social' }
];

export const CORE_SERVICES: ServiceItem[] = [
  { code: 'SRV-01', titleUk: 'Портал вступу', titleEn: 'Admissions Portal', descUk: 'Правила прийому 2027, конкурсні пропозиції та калькулятор НМТ', descEn: '2027 admissions rules, degree tracks, and score requirements', href: 'https://vstup.lpnu.ua', external: true },
  { code: 'SRV-02', titleUk: 'Каталог програм', titleEn: 'Program Catalog', descUk: 'Силабуси, освітньо-професійні програми та вибіркові блоки', descEn: 'Accredited curricula, syllabi, and elective tracks', href: 'https://directory.lpnu.ua', external: true },
  { code: 'SRV-03', titleUk: 'Кабінет студента', titleEn: 'Student Portal', descUk: 'Розклад занять, ВНС, індивідуальний навчальний план', descEn: 'Timetables, VNS learning environment, and academic records', href: 'https://student.lpnu.ua', external: true },
  { code: 'SRV-04', titleUk: 'Науковий архів ENA', titleEn: 'Research Archive ENA', descUk: 'Повнотекстові дисертації, монографії та наукові публікації', descEn: 'Institutional open-access repository of theses and research papers', href: 'https://ena.lpnu.ua', external: true },
  { code: 'SRV-05', titleUk: 'Науково-технічна бібліотека', titleEn: 'Scientific Library', descUk: 'Електронний каталог, цифрові бази та читальні зали кампусу', descEn: 'Electronic catalog, databases, and campus reading rooms', href: 'https://library.lpnu.ua', external: true }
];

export const FEATURED_PROGRAMS: ProgramItem[] = [
  { code: 'F3 / 122', titleUk: 'Комп’ютерні науки та штучний інтелект', titleEn: 'Computer Science and Artificial Intelligence', instituteSlug: '/ikni', href: 'https://directory.lpnu.ua' },
  { code: 'F2 / 121', titleUk: 'Інженерія програмного забезпечення', titleEn: 'Software Engineering', instituteSlug: '/ikni', href: 'https://directory.lpnu.ua' },
  { code: 'F5 / 125', titleUk: 'Кібербезпека та захист інформації', titleEn: 'Cybersecurity and Information Protection', instituteSlug: '/ikta', href: 'https://directory.lpnu.ua' },
  { code: 'G17 / 191', titleUk: 'Архітектура та містобудування', titleEn: 'Architecture and Urban Planning', instituteSlug: '/iard', href: 'https://directory.lpnu.ua' },
  { code: 'G3 / 141', titleUk: 'Електроенергетика та розумні мережі', titleEn: 'Electrical Power Engineering and Smart Grids', instituteSlug: '/iesk', href: 'https://directory.lpnu.ua' }
];

export function buildSearchEntries(
  locale: 'uk' | 'en',
  groups: { services: string; institutes: string; programs: string }
): SearchEntry[] {
  const uk = locale === 'uk';
  return [
    ...CORE_SERVICES.map((s) => ({
      group: groups.services,
      code: s.code,
      title: uk ? s.titleUk : s.titleEn,
      meta: uk ? s.descUk : s.descEn,
      href: s.href,
      external: s.external
    })),
    ...INSTITUTES.map((inst) => ({
      group: groups.institutes,
      code: `${inst.code} · ${uk ? inst.acronymUk : inst.acronymEn}`,
      title: uk ? inst.nameUk : inst.nameEn,
      meta: inst.slug,
      href: uk ? inst.slug : `/en${inst.slug}`
    })),
    ...FEATURED_PROGRAMS.map((p) => ({
      group: groups.programs,
      code: p.code,
      title: uk ? p.titleUk : p.titleEn,
      meta: p.instituteSlug.toUpperCase().replace('/', ''),
      href: p.href,
      external: true
    }))
  ];
}
