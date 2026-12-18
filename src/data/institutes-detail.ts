import { INSTITUTES, type InstituteItem } from '@/lib/data/institutes';

export interface InstituteDetail extends InstituteItem {
  buildingUk: string;
  buildingEn: string;
  email: string;
  phone: string;
  overviewUk: string;
  overviewEn: string;
  departmentsUk: string[];
  departmentsEn: string[];
}

const META: Record<string, Omit<InstituteDetail, keyof InstituteItem>> = {
  '/ikni': {
    buildingUk: 'V навчальний корпус, вул. С. Бандери, 28а', buildingEn: 'Academic Building V, 28a S. Bandery St.',
    email: 'ikni@lpnu.ua', phone: '+38 032 258-24-04',
    overviewUk: 'Флагманський ІТ-інститут Політехніки, що готує інженерів програмного забезпечення, дослідників ШІ, архітекторів систем та аналітиків даних у тісній співпраці з технологічними компаніями.',
    overviewEn: 'LPNU flagship computing institute training software engineers, AI researchers, system architects, and data scientists alongside global tech partners.',
    departmentsUk: ['Кафедра програмного забезпечення', 'Кафедра систем штучного інтелекту', 'Кафедра інформаційних систем та мереж', 'Кафедра автоматизованих систем управління', 'Кафедра прикладної лінгвістики'],
    departmentsEn: ['Software Engineering', 'Artificial Intelligence Systems', 'Information Systems and Networks', 'Automated Control Systems', 'Applied Linguistics']
  },
  '/ikta': {
    buildingUk: 'I навчальний корпус, вул. Карпінського, 2/4', buildingEn: 'Academic Building I, 2/4 Karpinskoho St.',
    email: 'ikta@lpnu.ua', phone: '+38 032 258-21-96',
    overviewUk: 'Провідний центр із кібербезпеки, комп’ютерної інженерії, промислової робототехніки, безпілотних систем та метрологічного забезпечення.',
    overviewEn: 'Leading hub for cybersecurity, hardware engineering, industrial robotics, autonomous systems, and precision metrology.',
    departmentsUk: ['Кафедра захисту інформації', 'Кафедра спеціалізованих комп’ютерних систем', 'Кафедра електронних обчислювальних машин', 'Кафедра робототехніки та автоматизації', 'Кафедра інформаційно-вимірювальних технологій'],
    departmentsEn: ['Information Protection', 'Specialized Computer Systems', 'Computer Engineering', 'Robotics and Automation', 'Information-Measuring Technologies']
  },
  '/ikte': {
    buildingUk: 'XI навчальний корпус, вул. Професорська, 2', buildingEn: 'Academic Building XI, 2 Profesorska St.',
    email: 'ikte@lpnu.ua', phone: '+38 032 258-26-41',
    overviewUk: 'Інститут телекомунікацій нового покоління, фотоніки, мікроелектроніки, IoT та радіоінженерних розробок.',
    overviewEn: 'Institute dedicated to 5G/6G telecommunications, photonics, microelectronics, IoT hardware, and RF engineering.',
    departmentsUk: ['Кафедра телекомунікацій', 'Кафедра електронної інженерії', 'Кафедра радіоелектронних пристроїв та систем', 'Кафедра напівпровідникової електроніки'],
    departmentsEn: ['Telecommunications', 'Electronic Engineering', 'Radio Electronic Devices', 'Semiconductor Electronics']
  },
  '/imfn': {
    buildingUk: 'IV навчальний корпус, вул. Митрополита Андрея, 5', buildingEn: 'Academic Building IV, 5 Mytropolyta Andreia St.',
    email: 'imfn@lpnu.ua', phone: '+38 032 258-23-71',
    overviewUk: 'Фундаментальна математична і фізична база університету: чисельне моделювання, наноматеріали, прикладна механіка та науковий аналіз.',
    overviewEn: 'LPNU cornerstone for applied mathematics, computational physics, nanomaterials, and foundational natural sciences.',
    departmentsUk: ['Кафедра прикладної математики', 'Кафедра вищої математики', 'Кафедра прикладної фізики і наноматеріалознавства', 'Кафедра обчислювальної математики та програмування'],
    departmentsEn: ['Applied Mathematics', 'Higher Mathematics', 'Applied Physics & Nanomaterials', 'Computational Mathematics']
  },
  '/iard': {
    buildingUk: 'Головний корпус, вул. С. Бандери, 12', buildingEn: 'Main Building, 12 S. Bandery St.',
    email: 'iard@lpnu.ua', phone: '+38 032 258-26-28',
    overviewUk: 'Одна з найстаріших архітектурних шкіл Європи: містобудування, реставрація історичної спадщини, дизайн середовища та сучасна повоєнна відбудова міст.',
    overviewEn: 'Historic European school of architecture, urban design, heritage conservation, spatial design, and sustainable post-war urban recovery.',
    departmentsUk: ['Кафедра архітектурного проєктування', 'Кафедра містобудування', 'Кафедра архітектури та реставрації', 'Кафедра дизайну та основ архітектури'],
    departmentsEn: ['Architectural Design', 'Urban Planning and Design', 'Architecture and Conservation', 'Design and Architectural Fundamentals']
  },
  '/ibib': {
    buildingUk: 'II навчальний корпус, вул. Старосольських, 6', buildingEn: 'Academic Building II, 6 Starosolskykh St.',
    email: 'ibib@lpnu.ua', phone: '+38 032 258-21-54',
    overviewUk: 'Інженерія мостів, несучих конструкцій, BIM-моделювання, гідротехніки, водної інфраструктури та промислової безпеки.',
    overviewEn: 'Structural engineering, bridge design, BIM workflows, hydraulic infrastructure, and environmental safety.',
    departmentsUk: ['Кафедра будівельних конструкцій та мостів', 'Кафедра будівельного виробництва', 'Кафедра гідротехніки і водної інженерії', 'Кафедра цивільної безпеки'],
    departmentsEn: ['Building Structures & Bridges', 'Construction Engineering', 'Hydraulics and Water Engineering', 'Civil Safety']
  },
  '/igdg': {
    buildingUk: 'II навчальний корпус, вул. Старосольських, 6', buildingEn: 'Academic Building II, 6 Starosolskykh St.',
    email: 'igdg@lpnu.ua', phone: '+38 032 258-26-98',
    overviewUk: 'Єдиний спеціалізований інститут геодезії в Україні: космічна геодезія, ГІС, фотограмметрія, дистанційне зондування та моніторинг довкілля.',
    overviewEn: 'Ukraine’s dedicated Geodesy institute specializing in satellite geodesy, GIS, UAV photogrammetry, and earth observation.',
    departmentsUk: ['Кафедра вищої геодезії та астрономії', 'Кафедра картографії та геопросторового моделювання', 'Кафедра інженерної геодезії', 'Кафедра кадастру територій'],
    departmentsEn: ['Higher Geodesy and Astronomy', 'Cartography & Geospatial Modeling', 'Engineering Geodesy', 'Land Cadastre']
  },
  '/iesk': {
    buildingUk: 'VI навчальний корпус, пл. Святого Юра, 1', buildingEn: 'Academic Building VI, 1 St. George Sq.',
    email: 'iesk@lpnu.ua', phone: '+38 032 258-22-40',
    overviewUk: 'Енергетична стійкість, розумні електромережі, відновлювані джерела, теплоенергетика та автоматизація електромеханічних комплексів.',
    overviewEn: 'Energy resilience, Smart Grids, renewable power systems, thermal engineering, and automated drives.',
    departmentsUk: ['Кафедра електроенергетики та систем управління', 'Кафедра електричних станцій', 'Кафедра електромеханотроніки та комп’ютеризованих електромеханічних систем', 'Кафедра теплоенергетики, теплових та атомних електричних станцій'],
    departmentsEn: ['Power Engineering & Control', 'Power Plants', 'Electromechatronics', 'Thermal and Nuclear Power Plants']
  },
  '/imit': {
    buildingUk: 'XIV навчальний корпус, вул. Професорська, 1', buildingEn: 'Academic Building XIV, 1 Profesorska St.',
    email: 'imit@lpnu.ua', phone: '+38 032 258-25-21',
    overviewUk: 'Машинобудування нового покоління, прикладна механіка, адитивні технології, транспортна логістика та технології зварювання.',
    overviewEn: 'Next-generation mechanical engineering, CAE simulation, additive manufacturing, transport systems, and logistics.',
    departmentsUk: ['Кафедра проєктування та експлуатації машин', 'Кафедра механіки та автоматизації машинобудування', 'Кафедра транспортних технологій', 'Кафедра зварювального виробництва'],
    departmentsEn: ['Machine Design and Operation', 'Mechanics & Machine Automation', 'Transport Technologies', 'Welding Engineering']
  },
  '/ikhkht': {
    buildingUk: 'IX навчальний корпус, пл. Святого Юра, 9', buildingEn: 'Academic Building IX, 9 St. George Sq.',
    email: 'ikhkht@lpnu.ua', phone: '+38 032 258-23-10',
    overviewUk: 'Хімічна інженерія, синтез фармацевтичних субстанцій, біотехнології, харчова безпека, екологія та композитні матеріали.',
    overviewEn: 'Chemical engineering, pharmaceutical synthesis, biotechnology, sustainable materials, and environmental science.',
    departmentsUk: ['Кафедра технології біологічно активних сполук, фармації та біотехнології', 'Кафедра органічної хімії', 'Кафедра хімічної інженерії', 'Кафедра екології та збалансованого природокористування'],
    departmentsEn: ['Biotechnology & Pharmacy', 'Organic Chemistry', 'Chemical Engineering', 'Ecology & Sustainable Nature Management']
  },
  '/ipmt': {
    buildingUk: 'Навчальний корпус УАД, вул. Під Голоском, 19', buildingEn: 'Printing Campus, 19 Pid Holoskom St.',
    email: 'ipmt@lpnu.ua', phone: '+38 032 242-23-40',
    overviewUk: 'Спадкоємець традицій друкарства у складі Політехніки: графічний дизайн, цифрові медіа, інженерія паковання та видавнича справа.',
    overviewEn: 'Media engineering, editorial graphic design, digital publishing, packaging tech, and print production.',
    departmentsUk: ['Кафедра книжкової та станкової графіки', 'Кафедра технології друкованих видань та паковань', 'Кафедра медіакомунікацій', 'Кафедра комп’ютеризованих комплексів поліграфічного і пакувального виробництв'],
    departmentsEn: ['Book & Graphic Design', 'Print Media & Packaging Tech', 'Media Communications', 'Automated Printing Systems']
  },
  '/inem': {
    buildingUk: 'IV навчальний корпус, вул. Митрополита Андрея, 5', buildingEn: 'Academic Building IV, 5 Mytropolyta Andreia St.',
    email: 'inem@lpnu.ua', phone: '+38 032 258-21-75',
    overviewUk: 'Найбільший економіко-управлінський інститут Західної України: бізнес-аналітика, корпоративні фінанси, маркетинг та менеджмент технологічних компаній.',
    overviewEn: 'Western Ukraine’s flagship school of economics, corporate finance, digital marketing, and tech enterprise management.',
    departmentsUk: ['Кафедра менеджменту і міжнародного підприємництва', 'Кафедра економіки підприємства та інвестицій', 'Кафедра фінансів', 'Кафедра маркетингу і логістики'],
    departmentsEn: ['Management & International Business', 'Enterprise Economics & Investments', 'Finance', 'Marketing and Logistics']
  },
  '/ivbi': {
    buildingUk: 'Навчальний корпус, вул. Зарицьких, 24', buildingEn: 'Academic Building, 24 Zarytskykh St.',
    email: 'ivbi@lpnu.ua', phone: '+38 032 258-27-14',
    overviewUk: 'Підготовка управлінців для державного сектору, відбудови громад, цифрового врядування та туристичної індустрії.',
    overviewEn: 'Training leaders for public administration, regional recovery, e-governance, and sustainable tourism.',
    departmentsUk: ['Кафедра адміністративного та фінансового менеджменту', 'Кафедра теоретичної та прикладної економіки', 'Кафедра туризму', 'Кафедра регіонального та місцевого розвитку'],
    departmentsEn: ['Administrative & Financial Management', 'Applied Economics', 'Tourism', 'Regional and Local Development']
  },
  '/igsn': {
    buildingUk: 'Головний корпус, вул. С. Бандери, 12', buildingEn: 'Main Building, 12 S. Bandery St.',
    email: 'igsn@lpnu.ua', phone: '+38 032 258-21-60',
    overviewUk: 'Міжнародні відносини, дипломатія ЄС, політологія, іноземні мови та міждисциплінарна гуманітаристика в технічному університеті.',
    overviewEn: 'International relations, EU diplomacy, political science, foreign languages, and humanities research.',
    departmentsUk: ['Кафедра політології та міжнародних відносин', 'Кафедра іноземних мов', 'Кафедра соціології та соціальної роботи', 'Кафедра історії, музеєзнавства та культурної спадщини'],
    departmentsEn: ['Political Science & IR', 'Foreign Languages', 'Sociology and Social Work', 'History & Cultural Heritage']
  },
  '/ippo': {
    buildingUk: 'Навчальний корпус, вул. Князя Романа, 1–3', buildingEn: 'Academic Building, 1–3 Kniazia Romana St.',
    email: 'ippo@lpnu.ua', phone: '+38 032 258-27-80',
    overviewUk: 'Правнича школа, IT-право, психологічна наука, ветеранська реабілітація, журналістика та інноваційна педагогіка.',
    overviewEn: 'School of law, tech regulation, psychology, veteran mental health, journalism, and educational innovation.',
    departmentsUk: ['Кафедра теорії права та конституціоналізму', 'Кафедра цивільного права та процесу', 'Кафедра теоретичної та практичної психології', 'Кафедра журналістики та засобів масової комунікації'],
    departmentsEn: ['Constitutional & Legal Theory', 'Civil Law and Procedure', 'Psychology', 'Journalism and Mass Communication']
  },
  '/ipro': {
    buildingUk: 'Навчальний корпус, вул. Горбачевського, 18', buildingEn: 'Academic Building, 18 Horbachevskoho St.',
    email: 'ipro@lpnu.ua', phone: '+38 032 258-29-12',
    overviewUk: 'Центр післядипломної освіти, програм подвійного диплому, перекваліфікації дорослих фахівців і професійних сертифікатів для ветеранів.',
    overviewEn: 'Continuing education, executive upskilling, veteran retraining, and dual-career university certificates.',
    departmentsUk: ['Центр підвищення кваліфікації фахівців', 'Відділ програм перепідготовки', 'Лабораторія мікрокредитів та сертифікатних програм'],
    departmentsEn: ['Center for Professional Development', 'Retraining Programs Office', 'Micro-Credentials & Executive Certificates']
  },
  '/miok': {
    buildingUk: 'Навчальний корпус, вул. Князя Романа, 3', buildingEn: 'Academic Building, 3 Kniazia Romana St.',
    email: 'miok@lpnu.ua', phone: '+38 032 258-01-51',
    overviewUk: 'Міжнародний центр україністики, дослідження міграційних процесів, освітньої дипломатії та партнерських мереж світової української діаспори.',
    overviewEn: 'International research institute connecting Lviv Polytechnic with global Ukrainian communities through language, culture, and education.',
    departmentsUk: ['Відділ діаспорних та міграційних досліджень', 'Методичний центр україністики та освітніх програм', 'Лабораторія міжнародної освітньої дипломатії'],
    departmentsEn: ['Diaspora & Migration Studies', 'Ukrainian Language Methodology', 'Educational Diplomacy Lab']
  }
};

export const INSTITUTE_DETAILS: InstituteDetail[] = INSTITUTES.map((inst) => ({
  ...inst,
  ...(META[inst.slug] ?? META['/ikni'])
}));

export function getInstituteDetail(slug: string): InstituteDetail | undefined {
  const normalized = slug.startsWith('/') ? slug : `/${slug}`;
  return INSTITUTE_DETAILS.find((i) => i.slug === normalized);
}
