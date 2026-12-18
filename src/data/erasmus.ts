export interface ErasmusProject {
  id: string;
  acronym: string;
  program: string;
  titleUk: string;
  titleEn: string;
  focusUk: string;
  focusEn: string;
  url: string;
}

export const ERASMUS_PROJECTS: ErasmusProject[] = [
  {
    id: 'optima',
    acronym: 'OPTIMA',
    program: 'Erasmus+ CBHE',
    titleUk: 'Відкриті практики, прозорість та доброчесність для сучасної вищої школи',
    titleEn: 'Open Practices, Transparency and Integrity for Modern Academia',
    focusUk: 'Відкрита наука, академічна доброчесність та рецензування досліджень.',
    focusEn: 'Open science, research integrity, and transparent peer review.',
    url: 'https://lpnu.ua/optima'
  },
  {
    id: 'eduqas',
    acronym: 'EDUQAS',
    program: 'Erasmus+ CBHE',
    titleUk: 'Забезпечення якості освіти через співпрацю університету, бізнесу та уряду',
    titleEn: 'Quality Assurance System via University-Business-Government Cooperation',
    focusUk: 'Стандарти якості вищої освіти та партнерство з індустрією.',
    focusEn: 'Higher education quality benchmarks and industry partnerships.',
    url: 'https://lpnu.ua/eduqas'
  },
  {
    id: 'trustai',
    acronym: 'TRUSTAI',
    program: 'Erasmus+ Jean Monnet',
    titleUk: 'Надійний штучний інтелект: європейський підхід',
    titleEn: 'Trustworthy Artificial Intelligence: European Approach',
    focusUk: 'Етика ШІ, регулювання ЄС та прозорі моделі машинного навчання.',
    focusEn: 'AI ethics, EU AI Act alignment, and explainable ML systems.',
    url: 'https://lpnu.ua/trustai'
  },
  {
    id: 'ar4edu',
    acronym: 'AR4EDU',
    program: 'Erasmus+ Jean Monnet',
    titleUk: 'Доповнена реальність для освіти: впровадження європейського досвіду',
    titleEn: 'Augmented Reality for Education: EU Best Practices',
    focusUk: 'Імерсивні лабораторії, AR/VR-методики та цифрова педагогіка.',
    focusEn: 'Immersive laboratories, AR/VR curricula, and digital pedagogy.',
    url: 'https://lpnu.ua/ar4edu'
  },
  {
    id: 'sustain',
    acronym: 'SUSTAIN',
    program: 'Erasmus+ Jean Monnet',
    titleUk: 'Економіка сталого розвитку в контексті діджиталізації: досвід ЄС',
    titleEn: 'Sustainable Development Economics in Digital Transformation',
    focusUk: 'Зелений перехід, циркулярна економіка та цифрова аналітика.',
    focusEn: 'Green transition, circular economics, and digital sustainability.',
    url: 'https://lpnu.ua/sustain'
  },
  {
    id: 'digiskills',
    acronym: 'DIGISKILLS',
    program: 'Erasmus+ CBHE',
    titleUk: 'Посилення цифрових навичок у вищій освіті у водному секторі',
    titleEn: 'Strengthening Digital Skills in Higher Education for the Water Sector',
    focusUk: 'ГІС-моніторинг, екологічні дані та водна інженерія.',
    focusEn: 'Geospatial monitoring, environmental data, and water engineering.',
    url: 'https://lpnu.ua/digiskills'
  },
  {
    id: 'merit-mint',
    acronym: 'MERIT-MINT',
    program: 'Erasmus+ CBHE',
    titleUk: 'Мехатроніка, енергетика, робототехніка та інноваційні технології з Україною',
    titleEn: 'Mechatronics, Energy, Robotics & Innovative Tech with Ukraine',
    focusUk: 'Спільні інженерні модулі з ЄС для відбудови промисловості.',
    focusEn: 'Joint EU engineering tracks supporting industrial recovery.',
    url: 'https://lpnu.ua/merit-mint-ukraine'
  },
  {
    id: 'digitaldoc',
    acronym: 'DigitalDoc',
    program: 'Erasmus+ Jean Monnet',
    titleUk: 'Доктор філософії в Європейському дослідницькому просторі',
    titleEn: 'Doctoral Researchers in the European Research Area',
    focusUk: 'Цифрові компетентності, науковий брендинг і відкрита наука для PhD.',
    focusEn: 'Digital fluency, scholarly identity, and open science for PhDs.',
    url: 'https://lpnu.ua/digitaldoc'
  },
  {
    id: 'cybereu-lit',
    acronym: 'CyberEU-Lit',
    program: 'Erasmus+ Jean Monnet',
    titleUk: 'Цифрова безпека та кіберобізнаність у контексті ЄС',
    titleEn: 'EU Digital Security and Cyber Literacy',
    focusUk: 'Кібергігієна, захист критичної інфраструктури та європейські норми.',
    focusEn: 'Cyber resilience, critical infrastructure security, and EU policy.',
    url: 'https://lpnu.ua/cybereu-lit-jean-monnet'
  },
  {
    id: 'edih',
    acronym: 'West Ukraine EDIH',
    program: 'Digital Europe',
    titleUk: 'Європейський цифровий інноваційний хаб Західної України',
    titleEn: 'European Digital Innovation Hub for Western Ukraine',
    focusUk: 'Цифрова трансформація МСП, тестування інновацій та гранти.',
    focusEn: 'SME digital transformation, test-before-invest labs, and scaling.',
    url: 'https://lpnu.ua/edih-west-ukraine-edih'
  },
  {
    id: 'zebai',
    acronym: 'ZEBAI',
    program: 'Horizon Europe',
    titleUk: 'Проєктування будівель із нульовим викидом із використанням ШІ',
    titleEn: 'AI-Enhanced Design of Cost-Effective Zero-Emission Buildings',
    focusUk: 'Енергоефективна архітектура, BIM-моделі та оптимізація викидів.',
    focusEn: 'Net-zero architecture, BIM workflows, and carbon optimization.',
    url: 'https://lpnu.ua/zebai'
  },
  {
    id: 'trustparency',
    acronym: 'TRUSTparency',
    program: 'Horizon Europe',
    titleUk: 'Підвищення відтворюваності та прозорості наукових досліджень',
    titleEn: 'Building Transparent & Reproducible Research Ecosystems',
    focusUk: 'Глобальна федерація відтворюваності та відкриті наукові дані.',
    focusEn: 'Reproducibility networks and interoperable open research data.',
    url: 'https://lpnu.ua/trustparency'
  }
];
