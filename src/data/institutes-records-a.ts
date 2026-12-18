import type { InstituteRecord } from './institute-types';

export const RECORDS_A: Record<string, InstituteRecord> = {
  '/ikni': {
    emblem: '/images/institutes/ikni.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.т.н., професор', directorTitleEn: 'Dr.Sc., Prof.',
    directorNameUk: 'Матвійків Олег Михайлович', directorNameEn: 'Oleh Matviikiv',
    buildingUk: 'вул. С. Бандери, 28а, 5-й н.к., кім. 514',
    buildingEn: '28a S. Bandery St., Building 5, Room 514',
    emails: ['ikni.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-26-63', labelUk: 'Деканат бакалаврату', labelEn: "Bachelor's Dean's Office" },
      { number: '(032) 258-25-46', labelUk: 'Деканат магістратури', labelEn: "Master's Dean's Office" },
      { number: '(098) 313-71-06', labelUk: 'Дирекція', labelEn: 'Directorate' },
      { number: '(032) 258-24-04', labelUk: 'Приймальна', labelEn: 'Reception' }
    ],
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/groups/161286260931357?locale=uk_UA', label: 'Facebook' },
      { platform: 'instagram', url: 'https://www.instagram.com/ikni.lpnu', label: 'Instagram' }
    ],
    overviewUk: 'Флагманський ІТ-інститут Політехніки, що готує інженерів програмного забезпечення, дослідників ШІ, архітекторів систем, спеціалістів із VR та прикладної лінгвістики у партнерстві з ІТ-індустрією.',
    overviewEn: 'LPNU flagship computing institute training software engineers, AI researchers, systems architects, VR specialists, and computational linguists alongside tech partners.',
    partner: {
      titleUk: 'Співпраця з Львівським ІТ Кластером', titleEn: 'Lviv IT Cluster Partnership',
      textUk: 'Львівський ІТ Кластер підтримує шість бакалаврських освітніх програм ІКНІ, які охоплюють усі основні сфери ІТ-індустрії — від штучного інтелекту, інформаційних систем і технологій та системного аналізу до управління ІТ-продуктами, віртуальної реальності й цифрових видавничо-поліграфічних технологій.',
      textEn: 'Lviv IT Cluster supports six ICSIT Bachelor degree programs spanning core tech domains — from Artificial Intelligence, Information Systems, and Systems Analysis to IT Product Management, Virtual Reality, and Digital Publishing Technologies.',
      logo: '/images/partners/lviv-it-cluster.png',
      logoAltUk: 'Логотип Львівського ІТ Кластеру', logoAltEn: 'Lviv IT Cluster logo',
      url: 'https://itcluster.lviv.ua/projects/it-expert/',
      linkLabelUk: 'Програми IT Expert', linkLabelEn: 'IT Expert Programs'
    },
    departments: [
      { code: 'АСУ', slug: 'asu', officialUrl: 'https://lpnu.ua/asu', nameUk: 'Кафедра автоматизованих систем управління', nameEn: 'Department of Automated Control Systems' },
      { code: 'ІСМ', slug: 'ism', officialUrl: 'https://lpnu.ua/ism', nameUk: 'Кафедра інформаційних систем та мереж', nameEn: 'Department of Information Systems and Networks' },
      { code: 'ІТВС', slug: 'itvs', officialUrl: 'https://lpnu.ua/itvs', nameUk: 'Кафедра інформаційних технологій видавничої справи', nameEn: 'Department of Publishing Information Technologies' },
      { code: 'ННВЦ', slug: 'nnvts', officialUrl: 'https://lpnu.ua/nnvts', nameUk: 'Навчально-науково-виробничий центр «Інформаційні технології та системи»', nameEn: 'Training & Research Center "Information Technologies and Systems"' },
      { code: 'ПЗ', slug: 'pz', officialUrl: 'https://lpnu.ua/pz', nameUk: 'Кафедра програмного забезпечення', nameEn: 'Department of Software Engineering' },
      { code: 'ПЛ', slug: 'prl', officialUrl: 'https://lpnu.ua/prl', nameUk: 'Кафедра прикладної лінгвістики', nameEn: 'Department of Applied Linguistics' },
      { code: 'САП', slug: 'sap', officialUrl: 'https://lpnu.ua/sap', nameUk: 'Кафедра систем автоматизованого проектування', nameEn: 'Department of Computer-Aided Design' },
      { code: 'СВР', slug: 'svr', officialUrl: 'https://lpnu.ua/svr', nameUk: 'Кафедра систем віртуальної реальності', nameEn: 'Department of Virtual Reality Systems' },
      { code: 'СШІ', slug: 'sshi', officialUrl: 'https://lpnu.ua/sshi', nameUk: 'Кафедра систем штучного інтелекту', nameEn: 'Department of Artificial Intelligence Systems' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІКНІ (2026)', titleEn: 'ICSIT Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Загальна презентація інституту та кафедр', metaEn: 'PDF · Institute & departments guide', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/ikni.pdf', downloadable: true },
      { titleUk: 'Буклет освітніх програм ІКНІ', titleEn: 'ICSIT Degree Programs Booklet', type: 'PDF', metaUk: 'PDF · Освітні траєкторії та спеціальності', metaEn: 'PDF · Curricula and tracks overview', url: 'https://lpnu.ua/sites/default/files/groups/2026-05/iknistorinki-1.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Матеріали на офіційному порталі lpnu.ua', metaEn: 'Official syllabus page on lpnu.ua', url: 'https://lpnu.ua/ikni/prohramy-vstupnykh-vyprobuvan-mahistr' },
      { titleUk: 'Положення про конкурс стипендій БФ «Кларіна»', titleEn: 'Klarina Foundation Scholarship Rules', type: 'LINK', metaUk: 'Документ конкурсу стипендій', metaEn: 'Official scholarship regulations', url: 'https://lpnu.ua/ikni/polozhennia-pro-poriadok-provedennia-konkursu-stypendii-vid-blahodiinoho-fondu-klarina-ta' },
      { titleUk: 'Співпраця з Львівським ІТ Кластером', titleEn: 'Lviv IT Cluster Cooperation Details', type: 'LINK', metaUk: 'Спільні бакалаврські програми індустрії', metaEn: 'Industry-supported degree overview', url: 'https://lpnu.ua/ikni/spivpratsia-z-lvivskym-it-klasterom' }
    ]
  },
  '/ikta': {
    emblem: '/images/institutes/ikta.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'к.т.н., доц.', directorTitleEn: 'Ph.D., Assoc. Prof.',
    directorNameUk: 'Костів Юрій Михайлович', directorNameEn: 'Yurii Kostiv',
    buildingUk: 'вул. С. Бандери, 28а, 5-й н.к., кім. 612',
    buildingEn: '28a S. Bandery St., Building 5, Room 612',
    emails: ['ikta.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-25-59', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(032) 258-23-15', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(098) 313-75-25', labelUk: 'Дирекція', labelEn: 'Directorate' }
    ],
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/ikta.dept', label: 'Facebook' }],
    overviewUk: 'Провідний центр із кібербезпеки, комп’ютерної інженерії, інтелектуальної мехатроніки, робототехніки та інформаційно-вимірювальних технологій.',
    overviewEn: 'Leading hub for cybersecurity, computer hardware engineering, intelligent mechatronics, robotics, and precision metrology.',
    departments: [
      { code: 'БІТ', slug: 'bit', officialUrl: 'https://lpnu.ua/bit', nameUk: 'Кафедра безпеки інформаційних технологій', nameEn: 'Department of Information Technology Security' },
      { code: 'ЕОМ', slug: 'eom', officialUrl: 'https://lpnu.ua/eom', nameUk: 'Кафедра електронних обчислювальних машин', nameEn: 'Department of Computer Engineering' },
      { code: 'ЗІ', slug: 'zi', officialUrl: 'https://lpnu.ua/zi', nameUk: 'Кафедра захисту інформації', nameEn: 'Department of Information Protection' },
      { code: 'ІВТ', slug: 'ivt', officialUrl: 'https://lpnu.ua/ivt', nameUk: 'Кафедра інформаційно-вимірювальних технологій', nameEn: 'Department of Information-Measuring Technologies' },
      { code: 'ІМР', slug: 'imr', officialUrl: 'https://lpnu.ua/imr', nameUk: 'Кафедра інтелектуальної мехатроніки і роботики', nameEn: 'Department of Intelligent Mechatronics and Robotics' },
      { code: 'КСА', slug: 'ksa', officialUrl: 'https://lpnu.ua/ksa', nameUk: 'Кафедра комп’ютеризованих систем автоматики', nameEn: 'Department of Computerized Automation Systems' },
      { code: 'СКС', slug: 'sks', officialUrl: 'https://lpnu.ua/sks', nameUk: 'Кафедра спеціалізованих комп’ютерних систем', nameEn: 'Department of Specialized Computer Systems' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІКТА (2026)', titleEn: 'ICTA Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Офіційний буклет інституту', metaEn: 'PDF · Official institute guide', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/ikta.pdf', downloadable: true },
      { titleUk: 'Довідник спеціальностей ІКТА', titleEn: 'ICTA Programs Reference', type: 'PDF', metaUk: 'PDF · Кафедри та освітні програми', metaEn: 'PDF · Departments and specializations', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/iktastorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Офіційна сторінка на lpnu.ua', metaEn: 'Official syllabus page on lpnu.ua', url: 'https://lpnu.ua/ikta/programy-vstupnykh-vyprobuvan-magistr' },
      { titleUk: 'Ознайомча інформація про інститут', titleEn: 'Institute Overview on lpnu.ua', type: 'LINK', metaUk: 'Сторінка інституту', metaEn: 'Institute reference page', url: 'https://lpnu.ua/ikta/oznaiomcha-informatsiia-pro-instytut' }
    ]
  },
  '/ikte': {
    emblem: '/images/institutes/ikte.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.т.н., доцент', directorTitleEn: 'Dr.Sc., Assoc. Prof.',
    directorNameUk: 'Озірковський Леонід Деонісійович', directorNameEn: 'Leonid Ozirkovskyi',
    buildingUk: 'вул. Професорська, 2, 11-й н.к., кім. 209',
    buildingEn: '2 Profesorska St., Building 11, Room 209',
    emails: ['ikte.dept@lpnu.ua', 'leonid.d.ozirkovskyi@lpnu.ua'],
    phones: [
      { number: '(032) 258-25-55', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(032) 258-23-88', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(032) 258-24-20', labelUk: 'Методисти', labelEn: 'Academic Office' },
      { number: '(032) 258-26-05', labelUk: 'Приймальна', labelEn: 'Reception' },
      { number: '(098) 313-70-75', labelUk: 'Дирекція', labelEn: 'Directorate' }
    ],
    socials: [],
    overviewUk: 'Інститут телекомунікацій нового покоління, програмно-апаратних інфокомунікаційних систем, напівпровідникової електроніки та радіоелектронних технологій.',
    overviewEn: 'Institute focused on next-generation telecoms, hardware-software infocommunications, semiconductor electronics, and RF engineering.',
    departments: [
      { code: 'ЕЗІКТ', slug: 'ezikt', officialUrl: 'https://lpnu.ua/ezikt', nameUk: 'Кафедра електронних засобів інформаційно-комп’ютерних технологій', nameEn: 'Department of Electronic Means of IT & Computer Systems' },
      { code: 'ЕЛІ', slug: 'eli', officialUrl: 'https://lpnu.ua/eli', nameUk: 'Кафедра електронної інженерії', nameEn: 'Department of Electronic Engineering' },
      { code: 'ІКТ', slug: 'ikt', officialUrl: 'https://lpnu.ua/ikt', nameUk: 'Кафедра інформаційно-комунікаційних технологій', nameEn: 'Department of Information and Communication Technologies' },
      { code: 'НПЕ', slug: 'npe', officialUrl: 'https://lpnu.ua/npe', nameUk: 'Кафедра напівпровідникової електроніки', nameEn: 'Department of Semiconductor Electronics' },
      { code: 'ПАСІ', slug: 'pasi', officialUrl: 'https://lpnu.ua/pasi', nameUk: 'Кафедра програмно-апаратних систем інфокомунікацій', nameEn: 'Department of Hardware-Software Infocommunication Systems' },
      { code: 'РЕТС', slug: 'rets', officialUrl: 'https://lpnu.ua/rets', nameUk: 'Кафедра радіоелектронних технологій інформаційних систем', nameEn: 'Department of Radio Electronic Technologies' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІКТЕ (2026)', titleEn: 'ICTE Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Офіційна презентація інституту', metaEn: 'PDF · Institute guide', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/ikte.pdf', downloadable: true },
      { titleUk: 'Освітні програми ІКТЕ', titleEn: 'ICTE Degree Programs', type: 'PDF', metaUk: 'PDF · Спеціальності та кафедри', metaEn: 'PDF · Programs overview', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/iktestorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Сторінка на lpnu.ua', metaEn: 'Official syllabus page', url: 'https://lpnu.ua/ikte/programy-vstupnykh-vyprobuvan-magistr' },
      { titleUk: 'Ознайомча інформація про інститут', titleEn: 'Institute Overview', type: 'LINK', metaUk: 'Деталі на lpnu.ua', metaEn: 'Details on lpnu.ua', url: 'https://lpnu.ua/ikte/oznaiomcha-informatsiia-pro-instytut' }
    ]
  },
  '/imfn': {
    emblem: '/images/institutes/imfn.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.т.н., проф.', directorTitleEn: 'Dr.Sc., Prof.',
    directorNameUk: 'Пукач Петро Ярославович', directorNameEn: 'Petro Pukach',
    buildingUk: 'вул. Митрополита Андрея, 5, 4-й н.к., кім. 212а',
    buildingEn: '5 Mytropolyta Andreia St., Building 4, Room 212a',
    emails: ['imfn.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-21-34', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(032) 258-21-29', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(032) 258-21-23', labelUk: 'Приймальна', labelEn: 'Reception' },
      { number: '(066) 499-61-53', labelUk: 'Дирекція', labelEn: 'Directorate' }
    ],
    socials: [],
    overviewUk: 'Фундаментальна математична і фізична база університету: прикладна математика, чисельне моделювання, наноматеріали та міжнародна інформація.',
    overviewEn: 'LPNU cornerstone for applied mathematics, computational modeling, nanomaterials physics, and international information.',
    departments: [
      { code: 'ВМ', slug: 'vm', officialUrl: 'https://lpnu.ua/vm', nameUk: 'Кафедра вищої математики', nameEn: 'Department of Higher Mathematics' },
      { code: 'КЗФ', slug: 'kzf', officialUrl: 'https://lpnu.ua/kzf', nameUk: 'Кафедра загальної фізики', nameEn: 'Department of General Physics' },
      { code: 'МІ', slug: 'mi', officialUrl: 'https://lpnu.ua/mi', nameUk: 'Кафедра міжнародної інформації', nameEn: 'Department of International Information' },
      { code: 'ОМП', slug: 'omp', officialUrl: 'https://lpnu.ua/omp', nameUk: 'Кафедра обчислювальної математики та програмування', nameEn: 'Department of Computational Mathematics and Programming' },
      { code: 'ПМ', slug: 'pm', officialUrl: 'https://lpnu.ua/pm', nameUk: 'Кафедра прикладної математики', nameEn: 'Department of Applied Mathematics' },
      { code: 'ПФН', slug: 'pfn', officialUrl: 'https://lpnu.ua/pfn', nameUk: 'Кафедра прикладної фізики і наноматеріалознавства', nameEn: 'Department of Applied Physics and Nanomaterials Science' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІМФН (2026)', titleEn: 'IAMFS Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Офіційна презентація інституту', metaEn: 'PDF · Official booklet', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/imfn.pdf', downloadable: true },
      { titleUk: 'Довідник спеціальностей ІМФН', titleEn: 'IAMFS Programs Guide', type: 'PDF', metaUk: 'PDF · Інформація для вступників', metaEn: 'PDF · Applicant guide', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/imfnstorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Вимоги вступу на магістратуру', metaEn: 'Graduate admissions syllabi', url: 'https://lpnu.ua/imfn/prohramy-vstupnykh-vyprobuvan-mahistr' },
      { titleUk: 'Партнери інституту', titleEn: 'Institute Partners', type: 'LINK', metaUk: 'Міжнародні та академічні партнери', metaEn: 'Academic & research partners', url: 'https://lpnu.ua/imfn/partnery-instytutu' }
    ]
  },
  '/iard': {
    emblem: '/images/institutes/iard.svg',
    directorRoleUk: 'В.о. директорки інституту', directorRoleEn: 'Acting Director',
    directorTitleUk: 'д.арх.', directorTitleEn: 'Dr.Arch.',
    directorNameUk: 'Ідак Юлія Володимирівна', directorNameEn: 'Yuliia Idak',
    buildingUk: 'вул. С. Бандери, 12, Головний корпус, кім. 328',
    buildingEn: '12 S. Bandery St., Main Building, Room 328',
    emails: ['IARX.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-22-39', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(093) 138-86-42', labelUk: 'Дирекція', labelEn: 'Directorate' }
    ],
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/%D0%86%D0%90%D0%A0%D0%94-2019529748341857/', label: 'Facebook' }],
    overviewUk: 'Одна з найстаріших архітектурних шкіл Європи: містобудування, реставрація історичної спадщини, візуальний дизайн і дизайн архітектурного середовища.',
    overviewEn: 'Historic European school of architecture, urban planning, heritage conservation, visual design, and environmental design.',
    departments: [
      { code: 'АП', slug: 'ap', officialUrl: 'https://lpnu.ua/ap', nameUk: 'Кафедра архітектурного проектування', nameEn: 'Department of Architectural Design' },
      { code: 'АПІ', slug: 'api', officialUrl: 'https://lpnu.ua/api', nameUk: 'Кафедра архітектурного проектування та інженерії', nameEn: 'Department of Architectural Design and Engineering' },
      { code: 'АТР', slug: 'atr', officialUrl: 'https://lpnu.ua/atr', nameUk: 'Кафедра архітектури та реставрації', nameEn: 'Department of Architecture and Restoration' },
      { code: 'ВДМ', slug: 'vdm', officialUrl: 'https://lpnu.ua/vdm', nameUk: 'Кафедра візуального дизайну і мистецтва', nameEn: 'Department of Visual Design and Art' },
      { code: 'ДАС', slug: 'das', officialUrl: 'https://lpnu.ua/das', nameUk: 'Кафедра дизайну архітектурного середовища', nameEn: 'Department of Architectural Environment Design' },
      { code: 'ДОА', slug: 'doa', officialUrl: 'https://lpnu.ua/doa', nameUk: 'Кафедра дизайну та основ архітектури', nameEn: 'Department of Design and Architectural Fundamentals' },
      { code: 'МБ', slug: 'mb', officialUrl: 'https://lpnu.ua/mb', nameUk: 'Кафедра містобудування', nameEn: 'Department of Urban Planning' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІАРД (2026)', titleEn: 'IARD Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Кафедри та творчі напрями', metaEn: 'PDF · Studios & curricula', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/iard.pdf', downloadable: true },
      { titleUk: 'Буклет програм ІАРД', titleEn: 'IARD Programs Guide', type: 'PDF', metaUk: 'PDF · Освітні програми інституту', metaEn: 'PDF · Degree programs booklet', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/iardstorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Портфоліо та творчі конкурси', metaEn: 'Admissions & exam details', url: 'https://lpnu.ua/iard/prohramy-vstupnykh-vyprobuvan-mahistr' },
      { titleUk: 'Партнери інституту', titleEn: 'Institute Partners', type: 'LINK', metaUk: 'Університети та студії-партнери', metaEn: 'Partner schools & studios', url: 'https://lpnu.ua/iard/partnery-instytutu' }
    ]
  },
  '/ibib': {
    emblem: '/images/institutes/ibib.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.т.н., проф.', directorTitleEn: 'Dr.Sc., Prof.',
    directorNameUk: 'Бліхарський Зіновій Ярославович', directorNameEn: 'Zinovii Blikharskyi',
    buildingUk: 'вул. Старосольських, 6, 2-й н.к., кім. 223',
    buildingEn: '6 Starosolskykh St., Building 2, Room 223',
    emails: ['ibid.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-27-61', labelUk: 'Дирекція бакалаврату', labelEn: "Bachelor's Directorate" },
      { number: '(032) 258-24-51', labelUk: 'Дирекція магістратури', labelEn: "Master's Directorate" },
      { number: '(032) 258-26-50', labelUk: 'Приймальна директора', labelEn: "Director's Reception" },
      { number: '(098) 314-05-92', labelUk: 'Дирекція', labelEn: 'Directorate' }
    ],
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/cebslpnu/', label: 'Facebook' },
      { platform: 'instagram', url: 'https://www.instagram.com/cebs_lpnu', label: 'Instagram' },
      { platform: 'youtube', url: 'https://www.youtube.com/@cebs_lpnu', label: 'YouTube' }
    ],
    overviewUk: 'Інженерія мостів і автомобільних доріг, будівельні конструкції, теплогазопостачання, гідротехніка та безпека інфраструктурних об’єктів.',
    overviewEn: 'Bridge & highway engineering, building structures, water engineering, HVAC systems, and infrastructure life safety.',
    departments: [
      { code: 'АДМ', slug: 'adm', officialUrl: 'https://lpnu.ua/adm', nameUk: 'Кафедра автомобільних доріг та мостів', nameEn: 'Department of Highways and Bridges' },
      { code: 'БВ', slug: 'bv', officialUrl: 'https://lpnu.ua/bv', nameUk: 'Кафедра будівельного виробництва', nameEn: 'Department of Construction Production' },
      { code: 'БКМ', slug: 'bkm', officialUrl: 'https://lpnu.ua/bkm', nameUk: 'Кафедра будівельних конструкцій та мостів', nameEn: 'Department of Building Structures and Bridges' },
      { code: 'ГВІ', slug: 'hvi', officialUrl: 'https://lpnu.ua/hvi', nameUk: 'Кафедра гідротехніки та водної інженерії', nameEn: 'Department of Hydraulics and Water Engineering' },
      { code: 'ЗВП', slug: 'zvp', officialUrl: 'https://lpnu.ua/zvp', nameUk: 'Кафедра загальновійськової підготовки', nameEn: 'Department of General Military Training' },
      { code: 'ОМБМ', slug: 'ombm', officialUrl: 'https://lpnu.ua/ombm', nameUk: 'Кафедра опору матеріалів та будівельної механіки', nameEn: 'Department of Strength of Materials and Structural Mechanics' },
      { code: 'ТГВ', slug: 'thv', officialUrl: 'https://lpnu.ua/thv', nameUk: 'Кафедра теплогазопостачання і вентиляції', nameEn: 'Department of Heat and Gas Supply and Ventilation' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІБІБ (2026)', titleEn: 'ICEE Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Офіційна брошура інституту', metaEn: 'PDF · Official brochure', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/ibib.pdf', downloadable: true },
      { titleUk: 'Довідник спеціальностей ІБІБ', titleEn: 'ICEE Degree Programs Guide', type: 'PDF', metaUk: 'PDF · Спеціальності для відбудови', metaEn: 'PDF · Infrastructure tracks', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/ibisstorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Офіційна сторінка на lpnu.ua', metaEn: 'Syllabus details on lpnu.ua', url: 'https://lpnu.ua/ibib/prohramy-vstupnykh-vyprobuvan-mahistr' },
      { titleUk: 'Ознайомча інформація про інститут', titleEn: 'Institute Overview', type: 'LINK', metaUk: 'Структура та лабораторії', metaEn: 'Labs and overview', url: 'https://lpnu.ua/ibib/oznaiomcha-informatsiia-pro-instytut' }
    ]
  },
  '/igdg': {
    emblem: '/images/institutes/igdg.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.т.н., професор', directorTitleEn: 'Dr.Sc., Prof.',
    directorNameUk: 'Савчин Ігор Романович', directorNameEn: 'Ihor Savchyn',
    buildingUk: 'вул. Старосольських, 6, 2-й н.к., кім. 501, 601, 709',
    buildingEn: '6 Starosolskykh St., Building 2, Rooms 501, 601, 709',
    emails: ['ig.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-27-60', labelUk: 'Фахівці дирекції', labelEn: 'Directorate Staff' },
      { number: '(032) 258-22-34', labelUk: 'Секретар', labelEn: 'Secretary' },
      { number: '(099) 625-17-53', labelUk: 'Дирекція', labelEn: 'Directorate' }
    ],
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/igdg.lpnu', label: 'Facebook' },
      { platform: 'instagram', url: 'https://www.instagram.com/igdg_lpnu/', label: 'Instagram' },
      { platform: 'youtube', url: 'https://www.youtube.com/@igdg_lpnu', label: 'YouTube' }
    ],
    overviewUk: 'Єдиний спеціалізований інститут геодезії в Україні: супутникова та вища геодезія, ГІС, фотограмметрія, геопросторове моделювання та кадастр територій.',
    overviewEn: 'Ukraine’s dedicated Geodesy institute specializing in satellite geodesy, GIS, photogrammetry, geospatial modeling, and land cadastre.',
    departments: [
      { code: 'ВГА', slug: 'vha', officialUrl: 'https://lpnu.ua/vha', nameUk: 'Кафедра вищої геодезії та астрономії', nameEn: 'Department of Higher Geodesy and Astronomy' },
      { code: 'ГТП', slug: 'htp', officialUrl: 'https://lpnu.ua/htp', nameUk: 'Кафедра геопросторових технологій в природокористуванні', nameEn: 'Department of Geospatial Technologies in Nature Management' },
      { code: 'ІГД', slug: 'igd', officialUrl: 'https://lpnu.ua/igd', nameUk: 'Кафедра інженерної геодезії', nameEn: 'Department of Engineering Geodesy' },
      { code: 'КГ', slug: 'kh', officialUrl: 'https://lpnu.ua/kh', nameUk: 'Кафедра геодезії', nameEn: 'Department of Geodesy' },
      { code: 'КГМ', slug: 'khm', officialUrl: 'https://lpnu.ua/khm', nameUk: 'Кафедра картографії та геопросторового моделювання', nameEn: 'Department of Cartography and Geospatial Modeling' },
      { code: 'КДТ', slug: 'kdt', officialUrl: 'https://lpnu.ua/kdt', nameUk: 'Кафедра кадастру територій', nameEn: 'Department of Land Cadastre' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІГДГ (2026)', titleEn: 'IGDG Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Офіційна презентація 2026', metaEn: 'PDF · 2026 presentation', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/ihdh.pdf', downloadable: true },
      { titleUk: 'Довідник спеціальностей ІГДГ', titleEn: 'IGDG Degree Tracks PDF', type: 'PDF', metaUk: 'PDF · Програми та лабораторії', metaEn: 'PDF · Tracks & labs', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/igdgstorinki.pdf', downloadable: true },
      { titleUk: 'Інформаційний буклет про інститут', titleEn: 'Institute Information Brochure', type: 'PDF', metaUk: 'PDF · Буклет абітурієнта ІГДГ', metaEn: 'PDF · Applicant brochure', url: 'https://lpnu.ua/sites/default/files/2021/6/10/paragraphs/27394/bykletigdg.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Вступні випробування на магістратуру', metaEn: 'Graduate exam syllabi', url: 'https://lpnu.ua/ihdh/prohramy-vstupnykh-vyprobuvan-mahistr' }
    ]
  },
  '/iesk': {
    emblem: '/images/institutes/iesk.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.т.н., проф.', directorTitleEn: 'Dr.Sc., Prof.',
    directorNameUk: 'Маляр Андрій Васильович', directorNameEn: 'Andrii Maliar',
    buildingUk: 'вул. С. Бандери, 12, Головний корпус, кім. 127',
    buildingEn: '12 S. Bandery St., Main Building, Room 127',
    emails: ['iesk.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-24-68', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(098) 399-11-37', labelUk: 'Дирекція', labelEn: 'Administration' }
    ],
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/iesk.lpnu', label: 'Facebook' }],
    overviewUk: 'Енергетична стійкість країни, електроенергетичні системи, електромеханіка, комп’ютерно-інтегроване керування, теплові та атомні електростанції.',
    overviewEn: 'National energy resilience, power systems, electromechanical engineering, integrated automation, and thermal/nuclear power plants.',
    departments: [
      { code: 'АВКТ', slug: 'avkt', officialUrl: 'https://lpnu.ua/avkt', nameUk: 'Кафедра автоматизації та комп’ютерно-інтегрованих технологій', nameEn: 'Department of Automation and Computer-Integrated Technologies' },
      { code: 'ЕЕС', slug: 'ees', officialUrl: 'https://lpnu.ua/ees', nameUk: 'Кафедра електроенергетичних систем', nameEn: 'Department of Electrical Power Systems' },
      { code: 'ЕМС', slug: 'ems', officialUrl: 'https://lpnu.ua/ems', nameUk: 'Кафедра електромеханічних та електротехнічних систем', nameEn: 'Department of Electromechanical and Electrotechnical Systems' },
      { code: 'ТЗЕ', slug: 'tze', officialUrl: 'https://lpnu.ua/tze', nameUk: 'Кафедра теоретичної та загальної електротехніки', nameEn: 'Department of Theoretical and General Electrical Engineering' },
      { code: 'ТТАЕ', slug: 'ttae', officialUrl: 'https://lpnu.ua/ttae', nameUk: 'Кафедра теплоенергетики, теплових та атомних електричних станцій', nameEn: 'Department of Thermal and Nuclear Power Plants' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІЕСК (2026)', titleEn: 'IESC Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Офіційна брошура інституту', metaEn: 'PDF · Institute brochure', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/iesk.pdf', downloadable: true },
      { titleUk: 'Освітні програми ІЕСК', titleEn: 'IESC Degree Programs', type: 'PDF', metaUk: 'PDF · Кафедри та напрями підготовки', metaEn: 'PDF · Departments & tracks', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/ieskstorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Сторінка на lpnu.ua', metaEn: 'Official syllabus page', url: 'https://lpnu.ua/iesk/prohramy-vstupnykh-vyprobuvan-mahistr' },
      { titleUk: 'Партнери інституту', titleEn: 'Institute Partners', type: 'LINK', metaUk: 'Енергетичні компанії-партнери', metaEn: 'Industry energy partners', url: 'https://lpnu.ua/iesk/partnery-instytutu-0' }
    ]
  },
  '/imit': {
    emblem: '/images/institutes/imit.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'к.т.н., доцент', directorTitleEn: 'Ph.D., Assoc. Prof.',
    directorNameUk: 'Ройко Юрій Ярославович', directorNameEn: 'Yurii Roiko',
    buildingUk: 'вул. Професорська, 1, 14-й н.к., кім. 68, 66, 71',
    buildingEn: '1 Profesorska St., Building 14, Rooms 68, 66, 71',
    emails: ['imit.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-24-10', labelUk: 'Приймальна директора', labelEn: "Director's Reception" },
      { number: '(032) 258-23-81', labelUk: 'Заступники директора', labelEn: 'Deputy Directors' },
      { number: '(032) 258-21-49', labelUk: 'Деканат магістратури', labelEn: "Master's Dean's Office" },
      { number: '(032) 258-26-11', labelUk: 'Деканат бакалаврату', labelEn: "Bachelor's Dean's Office" },
      { number: '(098) 313-58-61', labelUk: 'Поселення студентів', labelEn: 'Dormitory Coordinator' }
    ],
    socials: [],
    overviewUk: 'Інженерія нового покоління: авіаційне та автомобільне машинобудування, робототехніка виробництва, залізничний і міський транспорт, матеріалознавство.',
    overviewEn: 'Next-generation mechanical, aerospace, and automotive engineering, robotics manufacturing, railway systems, and transport logistics.',
    partner: {
      titleUk: 'Навчальний центр «Львівська політехніка — Академія Бош»',
      titleEn: 'Lviv Polytechnic — Bosch Academy Training Center',
      textUk: 'При інституті діє сертифікований навчальний центр комп’ютерної діагностики транспортних засобів спільно з Robert Bosch, а також програми співпраці з провідними машинобудівними та логістичними підприємствами.',
      textEn: 'IMET hosts the joint Bosch Academy Training Center for computerized automotive diagnostics alongside partnerships with major European engineering and logistics firms.',
      url: 'https://lpnu.ua/imit/partnery-instytutu',
      linkLabelUk: 'Партнери ІМІТ', linkLabelEn: 'IMET Partners'
    },
    departments: [
      { code: 'АВІ', slug: 'avi', officialUrl: 'https://lpnu.ua/avi', nameUk: 'Кафедра авіаційної та виробничої інженерії', nameEn: 'Department of Aviation and Manufacturing Engineering' },
      { code: 'АТ', slug: 'at', officialUrl: 'https://lpnu.ua/at', nameUk: 'Кафедра автомобільного транспорту', nameEn: 'Department of Automotive Transport' },
      { code: 'ЗТ', slug: 'zt', officialUrl: 'https://lpnu.ua/zt', nameUk: 'Кафедра залізничного транспорту', nameEn: 'Department of Railway Transport' },
      { code: 'МІМ', slug: 'mim', officialUrl: 'https://lpnu.ua/mim', nameUk: 'Кафедра матеріалознавства та інженерії матеріалів', nameEn: 'Department of Materials Science and Engineering' },
      { code: 'НЦ КДТЗ', slug: 'nts-kdtz', officialUrl: 'https://lpnu.ua/nts-kdtz', nameUk: 'Навчальний центр комп’ютерної діагностики транспортних засобів «Львівська політехніка — Академія Бош»', nameEn: 'Vehicle Computer Diagnostics Center (LPNU — Bosch Academy)' },
      { code: 'ПМАІ', slug: 'pmai', officialUrl: 'https://lpnu.ua/pmai', nameUk: 'Кафедра проєктування машин та автомобільного інжинірингу', nameEn: 'Department of Machine Design and Automotive Engineering' },
      { code: 'РІТМ', slug: 'ritm', officialUrl: 'https://lpnu.ua/ritm', nameUk: 'Кафедра робототехніки та інтегрованих технологій машинобудування', nameEn: 'Department of Robotics and Integrated Manufacturing Technologies' },
      { code: 'ТМІГ', slug: 'tmih', officialUrl: 'https://lpnu.ua/tmih', nameUk: 'Кафедра технічної механіки та інженерної графіки', nameEn: 'Department of Technical Mechanics and Engineering Graphics' },
      { code: 'ТТ', slug: 'tt', officialUrl: 'https://lpnu.ua/tt', nameUk: 'Кафедра транспортних технологій', nameEn: 'Department of Transport Technologies' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІМІТ (2026)', titleEn: 'IMET Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Загальний буклет інституту', metaEn: 'PDF · Institute overview', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/imit.pdf', downloadable: true },
      { titleUk: 'Стратегія розвитку ІМІТ', titleEn: 'IMET Development Strategy', type: 'PDF', metaUk: 'PDF · Офіційний стратегічний документ', metaEn: 'PDF · Institutional strategy document', url: 'https://lpnu.ua/sites/default/files/groups/2026-07/imitstrategy.pdf', downloadable: true },
      { titleUk: 'Довідник програм ІМІТ', titleEn: 'IMET Degree Programs Guide', type: 'PDF', metaUk: 'PDF · Спеціальності та кафедри', metaEn: 'PDF · Specializations & departments', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/imitstorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Матеріали для вступу в магістратуру', metaEn: 'Graduate admissions syllabi', url: 'https://lpnu.ua/imit/programy-vstupnykh-vyprobuvan-magistr' }
    ]
  }
};
