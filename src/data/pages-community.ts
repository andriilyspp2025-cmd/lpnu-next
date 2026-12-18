import type { Locale } from '@/lib/i18n/navigation';

export interface HubSection {
  id?: string;
  titleUk: string;
  titleEn: string;
  bodyUk: string;
  bodyEn: string;
  items?: { labelUk: string; labelEn: string; descUk?: string; descEn?: string; href: string; external?: boolean }[];
}

export interface HubPageDef {
  canonicalUk: string;
  canonicalEn: string;
  solemn?: boolean;
  eyebrowUk: string;
  eyebrowEn: string;
  titleUk: string;
  titleEn: string;
  accentUk?: string;
  accentEn?: string;
  leadUk: string;
  leadEn: string;
  facts?: { value: string; labelUk: string; labelEn: string }[];
  actions?: { labelUk: string; labelEn: string; hrefUk: string; hrefEn: string; external?: boolean }[];
  sections: HubSection[];
}

const COMMUNITY_DEFS: Record<string, HubPageDef> = {
  memory: {
    canonicalUk: '/memory', canonicalEn: '/en/memory', solemn: true,
    eyebrowUk: 'Пам’ять і стійкість', eyebrowEn: 'Memory & Resilience',
    titleUk: 'Спільнота, пам’ять', titleEn: 'Community, Memory',
    accentUk: 'і незламність', accentEn: 'and Resilience',
    leadUk: 'Сторінка шани студентам, випускникам та працівникам Львівської політехніки, які боронять незалежність України, та волонтерським ініціативам університету.',
    leadEn: 'Honoring Lviv Polytechnic students, alumni, and faculty defending Ukraine alongside university volunteer and recovery initiatives.',
    actions: [
      { labelUk: 'Книга пам’яті на lpnu.ua', labelEn: 'Official Memory Book (lpnu.ua)', hrefUk: 'https://lpnu.ua/knyha-pamiati', hrefEn: 'https://lpnu.ua/knyha-pamiati', external: true },
      { labelUk: 'Політехніки – для перемоги', labelEn: 'Polytechnicians for Victory', hrefUk: 'https://lpnu.ua/politekhniky-dlia-peremohy', hrefEn: 'https://lpnu.ua/politekhniky-dlia-peremohy', external: true }
    ],
    sections: [
      {
        id: 'book',
        titleUk: 'Книга пам’яті', titleEn: 'Memory Book',
        bodyUk: 'Вічна пам’ять і шана політехнікам — студентам, випускникам, викладачам і науковцям, які віддали життя за свободу України. Академічна спільнота береже кожне ім’я та підтримує родини полеглих героїв.',
        bodyEn: 'Eternal honor to Lviv Polytechnic students, alumni, faculty, and researchers who gave their lives defending Ukraine’s independence.',
        items: [
          { labelUk: 'Офіційний портал «Книга пам’яті»', labelEn: 'Official Memory Book Portal', href: 'https://lpnu.ua/knyha-pamiati', external: true },
          { labelUk: 'Центр ветеранського розвитку', labelEn: 'Veteran Development Center', href: '/tsvr' }
        ]
      },
      {
        id: 'victory',
        titleUk: 'Політехніки – для перемоги', titleEn: 'Polytechnicians for Victory',
        bodyUk: 'Волонтерський штаб, інженерні розробки для фронту, медичні та енергетичні ініціативи, підтримка захисників і ветеранів силами 17 інститутів та студентських організацій.',
        bodyEn: 'Campus volunteer headquarters, engineering R&D, energy resilience solutions, and comprehensive veteran support across all 17 institutes.',
        items: [
          { labelUk: 'Ініціатива «Політехніки – для перемоги»', labelEn: 'Polytechnicians for Victory Portal', href: 'https://lpnu.ua/politekhniky-dlia-peremohy', external: true },
          { labelUk: 'Психологічна служба підтримки', labelEn: 'Psychological Support Service', href: '/ps' }
        ]
      }
    ]
  },
  tsvr: {
    canonicalUk: '/tsvr', canonicalEn: '/en/veteran-center',
    eyebrowUk: 'Підтримка та інтеграція', eyebrowEn: 'Support & Integration',
    titleUk: 'Центр ветеранського розвитку', titleEn: 'Veteran Development Center',
    leadUk: 'Координація освітніх, кар’єрних, правничих та соціальних програм для ветеранів російсько-української війни та членів їхніх родин.',
    leadEn: 'Coordinating educational, career transition, legal, and community reintegration support for veterans and their families.',
    facts: [
      { value: '(032) 258-25-79', labelUk: 'Контактний телефон', labelEn: 'Direct phone' },
      { value: 'НУ «ЛП»', labelUk: 'м. Львів, вул. С. Бандери, 12', labelEn: '12 Stepana Bandery St., Lviv' }
    ],
    actions: [
      { labelUk: 'Офіційна сторінка ЦВР', labelEn: 'Official Veteran Center Page', hrefUk: 'https://lpnu.ua/tsvr', hrefEn: 'https://lpnu.ua/tsvr', external: true }
    ],
    sections: [
      {
        id: 'programs',
        titleUk: 'Напрями підтримки', titleEn: 'Support Tracks',
        bodyUk: 'Перекваліфікація за сертифікатними треками, індивідуальний супровід вступу та співпраця з роботодавцями.',
        bodyEn: 'Targeted retraining certificates, guided admissions support, and direct employer partnerships.',
        items: [
          { labelUk: 'Сторінка Центру ветеранського розвитку на lpnu.ua', labelEn: 'Veteran Development Center on lpnu.ua', href: 'https://lpnu.ua/tsvr', external: true },
          { labelUk: 'Програми перепідготовки (ІПРО)', labelEn: 'Retraining Programs (IPCE)', href: '/institutes/ipro' },
          { labelUk: 'Інклюзивний освітній центр', labelEn: 'Inclusive Education Center', href: '/inkliuzyvnyi-osvitnii-tsentr' }
        ]
      }
    ]
  },
  'inkliuzyvnyi-osvitnii-tsentr': {
    canonicalUk: '/inkliuzyvnyi-osvitnii-tsentr', canonicalEn: '/en/inclusive-center',
    eyebrowUk: 'Безбар’єрний кампус', eyebrowEn: 'Barrier-Free Campus',
    titleUk: 'Інклюзивний освітній центр', titleEn: 'Inclusive Education Center',
    leadUk: 'Забезпечення фізичної та цифрової доступності освітнього процесу за стандартом ДСТУ EN 301 549 для кожного здобувача освіти.',
    leadEn: 'Ensuring full physical and digital accessibility under WCAG 2.1 AA and EN 301 549 standards across campus.',
    facts: [
      { value: '+38 032 258-25-37', labelUk: 'Телефон центру', labelEn: 'Center phone' },
      { value: '+38 096 887-90-16', labelUk: 'Консультаційна лінія', labelEn: 'Support hotline' },
      { value: 'EN 301 549', labelUk: 'Стандарт доступності', labelEn: 'Accessibility standard' }
    ],
    actions: [
      { labelUk: 'Офіційна сторінка центру', labelEn: 'Official Center Page', hrefUk: 'https://lpnu.ua/inkliuzyvnyi-osvitnii-tsentr', hrefEn: 'https://lpnu.ua/inkliuzyvnyi-osvitnii-tsentr', external: true }
    ],
    sections: [
      {
        id: 'services',
        titleUk: 'Супровід та асистивні рішення', titleEn: 'Assistive Solutions',
        bodyUk: 'Персоналізована підтримка студентів із порушеннями зору, слуху та опорно-рухового апарату, адаптація навчальних матеріалів.',
        bodyEn: 'Individual accommodations, assistive hardware, accessible course formats, and campus navigation.',
        items: [
          { labelUk: 'Інклюзивний освітній центр на lpnu.ua', labelEn: 'Inclusive Education Center on lpnu.ua', href: 'https://lpnu.ua/inkliuzyvnyi-osvitnii-tsentr', external: true },
          { labelUk: 'Заява про цифрову доступність сайту', labelEn: 'Digital Accessibility Statement', href: '/accessibility' },
          { labelUk: 'Лекторії та події з безбар’єрності', labelEn: 'Accessibility Seminars & Events', href: '/events' }
        ]
      }
    ]
  },
  ps: {
    canonicalUk: '/ps', canonicalEn: '/en/psychological-service',
    eyebrowUk: 'Турбота про спільноту', eyebrowEn: 'Campus Wellbeing',
    titleUk: 'Психологічна служба', titleEn: 'Psychological Support Service',
    leadUk: 'Конфіденційна безоплатна психологічна підтримка для студентів, аспірантів, викладачів та працівників Львівської політехніки.',
    leadEn: 'Confidential, free-of-charge psychological counseling and resilience workshops for LPNU students and staff.',
    facts: [
      { value: '(097) 985-65-23', labelUk: 'Лінія психологічної підтримки', labelEn: 'Support line' },
      { value: '(096) 453-23-99', labelUk: 'Запис на консультацію', labelEn: 'Appointments' },
      { value: '0 грн', labelUk: 'Безоплатно і конфіденційно', labelEn: 'Free & confidential' }
    ],
    actions: [
      { labelUk: 'Офіційна сторінка Психологічної служби', labelEn: 'Official Psychological Service Page', hrefUk: 'https://lpnu.ua/ps', hrefEn: 'https://lpnu.ua/ps', external: true }
    ],
    sections: [
      {
        id: 'counseling',
        titleUk: 'Формати допомоги', titleEn: 'Counseling Formats',
        bodyUk: 'Індивідуальні консультації, кризова підтримка, тренінги стресостійкості та групи взаємопідтримки.',
        bodyEn: 'Individual sessions, crisis counseling, stress management groups, and academic adaptation workshops.',
        items: [
          { labelUk: 'Психологічна служба на lpnu.ua', labelEn: 'Psychological Service on lpnu.ua', href: 'https://lpnu.ua/ps', external: true },
          { labelUk: 'Порядок розгляду звернень студентів', labelEn: 'Student Appeals Procedure', href: 'https://lpnu.ua/poriadok-rozhliadu-zvernen-studentiv', external: true },
          { labelUk: 'Положення про протидію насильству та дискримінації', labelEn: 'Anti-Harassment & Anti-Discrimination Policy', href: 'https://lpnu.ua/polozhennia-pro-zapobihannia-ta-protydiiu-seksualnym-domahanniam-nasylstvu-ta-dyskryminatsii', external: true }
        ]
      }
    ]
  },
  'tovarystvo-prosvita': {
    canonicalUk: '/tovarystvo-prosvita', canonicalEn: '/en/prosvita',
    eyebrowUk: 'Громадська організація', eyebrowEn: 'Civic Organization',
    titleUk: 'Товариство «Просвіта»', titleEn: 'Prosvita Society at LPNU',
    leadUk: 'Осередок української культури, мови, мистецьких і просвітницьких ініціатив в університетському середовищі.',
    leadEn: 'Promoting Ukrainian language, cultural heritage, and public Enlightenment programs across campus.',
    facts: [
      { value: '(032) 258-26-16', labelUk: 'Телефон осередку', labelEn: 'Office phone' },
      { value: 'НУ «ЛП»', labelUk: 'м. Львів, вул. С. Бандери, 12', labelEn: '12 Stepana Bandery St., Lviv' }
    ],
    actions: [
      { labelUk: 'Офіційна сторінка «Просвіти»', labelEn: 'Official Prosvita Page', hrefUk: 'https://lpnu.ua/tovarystvo-prosvita', hrefEn: 'https://lpnu.ua/tovarystvo-prosvita', external: true }
    ],
    sections: [
      {
        id: 'about',
        titleUk: 'Діяльність осередку', titleEn: 'Key Initiatives',
        bodyUk: 'Літературні вечори, історичні лекторії, співпраця зі студентством та музеєм університету.',
        bodyEn: 'Cultural lectures, museum collaboration, and civic dialogue.',
        items: [
          { labelUk: 'Товариство «Просвіта» на lpnu.ua', labelEn: 'Prosvita Society on lpnu.ua', href: 'https://lpnu.ua/tovarystvo-prosvita', external: true },
          { labelUk: 'Історія Львівської політехніки', labelEn: 'University History Archive', href: 'https://lpnu.ua/istoriia-universytetu', external: true },
          { labelUk: 'Культурні та академічні події', labelEn: 'Campus Cultural Events', href: '/events' }
        ]
      }
    ]
  },
  'profspilka-pratsivnykiv': {
    canonicalUk: '/profspilka-pratsivnykiv', canonicalEn: '/en/staff-union',
    eyebrowUk: 'Громадська організація', eyebrowEn: 'Staff Union',
    titleUk: 'Профспілка працівників', titleEn: 'LPNU Staff Trade Union',
    leadUk: 'Представництво трудових прав, соціальний захист, оздоровлення та колективний договір працівників університету.',
    leadEn: 'Labor advocacy, collective bargaining, and social protection programs for Lviv Polytechnic staff.',
    facts: [
      { value: '(032) 258-24-54', labelUk: 'Приймальня профкому', labelEn: 'Union office' },
      { value: '(032) 258-26-26', labelUk: 'Контактний телефон', labelEn: 'Secondary line' }
    ],
    actions: [
      { labelUk: 'Офіційна сторінка профспілки', labelEn: 'Official Staff Union Page', hrefUk: 'https://lpnu.ua/profspilka-pratsivnykiv', hrefEn: 'https://lpnu.ua/profspilka-pratsivnykiv', external: true }
    ],
    sections: [
      {
        id: 'staff',
        titleUk: 'Сервіси для працівників', titleEn: 'Staff Resources',
        bodyUk: 'Координація соціальних виплат, охорони праці та програм оздоровлення.',
        bodyEn: 'Social benefits, occupational safety, and collective agreements.',
        items: [
          { labelUk: 'Первинна профспілка працівників на lpnu.ua', labelEn: 'Staff Trade Union on lpnu.ua', href: 'https://lpnu.ua/profspilka-pratsivnykiv', external: true },
          { labelUk: 'Правила внутрішнього розпорядку', labelEn: 'Internal Labor Regulations', href: 'https://lpnu.ua/pravyla-vnutrishnoho-rozporiadku', external: true },
          { labelUk: 'Публічна інформація та документи', labelEn: 'Public Information & Documents', href: '/transparency' }
        ]
      }
    ]
  },
  'kolehiia-studentiv': {
    canonicalUk: '/kolehiia-studentiv', canonicalEn: '/en/student-board',
    eyebrowUk: 'Студентське самоврядування', eyebrowEn: 'Student Governance',
    titleUk: 'Колегія студентів', titleEn: 'LPNU Student Board',
    leadUk: 'Головний орган студентського самоврядування Львівської політехніки, що представляє права студентів у Вченій раді та інститутах.',
    leadEn: 'Primary student governance body representing student voices in university leadership and all 17 institutes.',
    facts: [
      { value: '(032) 258-24-15', labelUk: 'Офіс колегії', labelEn: 'Student Board office' },
      { value: '(032) 258-26-32', labelUk: 'Додаткова лінія', labelEn: 'Secondary line' },
      { value: '17', labelUk: 'Колегій інститутів', labelEn: 'Institute student boards' }
    ],
    actions: [
      { labelUk: 'Офіційна сторінка Колегії студентів', labelEn: 'Official Student Board Page', hrefUk: 'https://lpnu.ua/kolehiia-studentiv', hrefEn: 'https://lpnu.ua/kolehiia-studentiv', external: true }
    ],
    sections: [
      {
        id: 'gov',
        titleUk: 'Ініціативи та участь', titleEn: 'Student Representation',
        bodyUk: 'Участь у стипендіальних комісіях, поселенні у гуртожитки, студентських медіа та подіях кампусу.',
        bodyEn: 'Scholarships, dorm governance, student events, and campus life.',
        items: [
          { labelUk: 'Колегія студентів на lpnu.ua', labelEn: 'Student Board on lpnu.ua', href: 'https://lpnu.ua/kolehiia-studentiv', external: true },
          { labelUk: 'Порядок розгляду звернень студентів', labelEn: 'Student Appeals Procedure', href: 'https://lpnu.ua/poriadok-rozhliadu-zvernen-studentiv', external: true },
          { labelUk: 'Події кампусу', labelEn: 'Campus Events', href: '/events' }
        ]
      }
    ]
  },
  ntsa: {
    canonicalUk: '/ntsa', canonicalEn: '/en/ntsa',
    eyebrowUk: 'Молодіжна наука', eyebrowEn: 'Early-Career Research',
    titleUk: 'Наукове товариство (НТСА)', titleEn: 'Scientific Society of Students & Researchers',
    leadUk: 'Об’єднання студентів, аспірантів та молодих вчених для організації конференцій, хакатонів та грантових шкіл.',
    leadEn: 'Uniting students and PhD researchers through symposia, hackathons, and European research workshops.',
    facts: [
      { value: '(096) 030-83-82', labelUk: 'Контактний телефон НТСА', labelEn: 'NTSA contact phone' },
      { value: '17', labelUk: 'Осередків в інститутах', labelEn: 'Institute chapters' }
    ],
    actions: [
      { labelUk: 'Офіційна сторінка НТСА', labelEn: 'Official NTSA Page', hrefUk: 'https://lpnu.ua/ntsa', hrefEn: 'https://lpnu.ua/ntsa', external: true }
    ],
    sections: [
      {
        id: 'sci',
        titleUk: 'Наукові можливості', titleEn: 'Research Activities',
        bodyUk: 'Щорічні конференції, публікації та координація з науковими школами Політехніки.',
        bodyEn: 'Annual youth symposia, academic publishing, and startup mentorship.',
        items: [
          { labelUk: 'Наукове товариство НТСА на lpnu.ua', labelEn: 'NTSA Official Page on lpnu.ua', href: 'https://lpnu.ua/ntsa', external: true },
          { labelUk: 'Наукові конференції університету', labelEn: 'University Research Conferences', href: 'https://lpnu.ua/nauka/naukovi-konferentsii', external: true },
          { labelUk: 'Електронний науковий архів ENA', labelEn: 'Open Archive ENA', href: 'https://ena.lpnu.ua', external: true },
          { labelUk: 'Календар подій', labelEn: 'Events Calendar', href: '/events' }
        ]
      }
    ]
  },
  'profkom-studentiv-i-aspirantiv': {
    canonicalUk: '/profkom-studentiv-i-aspirantiv', canonicalEn: '/en/student-union',
    eyebrowUk: 'Громадська організація', eyebrowEn: 'Student Union',
    titleUk: 'Профком студентів та аспірантів', titleEn: 'Student & Postgraduate Union',
    leadUk: 'Соціальний захист, пільгові проїзні, матеріальна допомога, студентське дозвілля та контроль умов проживання.',
    leadEn: 'Social welfare, financial aid, transit passes, and campus dormitory oversight for students and PhDs.',
    facts: [
      { value: '(032) 258-24-15', labelUk: 'Приймальня профкому', labelEn: 'Union office' },
      { value: '(032) 258-26-32', labelUk: 'Консультації студентів', labelEn: 'Student support line' }
    ],
    actions: [
      { labelUk: 'Офіційна сторінка Профкому', labelEn: 'Official Student Union Page', hrefUk: 'https://lpnu.ua/profkom-studentiv-i-aspirantiv', hrefEn: 'https://lpnu.ua/profkom-studentiv-i-aspirantiv', external: true }
    ],
    sections: [
      {
        id: 'union',
        titleUk: 'Звернення та сервіси', titleEn: 'Member Support',
        bodyUk: 'Консультації щодо стипендіального та соціального забезпечення.',
        bodyEn: 'Guidance on grants, financial support, and campus accommodation.',
        items: [
          { labelUk: 'Профком студентів та аспірантів на lpnu.ua', labelEn: 'Student Union on lpnu.ua', href: 'https://lpnu.ua/profkom-studentiv-i-aspirantiv', external: true },
          { labelUk: 'Положення про стипендіальне забезпечення', labelEn: 'Scholarship Regulations', href: 'https://lpnu.ua/polozhennia-pro-stypendialne-zabezpechennia', external: true },
          { labelUk: 'Електронний кабінет студента', labelEn: 'Student Portal', href: 'https://student.lpnu.ua', external: true }
        ]
      }
    ]
  },
  'asotsiatsiia-vypusknykiv': {
    canonicalUk: '/asotsiatsiia-vypusknykiv', canonicalEn: '/en/alumni-association',
    eyebrowUk: 'Спільнота випускників', eyebrowEn: 'Alumni Network',
    titleUk: 'Асоціація випускників', titleEn: 'LPNU Alumni Association',
    leadUk: 'Мережа випускників Львівської політехніки в Україні та світі, менторство студентів і розвиток ендавмент-ініціатив.',
    leadEn: 'Connecting Lviv Polytechnic graduates worldwide through mentorship, endowment grants, and global meetups.',
    facts: [
      { value: '1816', labelUk: 'Традиція спільноти', labelEn: 'Heritage community' },
      { value: 'lpnu.ua', labelUk: 'Офіційна реєстрація випускників', labelEn: 'Official alumni registry' }
    ],
    actions: [
      { labelUk: 'Офіційна сторінка Асоціації', labelEn: 'Official Alumni Association Page', hrefUk: 'https://lpnu.ua/asotsiatsiia-vypusknykiv', hrefEn: 'https://lpnu.ua/asotsiatsiia-vypusknykiv', external: true }
    ],
    sections: [
      {
        id: 'alumni',
        titleUk: 'Співпраця з університетом', titleEn: 'Engagement',
        bodyUk: 'Долучайтеся до кар’єрних зустрічей, гостьових лекцій та технологічних проєктів.',
        bodyEn: 'Join mentoring programs, guest lectures, and SID City ventures.',
        items: [
          { labelUk: 'Асоціація випускників на lpnu.ua', labelEn: 'Alumni Association on lpnu.ua', href: 'https://lpnu.ua/asotsiatsiia-vypusknykiv', external: true },
          { labelUk: 'Tech Startup School та менторство', labelEn: 'Tech Startup School Mentorship', href: 'https://tsus.lpnu.ua', external: true },
          { labelUk: 'Довідник університету', labelEn: 'University Directory', href: 'https://lpnu.ua/university-directory', external: true }
        ]
      }
    ]
  }
};

export function resolveCommunityPage(slug: string, _locale: Locale): HubPageDef | undefined {
  const aliases: Record<string, string> = {
    'knyha-pamiati': 'memory', 'memory-book': 'memory', 'politekhniky-dlia-peremohy': 'memory', 'for-victory': 'memory',
    prosvita: 'tovarystvo-prosvita', 'staff-union': 'profspilka-pratsivnykiv', 'student-board': 'kolehiia-studentiv',
    'student-union': 'profkom-studentiv-i-aspirantiv', 'alumni-association': 'asotsiatsiia-vypusknykiv',
    'veteran-center': 'tsvr', 'inclusive-center': 'inkliuzyvnyi-osvitnii-tsentr', 'psychological-service': 'ps'
  };
  return COMMUNITY_DEFS[aliases[slug] ?? slug];
}
