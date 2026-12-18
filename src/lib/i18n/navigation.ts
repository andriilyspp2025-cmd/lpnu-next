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
  const pre = uk ? '' : '/en';
  return [
    { label: P(uk, 'Каталог програм', 'Program Catalog'), href: `${pre}/programs` },
    { label: P(uk, 'Портал вступу', 'Admissions Portal'), href: `${pre}/admissions` },
    { label: P(uk, 'Кабінет студента', 'Student Portal'), href: `${pre}/students` },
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
      hubHref: `${pre}/about`,
      description: P(uk, 'Університет від 1816 року, Стратегія 2030, керівництво та «Книга пам’яті».', 'Heritage since 1816, Strategy 2030, governance, and Memory Book.'),
      items: [
        { label: P(uk, 'Про Університет', 'About University'), href: `${pre}/about` },
        { label: P(uk, 'Публічна інформація', 'Public Information'), href: `${pre}/transparency` },
        { label: P(uk, 'Керівництво та Вчена рада', 'Leadership & Senate'), href: `${pre}/about#leadership` },
        { label: P(uk, 'Рейтинги ЗВО', 'University Rankings'), href: `${pre}/rankings` },
        { label: P(uk, '«Книга пам’яті»', 'Memory Book'), href: `${pre}/memory` }
      ]
    },
    {
      id: 'institutes',
      label: P(uk, 'Інститути', 'Institutes'),
      hubHref: `${pre}/institutes`,
      description: P(uk, 'Усі 17 навчально-наукових інститутів із збереженими канонічними адресами.', 'All 17 academic and research institutes with canonical URLs.'),
      items: [
        { label: P(uk, 'ІКНІ — Комп’ютерні науки', 'ICSIT — Computer Science'), href: `${pre}/institutes/ikni` },
        { label: P(uk, 'ІКТА — Автоматика та метрологія', 'ICTA — Automation & Metrology'), href: `${pre}/institutes/ikta` },
        { label: P(uk, 'ІКТЕ — Телекомунікації', 'ICTE — Telecommunications'), href: `${pre}/institutes/ikte` },
        { label: P(uk, 'ІАРД — Архітектура та дизайн', 'IARD — Architecture & Design'), href: `${pre}/institutes/iard` },
        { label: P(uk, 'ІНЕМ — Економіка і менеджмент', 'IEM — Economics & Management'), href: `${pre}/institutes/inem` },
        { label: P(uk, 'Усі 17 інститутів', 'All 17 Institutes'), href: `${pre}/institutes` }
      ]
    },
    {
      id: 'osvita',
      label: P(uk, 'Освіта', 'Education'),
      hubHref: `${pre}/education`,
      description: P(uk, 'Освітні програми, вступ, Центр підвищення кваліфікації фахівців та сервіси.', 'Degree programs, admissions, professional training, and student services.'),
      items: [
        { label: P(uk, 'Вступнику 2027', 'Admissions 2027'), href: `${pre}/admissions` },
        { label: P(uk, 'Каталог освітніх програм', 'Program Directory'), href: `${pre}/programs` },
        { label: P(uk, 'Центр підвищення кваліфікації', 'Professional Development'), href: `${pre}/cpds` },
        { label: P(uk, 'Студенту та розклад', 'Students & Schedules'), href: `${pre}/students` }
      ]
    },
    {
      id: 'nauka',
      label: P(uk, 'Наука', 'Research'),
      hubHref: `${pre}/science`,
      description: P(uk, 'Наукові школи, каталоги розробок, спецради, бібліотека та архів ENA.', 'Research units, developments catalog, dissertation councils, library, and ENA.'),
      items: [
        { label: P(uk, 'Наука у Львівській політехніці', 'Research Overview'), href: `${pre}/science` },
        { label: P(uk, 'Новини науки і події', 'News & Events'), href: `${pre}/news` },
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
        { label: P(uk, 'Календар подій', 'Events Calendar'), href: `${pre}/events` },
        { label: 'Tech Startup School', href: 'https://tsus.lpnu.ua', external: true },
        { label: 'SID City Scientific Park', href: `${pre}/projects#sid-city` }
      ]
    }
  ];
}
