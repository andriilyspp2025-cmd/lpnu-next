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
    sections: [
      {
        id: 'book',
        titleUk: 'Книга пам’яті', titleEn: 'Memory Book',
        bodyUk: 'Вічна пам’ять і шана політехнікам — студентам, випускникам, викладачам і науковцям, які віддали життя за свободу України. Академічна спільнота береже кожне ім’я та підтримує родини полеглих героїв.',
        bodyEn: 'Eternal honor to Lviv Polytechnic students, alumni, faculty, and researchers who gave their lives defending Ukraine’s independence.',
        items: [
          { labelUk: 'Меморіальний архів спільноти', labelEn: 'University Memorial Archive', href: '/about' },
          { labelUk: 'Центр ветеранського розвитку', labelEn: 'Veteran Development Center', href: '/tsvr' }
        ]
      },
      {
        id: 'victory',
        titleUk: 'Політехніки – для перемоги', titleEn: 'Polytechnicians for Victory',
        bodyUk: 'Волонтерський штаб, інженерні розробки для фронту, медичні та енергетичні ініціативи, підтримка захисників і ветеранів силами 17 інститутів та студентських організацій.',
        bodyEn: 'Campus volunteer headquarters, engineering R&D, energy resilience solutions, and comprehensive veteran support across all 17 institutes.',
        items: [
          { labelUk: 'Волонтерські та ветеранські програми', labelEn: 'Veteran & Volunteer Programs', href: '/tsvr' },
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
    sections: [
      {
        id: 'programs',
        titleUk: 'Напрями підтримки', titleEn: 'Support Tracks',
        bodyUk: 'Перекваліфікація за сертифікатними треками, індивідуальний супровід вступу та співпраця з роботодавцями.',
        bodyEn: 'Targeted retraining certificates, guided admissions support, and direct employer partnerships.',
        items: [
          { labelUk: 'Програми перепідготовки (ІПРО)', labelEn: 'Retraining Programs (IPCE)', href: '/ipro' },
          { labelUk: 'Психологічна служба університету', labelEn: 'Psychological Support Service', href: '/ps' },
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
    sections: [
      {
        id: 'services',
        titleUk: 'Супровід та асистивні рішення', titleEn: 'Assistive Solutions',
        bodyUk: 'Персоналізована підтримка студентів із порушеннями зору, слуху та опорно-рухового апарату, адаптація навчальних матеріалів.',
        bodyEn: 'Individual accommodations, assistive hardware, accessible course formats, and campus navigation.',
        items: [
          { labelUk: 'Лекторій і безбар’єрність (Події)', labelEn: 'Inclusion Seminars & Events', href: '/events' },
          { labelUk: 'Студенту — сервіси кампусу', labelEn: 'Student Services Hub', href: '/students' }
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
    sections: [
      {
        id: 'counseling',
        titleUk: 'Формати допомоги', titleEn: 'Counseling Formats',
        bodyUk: 'Індивідуальні консультації, кризова підтримка, тренінги стресостійкості та групи взаємопідтримки.',
        bodyEn: 'Individual sessions, crisis counseling, stress management groups, and academic adaptation workshops.',
        items: [
          { labelUk: 'Студенту', labelEn: 'Student Hub', href: '/students' },
          { labelUk: 'Центр ветеранського розвитку', labelEn: 'Veteran Development Center', href: '/tsvr' }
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
    sections: [{ id: 'about', titleUk: 'Діяльність осередку', titleEn: 'Key Initiatives', bodyUk: 'Літературні вечори, історичні лекторії, співпраця зі студентством та музеєм університету.', bodyEn: 'Cultural lectures, museum collaboration, and civic dialogue.', items: [{ labelUk: 'Про університет', labelEn: 'About LPNU', href: '/about' }] }]
  },
  'profspilka-pratsivnykiv': {
    canonicalUk: '/profspilka-pratsivnykiv', canonicalEn: '/en/staff-union',
    eyebrowUk: 'Громадська організація', eyebrowEn: 'Staff Union',
    titleUk: 'Профспілка працівників', titleEn: 'LPNU Staff Trade Union',
    leadUk: 'Представництво трудових прав, соціальний захист, оздоровлення та колективний договір працівників університету.',
    leadEn: 'Labor advocacy, collective bargaining, and social protection programs for Lviv Polytechnic staff.',
    sections: [{ id: 'staff', titleUk: 'Сервіси для працівників', titleEn: 'Staff Resources', bodyUk: 'Координація соціальних виплат, охорони праці та програм оздоровлення.', bodyEn: 'Social benefits, occupational safety, and collective agreements.', items: [{ labelUk: 'Портал працівника', labelEn: 'Faculty & Staff Hub', href: '/staff' }] }]
  },
  'kolehiia-studentiv': {
    canonicalUk: '/kolehiia-studentiv', canonicalEn: '/en/student-board',
    eyebrowUk: 'Студентське самоврядування', eyebrowEn: 'Student Governance',
    titleUk: 'Колегія студентів', titleEn: 'LPNU Student Board',
    leadUk: 'Головний орган студентського самоврядування Львівської політехніки, що представляє права студентів у Вченій раді та інститутах.',
    leadEn: 'Primary student governance body representing student voices in university leadership and all 17 institutes.',
    sections: [{ id: 'gov', titleUk: 'Ініціативи та участь', titleEn: 'Student Representation', bodyUk: 'Участь у стипендіальних комісіях, поселенні у гуртожитки, студентських медіа та подіях кампусу.', bodyEn: 'Scholarships, dorm governance, student events, and campus life.', items: [{ labelUk: 'Хаб студента', labelEn: 'Student Hub', href: '/students' }, { labelUk: 'Події кампусу', labelEn: 'Campus Events', href: '/events' }] }]
  },
  ntsa: {
    canonicalUk: '/ntsa', canonicalEn: '/en/ntsa',
    eyebrowUk: 'Молодіжна наука', eyebrowEn: 'Early-Career Research',
    titleUk: 'Наукове товариство (НТСА)', titleEn: 'Scientific Society of Students & Researchers',
    leadUk: 'Об’єднання студентів, аспірантів та молодих вчених для організації конференцій, хакатонів та грантових шкіл.',
    leadEn: 'Uniting students and PhD researchers through symposia, hackathons, and European research workshops.',
    sections: [{ id: 'sci', titleUk: 'Наукові можливості', titleEn: 'Research Activities', bodyUk: 'Щорічні конференції, публікації та координація з науковими школами Політехніки.', bodyEn: 'Annual youth symposia, academic publishing, and startup mentorship.', items: [{ labelUk: 'Наука в Політехніці', labelEn: 'Research Overview', href: '/science' }, { labelUk: 'Календар подій', labelEn: 'Events Calendar', href: '/events' }] }]
  },
  'profkom-studentiv-i-aspirantiv': {
    canonicalUk: '/profkom-studentiv-i-aspirantiv', canonicalEn: '/en/student-union',
    eyebrowUk: 'Громадська організація', eyebrowEn: 'Student Union',
    titleUk: 'Профком студентів та аспірантів', titleEn: 'Student & Postgraduate Union',
    leadUk: 'Соціальний захист, пільгові проїзні, матеріальна допомога, студентське дозвілля та контроль умов проживання.',
    leadEn: 'Social welfare, financial aid, transit passes, and campus dormitory oversight for students and PhDs.',
    sections: [{ id: 'union', titleUk: 'Звернення та сервіси', titleEn: 'Member Support', bodyUk: 'Консультації щодо стипендіального та соціального забезпечення.', bodyEn: 'Guidance on grants, financial support, and campus accommodation.', items: [{ labelUk: 'Студенту', labelEn: 'Student Hub', href: '/students' }] }]
  },
  'asotsiatsiia-vypusknykiv': {
    canonicalUk: '/asotsiatsiia-vypusknykiv', canonicalEn: '/en/alumni',
    eyebrowUk: 'Спільнота випускників', eyebrowEn: 'Alumni Network',
    titleUk: 'Асоціація випускників', titleEn: 'LPNU Alumni Association',
    leadUk: 'Мережа випускників Львівської політехніки в Україні та світі, менторство студентів і розвиток ендавмент-ініціатив.',
    leadEn: 'Connecting Lviv Polytechnic graduates worldwide through mentorship, endowment grants, and global meetups.',
    sections: [{ id: 'alumni', titleUk: 'Співпраця з університетом', titleEn: 'Engagement', bodyUk: 'Долучайтеся до кар’єрних зустрічей, гостьових лекцій та технологічних проєктів.', bodyEn: 'Join mentoring programs, guest lectures, and SID City ventures.', items: [{ labelUk: 'Портал випускника', labelEn: 'Alumni Hub', href: '/alumni' }] }]
  }
};

export function resolveCommunityPage(slug: string, _locale: Locale): HubPageDef | undefined {
  const aliases: Record<string, string> = {
    'knyha-pamiati': 'memory', 'memory-book': 'memory', 'politekhniky-dlia-peremohy': 'memory', 'for-victory': 'memory',
    prosvita: 'tovarystvo-prosvita', 'staff-union': 'profspilka-pratsivnykiv', 'student-board': 'kolehiia-studentiv',
    'student-union': 'profkom-studentiv-i-aspirantiv', alumni: 'asotsiatsiia-vypusknykiv',
    'veteran-center': 'tsvr', 'inclusive-center': 'inkliuzyvnyi-osvitnii-tsentr', 'psychological-service': 'ps'
  };
  return COMMUNITY_DEFS[aliases[slug] ?? slug];
}
