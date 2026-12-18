export type NewsCategory = 'international' | 'university' | 'research' | 'students';

export interface FullNewsItem {
  slug: string;
  category: NewsCategory;
  badgeUk: string;
  badgeEn: string;
  dateUk: string;
  dateEn: string;
  readTimeUk: string;
  readTimeEn: string;
  titleUk: string;
  titleEn: string;
  summaryUk: string;
  summaryEn: string;
  paragraphsUk: string[];
  paragraphsEn: string[];
  quoteUk: string;
  quoteEn: string;
  image: string;
  altUk: string;
  altEn: string;
  sourceUrl: string;
}

export interface FullEventItem {
  id: string;
  day: string;
  monthUk: string;
  monthEn: string;
  time: string;
  locationUk: string;
  locationEn: string;
  categoryUk: string;
  categoryEn: string;
  titleUk: string;
  titleEn: string;
  summaryUk: string;
  summaryEn: string;
  href: string;
}

export const NEWS_ITEMS: FullNewsItem[] = [
  {
    slug: 'europarliament-recovery-vision',
    category: 'international',
    badgeUk: 'Міжнародна співпраця', badgeEn: 'International',
    dateUk: '18 грудня 2026', dateEn: '18 December 2026',
    readTimeUk: '4 хв читання', readTimeEn: '4 min read',
    titleUk: 'Наталія Шаховська в Європарламенті представила бачення відбудови України через знання та інновації',
    titleEn: 'Rector Nataliia Shakhovska Presents Ukraine’s Knowledge-Driven Recovery Vision at the European Parliament',
    summaryUk: 'Ректорка Львівської політехніки виступила в Брюсселі щодо ролі інженерних університетів у технологічному відновленні держави.',
    summaryEn: 'Addressing European partners in Brussels on the strategic role of Ukrainian engineering universities.',
    paragraphsUk: [
      'Під час виступу в Європейському парламенті делегація Національного університету «Львівська політехніка» представила комплексну модель участі українських технічних університетів у повоєнній трансформації економіки та критичної інфраструктури.',
      'Ключовий акцент зроблено на створенні міжнародних дослідницьких консорціумів у межах Horizon Europe, спільних лабораторій із європейськими університетами-партнерами, а також на підготовці інженерів для відбудови енергосистем, транспорту й міського простору.',
      'Окрему увагу приділено програмам академічної мобільності, подвійним дипломам та інтеграції університетського інноваційного парку SID City із європейськими технологічними кластерами.'
    ],
    paragraphsEn: [
      'Speaking at the European Parliament in Brussels, the Lviv Polytechnic delegation outlined how Ukrainian research universities serve as engines of technological resilience and infrastructure modernization.',
      'Discussions focused on expanding joint Horizon Europe consortia, cross-border engineering labs, dual-degree programs, and deeper collaboration between Lviv Polytechnic’s SID City Scientific Park and EU innovation hubs.',
      'European partners reaffirmed support for long-term student mobility grants and modern laboratory instrumentation across civil engineering, energy, and AI tracks.'
    ],
    quoteUk: 'Відбудова України не може бути лише відтворенням минулого — це технологічний стрибок, у центрі якого стоїть університетська наука й сильна інженерна школа.',
    quoteEn: 'Ukraine’s recovery cannot simply rebuild what existed—it requires a technological leap anchored by research universities and strong engineering schools.',
    image: '/images/news-europarliament.jpg',
    altUk: 'Делегація Львівської політехніки в Європейському парламенті', altEn: 'Lviv Polytechnic delegation at the European Parliament',
    sourceUrl: 'https://lpnu.ua/news/nataliia-shakhovska-v-yevroparlamenti-predstavyla-bachennia-vidbudovy-ukrainy-cherez-znannia'
  },
  {
    slug: 'veterans-recovery-center',
    category: 'university',
    badgeUk: 'Університет', badgeEn: 'University',
    dateUk: '18 грудня 2026', dateEn: '18 December 2026',
    readTimeUk: '3 хв читання', readTimeEn: '3 min read',
    titleUk: 'У Львівській політехніці планують створити Центр комплексного відновлення та реінтеграції ветеранів',
    titleEn: 'Lviv Polytechnic Plans Comprehensive Veteran Recovery and Reintegration Center',
    summaryUk: 'Університет розширює ветеранську інфраструктуру у співпраці з громадським сектором та міжнародними партнерами.',
    summaryEn: 'Expanding accessible campus support, psychological services, and retraining programs.',
    paragraphsUk: [
      'Проєкт майбутнього Центру комплексного відновлення та реінтеграції поєднує вже наявні практики Центру ветеранського розвитку, Інклюзивного освітнього центру та Психологічної служби Львівської політехніки.',
      'Серед ключових напрямів — безбар’єрне навчальне середовище, кар’єрне менторство, ваучерні й сертифікатні ІТ- та інженерні програми перекваліфікації, а також системна підтримка родин захисників.',
      'Кампусні простори проєктуються за стандартом ДСТУ EN 301 549 для забезпечення повної фізичної та цифрової доступності.'
    ],
    paragraphsEn: [
      'The new center unites Lviv Polytechnic’s Veteran Development Center, Inclusive Education Center, and Psychological Support Service under one coordinated campus ecosystem.',
      'Key programs include barrier-free learning spaces, IT and engineering career retraining tracks, family counseling, and individualized academic mentoring.',
      'Facilities and digital portals adhere strictly to WCAG 2.1 AA and EN 301 549 accessibility standards.'
    ],
    quoteUk: 'Університет стає простором гідної підтримки, де кожен ветеран отримує не лише нову професію, а й цілісну спільноту поруч.',
    quoteEn: 'The university provides not just retraining, but a dignified, accessible community built around lifelong support.',
    image: '/images/news-veterans-center.jpg',
    altUk: 'Представлення проєкту Центру комплексного відновлення у Львівській політехніці', altEn: 'Veteran recovery center presentation at Lviv Polytechnic',
    sourceUrl: 'https://lpnu.ua/news/u-lvivskii-politekhnitsi-planuiut-stvoryty-tsentr-kompleksnoho-vidnovlennia-ta-reintehratsii'
  },
  {
    slug: 'gfrn-board-election',
    category: 'research',
    badgeUk: 'Наука', badgeEn: 'Research',
    dateUk: '18 грудня 2026', dateEn: '18 December 2026',
    readTimeUk: '3 хв читання', readTimeEn: '3 min read',
    titleUk: 'Доцента Львівської політехніки Олександра Березка обрали до правління Глобальної федерації мереж відтворюваності',
    titleEn: 'Associate Professor Oleksandr Berezko Elected to the Inaugural GFRN Board',
    summaryUk: 'Представник університету увійшов до п’ятірки керівної ради GFRN разом із науковцями з Німеччини, Франції та Швейцарії.',
    summaryEn: 'Lviv Polytechnic joins researchers from Germany, France, Brazil, and Switzerland on the Global Federation of Reproducibility Networks board.',
    paragraphsUk: [
      'Обрання представника Львівської політехніки до першого складу керівної ради GFRN підкреслює внесок університету у просування стандартів відкритої науки (Open Science) та доброчесності досліджень у Європі.',
      'Спільно з колегами з LMU Munich, Inria Bordeaux, University of Bern та BrRN університет координуватиме міжнародні ініціативи щодо відкритих даних, відтворюваних експериментів та інтеграції українського електронного архіву ENA у глобальну наукову інфраструктуру.'
    ],
    paragraphsEn: [
      'Representation on the inaugural GFRN Board highlights Lviv Polytechnic’s growing leadership in European Open Science and reproducible research practices.',
      'Together with peers from LMU Munich, Inria Bordeaux, and the University of Bern, LPNU will help shape open-data standards and scholarly repository interoperability.'
    ],
    quoteUk: 'Відкрита і відтворювана наука — це спільна мова довіри, що напряму з’єднує українські лабораторії зі світовою дослідницькою спільнотою.',
    quoteEn: 'Open and reproducible science builds a shared language of trust linking Ukrainian labs directly with the global research community.',
    image: '/images/news-global-science.jpg',
    altUk: 'Перший склад правління Глобальної федерації мереж відтворюваності GFRN', altEn: 'Inaugural board members of GFRN',
    sourceUrl: 'https://lpnu.ua/news/dotsenta-lvivskoi-politekhniky-oleksandra-berezka-obraly-do-pravlinnia-hlobalnoi-federatsii'
  },
  {
    slug: 'rector-report-2025',
    category: 'university',
    badgeUk: 'Університет', badgeEn: 'University',
    dateUk: '12 грудня 2026', dateEn: '12 December 2026',
    readTimeUk: '5 хв читання', readTimeEn: '5 min read',
    titleUk: 'Основні досягнення Львівської політехніки та пріоритети Стратегії 2030',
    titleEn: 'Annual University Achievements & Strategy 2030 Priorities',
    summaryUk: 'Зростання міжнародних грантів, утримання позицій у THE WUR та модернізація кампусної енергонезалежності.',
    summaryEn: 'Expansion of Horizon Europe grants, strong THE WUR standings, and campus energy resilience upgrades.',
    paragraphsUk: [
      'Конференція трудового колективу підсумувала результати трансформації освітнього процесу, вступної кампанії та наукометричних показників університету.',
      'За звітний рік понад 32 650 здобувачів освіти навчалися за оновленими освітніми програмами у 17 інститутах, а частка міжнародних наукових проєктів та дуальних партнерств із бізнесом зросла на чверть.'
    ],
    paragraphsEn: [
      'The Annual University Workforce Conference reviewed milestones in curriculum modernization, admissions outcomes, and research impact across all 17 institutes.',
      'Over 32,650 students pursued accredited tracks backed by growing industry dual-education agreements and autonomous campus power infrastructure.'
    ],
    quoteUk: 'Поєднання академічної свободи, якості інженерної підготовки та міжнародної співпраці формує стійкість Політехніки.',
    quoteEn: 'Academic quality, applied engineering, and international alliances define Lviv Polytechnic’s long-term resilience.',
    image: '/images/lpnu-assembly-hall.jpg',
    altUk: 'Актова зала Головного корпусу Львівської політехніки', altEn: 'Assembly Hall of Lviv Polytechnic',
    sourceUrl: 'https://lpnu.ua/news/zvit-rektora-pro-osnovni-dosiahnennia-lvivskoi-politekhniky-u-2025-rotsi-na-konferentsii'
  },
  {
    slug: 'student-energy-resilience-projects',
    category: 'students',
    badgeUk: 'Студентство', badgeEn: 'Students',
    dateUk: '10 грудня 2026', dateEn: '10 December 2026',
    readTimeUk: '3 хв читання', readTimeEn: '3 min read',
    titleUk: 'Від атомної енергетики до ментальної стійкості: студенти Політехніки перемогли в конкурсі проєктів',
    titleEn: 'From Nuclear Energy to Mental Resilience: LPNU Students Win Regional Project Contest',
    summaryUk: 'Міждисциплінарні студентські команди ІЕСК та ІППО представили прикладні рішення для енергетики й психологічної підтримки молоді.',
    summaryEn: 'Interdisciplinary student teams from Power Engineering and Psychology earned top honors for applied civic solutions.',
    paragraphsUk: [
      'Студенти Львівської політехніки здобули першість у двох номінаціях регіонального конкурсу молодіжних проєктів завдяки поєднанню інженерного розрахунку та соціального впливу.',
      'Команди отримають менторську підтримку в Tech Startup School для підготовки прототипів до впровадження.'
    ],
    paragraphsEn: [
      'Lviv Polytechnic student teams earned top honors across engineering and civic resilience tracks, combining technical rigor with real-world community impact.',
      'Winning projects now advance to prototyping inside the university’s Tech Startup School accelerator.'
    ],
    quoteUk: 'Студентські ідеї сьогодні швидко перетворюються на реальні технологічні рішення для громад.',
    quoteEn: 'Student ideas quickly translate into tangible engineering and community prototypes.',
    image: '/images/lpnu-library.jpg',
    altUk: 'Науково-технічна бібліотека Львівської політехніки', altEn: 'Lviv Polytechnic Scientific Library',
    sourceUrl: 'https://lpnu.ua/news/vid-atomnoi-enerhetyky-do-mentalnoi-stiikosti-pidlitkiv-studenty-lvivskoi-politekhniky'
  },
  {
    slug: 'winter-admissions-2027',
    category: 'students',
    badgeUk: 'Студентство', badgeEn: 'Admissions',
    dateUk: '08 грудня 2026', dateEn: '08 December 2026',
    readTimeUk: '4 хв читання', readTimeEn: '4 min read',
    titleUk: '«Зимовий вступ» та підготовчі програми для абітурієнтів 2027 року',
    titleEn: 'Winter Admissions & 2027 Prospective Student Preparation Tracks',
    summaryUk: 'Стартувала реєстрація на інтенсивні курси підготовки до НМТ, дні відкритих дверей та пробне тестування Nulp Open 2027.',
    summaryEn: 'Registration is open for intensive exam preparation, faculty open days, and the Nulp Open 2027 academic contest.',
    paragraphsUk: [
      'Приймальна комісія Львівської політехніки відкрила цикл зимових зустрічей, індивідуальних консультацій щодо вагових коефіцієнтів НМТ та екскурсій лабораторіями 17 інститутів.',
      'Усі правила вступу та інтерактивний калькулятор конкурсного балу доступні безпосередньо на порталі в розділі «Вступнику».'
    ],
    paragraphsEn: [
      'The LPNU Admissions Office launched winter campus tours, exam weight consultations, and open lab showcases across all 17 academic institutes.',
      'Prospective applicants can calculate competitive scores online using the interactive NMT calculator.'
    ],
    quoteUk: 'Усвідомлений вибір інженерної спеціальності починається зі знайомства з кафедрою та живими проєктами.',
    quoteEn: 'An informed engineering choice starts with meeting faculty mentors and experiencing real campus labs.',
    image: '/images/lpnu-side-facade.jpg',
    altUk: 'Фасад головного кампусу Львівської політехніки', altEn: 'Side facade of Lviv Polytechnic campus',
    sourceUrl: 'https://lpnu.ua/'
  }
];

