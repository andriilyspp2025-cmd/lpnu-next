export type FaqCategory = 'nmt' | 'documents' | 'tuition' | 'dorms';

export interface AdmissionsFaqItem {
  id: string;
  category: FaqCategory;
  questionUk: string;
  questionEn: string;
  answerUk: string;
  answerEn: string;
  updatedAt: string;
}

export const ADMISSIONS_FAQ: AdmissionsFaqItem[] = [
  {
    id: 'nmt-formula',
    category: 'nmt',
    questionUk: 'Як обчислюється конкурсний бал НМТ із урахуванням 4-го предмета?',
    questionEn: 'How is the competitive NMT score calculated with the 4th elective subject?',
    answerUk: 'Згідно з офіційною методикою МОН України та Додатком 5 Правил прийому: КБ = (k1·П1 + k2·П2 + k3·П3 + k4·П4) / (k1 + k2 + k3 + (k4_max + k4) / 2) × РК × ГК, де k4_max — максимальний ваговий коефіцієнт 4-го предмета саме для обраної спеціальності.',
    answerEn: 'Under Ukrainian Ministry of Education rules and LPNU Dodatok 5: Score = (k1·S1 + k2·S2 + k3·S3 + k4·S4) / (k1 + k2 + k3 + (k4_max + k4) / 2) × RC × BC, where k4_max is the maximum possible 4th-subject weight for that track.',
    updatedAt: '2026-12-18'
  },
  {
    id: 'sector-boost',
    category: 'nmt',
    questionUk: 'Коли нараховується галузевий коефіцієнт (ГК = 1.02)?',
    questionEn: 'When does the 1.02 sector boost apply?',
    answerUk: 'ГК = 1.02 застосовується виключно для заяв із пріоритетністю 1 або 2 на спеціальності, яким надається особлива підтримка держави (Додаток 7): зокрема енергетика, прикладна механіка, авіаційна та ракетно-космічна техніка, будівництво, електроніка й автоматизація.',
    answerEn: 'The 1.02 multiplier applies exclusively to Priority 1 or Priority 2 applications in state-supported engineering tracks listed in Dodatok 7 (power engineering, applied mechanics, aviation, civil engineering, electronics, automation).',
    updatedAt: '2026-12-18'
  },
  {
    id: 'thresholds',
    category: 'nmt',
    questionUk: 'Які мінімальні порогові бали діють для бюджетних та регульованих спеціальностей?',
    questionEn: 'What minimum score thresholds apply for state-funded and regulated tracks?',
    answerUk: 'Базовий поріг для участі в конкурсі на бюджетні місця становить 130 балів, а для спеціальностей «Право», «Міжнародні відносини», «Публічне управління», «Фармація» та топових ІТ-програм діють підвищені галузеві пороги (140–150 балів за окремими предметами або загальним КБ).',
    answerEn: 'The baseline budget threshold is 130 points; Law, International Relations, Public Management, Pharmacy, and select Computer Science tracks enforce higher minimum thresholds (140–150 points).',
    updatedAt: '2026-12-18'
  },
  {
    id: 'creative-exam',
    category: 'nmt',
    questionUk: 'Як відбувається вступ на архітектуру та дизайн (творчий конкурс)?',
    questionEn: 'How do Architecture and Design admissions include a Creative Competition?',
    answerUk: 'Для спеціальностей G17 «Архітектура та містобудування» та B2 «Дизайн» обов’язковим є очний або затверджений творчий конкурс (вага kt = 0.7 у формулі, мінімум 124 бали), що поєднується з результатами НМТ.',
    answerEn: 'Tracks G17 Architecture and B2 Design require a formal Creative Competition (weight kt = 0.7 in the composite formula, minimum 124 points) combined with NMT exam results.',
    updatedAt: '2026-12-18'
  },
  {
    id: 'edbo-filing',
    category: 'documents',
    questionUk: 'Де подавати електронну заяву на вступ до Львівської політехніки?',
    questionEn: 'Where do applicants submit electronic applications to Lviv Polytechnic?',
    answerUk: 'Усі електронні заяви подаються через особистий кабінет вступника в ЄДЕБО на офіційному державному порталі vstup.edbo.gov.ua з вибором конкурсних пропозицій Національного університету «Львівська політехніка».',
    answerEn: 'All applications are submitted through the national Unified State Electronic Database on Education (EDBO) portal at vstup.edbo.gov.ua selecting Lviv Polytechnic tracks.',
    updatedAt: '2026-12-18'
  },
  {
    id: 'tuition-cost',
    category: 'tuition',
    questionUk: 'Яка орієнтовна вартість навчання на контрактній формі та чи є освітні гранти?',
    questionEn: 'What is the indicative annual tuition fee and are state grants available?',
    answerUk: 'Орієнтовна річна вартість контрактного навчання на денній формі становить від 38 000–52 000 грн для інженерних спеціальностей, 69 000–75 000 грн для права та менеджменту й 85 000–102 000 грн для ІТ-програм. Вступники з високими балами НМТ претендують на державні гранти співфінансування.',
    answerEn: 'Indicative full-time contract tuition ranges from 38,000–52,000 UAH/yr in engineering and 69,000–75,000 UAH/yr in law/management up to 85,000–102,000 UAH/yr in computer science. High-scoring applicants qualify for state co-financing grants.',
    updatedAt: '2026-12-18'
  },
  {
    id: 'dorms-housing',
    category: 'dorms',
    questionUk: 'Як першокурсники отримують місце в гуртожитку?',
    questionEn: 'How do incoming first-year students apply for dormitory housing?',
    answerUk: 'Потребу в гуртожитку зазначають під час підтвердження місця навчання в кабінеті вступника. Розподіл у 18 гуртожитках студмістечка (зони вул. Лукаша, Сахарова та Лазаренка) координують деканати інститутів спільно з Колегією студентів і дирекцією студмістечка (вул. М. Лукаша, 1).',
    answerEn: 'Applicants indicate housing needs upon enrollment confirmation. Placements across LPNU dormitories (Lukasha, Sakharova, Lazarenka zones) are coordinated by institute dean offices with Student Board oversight.',
    updatedAt: '2026-12-18'
  },
  {
    id: 'admissions-office',
    category: 'documents',
    questionUk: 'Як зв’язатися з Приймальною комісією для індивідуальної консультації?',
    questionEn: 'How can applicants contact the LPNU Admissions Office directly?',
    answerUk: 'Приймальна комісія працює за адресою: 79013, м. Львів, вул. Степана Бандери, 12 (Головний корпус, ауд. 114), електронна пошта entrance@lpnu.ua, інформаційний портал vstup.lpnu.ua.',
    answerEn: 'Visit Room 114 in the Main Building (12 Stepana Bandery St., Lviv, 79013), email entrance@lpnu.ua, or check updates at vstup.lpnu.ua.',
    updatedAt: '2026-12-18'
  }
];
