import { resolveCommunityPage, type HubPageDef } from '@/data/pages-community';
import type { Locale } from '@/lib/i18n/navigation';

export type { HubPageDef, HubSection } from '@/data/pages-community';

export interface RankingEntry {
  systemUk: string;
  systemEn: string;
  year: string;
  yearNum: number;
  rankUk: string;
  rankEn: string;
  uaRankNum: number;
  globalRankNum: number;
  scopeUk: string;
  scopeEn: string;
  noteUk: string;
  noteEn: string;
  sourceUrl: string;
}

export const RANKING_ENTRIES: RankingEntry[] = [
  { systemUk: 'THE World University Rankings', systemEn: 'THE World University Rankings', year: '2027', yearNum: 2027, rankUk: '#3 в Україні', rankEn: '#3 in Ukraine', uaRankNum: 3, globalRankNum: 601, scopeUk: '601–800 у світі', scopeEn: '601–800 globally', noteUk: 'Серед трьох найвищих закладів вищої освіти України.', noteEn: 'Among the top three Ukrainian universities worldwide.', sourceUrl: 'https://www.timeshighereducation.com/world-university-rankings/lviv-polytechnic-national-university' },
  { systemUk: 'QS World University Rankings', systemEn: 'QS World University Rankings', year: '2026', yearNum: 2026, rankUk: '#2 серед технічних', rankEn: '#2 Technical HEI', uaRankNum: 2, globalRankNum: 951, scopeUk: '951–1000 у світі', scopeEn: '951–1000 globally', noteUk: 'Високі показники репутації серед роботодавців і досліджень.', noteEn: 'Strong employer reputation and research citation indicators.', sourceUrl: 'https://www.topuniversities.com/universities/lviv-polytechnic-national-university' },
  { systemUk: 'THE Impact Rankings (SDG)', systemEn: 'THE Impact Rankings (SDG)', year: '2026', yearNum: 2026, rankUk: '#1 в Україні (SDG 9)', rankEn: '#1 in Ukraine (SDG 9)', uaRankNum: 1, globalRankNum: 400, scopeUk: 'Топ-400 у світі', scopeEn: 'Top 400 globally', noteUk: 'Лідерство у сфері індустрії, інновацій та сталої інфраструктури.', noteEn: 'Recognized for SDG 9 industry innovation and infrastructure.', sourceUrl: 'https://www.timeshighereducation.com/impactrankings' },
  { systemUk: 'Webometrics Ranking of World Universities', systemEn: 'Webometrics Ranking of World Universities', year: '2026', yearNum: 2026, rankUk: '#4 в Україні', rankEn: '#4 in Ukraine', uaRankNum: 4, globalRankNum: 1101, scopeUk: '1101 у світі', scopeEn: '#1101 globally', noteUk: 'Висока відкритість наукового архіву ENA та академічних публікацій.', noteEn: 'High open-access visibility of the ENA repository and research output.', sourceUrl: 'https://www.webometrics.info/en/europe/ukraine' },
  { systemUk: 'Консолідований рейтинг ЗВО України', systemEn: 'Ukrainian Consolidated HEI Ranking', year: '2026', yearNum: 2026, rankUk: '#3 в Україні', rankEn: '#3 in Ukraine', uaRankNum: 3, globalRankNum: 9999, scopeUk: 'Національний рейтинг', scopeEn: 'National ranking', noteUk: 'Стабільна присутність у першій трійці університетів держави.', noteEn: 'Consistent top-3 national academic position.', sourceUrl: 'https://osvita.ua/vnz/rating/' }
];