export const EVENTS_LIST: FullEventItem[] = [
  {
    id: 'vchena-rada', day: '22', monthUk: 'грудня', monthEn: 'Dec', time: '15:00 – 17:00',
    locationUk: 'Головний корпус, Актова зала', locationEn: 'Main Building, Assembly Hall',
    categoryUk: 'Вчена рада', categoryEn: 'Senate',
    titleUk: 'Засідання Вченої ради Національного університету «Львівська політехніка»',
    titleEn: 'Session of the Academic Council of Lviv Polytechnic National University',
    summaryUk: 'Затвердження нових освітніх програм та наукових звітів за 2026 рік.',
    summaryEn: 'Approval of degree curriculum updates and 2026 research reports.',
    href: 'https://lpnu.ua/events/zasidannia-vchenoi-rady-natsionalnoho-universytetu-lvivska-politekhnika'
  },
  {
    id: 'diplomatic-day', day: '22', monthUk: 'грудня', monthEn: 'Dec', time: '13:00 – 14:30',
    locationUk: 'ІГСН, Головний корпус', locationEn: 'IHSS, Main Building',
    categoryUk: 'Дипломатія', categoryEn: 'Diplomacy',
    titleUk: 'День дипломатичної служби України разом з кафедрою міжнародних відносин',
    titleEn: 'Day of Ukrainian Diplomatic Service Open Roundtable',
    summaryUk: 'Дискусія про євроінтеграційний курс та освітню дипломатію.',
    summaryEn: 'Open forum on EU accession negotiations and educational diplomacy.',
    href: 'https://lpnu.ua/events/den-dyplomatychnoi-sluzhby-ukrainy-razom-z-kafedroiu-mi'
  },
  {
    id: 'nulp-open-2027', day: '15', monthUk: 'січня', monthEn: 'Jan', time: '09:00 – 15:00',
    locationUk: 'Онлайн та кампусні корпуси', locationEn: 'Online & Campus Halls',
    categoryUk: 'Вступникам', categoryEn: 'Admissions',
    titleUk: 'Старт олімпіади та відкритих конкурсів Nulp Open 2027 для учнів і студентів коледжів',
    titleEn: 'Nulp Open 2027 Academic Competition for High School & College Students',
    summaryUk: 'Інтелектуальні змагання з математики, інформатики, фізики та архітектури.',
    summaryEn: 'Academic olympiads in mathematics, informatics, physics, and design.',
    href: 'https://lpnu.ua/events/zaproshuiemo-studentiv-shkoliariv-ta-uchniv-koledzhiv-pryiniaty-uchast-v-nulp-open-2027'
  },
  {
    id: 'visual-a11y-math', day: '20', monthUk: 'січня', monthEn: 'Jan', time: '11:40 – 13:00',
    locationUk: 'Науково-технічна бібліотека', locationEn: 'Scientific Library',
    categoryUk: 'Безбар’єрність', categoryEn: 'Inclusion',
    titleUk: 'Лекторій «Бачити розумом: незрячі математики в історії науки та сучасні засоби доступності»',
    titleEn: 'Open Seminar: Visual Accessibility in Mathematics and Assistive Tech',
    summaryUk: 'Презентація сучасних асистивних технологій в інклюзивній інженерній освіті.',
    summaryEn: 'Showcasing assistive tools for inclusive STEM university education.',
    href: 'https://lpnu.ua/events/bachyty-rozumom-nezriachi-matematyky-v-istorii-nauky-ta-suchasni-zasoby-dostupnosti'
  },
  {
    id: 'global-game-jam', day: '25', monthUk: 'січня', monthEn: 'Jan', time: '08:00 – 15:00',
    locationUk: 'Tech Startup School · V корпус', locationEn: 'Tech Startup School · Bldg V',
    categoryUk: 'ІТ та ігри', categoryEn: 'IT & Games',
    titleUk: 'Global Game Jam 2027 на базі кампусу Львівської політехніки',
    titleEn: 'Global Game Jam 2027 at Lviv Polytechnic Campus',
    summaryUk: '48-годинний хакатон із розробки ігор, графіки та інтерактивних симуляцій.',
    summaryEn: '48-hour hackathon on game engineering, graphics, and simulations.',
    href: 'https://lpnu.ua/events/global-game-jam-2027-povertaietsia-i-my-zaproshuiemo-tebe'
  },
  {
    id: 'ict-open-day', day: '06', monthUk: 'лютого', monthEn: 'Feb', time: '10:00 – 14:00',
    locationUk: 'I та V навчальні корпуси', locationEn: 'Buildings I & V',
    categoryUk: 'Вступникам', categoryEn: 'Open Day',
    titleUk: 'День відкритих дверей ІТ-інститутів: ІКНІ, ІКТА та ІКТЕ',
    titleEn: 'Computing & Engineering Institutes Open Day (ICSIT, ICTA, ICTE)',
    summaryUk: 'Знайомство з лабораторіями ШІ, кібербезпеки, робототехніки та правилами вступу.',
    summaryEn: 'Tour AI, cybersecurity, and robotics labs and meet faculty mentors.',
    href: '/institutes/ikni'
  }
];

export function getNewsArticle(slug: string): FullNewsItem | undefined {
  return NEWS_ITEMS.find((n) => n.slug === slug);
}
