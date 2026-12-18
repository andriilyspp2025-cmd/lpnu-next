export type Locale = 'uk' | 'en';

export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavGroup {
  id: string;
  label: string;
  hubHref: string;
  description: string;
  items: NavLinkItem[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

const P = (uk: boolean, a: string, b: string) => (uk ? a : b);

export function getEcosystemLinks(locale: Locale): NavLinkItem[] {
  const uk = locale === 'uk';
  return [
    { label: P(uk, 'Каталог програм', 'Program Catalog'), href: 'https://directory.lpnu.ua', external: true },
    { label: P(uk, 'Портал вступу', 'Admissions Portal'), href: 'https://vstup.lpnu.ua', external: true },
    { label: P(uk, 'Кабінет студента', 'Student Portal'), href: 'https://student.lpnu.ua', external: true },
    { label: P(uk, 'Бібліотека', 'Library'), href: 'https://library.lpnu.ua', external: true },
    { label: P(uk, 'Науковий архів', 'Research Archive'), href: 'https://ena.lpnu.ua', external: true }
  ];
}

export function getPrimaryNav(locale: Locale): NavGroup[] {
  const uk = locale === 'uk';
  const pre = uk ? '' : '/en';
  return [
    {
      id: 'polytechnica',
      label: P(uk, 'Політехніка', 'University'),
      hubHref: `${pre}/lvivska-politekhnika`,
      description: P(uk, 'Університет від 1816 року, Стратегія 2030, керівництво та ISO 9001:2015.', 'Heritage since 1816, Strategy 2030, governance, and ISO 9001:2015.'),
      items: [
        { label: P(uk, 'Про Університет', 'About University'), href: `${pre}/lvivska-politekhnika` },
        { label: P(uk, 'Керівництво та Вчена рада', 'Leadership & Senate'), href: `${pre}/lvivska-politekhnika#leadership` },
        { label: P(uk, 'Стратегія 2030', 'Strategy 2030'), href: `${pre}/lvivska-politekhnika#strategy` },
        { label: P(uk, 'Рейтинги ЗВО', 'University Rankings'), href: `${pre}/rankings` }
      ]
    },
    {
      id: 'institutes',
      label: P(uk, 'Інститути', 'Institutes'),
      hubHref: `${pre}/#institutes`,
      description: P(uk, 'Усі 17 навчально-наукових інститутів із збереженими канонічними адресами.', 'All 17 academic and research institutes with canonical URLs.'),
      items: [
        { label: P(uk, 'ІКНІ — Комп’ютерні науки', 'ICSIT — Computer Science'), href: '/ikni' },
        { label: P(uk, 'ІКТА — Автоматика та метрологія', 'ICTA — Automation & Metrology'), href: '/ikta' },
        { label: P(uk, 'ІКТЕ — Телекомунікації', 'ICTE — Telecommunications'), href: '/ikte' },
        { label: P(uk, 'ІАРД — Архітектура та дизайн', 'IARD — Architecture & Design'), href: '/iard' },
        { label: P(uk, 'ІНЕМ — Економіка і менеджмент', 'IEM — Economics & Management'), href: '/inem' },
        { label: P(uk, 'Усі 17 інститутів', 'All 17 Institutes'), href: `${pre}/#institutes` }
      ]
    },
    {
      id: 'osvita',
      label: P(uk, 'Освіта', 'Education'),
      hubHref: `${pre}/vstupnyku`,
      description: P(uk, 'Освітні програми, вступ, Центр підвищення кваліфікації фахівців та графіки.', 'Degree programs, admissions, professional training, and schedules.'),
      items: [
        { label: P(uk, 'Вступнику', 'Prospective Students'), href: `${pre}/vstupnyku` },
        { label: P(uk, 'Каталог освітніх програм', 'Program Directory'), href: 'https://directory.lpnu.ua', external: true },
        { label: P(uk, 'Центр підвищення кваліфікації фахівців', 'Center for Professional Development'), href: `${pre}/cpds` },
        { label: P(uk, 'Студенту та розклад', 'Students & Schedules'), href: `${pre}/studentu` }
      ]
    },
    {
      id: 'nauka',
      label: P(uk, 'Наука', 'Research'),
      hubHref: `${pre}/nauka`,
      description: P(uk, 'Наукові школи, каталоги розробок, спецради, бібліотека та архів ENA.', 'Research units, developments catalog, dissertation councils, library, and ENA.'),
      items: [
        { label: P(uk, 'Наука у Львівській політехніці', 'Research Overview'), href: `${pre}/nauka` },
        { label: P(uk, 'Науково-технічна бібліотека', 'Scientific Library'), href: 'https://library.lpnu.ua', external: true },
        { label: P(uk, 'Електронний архів ENA', 'Electronic Archive ENA'), href: 'https://ena.lpnu.ua', external: true }
      ]
    },
    {
      id: 'projects',
      label: P(uk, 'Проєкти', 'Projects'),
      hubHref: `${pre}/projects`,
      description: P(uk, 'Гранти Erasmus+, інноваційна екосистема Tech Startup School та SID City.', 'Erasmus+ grants, Tech Startup School, and SID City Scientific Park.'),
      items: [
        { label: P(uk, 'Активні міжнародні проєкти', 'Active International Projects'), href: `${pre}/projects` },
        { label: 'Tech Startup School', href: 'https://tsus.lpnu.ua', external: true },
        { label: 'SID City Scientific Park', href: 'https://tsus.lpnu.ua/sid', external: true }
      ]
    }
  ];
}