const CORE_HUBS: Record<string, HubPageDef> = {
  about: {
    canonicalUk: '/about', canonicalEn: '/en/about',
    eyebrowUk: 'Університет з 1816 року', eyebrowEn: 'University Since 1816',
    titleUk: 'Національний університет', titleEn: 'Lviv Polytechnic',
    accentUk: '«Львівська політехніка»', accentEn: 'National University',
    leadUk: 'Найстаріший технічний заклад вищої освіти України та провідний дослідницький центр Центрально-Східної Європи у Львові.',
    leadEn: 'Ukraine’s oldest technical university and a leading engineering and scientific research center in Central and Eastern Europe.',
    facts: [
      { value: '1816', labelUk: 'Рік заснування', labelEn: 'Year founded' },
      { value: '17', labelUk: 'Навчально-наукових інститутів', labelEn: 'Academic institutes' },
      { value: '32 651', labelUk: 'Здобувач вищої освіти', labelEn: 'Students enrolled' },
      { value: 'ISO 9001', labelUk: 'Система якості 9001:2015', labelEn: 'Quality system 9001:2015' }
    ],
    actions: [
      { labelUk: 'Каталог 17 інститутів', labelEn: 'All 17 Institutes', hrefUk: '/institutes', hrefEn: '/en/institutes' },
      { labelUk: 'Рейтинги університету', labelEn: 'University Rankings', hrefUk: '/rankings', hrefEn: '/en/rankings' }
    ],
    sections: [
      {
        id: 'strategy',
        titleUk: 'Стратегія розвитку 2030', titleEn: 'Strategy 2030',
        bodyUk: 'Модернізація інженерних лабораторій, інтеграція до Європейського дослідницького простору (Horizon Europe, Erasmus+), автономна енергетична стійкість кампусу та цифрова безбар’єрність.',
        bodyEn: 'Modernizing STEM laboratories, deepening European Research Area integration, campus energy autonomy, and full digital accessibility.',
        items: [
          { labelUk: 'Наука та розробки', labelEn: 'Research & Labs', href: '/science' },
          { labelUk: 'Міжнародні проєкти', labelEn: 'International Projects', href: '/projects' }
        ]
      },
      {
        id: 'leadership',
        titleUk: 'Керівництво та Вчена рада', titleEn: 'Governance & Academic Council',
        bodyUk: 'Колегіальне врядування університету здійснюють ректорат, Вчена рада, конференція трудового колективу та органи студентського самоврядування.',
        bodyEn: 'Collegial university governance unites the Rectorate, Academic Council, faculty senate, and student self-governance.',
        items: [
          { labelUk: 'Керівництво університету (lpnu.ua)', labelEn: 'University Leadership (lpnu.ua)', href: 'https://lpnu.ua/lvivska-politekhnika/kerivnytstvo-universytetu', external: true },
          { labelUk: 'Вчена рада університету (lpnu.ua)', labelEn: 'Academic Senate (lpnu.ua)', href: 'https://lpnu.ua/vchena-rada', external: true },
          { labelUk: 'Публічна інформація та прозорість', labelEn: 'Public Information & Transparency', href: '/transparency' },
          { labelUk: 'Розклад Вченої ради', labelEn: 'Academic Council Schedule', href: '/events' },
          { labelUk: 'Колегія студентів', labelEn: 'Student Board', href: '/kolehiia-studentiv' }
        ]
      },
      {
        id: 'stats',
        titleUk: 'Кампус у фактах і цифрах', titleEn: 'Campus Scale & Community',
        bodyUk: 'Понад 32 тисячі студентів та аспірантів, 17 інститутів, понад 100 освітніх програм, Науково-технічна бібліотека та науковий парк SID City.',
        bodyEn: 'Over 32,000 degree candidates across 17 institutes, 100+ programs, Scientific Library, and SID City Scientific Park.',
        items: [
          { labelUk: 'Освітні програми', labelEn: 'Program Catalog', href: '/programs' },
          { labelUk: 'Спільнота і пам’ять', labelEn: 'Community & Memory', href: '/memory' }
        ]
      }
    ]
  },
  education: {
    canonicalUk: '/education', canonicalEn: '/en/education',
    eyebrowUk: 'Освітня екосистема', eyebrowEn: 'Academic Architecture',
    titleUk: 'Освіта в Політехніці', titleEn: 'Education at Lviv Polytechnic',
    leadUk: 'Бакалаврат, магістратура, аспірантура (PhD), дуальна освіта у співпраці з індустрією та програми неперервного професійного розвитку.',
    leadEn: 'Bachelor, Master, and PhD degree pathways, industry dual-education tracks, and lifelong professional certificates.',
    actions: [
      { labelUk: 'Каталог освітніх програм', labelEn: 'Browse Program Catalog', hrefUk: '/programs', hrefEn: '/en/programs' },
      { labelUk: 'Вступнику 2027', labelEn: 'Admissions 2027', hrefUk: '/admissions', hrefEn: '/en/admissions' }
    ],
    sections: [
      {
        id: 'tracks',
        titleUk: 'Рівні підготовки та сервіси', titleEn: 'Degree Levels & Learning Services',
        bodyUk: 'Акредитовані освітні програми європейського стандарту з доступом до Віртуального навчального середовища (ВНС), електронної бібліотеки та лабораторій.',
        bodyEn: 'Accredited curricula aligned with European standards, integrated with the VNS portal and Scientific Library.',
        items: [
          { labelUk: 'Пошук спеціальностей і програм', labelEn: 'Interactive Program Catalog', href: '/programs' },
          { labelUk: 'Центр підвищення кваліфікації (ІПРО)', labelEn: 'Professional Development (IPCE)', href: '/institutes/ipro' },
          { labelUk: 'Розклад занять та екзаменів', labelEn: 'Class & Exam Timetables', href: 'https://lpnu.ua/rozklad-zaniat-ta-ekzameniv', external: true },
          { labelUk: 'Графіки навчального процесу', labelEn: 'Academic Calendar', href: 'https://lpnu.ua/hrafiky-navchalnoho-protsesu', external: true },
          { labelUk: 'Внутрішні стандарти якості', labelEn: 'Internal Quality Standards', href: 'https://lpnu.ua/vnutrishni-standarty', external: true },
          { labelUk: 'Каталог програм (directory.lpnu.ua)', labelEn: 'Official Directory Subdomain', href: 'https://directory.lpnu.ua', external: true }
        ]
      }
    ]
  },
  students: {
    canonicalUk: '/students', canonicalEn: '/en/students',
    eyebrowUk: 'Життя на кампусі', eyebrowEn: 'Campus Life',
    titleUk: 'Студенту', titleEn: 'For Students',
    leadUk: 'Єдина точка входу до розкладу занять, Віртуального навчального середовища (ВНС), стипендій, гуртожитків та студентського самоврядування.',
    leadEn: 'Single gateway to class schedules, VNS courses, scholarships, campus dorms, and student governance.',
    actions: [
      { labelUk: 'Кабінет студента', labelEn: 'Student Portal', hrefUk: 'https://student.lpnu.ua', hrefEn: 'https://student.lpnu.ua', external: true },
      { labelUk: 'Найближчі події', labelEn: 'Upcoming Events', hrefUk: '/events', hrefEn: '/en/events' }
    ],
    sections: [
      {
        id: 'digital',
        titleUk: 'Цифрові інструменти та підтримка', titleEn: 'Digital Tools & Campus Support',
        bodyUk: 'Усі ключові навчальні сервіси, бібліотека та центри підтримки студентів на кампусі.',
        bodyEn: 'Essential academic portals, digital library resources, and campus wellness support centers.',
        items: [
          { labelUk: 'Електронний кабінет (student.lpnu.ua)', labelEn: 'Student Portal', href: 'https://student.lpnu.ua', external: true },
          { labelUk: 'Віртуальне навчальне середовище (ВНС)', labelEn: 'Virtual Learning Environment (VNS)', href: 'https://vns.lpnu.ua', external: true },
          { labelUk: 'Розклад занять та екзаменів', labelEn: 'Timetables & Exam Schedules', href: 'https://lpnu.ua/rozklad-zaniat-ta-ekzameniv', external: true },
          { labelUk: 'Науково-технічна бібліотека', labelEn: 'Scientific Library', href: 'https://library.lpnu.ua', external: true },
          { labelUk: 'Положення про стипендії', labelEn: 'Scholarship Regulations', href: 'https://lpnu.ua/polozhennia-pro-stypendialne-zabezpechennia', external: true },
          { labelUk: 'Колегія студентів', labelEn: 'Student Board', href: '/kolehiia-studentiv' },
          { labelUk: 'Профком студентів та аспірантів', labelEn: 'Student & Postgraduate Union', href: '/profkom-studentiv-i-aspirantiv' },
          { labelUk: 'Психологічна служба', labelEn: 'Psychological Service', href: '/ps' },
          { labelUk: 'Інклюзивний освітній центр', labelEn: 'Inclusive Education Center', href: '/inkliuzyvnyi-osvitnii-tsentr' }
        ]
      }
    ]
  },
  staff: {
    canonicalUk: '/staff', canonicalEn: '/en/staff',
    eyebrowUk: 'Академічна спільнота', eyebrowEn: 'Faculty & Staff',
    titleUk: 'Працівнику', titleEn: 'For Faculty & Staff',
    leadUk: 'Ресурси для викладачів, дослідників та адміністративних підрозділів: науковий архів ENA, грантові програми, документообіг і профспілка.',
    leadEn: 'Resources for academic and administrative staff: institutional repository ENA, international grants, governance, and Staff Union.',
    actions: [
      { labelUk: 'Науковий архів ENA', labelEn: 'Research Archive ENA', hrefUk: 'https://ena.lpnu.ua', hrefEn: 'https://ena.lpnu.ua', external: true },
      { labelUk: 'Наука в Політехніці', labelEn: 'Research Overview', hrefUk: '/science', hrefEn: '/en/science' }
    ],
    sections: [
      {
        id: 'resources',
        titleUk: 'Ключові ресурси та організація праці', titleEn: 'Core Academic Resources',
        bodyUk: 'Доступ до наукометричних систем, Вченої ради, міжнародних стажувань Erasmus+ та первинної профспілкової організації.',
        bodyEn: 'Access repository indexing, Academic Council calendars, Erasmus+ mobility, and the Staff Trade Union.',
        items: [
          { labelUk: 'Електронний архів ENA', labelEn: 'Electronic Archive ENA', href: 'https://ena.lpnu.ua', external: true },
          { labelUk: 'Віртуальне навчальне середовище (ВНС)', labelEn: 'Virtual Learning Environment (VNS)', href: 'https://vns.lpnu.ua', external: true },
          { labelUk: 'Нормативні документи університету', labelEn: 'University Regulatory Documents', href: 'https://lpnu.ua/documents', external: true },
          { labelUk: 'Публічна інформація та прозорість', labelEn: 'Public Information & Transparency', href: '/transparency' },
          { labelUk: 'Гранти та проєкти Erasmus+', labelEn: 'Erasmus+ & Horizon Projects', href: '/projects' },
          { labelUk: 'Профспілка працівників', labelEn: 'Staff Trade Union', href: '/profspilka-pratsivnykiv' }
        ]
      }
    ]
  },
  alumni: {
    canonicalUk: '/alumni', canonicalEn: '/en/alumni',
    eyebrowUk: 'Випускники у світі', eyebrowEn: 'Global Alumni',
    titleUk: 'Випускнику', titleEn: 'For Alumni',
    leadUk: 'Понад 200 років спільноти інженерів, архітекторів, підприємців і дослідників у різних країнах світу.',
    leadEn: 'Connecting generations of engineers, architects, founders, and scholars across the globe.',
    actions: [
      { labelUk: 'Асоціація випускників', labelEn: 'Alumni Association', hrefUk: '/asotsiatsiia-vypusknykiv', hrefEn: '/en/alumni-association' },
      { labelUk: 'Спільнота і пам’ять', labelEn: 'Community & Memory', hrefUk: '/memory', hrefEn: '/en/memory' }
    ],
    sections: [
      {
        id: 'network',
        titleUk: 'Партнерство та менторство', titleEn: 'Partnerships & Mentorship',
        bodyUk: 'Долучайтеся до Tech Startup School, спільних R&D-лабораторій, гостьових лекцій та стипендіальних ініціатив.',
        bodyEn: 'Support student innovation at Tech Startup School, endowed scholarships, and industry partnerships.',
        items: [
          { labelUk: 'Tech Startup School · SID City', labelEn: 'Tech Startup School · SID City', href: '/projects#sid-city' },
          { labelUk: 'Усі 17 інститутів', labelEn: 'Explore 17 Institutes', href: '/institutes' },
          { labelUk: 'Благодійник року та партнерство', labelEn: 'University Benefactors & Philanthropy', href: 'https://lpnu.ua/blahodiinyk-roku', external: true }
        ]
      }
    ]
  },
  science: {
    canonicalUk: '/science', canonicalEn: '/en/science',
    eyebrowUk: 'Дослідження та відкрита наука', eyebrowEn: 'Research & Open Science',
    titleUk: 'Наука', titleEn: 'Research & Science',
    accentUk: 'і відкриті лабораторії', accentEn: 'and Innovation Labs',
    leadUk: 'Наукові школи 17 інститутів, спеціалізовані вчені ради, відкритий електронний архів ENA, Науково-технічна бібліотека та європейська співпраця.',
    leadEn: 'Interdisciplinary research across 17 institutes, dissertation councils, ENA open-access repository, and European Open Science leadership.',
    facts: [
      { value: '17', labelUk: 'Дослідницьких інститутів', labelEn: 'Research institutes' },
      { value: '100+', labelUk: 'Наукових лабораторій', labelEn: 'Research laboratories' },
      { value: 'ENA', labelUk: 'Відкритий інституційний архів', labelEn: 'Open access repository' }
    ],
    actions: [
      { labelUk: 'Науковий архів ENA', labelEn: 'Open Archive ENA', hrefUk: 'https://ena.lpnu.ua', hrefEn: 'https://ena.lpnu.ua', external: true },
      { labelUk: 'Наукова бібліотека', labelEn: 'Scientific Library', hrefUk: 'https://library.lpnu.ua', hrefEn: 'https://library.lpnu.ua', external: true }
    ],
    sections: [
      {
        id: 'ecosystem',
        titleUk: 'Наукова інфраструктура', titleEn: 'Research Infrastructure',
        bodyUk: 'Участь у Глобальній федерації мереж відтворюваності (GFRN), підготовка докторів філософії (PhD) та прикладні розробки для оборони, енергетики та ШІ.',
        bodyEn: 'Board membership in GFRN, doctoral training (PhD), and applied R&D in AI, clean energy, and resilience engineering.',
        items: [
          { labelUk: 'Програми аспірантури (PhD)', labelEn: 'PhD Degree Programs', href: '/programs' },
          { labelUk: 'Товариство молодих вчених (НТСА)', labelEn: 'Young Researchers Society', href: '/ntsa' },
          { labelUk: 'Каталог наукових розробок', labelEn: 'Scientific Developments Directory', href: 'https://lpnu.ua/scientific-developments-directory', external: true },
          { labelUk: 'Каталог дослідницького обладнання', labelEn: 'Research Equipment Directory', href: 'https://lpnu.ua/nauka/kataloh-doslidnytskoho-obladnannia-universytetu', external: true },
          { labelUk: 'Спеціалізовані вчені ради', labelEn: 'Dissertation Councils', href: 'https://lpnu.ua/spetsrady', external: true },
          { labelUk: 'Гранти та інноваційні проєкти', labelEn: 'Grants & SID City', href: '/projects' }
        ]
      }
    ]
  },
  projects: {
    canonicalUk: '/projects', canonicalEn: '/en/projects',
    eyebrowUk: 'Гранти та інновації', eyebrowEn: 'Grants & Venture Ecosystem',
    titleUk: 'Проєкти', titleEn: 'Projects',
    accentUk: 'і міжнародні гранти', accentEn: 'and Global Grants',
    leadUk: 'Міжнародна грантова діяльність у програмах Horizon Europe та Erasmus+, науковий парк SID City і стартап-акселератор Tech Startup School.',
    leadEn: 'European grant consortia under Horizon Europe and Erasmus+, SID City Scientific Park, and Tech Startup School.',
    sections: [
      {
        id: 'grants',
        titleUk: 'Horizon Europe & Erasmus+', titleEn: 'European Consortia',
        bodyUk: 'Львівська політехніка координує та бере участь у 12 активних проєктах Erasmus+ CBHE, цифрової освіти, сталого містобудування та мобільності.',
        bodyEn: 'LPNU participates in 12 active Erasmus+ Capacity Building projects covering AI curricula, smart grids, and sustainable reconstruction.',
        items: [
          { labelUk: 'Виступ в Європарламенті щодо відбудови', labelEn: 'European Parliament Recovery Vision', href: '/news/europarliament-recovery-vision' },
          { labelUk: 'Проєктний офіс Львівської політехніки', labelEn: 'LPNU Project Office', href: 'https://lpnu.ua/proiektnyi-ofis', external: true },
          { labelUk: 'Міжнародний офіс та Erasmus+', labelEn: 'International Office & Erasmus+', href: 'https://lpnu.ua/mizhnarodnyi-ofis', external: true },
          { labelUk: 'Реєстр активних проєктів на lpnu.ua', labelEn: 'Active Projects Registry (lpnu.ua)', href: 'https://lpnu.ua/projects', external: true }
        ]
      },
      {
        id: 'sid-city',
        titleUk: 'Tech Startup School · SID City Scientific Park', titleEn: 'Tech Startup School & SID City',
        bodyUk: 'Університетський інноваційний кластер, що допомагає студентам і дослідникам створювати deep-tech стартапи, прототипи та бізнеси.',
        bodyEn: 'LPNU’s venture accelerator empowering students and researchers to launch deep-tech prototypes and companies.',
        items: [
          { labelUk: 'Портал Tech Startup School', labelEn: 'Tech Startup School Portal', href: 'https://tsus.lpnu.ua', external: true },
          { labelUk: 'SID City Scientific Park', labelEn: 'SID City Scientific Park', href: 'https://tsus.lpnu.ua/sid', external: true }
        ]
      }
    ]
  }
};

export function resolveHubPage(slug: string, locale: Locale): HubPageDef | undefined {
  const aliases: Record<string, string> = {
    'lvivska-politekhnika': 'about', studentu: 'students', pratsivnyku: 'staff',
    vypusknyku: 'alumni', cpds: 'education', nauka: 'science'
  };
  const key = aliases[slug] ?? slug;
  return CORE_HUBS[key] ?? resolveCommunityPage(key, locale);
}
