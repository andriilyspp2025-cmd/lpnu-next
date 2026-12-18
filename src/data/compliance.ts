export interface ComplianceLink {
  labelUk: string;
  labelEn: string;
  metaUk?: string;
  metaEn?: string;
  href: string;
  external?: boolean;
}

export interface ComplianceSection {
  id: string;
  titleUk: string;
  titleEn: string;
  bodyUk: string;
  bodyEn: string;
  bulletsUk?: string[];
  bulletsEn?: string[];
  links?: ComplianceLink[];
}

export interface CompliancePageDef {
  slug: string;
  variant: 'stone' | 'navy';
  canonicalUk: string;
  canonicalEn: string;
  eyebrowUk: string;
  eyebrowEn: string;
  titleUk: string;
  titleEn: string;
  accentUk?: string;
  accentEn?: string;
  leadUk: string;
  leadEn: string;
  facts: { value: string; labelUk: string; labelEn: string }[];
  action?: { labelUk: string; labelEn: string; href: string; external?: boolean };
  sections: ComplianceSection[];
}

const COMPLIANCE_PAGES: Record<string, CompliancePageDef> = {
  accessibility: {
    slug: 'accessibility',
    variant: 'stone',
    canonicalUk: '/accessibility',
    canonicalEn: '/en/accessibility',
    eyebrowUk: 'Цифрова безбар’єрність · ДСТУ EN 301 549',
    eyebrowEn: 'Digital Accessibility · WCAG 2.1 AA',
    titleUk: 'Заява про доступність',
    titleEn: 'Accessibility Statement',
    leadUk: 'Національний університет «Львівська політехніка» забезпечує рівний доступ до цифрової інформації та освітніх сервісів відповідно до ДСТУ EN 301 549:2022, WCAG 2.1 рівня AA та Директиви ЄС 2016/2102.',
    leadEn: 'Lviv Polytechnic National University is committed to ensuring digital accessibility across all portals in accordance with EN 301 549:2022, W3C WCAG 2.1 Level AA, and EU Directive 2016/2102.',
    facts: [
      { value: 'WCAG 2.1 AA', labelUk: 'Цільовий рівень відповідності', labelEn: 'Target conformance level' },
      { value: 'EN 301 549', labelUk: 'Державний і європейський стандарт', labelEn: 'National & EU standard' },
      { value: '100–200%', labelUk: 'Масштабування тексту без втрати верстки', labelEn: 'Reflow-safe text scaling' },
      { value: '18.12.2026', labelUk: 'Дата останньої самооцінки', labelEn: 'Last self-assessment date' }
    ],
    sections: [
      {
        id: 'status',
        titleUk: 'Статус відповідності стандартам',
        titleEn: 'Conformance Status',
        bodyUk: 'Статус: Часткова відповідність (із подальшим тестуванням скрінрідерами та аудитом архівних піддоменів). Усі основні публічні сторінки нового порталу відповідають вимогам ДСТУ EN 301 549:2022 та критеріям WCAG 2.1 AA. Оцінку проведено методом внутрішньої самооцінки (автоматизований аудит коду, перевірка контрастності та ручне тестування клавіатурної навігації).',
        bodyEn: 'Status: Partially conformant (pending full screen-reader verification and audit of legacy subdomains). Core public templates align with WCAG 2.1 AA and EN 301 549:2022. Assessment was conducted via internal self-assessment (automated code audit, contrast verification, and manual keyboard navigation testing).',
        bulletsUk: [
          'Семантична розмітка HTML5, коректний атрибут lang ("uk" / "en") та послідовна ієрархія заголовків h1 → h2 → h3.',
          'Повна клавіатурна навігація (Tab, Shift+Tab, Enter, Escape), skip-link першим інтерактивним елементом і видимий :focus-visible контур.',
          'Керований focus-trap у командній палітрі пошуку (Ctrl+K) та повернення фокусу на кнопку виклику після закриття.',
          'Контрастність тексту не нижче 4.5:1 (та ≥ 3:1 для великих заголовків) у базовій темі та посилений режим контрастності.'
        ],
        bulletsEn: [
          'Semantic HTML5 landmarks, accurate lang attribute ("uk" / "en"), and strict h1 → h2 → h3 heading hierarchy.',
          'Full keyboard operability (Tab, Shift+Tab, Enter, Escape), skip-to-content link, and high-visibility :focus-visible indicators.',
          'Active focus-trap inside the Command Palette (Ctrl+K) and automatic focus restoration upon closing panels.',
          'Text contrast >= 4.5:1 (and >= 3:1 for large display headings) across standard and High Contrast themes.'
        ]
      },
      {
        id: 'tools',
        titleUk: 'Вбудовані інструменти доступності',
        titleEn: 'Built-in Assistive Controls',
        bodyUk: 'Кнопка доступності у шапці сайту відкриває панель персоналізації інтерфейсу, налаштування якої зберігаються виключно локально в браузері користувача без передавання на сторонні сервери.',
        bodyEn: 'The header accessibility menu lets visitors customize visual presentation locally in their browser without external tracking.',
        bulletsUk: [
          'Масштабування шрифту 100%, 150% (A+) та 200% (A++) без наїзду елементів навігації або горизонтального скролу.',
          'Режим «Високий контраст», перемикач «Зменшення руху» (синхронізований із prefers-reduced-motion), збільшені міжрядкові інтервали та спрощене подання.',
          'Лінійка читання для фокусування на рядку та палітри, адаптовані до порушень кольоросприйняття (дейтанопія, протанопія, тританопія).'
        ],
        bulletsEn: [
          'Text scaling presets (100%, 150%, 200%) engineered to prevent header collisions and horizontal overflow.',
          'High Contrast mode, Reduce Motion toggle synced with prefers-reduced-motion, wide line spacing, and simplified layout mode.',
          'Interactive reading ruler and color-vision-deficiency friendly palettes (Deuteranopia, Protanopia, Tritanopia).'
        ]
      },
      {
        id: 'feedback',
        titleUk: 'Зворотний зв’язок і усунення бар’єрів',
        titleEn: 'Feedback & Enforcement Contacts',
        bodyUk: 'Якщо ви виявили недоступний документ, помилку розмітки або бар’єр під час роботи зі скрінрідером чи клавіатурою, зверніться до відповідального підрозділу університету або скористайтеся офіційним механізмом звернення громадян.',
        bodyEn: 'If you encounter an accessibility barrier, missing alternative text, or incompatible PDF document, please contact the Web Services Department or University Chancellery.',
        links: [
          { labelUk: 'Канцелярія університету (coffice@lpnu.ua)', labelEn: 'University Chancellery (coffice@lpnu.ua)', href: 'mailto:coffice@lpnu.ua' },
          { labelUk: 'Відділ підтримки та розвитку веб-сервісів НУ «ЛП»', labelEn: 'Web Services Support Department (lpnu.ua)', href: 'https://lpnu.ua/viddil-prvs', external: true },
          { labelUk: 'Інклюзивний освітній центр (+38 032 258-25-37)', labelEn: 'Inclusive Education Center (+38 032 258-25-37)', href: 'https://lpnu.ua/inkliuzyvnyi-osvitnii-tsentr', external: true },
          { labelUk: 'Порядок розгляду звернень громадян і студентів', labelEn: 'Citizen & Student Appeals Procedure', href: 'https://lpnu.ua/poriadok-rozhliadu-zvernen-studentiv', external: true }
        ]
      }
    ]
  },

  transparency: {
    slug: 'transparency',
    variant: 'navy',
    canonicalUk: '/transparency',
    canonicalEn: '/en/transparency',
    eyebrowUk: 'ст. 30 Закону України «Про освіту»',
    eyebrowEn: 'Art. 30 Law of Ukraine on Education',
    titleUk: 'Публічна інформація',
    titleEn: 'Public Information',
    accentUk: 'та прозорість',
    accentEn: 'and Transparency',
    leadUk: 'Відкритий перелік установчих документів, ліцензій, акредитацій, фінансової звітності, публічних закупівель, антикорупційної програми та умов безбар’єрного навчання у Національному університеті «Львівська політехніка».',
    leadEn: 'Mandatory public disclosures of Lviv Polytechnic National University including charter documents, accreditation certificates, budgets, procurement, governance, and inclusive access.',
    facts: [
      { value: 'ст. 30', labelUk: 'Закону України «Про освіту»', labelEn: 'Ukrainian Law on Education' },
      { value: 'ISO 9001', labelUk: 'Система управління якістю 9001:2015', labelEn: 'Quality system 9001:2015' },
      { value: '11', labelUk: 'Тематичних блоків прозорості', labelEn: 'Statutory disclosure groups' },
      { value: 'lpnu.ua', labelUk: 'Прямі посилання на першоджерела', labelEn: 'Direct official source links' }
    ],
    action: {
      labelUk: 'Офіційний реєстр на lpnu.ua',
      labelEn: 'Official Registry on lpnu.ua',
      href: 'https://lpnu.ua/public-information',
      external: true
    },
    sections: [
      {
        id: 'statute',
        titleUk: '1. Установчі документи та стратегія',
        titleEn: '1. Statute & Strategy Documents',
        bodyUk: 'Статут Національного університету «Львівська політехніка», стратегія розвитку до 2030 року та базові нормативні акти.',
        bodyEn: 'University Charter, Development Strategy 2030, and governing institutional regulations.',
        links: [
          { labelUk: 'Статут Національного університету «Львівська політехніка»', labelEn: 'University Statute', href: 'https://lpnu.ua/statut-universytetu', external: true },
          { labelUk: 'Нормативні документи університету', labelEn: 'Regulatory Documents Registry', href: 'https://lpnu.ua/documents', external: true },
          { labelUk: 'Стратегія розвитку університету 2030', labelEn: 'University Strategy 2030', href: 'https://lpnu.ua/lvivska-politekhnika/2030', external: true }
        ]
      },
      {
        id: 'licenses',
        titleUk: '2. Ліцензії та сертифікати акредитації',
        titleEn: '2. Licenses & Program Accreditation',
        bodyUk: 'Відомості про право провадження освітньої діяльності, ліцензовані обсяги, контингент здобувачів та сертифікати про акредитацію.',
        bodyEn: 'Educational service licenses, licensed enrollment quotas, actual student counts, and accreditation certificates.',
        links: [
          { labelUk: 'Ліцензія на надання освітніх послуг', labelEn: 'Educational License', href: 'https://lpnu.ua/litsenziia-na-nadannia-osvitnikh-posluh', external: true },
          { labelUk: 'Сертифікати про акредитацію освітніх програм', labelEn: 'Accreditation Certificates', href: 'https://lpnu.ua/sertyfikaty-pro-akredytatsiiu-osvitnikh-prohram', external: true },
          { labelUk: 'Ліцензований обсяг та фактична кількість здобувачів', labelEn: 'Licensed Capacity & Enrollment Data', href: 'https://lpnu.ua/litsenzovanyi-obsiah-ta-faktychna-kilkist-zdobuvachiv-osvity', external: true }
        ]
      },
      {
        id: 'governance',
        titleUk: '3. Структура, органи управління та звіти',
        titleEn: '3. Structure, Governance & Annual Reports',
        bodyUk: 'Організаційна структура, керівництво, Вчена рада та щорічні звіти ректора на Конференції трудового колективу.',
        bodyEn: 'Organizational chart, university leadership, Academic Council, and annual Rector performance reports.',
        links: [
          { labelUk: 'Організаційна структура університету', labelEn: 'Organizational Structure', href: 'https://lpnu.ua/systema-upravlinnia-iakistiu/struktura-universytetu', external: true },
          { labelUk: 'Керівництво Національного університету «Львівська політехніка»', labelEn: 'University Leadership', href: 'https://lpnu.ua/lvivska-politekhnika/kerivnytstvo-universytetu', external: true },
          { labelUk: 'Вчена рада університету', labelEn: 'Academic Senate', href: 'https://lpnu.ua/vchena-rada', external: true },
          { labelUk: 'Матеріали до звіту ректора Наталії Шаховської за 2025 рік', labelEn: 'Rector Annual Report (2025)', href: 'https://lpnu.ua/rektor/zvit-rektora-za-2025-r-konferentsiia-trudovoho-kolektyvu-29-sichnia-2026-r', external: true }
        ]
      },
      {
        id: 'staffing',
        titleUk: '4. Кадровий склад і трудовий розпорядок',
        titleEn: '4. Staffing & Internal Regulations',
        bodyUk: 'Організаційне та кадрове забезпечення освітнього процесу, штатний розпис та правила внутрішнього розпорядку.',
        bodyEn: 'Academic staffing disclosures, approved staffing schedule, and internal workplace regulations.',
        links: [
          { labelUk: 'Організаційне та кадрове забезпечення освітнього процесу', labelEn: 'Staffing & Academic Personnel Disclosure', href: 'https://lpnu.ua/organizatsiine-ta-kadrove-zabezpechennia-osvitnogo-protsesu', external: true },
          { labelUk: 'Штатний розпис університету', labelEn: 'Official Staffing Schedule', href: 'https://lpnu.ua/planovo-finansovyi-viddil/shtatnyi-rozpys', external: true },
          { labelUk: 'Правила внутрішнього розпорядку', labelEn: 'Internal Labor Regulations', href: 'https://lpnu.ua/pravyla-vnutrishnoho-rozporiadku', external: true }
        ]
      },
      {
        id: 'academic-quality',
        titleUk: '5. Освітні програми, якість освіти й доброчесність',
        titleEn: '5. Degree Programs, Quality Standards & Integrity',
        bodyUk: 'Перелік освітніх програм, концепція освітньої діяльності, внутрішня система якості ISO 9001 та положення про академічну доброчесність.',
        bodyEn: 'Accredited program catalog, internal quality assurance standards, and academic integrity regulations.',
        links: [
          { labelUk: 'Каталог освітніх програм (directory.lpnu.ua)', labelEn: 'Program Directory (directory.lpnu.ua)', href: 'https://directory.lpnu.ua', external: true },
          { labelUk: 'Внутрішні стандарти забезпечення якості вищої освіти', labelEn: 'Internal Quality Assurance Standards', href: 'https://lpnu.ua/vnutrishni-standarty', external: true },
          { labelUk: 'Положення про академічну доброчесність', labelEn: 'Academic Integrity Policy', href: 'https://lpnu.ua/polozhennia-pro-akademichnu-dobrochesnist-u-natsionalnomu-universyteti-lvivska-politekhnika', external: true },
          { labelUk: 'Концепція освітньої діяльності університету', labelEn: 'Educational Activity Concept', href: 'https://lpnu.ua/kontseptsiia-osvitnoi-diialnosti', external: true }
        ]
      },
      {
        id: 'admissions-tuition',
        titleUk: '6. Правила прийому, платні послуги та стипендії',
        titleEn: '6. Admissions Rules, Tuition Fees & Scholarships',
        bodyUk: 'Правила прийому, перелік і вартість освітніх послуг, порядок надання та оплати навчання, положення про стипендії.',
        bodyEn: 'Admissions rules, schedule of paid services and tuition tariffs, and scholarship disbursement regulations.',
        links: [
          { labelUk: 'Правила прийому до Львівської політехніки', labelEn: 'Official Admissions Rules', href: 'https://lpnu.ua/pryimalna-komisiia/pravyla-pryiomu', external: true },
          { labelUk: 'Перелік платних освітніх послуг, їх вартість та порядок оплати', labelEn: 'Paid Services & Tuition Schedule', href: 'https://lpnu.ua/perelik-dodatkovykh-osvitnikh-ta-inshykh-poslug-ikh-vartist-poriadok-nadannia-ta-oplaty', external: true },
          { labelUk: 'Положення про стипендіальне забезпечення', labelEn: 'Scholarship Regulations', href: 'https://lpnu.ua/polozhennia-pro-stypendialne-zabezpechennia', external: true }
        ]
      },
      {
        id: 'finance',
        titleUk: '7. Кошторис, фінансова звітність та оренда майна',
        titleEn: '7. Budget, Financial Statements & Property Leases',
        bodyUk: 'Затверджені кошториси, річні звіти про надходження і використання коштів, фінансові результати, баланс та договори оренди.',
        bodyEn: 'Approved budgets, revenue and expenditure reports, financial statements, balance sheets, and property lease registries.',
        links: [
          { labelUk: 'Кошторис Національного університету «Львівська політехніка»', labelEn: 'University Budget Estimates', href: 'https://lpnu.ua/planovo-finansovyi-viddil/koshtorys-universytetu', external: true },
          { labelUk: 'Звіти про надходження і використання коштів', labelEn: 'Revenue & Expenditure Reports', href: 'https://lpnu.ua/planovo-finansovyi-viddil/zvity-pro-nadkhodzhennia-i-vykorystannia-koshtiv', external: true },
          { labelUk: 'Звіт про фінансові результати', labelEn: 'Financial Results Statement', href: 'https://lpnu.ua/planovo-finansovyi-viddil/zvit-pro-finansovi-rezultaty', external: true },
          { labelUk: 'Баланс університету', labelEn: 'University Balance Sheet', href: 'https://lpnu.ua/planovo-finansovyi-viddil/balans-universytetu', external: true },
          { labelUk: 'Договори оренди майна університету', labelEn: 'Property Lease Agreements', href: 'https://lpnu.ua/dohovory-orendy-maina', external: true }
        ]
      },
      {
        id: 'procurement',
        titleUk: '8. Публічні закупівлі та матеріально-технічна база',
        titleEn: '8. Public Procurement & Infrastructure',
        bodyUk: 'Річні плани тендерних закупівель, звітність про укладені договори та відомості про матеріально-технічне забезпечення.',
        bodyEn: 'Annual procurement plans, tender disclosures, and campus infrastructure and laboratory facility records.',
        links: [
          { labelUk: 'Тендерні закупівлі університету', labelEn: 'Public Tenders & Procurement', href: 'https://lpnu.ua/tenderni-zakupivli', external: true },
          { labelUk: 'Матеріально-технічне забезпечення освітнього процесу', labelEn: 'Material & Technical Infrastructure', href: 'https://lpnu.ua/materialno-tekhnichne-zabezpechennia', external: true }
        ]
      },
      {
        id: 'inclusion',
        titleUk: '9. Доступність для осіб з особливими освітніми потребами',
        titleEn: '9. Accessibility for Persons with Special Educational Needs',
        bodyUk: 'Умови фізичної та цифрової безбар’єрності навчальних корпусів, гуртожитків, електронних сервісів і супроводу Інклюзивного освітнього центру.',
        bodyEn: 'Physical and digital accessibility across lecture halls, dormitories, digital portals, and the Inclusive Education Center.',
        links: [
          { labelUk: 'Інклюзивний освітній центр на lpnu.ua', labelEn: 'Inclusive Education Center on lpnu.ua', href: 'https://lpnu.ua/inkliuzyvnyi-osvitnii-tsentr', external: true },
          { labelUk: 'Заява про цифрову доступність (ДСТУ EN 301 549)', labelEn: 'Digital Accessibility Statement (EN 301 549)', href: '/accessibility' }
        ]
      },
      {
        id: 'anticorruption',
        titleUk: '10. Антикорупційна діяльність та інформаційна безпека',
        titleEn: '10. Anti-Corruption Program & Information Security',
        bodyUk: 'Антикорупційна програма університету, канали повідомлення про порушення, телефони гарячої лінії та політика інформаційної безпеки.',
        bodyEn: 'Anti-corruption program, reporting hotlines, and institutional cybersecurity and information protection policies.',
        links: [
          { labelUk: 'Антикорупційна програма Львівської політехніки', labelEn: 'Anti-Corruption Program', href: 'https://lpnu.ua/antykoruptsiina-diialnist/antykoruptsiina-prohrama-0', external: true },
          { labelUk: 'Розділ «Антикорупційна діяльність»', labelEn: 'Anti-Corruption Office', href: 'https://lpnu.ua/antikorupciyna-diyalnist', external: true },
          { labelUk: 'Телефони гарячої лінії з протидії корупції', labelEn: 'Integrity Hotline Numbers', href: 'https://lpnu.ua/rektor/protydiia-koruptsii-ta-zlochynnosti', external: true },
          { labelUk: 'Політика інформаційної безпеки університету', labelEn: 'Information Security Policy', href: 'https://lpnu.ua/polityka-informatsiinoi-bezpeky', external: true }
        ]
      },
      {
        id: 'appeals',
        titleUk: '11. Звернення громадян, права здобувачів і протидія булінгу',
        titleEn: '11. Citizen Appeals & Anti-Harassment / Anti-Bullying',
        bodyUk: 'Порядок подання звернень громадян і студентів, механізми реагування на булінг, сексуальні домагання чи дискримінацію в освітньому середовищі.',
        bodyEn: 'Formal channels for citizen and student appeals, alongside strict prevention and reporting rules for bullying and discrimination.',
        links: [
          { labelUk: 'Запобігання сексуальним домаганням, насильству та дискримінації', labelEn: 'Anti-Harassment, Violence & Discrimination Policy', href: 'https://lpnu.ua/polozhennia-pro-zapobihannia-ta-protydiiu-seksualnym-domahanniam-nasylstvu-ta-dyskryminatsii', external: true },
          { labelUk: 'Порядок розгляду звернень студентів та громадян', labelEn: 'Appeals Review Procedure', href: 'https://lpnu.ua/poriadok-rozhliadu-zvernen-studentiv', external: true },
          { labelUk: 'Канцелярія університету (контакти та графік)', labelEn: 'University Chancellery (Contacts)', href: 'https://lpnu.ua/kantseliariia-universytetu', external: true }
        ]
      }
    ]
  },

  privacy: {
    slug: 'privacy',
    variant: 'stone',
    canonicalUk: '/privacy',
    canonicalEn: '/en/privacy',
    eyebrowUk: 'Захист персональних даних · EU GDPR',
    eyebrowEn: 'Data Protection · EU GDPR',
    titleUk: 'Політика конфіденційності',
    titleEn: 'Privacy',
    accentUk: 'та файли cookie',
    accentEn: 'and Cookie Policy',
    leadUk: 'Інформація про обробку даних відповідно до Закону України «Про захист персональних даних» № 2297-VI та Загального регламенту ЄС про захист даних (GDPR 2016/679).',
    leadEn: 'Transparency notice on personal data minimization, local browser storage, and user rights under Ukrainian Law No. 2297-VI and EU GDPR (2016/679).',
    facts: [
      { value: '0', labelUk: 'Рекламних трекерів і третіх сторін', labelEn: 'Third-party ad trackers' },
      { value: 'localStorage', labelUk: 'Локальне сховище для налаштувань A11y', labelEn: 'Client-only storage for A11y' },
      { value: 'GDPR', labelUk: 'Принцип мінімізації даних (Privacy by Design)', labelEn: 'Privacy by Design architecture' },
      { value: '№ 2297-VI', labelUk: 'Закон України про захист ПД', labelEn: 'Ukrainian Data Protection Law' }
    ],
    sections: [
      {
        id: 'minimization',
        titleUk: 'Відсутність рекламних cookie і трекерів',
        titleEn: 'Zero Advertising Cookies & Trackers',
        bodyUk: 'Цей інформаційний портал спроєктовано за принципом Privacy by Design: ми не використовуємо сторонні рекламні мережі, поведінкові трекери, крос-сайтові пікселі чи комерційну аналітику, що передає дані користувачів третім особам.',
        bodyEn: 'This informational portal operates on strict Privacy by Design principles. No third-party advertising cookies, behavioral profiling pixels, or cross-site trackers are loaded.',
        bulletsUk: [
          'Жодні дані про ваші перегляди не продаються і не передаються зовнішнім маркетинговим платформам.',
          'Усі шрифти, зображення та інтерфейсні модулі обслуговуються локально без підвантаження сторонніх CDN-трекерів.'
        ],
        bulletsEn: [
          'Zero browsing history or personal identifiers are shared with external ad-tech or analytics vendors.',
          'All fonts, images, and interactive islands are self-hosted without external tracking CDNs.'
        ]
      },
      {
        id: 'local-storage',
        titleUk: 'Локальне сховище браузера (localStorage)',
        titleEn: 'Browser Local Storage (Strictly Functional)',
        bodyUk: 'Для збереження індивідуальних налаштувань безбар’єрності між сторінками браузер використовує виключно локальний ключ сховища lpnu-a11y-prefs. Ці параметри ніколи не надсилаються на сервер.',
        bodyEn: 'To preserve your chosen accessibility settings across page transitions, the browser stores a single functional JSON key (lpnu-a11y-prefs) locally in localStorage. It never leaves your device.',
        bulletsUk: [
          'Зберігаються лише технічні прапорці: розмір шрифту (100/150/200%), режим високого контрасту, зменшення руху, міжрядковий інтервал, лінійка читання та колірна палітра.',
          'Ви можете будь-коли очистити ці дані кнопкою скидання в меню доступності або в налаштуваннях вашого браузера.'
        ],
        bulletsEn: [
          'Stored flags are strictly functional: font size scale (100/150/200%), high contrast, reduced motion, wide spacing, reading ruler, simplified layout, and vision palette.',
          'Preferences can be erased at any time using the Reset button inside the Accessibility panel or via browser storage controls.'
        ]
      },
      {
        id: 'external-portals',
        titleUk: 'Авторизовані сервіси та технічні журнали безпеки',
        titleEn: 'Authenticated Portals & Security Logs',
        bodyUk: 'Під час переходу на авторизовані підсистеми університету або державні реєстри (student.lpnu.ua, vns.lpnu.ua, vstup.edbo.gov.ua) діють відповідні політики автентифікації та обробки даних цих ресурсів. Вебсервер веде мінімальні журнали доступу виключно для захисту від кібератак і забезпечення відмовостійкості.',
        bodyEn: 'When navigating to authenticated portals (student.lpnu.ua, vns.lpnu.ua, vstup.edbo.gov.ua), their respective institutional privacy notices govern session handling. Minimal server access logs are retained strictly for cybersecurity defense and availability.',
        links: [
          { labelUk: 'Політика інформаційної безпеки НУ «ЛП»', labelEn: 'LPNU Information Security Policy', href: 'https://lpnu.ua/polityka-informatsiinoi-bezpeky', external: true },
          { labelUk: 'Політика розкриття вразливостей (security.txt)', labelEn: 'Security Disclosure Policy (security.txt)', href: '/.well-known/security.txt', external: true }
        ]
      },
      {
        id: 'rights',
        titleUk: 'Володілець даних та права суб’єктів',
        titleEn: 'Data Controller & Your Legal Rights',
        bodyUk: 'Володільцем порталу є Національний університет «Львівська політехніка» (79013, м. Львів, вул. Степана Бандери, 12). Відповідно до Закону України № 2297-VI та ст. 15–22 GDPR ви маєте право на доступ, виправлення, обмеження обробки та подання скарги до Уповноваженого ВРУ з прав людини.',
        bodyEn: 'Controller: Lviv Polytechnic National University, 12 Stepana Bandery St., Lviv, 79013, Ukraine. Under Ukrainian Law No. 2297-VI and GDPR Articles 15–22, you retain full rights to access, rectify, restrict, or lodge complaints regarding personal data processing.',
        links: [
          { labelUk: 'Звернення до канцелярії університету (coffice@lpnu.ua)', labelEn: 'Contact University Chancellery (coffice@lpnu.ua)', href: 'mailto:coffice@lpnu.ua' },
          { labelUk: 'Офіційні контакти канцелярії на lpnu.ua', labelEn: 'Chancellery Office Directory (lpnu.ua)', href: 'https://lpnu.ua/kantseliariia-universytetu', external: true }
        ]
      }
    ]
  }
};

export function resolveCompliancePage(slug: string): CompliancePageDef | undefined {
  const aliases: Record<string, string> = {
    dostupnist: 'accessibility',
    'publichna-informatsiia': 'transparency',
    'public-information': 'transparency',
    konfidentsiinist: 'privacy'
  };
  return COMPLIANCE_PAGES[aliases[slug] ?? slug];
}
