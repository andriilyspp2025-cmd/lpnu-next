export type DegreeLevel = 'bachelor' | 'master' | 'phd';
export type StudyForm = 'full-time' | 'part-time';

export interface EducationalProgram {
  id: string;
  code: string;
  titleUk: string;
  titleEn: string;
  instituteSlug: string;
  degree: DegreeLevel;
  forms: StudyForm[];
  durationUk: string;
  durationEn: string;
  tuitionUahPerYear: number;
  tuitionPartTimeUahPerYear?: number;
  licensedQuota: number;
  summaryUk: string;
  summaryEn: string;
  nmtWeights: [number, number, number, number];
}

export const PROGRAMS: EducationalProgram[] = [
  {
    id: 'se-bsc', code: 'F2 / 121', titleUk: 'Інженерія програмного забезпечення', titleEn: 'Software Engineering',
    instituteSlug: '/ikni', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 90000, tuitionPartTimeUahPerYear: 48000, licensedQuota: 420,
    summaryUk: 'Архітектура ПЗ, хмарні сервіси, командна розробка та автоматизоване тестування.',
    summaryEn: 'Software architecture, cloud systems, Agile engineering, and automated QA.',
    nmtWeights: [0.3, 0.5, 0.2, 0.25]
  },
  {
    id: 'cs-ai-bsc', code: 'F3 / 122', titleUk: 'Комп’ютерні науки та штучний інтелект', titleEn: 'Computer Science and Artificial Intelligence',
    instituteSlug: '/ikni', degree: 'bachelor', forms: ['full-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 100000, licensedQuota: 380,
    summaryUk: 'Машинне навчання, нейронні мережі, алгоритми та обробка великих даних.',
    summaryEn: 'Machine learning, neural architectures, algorithms, and big data analytics.',
    nmtWeights: [0.3, 0.5, 0.2, 0.3]
  },
  {
    id: 'ds-msc', code: 'F3 / 122', titleUk: 'Системи штучного інтелекту та Data Science', titleEn: 'Artificial Intelligence Systems & Data Science',
    instituteSlug: '/ikni', degree: 'master', forms: ['full-time'],
    durationUk: '1 рік 4 міс.', durationEn: '1 yr 4 mos',
    tuitionUahPerYear: 102000, licensedQuota: 140,
    summaryUk: 'Дослідницькі моделі комп’ютерного зору, NLP та інженерія MLOps-пайплайнів.',
    summaryEn: 'Research in computer vision, natural language processing, and MLOps.',
    nmtWeights: [0.3, 0.5, 0.2, 0.3]
  },
  {
    id: 'ist-bsc', code: 'F6 / 126', titleUk: 'Інформаційні системи і технології', titleEn: 'Information Systems and Technologies',
    instituteSlug: '/ikni', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 85000, tuitionPartTimeUahPerYear: 46000, licensedQuota: 260,
    summaryUk: 'Розподілені інформаційні системи, інтерактивні платформи та корпоративні мережі.',
    summaryEn: 'Distributed information systems, interactive platforms, and enterprise networks.',
    nmtWeights: [0.3, 0.5, 0.2, 0.3]
  },
  {
    id: 'ce-bsc', code: 'F7 / 123', titleUk: 'Комп’ютерна інженерія', titleEn: 'Computer Engineering',
    instituteSlug: '/ikta', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 86000, tuitionPartTimeUahPerYear: 45000, licensedQuota: 290,
    summaryUk: 'Архітектура обчислювальних систем, мікроконтролери, мережеве та ПЛІС-проєктування.',
    summaryEn: 'Computer architecture, microcontrollers, networking, and FPGA systems.',
    nmtWeights: [0.3, 0.5, 0.2, 0.3]
  },
  {
    id: 'cyber-bsc', code: 'F5 / 125', titleUk: 'Кібербезпека та захист інформації', titleEn: 'Cybersecurity and Information Protection',
    instituteSlug: '/ikta', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 88900, tuitionPartTimeUahPerYear: 47000, licensedQuota: 310,
    summaryUk: 'Криптографія, безпека мереж, аудит уразливостей та реагування на інциденти.',
    summaryEn: 'Cryptography, network defense, penetration testing, and incident response.',
    nmtWeights: [0.3, 0.5, 0.2, 0.3]
  },
  {
    id: 'robotics-bsc', code: 'G7 / 174', titleUk: 'Автоматизація, комп’ютерно-інтегровані технології та робототехніка', titleEn: 'Automation, Computer-Integrated Tech & Robotics',
    instituteSlug: '/ikta', degree: 'bachelor', forms: ['full-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 49500, licensedQuota: 180,
    summaryUk: 'Промислові контролери, вбудовані системи, сенсорика та мехатроніка.',
    summaryEn: 'Industrial PLCs, embedded electronics, sensors, and mechatronic control.',
    nmtWeights: [0.3, 0.5, 0.2, 0.4]
  },
  {
    id: 'ce-phd', code: 'F7 / 123', titleUk: 'Комп’ютерна інженерія та кіберфізичні системи', titleEn: 'Computer Engineering & Cyber-Physical Systems',
    instituteSlug: '/ikta', degree: 'phd', forms: ['full-time'],
    durationUk: '4 роки', durationEn: '4 yrs',
    tuitionUahPerYear: 52000, licensedQuota: 35,
    summaryUk: 'Аспірантура з апаратного захисту, ПЛІС/FPGA-прискорювачів та автономних платформ.',
    summaryEn: 'Doctoral research in hardware security, FPGA accelerators, and autonomous systems.',
    nmtWeights: [0.3, 0.5, 0.2, 0.3]
  },
  {
    id: 'telecom-bsc', code: 'G5 / 172', titleUk: 'Електронні комунікації та радіотехніка', titleEn: 'Electronic Communications and Radio Engineering',
    instituteSlug: '/ikte', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 46000, tuitionPartTimeUahPerYear: 29000, licensedQuota: 200,
    summaryUk: 'Мережі 5G/6G, оптичні магістралі, мікрохвильові системи та супутниковий зв’язок.',
    summaryEn: '5G/6G wireless networks, fiber optics, RF engineering, and satellite links.',
    nmtWeights: [0.3, 0.5, 0.2, 0.4]
  },
  {
    id: 'microelectronics-msc', code: 'G5 / 176', titleUk: 'Мікро- та наносистемна техніка', titleEn: 'Micro- and Nanosystem Engineering',
    instituteSlug: '/ikte', degree: 'master', forms: ['full-time'],
    durationUk: '1 рік 4 міс.', durationEn: '1 yr 4 mos',
    tuitionUahPerYear: 48000, licensedQuota: 65,
    summaryUk: 'Проєктування інтегральних схем, фотоніка та твердотільні сенсори.',
    summaryEn: 'Integrated circuit design, photonics, and solid-state sensor physics.',
    nmtWeights: [0.3, 0.5, 0.2, 0.4]
  },
  {
    id: 'appmath-bsc', code: 'E4 / 113', titleUk: 'Прикладна математика та математичне моделювання', titleEn: 'Applied Mathematics and Mathematical Modeling',
    instituteSlug: '/imfn', degree: 'bachelor', forms: ['full-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 52000, licensedQuota: 150,
    summaryUk: 'Стохастичний аналіз, актуарна математика, чисельні методи та фінансове моделювання.',
    summaryEn: 'Stochastic analysis, computational methods, and quantitative financial modeling.',
    nmtWeights: [0.3, 0.5, 0.2, 0.25]
  },
  {
    id: 'physics-phd', code: 'E5 / 105', titleUk: 'Прикладна фізика та наноматеріали', titleEn: 'Applied Physics and Nanomaterials',
    instituteSlug: '/imfn', degree: 'phd', forms: ['full-time'],
    durationUk: '4 роки', durationEn: '4 yrs',
    tuitionUahPerYear: 48000, licensedQuota: 25,
    summaryUk: 'Фізика твердого тіла, лазерні технології та синтез функціональних кристалів.',
    summaryEn: 'Condensed matter physics, laser photonics, and functional crystal research.',
    nmtWeights: [0.3, 0.5, 0.2, 0.4]
  },
  {
    id: 'arch-bsc', code: 'G17 / 191', titleUk: 'Архітектура та містобудування', titleEn: 'Architecture and Urban Planning',
    instituteSlug: '/iard', degree: 'bachelor', forms: ['full-time'],
    durationUk: '4 роки', durationEn: '4 yrs',
    tuitionUahPerYear: 65000, licensedQuota: 240,
    summaryUk: 'Архітектурне проєктування, реставрація спадщини, параметризм і міська мобільність.',
    summaryEn: 'Architectural design studio, heritage conservation, urbanism, and BIM.',
    nmtWeights: [0.25, 0.35, 0.2, 0.2]
  },
  {
    id: 'design-bsc', code: 'B2 / 022', titleUk: 'Дизайн середовища та графічні комунікації', titleEn: 'Spatial Design and Visual Communications',
    instituteSlug: '/iard', degree: 'bachelor', forms: ['full-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 62000, licensedQuota: 170,
    summaryUk: 'Інтер’єр, предметний дизайн, урбаністичні простори та айдентика.',
    summaryEn: 'Interior architecture, product design, public space, and visual systems.',
    nmtWeights: [0.35, 0.2, 0.25, 0.2]
  },
  {
    id: 'civil-bsc', code: 'G19 / 192', titleUk: 'Будівництво та цивільна інженерія', titleEn: 'Civil and Structural Engineering',
    instituteSlug: '/ibib', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 45000, tuitionPartTimeUahPerYear: 29000, licensedQuota: 260,
    summaryUk: 'Мости, транспортні споруди, BIM-конструкції та відбудова інфраструктури.',
    summaryEn: 'Bridges, structural resilience, BIM engineering, and post-war reconstruction.',
    nmtWeights: [0.3, 0.5, 0.2, 0.4]
  },
  {
    id: 'geodesy-bsc', code: 'G18 / 193', titleUk: 'Геодезія та землеустрій (ГІС і супутниковий моніторинг)', titleEn: 'Geodesy, Land Management & GIS',
    instituteSlug: '/igdg', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 42000, tuitionPartTimeUahPerYear: 28000, licensedQuota: 190,
    summaryUk: 'Супутникова навігація GNSS, БПЛА-картографування, кадастр та просторовий аналіз.',
    summaryEn: 'GNSS surveying, UAV photogrammetry, cadastre, and geospatial analytics.',
    nmtWeights: [0.3, 0.45, 0.2, 0.35]
  },
  {
    id: 'power-bsc', code: 'G3 / 141', titleUk: 'Електроенергетика, електротехніка та розумні мережі', titleEn: 'Electrical Power Engineering and Smart Grids',
    instituteSlug: '/iesk', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 41000, tuitionPartTimeUahPerYear: 27000, licensedQuota: 230,
    summaryUk: 'Розподілена генерація, відновлювані джерела, релейний захист і Smart Grid.',
    summaryEn: 'Distributed generation, renewables, grid protection, and Smart Grid automation.',
    nmtWeights: [0.3, 0.5, 0.2, 0.4]
  },
  {
    id: 'mech-bsc', code: 'G9 / 131', titleUk: 'Прикладна механіка та адитивне виробництво', titleEn: 'Applied Mechanics and Additive Manufacturing',
    instituteSlug: '/imit', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 39000, tuitionPartTimeUahPerYear: 26000, licensedQuota: 220,
    summaryUk: 'САПР/CAE-моделювання, верстатобудування, 3D-друк металів та транспорт.',
    summaryEn: 'CAD/CAE simulation, precision machining, additive tech, and transport systems.',
    nmtWeights: [0.3, 0.5, 0.2, 0.4]
  },
  {
    id: 'chem-bsc', code: 'G1 / 161', titleUk: 'Хімічні технології та фармацевтична інженерія', titleEn: 'Chemical Technologies and Pharmaceutical Engineering',
    instituteSlug: '/ikhkht', degree: 'bachelor', forms: ['full-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 44000, licensedQuota: 175,
    summaryUk: 'Біотехнології, полімерні композити, фармацевтика та екологічна безпека.',
    summaryEn: 'Biotechnology, polymer composites, pharma synthesis, and green chemistry.',
    nmtWeights: [0.3, 0.4, 0.2, 0.5]
  },
  {
    id: 'media-bsc', code: 'G15 / 186', titleUk: 'Видавництво, поліграфія та цифрові медіа', titleEn: 'Publishing, Printing Art & Digital Media Tech',
    instituteSlug: '/ipmt', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 46000, tuitionPartTimeUahPerYear: 29000, licensedQuota: 160,
    summaryUk: 'Книжковий дизайн, 3D-візуалізація, поліграфічні матеріали та паковання.',
    summaryEn: 'Editorial design, digital media production, packaging, and print engineering.',
    nmtWeights: [0.35, 0.35, 0.2, 0.3]
  },
  {
    id: 'econ-bsc', code: 'C1 / 051', titleUk: 'Економіка та цифрова бізнес-аналітика', titleEn: 'Economics and Digital Business Analytics',
    instituteSlug: '/inem', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 69000, tuitionPartTimeUahPerYear: 41000, licensedQuota: 280,
    summaryUk: 'Міжнародна торгівля, фінтех, фінансовий аналіз і корпоративна стратегія.',
    summaryEn: 'International trade, FinTech, corporate finance, and econometrics.',
    nmtWeights: [0.35, 0.4, 0.25, 0.3]
  },
  {
    id: 'mgmt-msc', code: 'D3 / 073', titleUk: 'Управління інноваційними проєктами та логістика', titleEn: 'Innovation Project Management & Logistics',
    instituteSlug: '/inem', degree: 'master', forms: ['full-time', 'part-time'],
    durationUk: '1 рік 4 міс.', durationEn: '1 yr 4 mos',
    tuitionUahPerYear: 74000, tuitionPartTimeUahPerYear: 44000, licensedQuota: 160,
    summaryUk: 'Ланцюги постачання, управління продуктом, операційна ефективність.',
    summaryEn: 'Global supply chains, product leadership, and operational strategy.',
    nmtWeights: [0.35, 0.4, 0.25, 0.3]
  },
  {
    id: 'pubgov-bsc', code: 'D4 / 281', titleUk: 'Публічне управління та адміністрування', titleEn: 'Public Management and Administration',
    instituteSlug: '/ivbi', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 71000, tuitionPartTimeUahPerYear: 42000, licensedQuota: 130,
    summaryUk: 'Європейське врядування, цифрові муніципальні сервіси та відновлення громад.',
    summaryEn: 'European governance, e-government systems, and municipal recovery.',
    nmtWeights: [0.35, 0.35, 0.25, 0.3]
  },
  {
    id: 'ir-bsc', code: 'C3 / 291', titleUk: 'Міжнародні відносини та прикладна лінгвістика', titleEn: 'International Relations and Applied Linguistics',
    instituteSlug: '/igsn', degree: 'bachelor', forms: ['full-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 75000, licensedQuota: 190,
    summaryUk: 'Дипломатія ЄС, міжнародна безпека, переклад та кроскультурна комунікація.',
    summaryEn: 'EU diplomacy, global security, translation, and cross-cultural policy.',
    nmtWeights: [0.35, 0.25, 0.3, 0.4]
  },
  {
    id: 'law-bsc', code: 'D8 / 081', titleUk: 'Право та цифрова юриспруденція', titleEn: 'Law and Digital Regulation',
    instituteSlug: '/ippo', degree: 'bachelor', forms: ['full-time', 'part-time'],
    durationUk: '3 роки 10 міс.', durationEn: '3 yrs 10 mos',
    tuitionUahPerYear: 75000, tuitionPartTimeUahPerYear: 45000, licensedQuota: 260,
    summaryUk: 'Право інтелектуальної власності, IT-право, європейські правові стандарти.',
    summaryEn: 'Intellectual property, IT law, European compliance, and civic justice.',
    nmtWeights: [0.35, 0.3, 0.3, 0.35]
  },
  {
    id: 'exec-msc', code: 'D3 / 073', titleUk: 'Адміністративний менеджмент і професійний розвиток', titleEn: 'Executive Management & Continuing Education',
    instituteSlug: '/ipro', degree: 'master', forms: ['part-time'],
    durationUk: '1 рік 4 міс.', durationEn: '1 yr 4 mos',
    tuitionUahPerYear: 54000, tuitionPartTimeUahPerYear: 43000, licensedQuota: 95,
    summaryUk: 'Програми перекваліфікації, сертифікатні треки для ветеранів і фахівців.',
    summaryEn: 'Executive retraining, veteran career transition, and industry certificates.',
    nmtWeights: [0.35, 0.35, 0.25, 0.3]
  },
  {
    id: 'diaspora-msc', code: 'A1 / 011', titleUk: 'Україністика та міжнародна освітня дипломатія', titleEn: 'Ukrainian Studies & Educational Diplomacy',
    instituteSlug: '/miok', degree: 'master', forms: ['full-time', 'part-time'],
    durationUk: '1 рік 4 міс.', durationEn: '1 yr 4 mos',
    tuitionUahPerYear: 56000, tuitionPartTimeUahPerYear: 38000, licensedQuota: 45,
    summaryUk: 'Дослідження світового українства, мовні сертифікаційні ініціативи та партнерства.',
    summaryEn: 'Global Ukrainian diaspora research, language policy, and cultural ties.',
    nmtWeights: [0.4, 0.25, 0.3, 0.35]
  }
];
