import type { InstituteRecord } from './institute-types';

export const RECORDS_B: Record<string, InstituteRecord> = {
  '/ikhkht': {
    emblem: '/images/institutes/ikhkht.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.т.н., проф.', directorTitleEn: 'Dr.Sc., Prof.',
    directorNameUk: 'Дзіняк Богдан Остапович', directorNameEn: 'Bohdan Dziniak',
    buildingUk: 'пл. Святого Юра, 9, 9-й н.к., кім. 121',
    buildingEn: '9 St. George Sq., Building 9, Room 121',
    emails: ['IXXT.dept@lpnu.ua', 'bohdan.o.dziniak@lpnu.ua'],
    phones: [
      { number: '(032) 258-23-10', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(032) 258-22-15', labelUk: 'Приймальна', labelEn: 'Reception' },
      { number: '(096) 233-15-36', labelUk: 'Дирекція', labelEn: 'Directorate' }
    ],
    socials: [
      { platform: 'website', url: 'http://icct.org.ua', label: 'icct.org.ua' },
      { platform: 'facebook', url: 'https://www.facebook.com/icct.org.ua/', label: 'Facebook' },
      { platform: 'instagram', url: 'https://www.instagram.com/i_c_c_t/', label: 'Instagram' },
      { platform: 'youtube', url: 'https://www.youtube.com/channel/UCt1oZouIN30DVthLbM7X9ow/', label: 'YouTube' },
      { platform: 'tiktok', url: 'https://www.tiktok.com/@icct_lpnu', label: 'TikTok' },
      { platform: 'whatsapp', url: 'https://whatsapp.com/channel/0029Var7plt7tkj9rUH68F3u', label: 'WhatsApp' }
    ],
    overviewUk: 'Хімічна інженерія, синтез фармацевтичних субстанцій, біотехнології, переробка полімерів, нафтогазові технології, екологічна безпека та матеріалознавство.',
    overviewEn: 'Chemical engineering, pharmaceutical synthesis, biotechnology, polymer processing, energy fuels, and environmental protection.',
    partner: {
      titleUk: 'Проєкт «До вершин з РОШЕН» та індустріальне партнерство',
      titleEn: '"To the Heights with ROSHEN" & Industry Labs',
      textUk: 'Спільні освітні програми з харчових технологій і фармації, дослідна лабораторія НДЛ-5 полімерів медичного призначення та міжнародна академічна мобільність для студентів ІХХТ.',
      textEn: 'Joint food & pharmaceutical technology programs alongside Research Lab NDL-5 for biomedical polymers and international student mobility.',
      url: 'http://icct.org.ua',
      linkLabelUk: 'Портал ІХХТ', linkLabelEn: 'ICCT Portal'
    },
    departments: [
      { code: 'ЕБПД', slug: 'ebpd', officialUrl: 'https://lpnu.ua/ebpd', nameUk: 'Кафедра екологічної безпеки та природоохоронної діяльності', nameEn: 'Department of Environmental Safety and Nature Protection' },
      { code: 'ЕЗП', slug: 'ezp', officialUrl: 'https://lpnu.ua/ezp', nameUk: 'Кафедра екології та збалансованого природокористування', nameEn: 'Department of Ecology and Sustainable Nature Management' },
      { code: 'НДЛ-5', slug: 'ndl-5', officialUrl: 'https://lpnu.ua/ndl-5', nameUk: 'НДЛ-5 Центр дослідження полімерів та виробів медичного призначення', nameEn: 'NDL-5 Polymers & Medical Devices Research Lab' },
      { code: 'ОХ', slug: 'okh', officialUrl: 'https://lpnu.ua/okh', nameUk: 'Кафедра органічної хімії', nameEn: 'Department of Organic Chemistry' },
      { code: 'ТБСФБ', slug: 'tbsfb', officialUrl: 'https://lpnu.ua/tbsfb', nameUk: 'Кафедра технології біологічно активних сполук, фармації та біотехнології', nameEn: 'Department of Biotechnology, Pharmacy & Biologically Active Compounds' },
      { code: 'ТОП', slug: 'top', officialUrl: 'https://lpnu.ua/top', nameUk: 'Кафедра технології органічних продуктів', nameEn: 'Department of Organic Products Technology' },
      { code: 'ФАЗХ', slug: 'fazh', officialUrl: 'https://lpnu.ua/fazh', nameUk: 'Кафедра фізичної, аналітичної та загальної хімії', nameEn: 'Department of Physical, Analytical and General Chemistry' },
      { code: 'ХІ', slug: 'hi', officialUrl: 'https://lpnu.ua/hi', nameUk: 'Кафедра хімічної інженерії', nameEn: 'Department of Chemical Engineering' },
      { code: 'ХТНГ', slug: 'khtnh', officialUrl: 'https://lpnu.ua/khtnh', nameUk: 'Кафедра хімічної технології переробки нафти та газу', nameEn: 'Department of Oil and Gas Processing Technology' },
      { code: 'ХТНР', slug: 'htnr', officialUrl: 'https://lpnu.ua/htnr', nameUk: 'Кафедра хімії і технології неорганічних речовин', nameEn: 'Department of Chemistry and Technology of Inorganic Substances' },
      { code: 'ХТПП', slug: 'htpp', officialUrl: 'https://lpnu.ua/htpp', nameUk: 'Кафедра хімічної технології переробки пластмас', nameEn: 'Department of Plastics Processing Technology' },
      { code: 'ХТС', slug: 'hts', officialUrl: 'https://lpnu.ua/hts', nameUk: 'Кафедра хімічної технології силікатів', nameEn: 'Department of Silicates Technology' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІХХТ (2026)', titleEn: 'ICCT Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Загальна брошура інституту', metaEn: 'PDF · Official brochure', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/ihht.pdf', downloadable: true },
      { titleUk: 'Освітні програми ІХХТ', titleEn: 'ICCT Programs Directory', type: 'PDF', metaUk: 'PDF · Перелік програм та кафедр', metaEn: 'PDF · Programs & departments', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/fkhkhtstorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Вступні іспити магістратури', metaEn: 'Master admissions syllabi', url: 'https://lpnu.ua/ikhkht/prohramy-vstupnykh-vyprobuvan-mahistr' },
      { titleUk: 'Ознайомча інформація про інститут', titleEn: 'Institute Overview', type: 'LINK', metaUk: 'Опис на lpnu.ua', metaEn: 'Details on lpnu.ua', url: 'https://lpnu.ua/ikhkht/oznaiomcha-informatsiia-pro-instytut' }
    ]
  },
  '/ipmt': {
    emblem: '/images/institutes/ipmt.svg',
    directorRoleUk: 'Директорка інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'к.е.н., доц.', directorTitleEn: 'Ph.D., Assoc. Prof.',
    directorNameUk: 'Стеців Леся Петрівна', directorNameEn: 'Lesia Stetsiv',
    buildingUk: 'вул. Під Голоском, 19, кім. 228',
    buildingEn: '19 Pid Holoskom St., Room 228',
    emails: ['ipmt.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-05-80', labelUk: 'Приймальна директора', labelEn: "Director's Reception" },
      { number: '(097) 095-41-55', labelUk: 'Дирекція', labelEn: 'Directorate' },
      { number: '(032) 258-05-85', labelUk: 'Адміністрація', labelEn: 'Administration' },
      { number: '(032) 242-23-41', labelUk: 'Аспірантура', labelEn: 'Postgraduate Office' },
      { number: '(032) 258-05-86', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(032) 258-05-87', labelUk: 'Деканат', labelEn: "Dean's Office" }
    ],
    socials: [],
    overviewUk: 'Графіка та мистецтво книги, цифрові мультимедійні технології, медійні та видавничо-поліграфічні комплекси й технології паковань.',
    overviewEn: 'Book design & graphic arts, multimedia production, automated printing complexes, publishing, and packaging technologies.',
    departments: [
      { code: 'ГМК', slug: 'hmk', officialUrl: 'https://lpnu.ua/hmk', nameUk: 'Кафедра графіки та мистецтва книги', nameEn: 'Department of Graphics and Book Art' },
      { code: 'КППВ', slug: 'kppv', officialUrl: 'https://lpnu.ua/kppv', nameUk: 'Кафедра комп’ютеризованих комплексів поліграфічних та пакувальних виробництв', nameEn: 'Department of Computerized Printing and Packaging Systems' },
      { code: 'КТВП', slug: 'ktvp', officialUrl: 'https://lpnu.ua/ktvp', nameUk: 'Кафедра комп’ютерних технологій у видавничо-поліграфічних процесах', nameEn: 'Department of Computer Technologies in Publishing & Printing' },
      { code: 'МІКС', slug: 'miks', officialUrl: 'https://lpnu.ua/miks', nameUk: 'Кафедра медійних технологій, інформаційної та книжкової справи', nameEn: 'Department of Media Technologies, Information and Book Science' },
      { code: 'ММВП', slug: 'mmvp', officialUrl: 'https://lpnu.ua/mmvp', nameUk: 'Кафедра менеджменту та маркетингу у видавничо-поліграфічній справі', nameEn: 'Department of Management and Marketing in Publishing & Printing' },
      { code: 'МТ', slug: 'mt', officialUrl: 'https://lpnu.ua/mt', nameUk: 'Кафедра мультимедійних технологій', nameEn: 'Department of Multimedia Technologies' },
      { code: 'ПТП', slug: 'ptp', officialUrl: 'https://lpnu.ua/ptp', nameUk: 'Кафедра поліграфічних технологій та паковань', nameEn: 'Department of Printing Technologies and Packaging' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІПМТ (2026)', titleEn: 'IPMT Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Офіційна презентація інституту', metaEn: 'PDF · Institute guide', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/ipmt.pdf', downloadable: true },
      { titleUk: 'Освітні програми ІПМТ', titleEn: 'IPMT Degree Programs', type: 'PDF', metaUk: 'PDF · Спеціальності та кафедри', metaEn: 'PDF · Curricula guide', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/ipmtstorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Офіційна сторінка на lpnu.ua', metaEn: 'Master admissions syllabi', url: 'https://lpnu.ua/ipmt/prohramy-vstupnykh-vyprobuvan-mahistr' }
    ]
  },
  '/inem': {
    emblem: '/images/institutes/inem.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.е.н., проф.', directorTitleEn: 'Dr.Sc., Prof.',
    directorNameUk: 'Гончар Михайло Федорович', directorNameEn: 'Mykhailo Honchar',
    buildingUk: 'вул. Митрополита Андрея, 5, 4-й н.к., кім. 428а',
    buildingEn: '5 Mytropolyta Andreia St., Building 4, Room 428a',
    emails: ['inem.dept@lpnu.ua', 'Mykhailo.F.Honchar@lpnu.ua'],
    phones: [
      { number: '(032) 258-22-10', labelUk: 'Дирекція', labelEn: 'Directorate' },
      { number: '(032) 258-27-95', labelUk: 'Декани', labelEn: 'Deans' },
      { number: '(032) 258-26-93', labelUk: 'Методисти деканатів', labelEn: "Dean's Office Staff" },
      { number: '(098) 313-70-11', labelUk: 'Дирекція (моб.)', labelEn: 'Directorate Mobile' }
    ],
    socials: [],
    overviewUk: 'Найбільший економіко-управлінський інститут Західної України: корпоративні фінанси, логістика, митна діяльність, міжнародний бізнес та маркетинг.',
    overviewEn: 'Western Ukraine’s flagship institute of economics, corporate finance, customs & international business, logistics, and marketing.',
    departments: [
      { code: 'ЕПІ', slug: 'epi', officialUrl: 'https://lpnu.ua/epi', nameUk: 'Кафедра економіки підприємства та інвестицій', nameEn: 'Department of Enterprise Economics and Investments' },
      { code: 'ЗМД', slug: 'zmd', officialUrl: 'https://lpnu.ua/zmd', nameUk: 'Кафедра зовнішньоекономічної та митної діяльності', nameEn: 'Department of Foreign Economic and Customs Activity' },
      { code: 'МЛ', slug: 'ml', officialUrl: 'https://lpnu.ua/ml', nameUk: 'Кафедра маркетингу і логістики', nameEn: 'Department of Marketing and Logistics' },
      { code: 'ММП', slug: 'mmp', officialUrl: 'https://lpnu.ua/mmp', nameUk: 'Кафедра менеджменту і міжнародного підприємництва', nameEn: 'Department of Management and International Business' },
      { code: 'МО', slug: 'mo', officialUrl: 'https://lpnu.ua/mo', nameUk: 'Кафедра менеджменту організацій', nameEn: 'Department of Organization Management' },
      { code: 'МПА', slug: 'mpa', officialUrl: 'https://lpnu.ua/mpa', nameUk: 'Кафедра менеджменту персоналу та адміністрування', nameEn: 'Department of HR Management and Administration' },
      { code: 'ОА', slug: 'oa', officialUrl: 'https://lpnu.ua/oa', nameUk: 'Кафедра обліку та аналізу', nameEn: 'Department of Accounting and Analysis' },
      { code: 'ТПЕ', slug: 'tpe', officialUrl: 'https://lpnu.ua/tpe', nameUk: 'Кафедра теоретичної та прикладної економіки', nameEn: 'Department of Theoretical and Applied Economics' },
      { code: 'ФІН', slug: 'fin', officialUrl: 'https://lpnu.ua/fin', nameUk: 'Кафедра фінансів', nameEn: 'Department of Finance' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІНЕМ (2026)', titleEn: 'IEM Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Загальна брошура інституту', metaEn: 'PDF · Official brochure', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/inem.pdf', downloadable: true },
      { titleUk: 'Освітні програми ІНЕМ', titleEn: 'IEM Degree Programs', type: 'PDF', metaUk: 'PDF · Програми бакалаврату й магістратури', metaEn: 'PDF · Degree programs booklet', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/inemstorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Сторінка на lpnu.ua', metaEn: 'Master admissions syllabi', url: 'https://lpnu.ua/inem/prohramy-vstupnykh-vyprobuvan-mahistr' },
      { titleUk: 'Партнери інституту', titleEn: 'Institute Partners', type: 'LINK', metaUk: 'Міжнародні та бізнес-партнери', metaEn: 'Corporate & academic partners', url: 'https://lpnu.ua/inem/partnery-instytutu' }
    ]
  },
  '/ivbi': {
    emblem: '/images/institutes/ivbi.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.е.н., ст. дослідник', directorTitleEn: 'Dr.Sc., Senior Researcher',
    directorNameUk: 'Попадинець Назарій Миколайович', directorNameEn: 'Nazarii Popadynets',
    buildingUk: 'вул. Горбачевського, 18, 32-й н.к., кім. 205',
    buildingEn: '18 Horbachevskoho St., Building 32, Room 205',
    emails: ['igbi.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-20-27', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(032) 258-21-06', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(098) 313-53-10', labelUk: 'Дирекція', labelEn: 'Directorate' }
    ],
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/share/19VnGG4HtM/', label: 'Facebook' },
      { platform: 'instagram', url: 'https://www.instagram.com/ivbi.official.lpnu.ua/', label: 'Instagram' }
    ],
    overviewUk: 'Підготовка управлінців для державного сектору й місцевого самоврядування, управління проєктами, підприємництво, безпека праці та туризм.',
    overviewEn: 'Training leaders in public governance, municipal recovery, project management, entrepreneurship, occupational safety, and tourism.',
    departments: [
      { code: 'АФМ', slug: 'afm', officialUrl: 'https://lpnu.ua/afm', nameUk: 'Кафедра адміністративного та фінансового менеджменту', nameEn: 'Department of Administrative and Financial Management' },
      { code: 'БПЖД', slug: 'bpzhd', officialUrl: 'https://lpnu.ua/bpzhd', nameUk: 'Кафедра безпеки праці і життєдіяльності людини', nameEn: 'Department of Occupational Safety and Life Safety' },
      { code: 'ПВР', slug: 'pvr', officialUrl: 'https://lpnu.ua/pvr', nameUk: 'Кафедра публічного врядування', nameEn: 'Department of Public Governance' },
      { code: 'ПЕЕТ', slug: 'peet', officialUrl: 'https://lpnu.ua/peet', nameUk: 'Кафедра підприємництва та екологічної експертизи товарів', nameEn: 'Department of Entrepreneurship and Environmental Expertise' },
      { code: 'ТУР', slug: 'tur', officialUrl: 'https://lpnu.ua/tur', nameUk: 'Кафедра туризму', nameEn: 'Department of Tourism' },
      { code: 'УП', slug: 'up', officialUrl: 'https://lpnu.ua/up', nameUk: 'Кафедра управління проектами', nameEn: 'Department of Project Management' }
    ],
    documents: [
      { titleUk: 'Довідник вступника ІВБІ (2026)', titleEn: 'IGB Applicant Guide (2026)', type: 'PDF', metaUk: 'PDF · Повний довідник спеціальностей', metaEn: 'PDF · Full admissions guide', url: 'https://lpnu.ua/sites/default/files/groups/2026-07/ivbidovidnik.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Сторінка на lpnu.ua', metaEn: 'Official syllabus page', url: 'https://lpnu.ua/ivbi/prohramy-vstupnykh-vyprobuvan-mahistr' },
      { titleUk: 'Ознайомча інформація про інститут', titleEn: 'Institute Overview', type: 'LINK', metaUk: 'Деталі на lpnu.ua', metaEn: 'Details on lpnu.ua', url: 'https://lpnu.ua/ivbi/oznaiomcha-informatsiia-pro-instytut' },
      { titleUk: 'Партнери інституту', titleEn: 'Institute Partners', type: 'LINK', metaUk: 'Органи влади та громади-партнери', metaEn: 'Public sector partners', url: 'https://lpnu.ua/ivbi/partnery-instytutu' }
    ]
  },
  '/igsn': {
    emblem: '/images/institutes/igsn.svg',
    directorRoleUk: 'Директорка інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'к.філол.н., доц.', directorTitleEn: 'Ph.D., Assoc. Prof.',
    directorNameUk: 'Куньч Зоряна Йосипівна', directorNameEn: 'Zoriana Kunch',
    buildingUk: 'вул. Митрополита Андрея, 5, 4-й н.к., кім. 208–211',
    buildingEn: '5 Mytropolyta Andreia St., Building 4, Rooms 208–211',
    emails: ['ihsn.dept@lpnu.ua', 'igsn@lp.edu.ua'],
    phones: [
      { number: '(032) 258-23-31', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(032) 258-23-20', labelUk: 'Деканат', labelEn: "Dean's Office" },
      { number: '(098) 314-09-59', labelUk: 'Адміністрація', labelEn: 'Administration' },
      { number: '(032) 258-23-50', labelUk: 'Дирекція', labelEn: 'Directorate' }
    ],
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/ihsn.lpnu', label: 'Facebook' }],
    overviewUk: 'Політологія й міжнародні відносини, інформаційна діяльність, соціологія й соціальна робота, культурологія, музеєзнавство та мовні центри.',
    overviewEn: 'Political science & international relations, social communications, sociology, cultural heritage, and university language centers.',
    departments: [
      { code: 'ІМГС', slug: 'imhs', officialUrl: 'https://lpnu.ua/imhs', nameUk: 'Кафедра іноземних мов гуманітарно-соціального спрямування', nameEn: 'Department of Foreign Languages (Humanities)' },
      { code: 'ІМКС', slug: 'imks', officialUrl: 'https://lpnu.ua/imks', nameUk: 'Кафедра історії, музеєзнавства та культурної спадщини', nameEn: 'Department of History, Museology and Cultural Heritage' },
      { code: 'ІМТС', slug: 'imts', officialUrl: 'https://lpnu.ua/imts', nameUk: 'Кафедра іноземних мов технічного спрямування', nameEn: 'Department of Foreign Languages (Engineering)' },
      { code: 'КФ', slug: 'kf', officialUrl: 'https://lpnu.ua/kf', nameUk: 'Кафедра філософії', nameEn: 'Department of Philosophy' },
      { code: 'МЦПП', slug: 'integration', officialUrl: 'https://lpnu.ua/integration', nameUk: 'Міжнародний центр професійного партнерства «Інтеграція»', nameEn: 'International Integration Centre for Professional Partnerships' },
      { code: 'ВЕКТОР', slug: 'nats-pd-vektor', officialUrl: 'https://lpnu.ua/nats-pd-vektor', nameUk: 'Науково-аналітичний центр політичних досліджень «Вектор»', nameEn: 'Vector Analytical Center for Political Studies' },
      { code: 'ПМВ', slug: 'pmv', officialUrl: 'https://lpnu.ua/pmv', nameUk: 'Кафедра політології та міжнародних відносин', nameEn: 'Department of Political Science and International Relations' },
      { code: 'СКІД', slug: 'skid', officialUrl: 'https://lpnu.ua/skid', nameUk: 'Кафедра соціальних комунікацій та інформаційної діяльності', nameEn: 'Department of Social Communications and Information Activities' },
      { code: 'СР', slug: 'sr', officialUrl: 'https://lpnu.ua/sr', nameUk: 'Кафедра соціології та соціальної роботи', nameEn: 'Department of Sociology and Social Work' },
      { code: 'УМ', slug: 'um', officialUrl: 'https://lpnu.ua/um', nameUk: 'Кафедра української мови', nameEn: 'Department of Ukrainian Language' },
      { code: 'ФВ', slug: 'fv', officialUrl: 'https://lpnu.ua/fv', nameUk: 'Кафедра фізичного виховання', nameEn: 'Department of Physical Education' }
    ],
    documents: [
      { titleUk: 'Освітні програми ІГСН (2026)', titleEn: 'IHSS Degree Programs (2026)', type: 'PDF', metaUk: 'PDF · Оновлений каталог програм ІГСН', metaEn: 'PDF · Updated IHSS program catalog', url: 'https://lpnu.ua/sites/default/files/groups/2026-07/osvitni-programi-igsn.pdf', downloadable: true },
      { titleUk: 'Буклет спеціальностей ІГСН', titleEn: 'IHSS Overview Booklet', type: 'PDF', metaUk: 'PDF · Довідник напрямів підготовки', metaEn: 'PDF · Tracks brochure', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/igsnstorinki.pdf', downloadable: true },
      { titleUk: 'Ознайомча інформація про ІГСН', titleEn: 'Institute Overview', type: 'LINK', metaUk: 'Сторінка на lpnu.ua', metaEn: 'Details on lpnu.ua', url: 'https://lpnu.ua/ihsn/oznaiomcha-informatsiia' }
    ]
  },
  '/ippo': {
    emblem: '/images/institutes/ippo.svg',
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.ю.н., проф., заслужений юрист України, голова Вченої ради університету', directorTitleEn: 'Dr.Sc. (Law), Prof., Chair of Academic Senate',
    directorNameUk: 'Ортинський Володимир Львович', directorNameEn: 'Volodymyr Ortynskyi',
    buildingUk: 'вул. Князя Романа, 1/3, 19-й н.к. (та корп. 20, 33, 36)',
    buildingEn: '1/3 Kniazia Romana St., Building 19 (and Buildings 20, 33, 36)',
    emails: ['inpp.dept@lpnu.ua', 'INPP@lp.edu.ua'],
    phones: [
      { number: '(032) 258-21-16', labelUk: 'Приймальна директора', labelEn: "Director's Office" },
      { number: '(032) 258-30-92', labelUk: 'Деканат бакалаврату', labelEn: 'Bachelor Programmes Office' },
      { number: '(032) 258-30-29', labelUk: 'Деканат магістратури', labelEn: 'Master Programmes Office' },
      { number: '(098) 313-69-11', labelUk: 'Дирекція', labelEn: 'Administration' }
    ],
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/ippo.nulp', label: 'Facebook' }],
    overviewUk: 'Правнича школа, міжнародне та інформаційне право, клінічна й ментальна психологія, журналістика та інноваційна педагогіка.',
    overviewEn: 'School of law, international & IT law, mental health & clinical psychology, journalism, and educational innovation.',
    partner: {
      titleUk: 'Психологічний хаб «Psycho-hub» та Центр Британського Права',
      titleEn: 'Psycho-hub & Center for British Law',
      textUk: 'Практичні центри на базі ІППО: Психологічний хаб «Psycho-hub», Юридична клініка безоплатної правової допомоги, Центр Британського Права та Центр законопроєктної роботи.',
      textEn: 'Hands-on student hubs at ILPIE including Psycho-hub, the Pro Bono Legal Clinic, the Center for British Law, and Legislative Drafting Center.',
      url: 'https://lpnu.ua/ippo/partnery-instytutu',
      linkLabelUk: 'Партнери ІППО', linkLabelEn: 'ILPIE Partners'
    },
    departments: [
      { code: 'АІП', slug: 'aip', officialUrl: 'https://lpnu.ua/aip', nameUk: 'Кафедра адміністративного та інформаційного права', nameEn: 'Department of Administrative and Information Law' },
      { code: 'ЖЗМК', slug: 'zhzmk', officialUrl: 'https://lpnu.ua/zhzmk', nameUk: 'Кафедра журналістики та засобів масової комунікації', nameEn: 'Department of Journalism and Mass Communication' },
      { code: 'МКП', slug: 'mkp', officialUrl: 'https://lpnu.ua/mkp', nameUk: 'Кафедра міжнародного та кримінального права', nameEn: 'Department of International and Criminal Law' },
      { code: 'ПІО', slug: 'pio', officialUrl: 'https://lpnu.ua/pio', nameUk: 'Кафедра педагогіки та інноваційної освіти', nameEn: 'Department of Pedagogy and Innovative Education' },
      { code: 'ППМЗ', slug: 'ppmz', officialUrl: 'https://lpnu.ua/ppmz', nameUk: 'Кафедра практичної психології ментального здоров’я', nameEn: 'Department of Practical Mental Health Psychology' },
      { code: 'ТПК', slug: 'tpk', officialUrl: 'https://lpnu.ua/tpk', nameUk: 'Кафедра теорії права та конституціоналізму', nameEn: 'Department of Legal Theory and Constitutionalism' },
      { code: 'ТПП', slug: 'tpp', officialUrl: 'https://lpnu.ua/tpp', nameUk: 'Кафедра теоретичної та прикладної психології', nameEn: 'Department of Theoretical and Applied Psychology' },
      { code: 'ЦБП', slug: 'tsbp', officialUrl: 'https://lpnu.ua/tsbp', nameUk: 'Центр Британського Права', nameEn: 'Center for British Law' },
      { code: 'ЦЗР', slug: 'tszr', officialUrl: 'https://lpnu.ua/tszr', nameUk: 'Центр законопроектної роботи', nameEn: 'Center for Legislative Drafting' },
      { code: 'ЦІОТ', slug: 'ciot', officialUrl: 'https://lpnu.ua/ciot', nameUk: 'Центр інноваційних освітніх технологій', nameEn: 'Center for Innovative Educational Technologies' },
      { code: 'ЦПП', slug: 'tspp', officialUrl: 'https://lpnu.ua/tspp', nameUk: 'Кафедра цивільного права та процесу', nameEn: 'Department of Civil Law and Procedure' },
      { code: 'ЮК', slug: 'cbpd', officialUrl: 'https://lpnu.ua/cbpd', nameUk: 'Юридична клініка', nameEn: 'Legal Clinic' }
    ],
    documents: [
      { titleUk: 'Ознайомчий буклет ІППО (2026)', titleEn: 'ILPIE Overview Booklet (2026)', type: 'PDF', metaUk: 'PDF · Офіційна презентація інституту', metaEn: 'PDF · Official brochure', url: 'https://lpnu.ua/sites/default/files/groups/2026-06/ippo.pdf', downloadable: true },
      { titleUk: 'Освітні програми ІППО', titleEn: 'ILPIE Degree Programs', type: 'PDF', metaUk: 'PDF · Право, психологія, журналістика', metaEn: 'PDF · Law, psychology, journalism', url: 'https://lpnu.ua/sites/default/files/groups/2025-07/ippostorinki.pdf', downloadable: true },
      { titleUk: 'Програми вступних випробувань (магістр)', titleEn: 'Master Entrance Exam Syllabi', type: 'LINK', metaUk: 'Матеріали на lpnu.ua', metaEn: 'Syllabi on lpnu.ua', url: 'https://lpnu.ua/ippo/prohramy-vstupnykh-vyprobuvan-mahistr' },
      { titleUk: 'Ознайомча інформація про інститут', titleEn: 'Institute Overview', type: 'LINK', metaUk: 'Інфраструктура та хаби', metaEn: 'Overview on lpnu.ua', url: 'https://lpnu.ua/ippo/oznaiomcha-informatsiia-pro-instytut' }
    ]
  },
  '/ipro': {
    directorRoleUk: 'Директор інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'д.е.н., проф.', directorTitleEn: 'Dr.Sc., Prof.',
    directorNameUk: 'Пилипенко Любомир Миколайович', directorNameEn: 'Liubomyr Pylypenko',
    buildingUk: 'вул. Митрополита Андрея, 5, 4-й н.к., кім. 10',
    buildingEn: '5 Mytropolyta Andreia St., Building 4, Room 10',
    emails: ['ipde.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-22-06', labelUk: 'Дирекція', labelEn: 'Directorate' },
      { number: '(032) 258-22-92', labelUk: 'Методичний відділ', labelEn: 'Programs Office' }
    ],
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/iapolp/', label: 'Facebook' },
      { platform: 'instagram', url: 'https://www.instagram.com/ipagpd_official', label: 'Instagram' }
    ],
    overviewUk: 'Інститут післядипломної та неперервної освіти: мікрокваліфікації, сертифікатні програми, підвищення кваліфікації публічних службовців та мовні центри.',
    overviewEn: 'Institute of continuing and executive education: micro-credentials, professional certification, civil service training, and language centers.',
    departments: [
      { code: 'ЛОЦ', slug: 'lots', officialUrl: 'https://lpnu.ua/lots', nameUk: 'Лінгвістично-освітній центр', nameEn: 'Linguistic and Educational Center' },
      { code: 'НУОЦ', slug: 'nuots', officialUrl: 'https://lpnu.ua/nuots', nameUk: 'Німецько-Український освітній центр', nameEn: 'German-Ukrainian Educational Center' },
      { code: 'ЦМ', slug: 'tsentr-mikrokvalifikatsii', officialUrl: 'https://lpnu.ua/tsentr-mikrokvalifikatsii', nameUk: 'Центр мікрокваліфікацій', nameEn: 'Micro-Credentials Center' },
      { code: 'ЦПАС', slug: 'tsentr-profesiinoi-atestatsii-ta-sertyfikatsii', officialUrl: 'https://lpnu.ua/tsentr-profesiinoi-atestatsii-ta-sertyfikatsii', nameUk: 'Центр професійної атестації та сертифікації', nameEn: 'Professional Attestation & Certification Center' },
      { code: 'ЦПКПС', slug: 'tsentr-pidvyshchennia-kvalifikatsii-publichnykh-sluzhbovtsiv', officialUrl: 'https://lpnu.ua/tsentr-pidvyshchennia-kvalifikatsii-publichnykh-sluzhbovtsiv', nameUk: 'Центр підвищення кваліфікації публічних службовців', nameEn: 'Civil Servants Professional Development Center' },
      { code: 'ЦПКФ', slug: 'tspkf', officialUrl: 'https://lpnu.ua/tspkf', nameUk: 'Центр підвищення кваліфікації фахівців', nameEn: 'Center for Professional Development' }
    ],
    documents: [
      { titleUk: 'Ознайомча інформація про ІПРО', titleEn: 'IPCE Institute Overview', type: 'LINK', metaUk: 'Структура та освітні послуги', metaEn: 'Overview on lpnu.ua', url: 'https://lpnu.ua/ipro/oznaiomcha-informatsiia' },
      { titleUk: 'Центр підвищення кваліфікації (ЦПКФ)', titleEn: 'Professional Development Portal', type: 'LINK', metaUk: 'Програми безперервного навчання', metaEn: 'Continuing education tracks', url: 'https://lpnu.ua/cpds' }
    ]
  },
  '/miok': {
    directorRoleUk: 'Директорка інституту', directorRoleEn: 'Institute Director',
    directorTitleUk: 'к.п.н., доц.', directorTitleEn: 'Ph.D., Assoc. Prof.',
    directorNameUk: 'Ключковська Ірина Михайлівна', directorNameEn: 'Iryna Kliuchkovska',
    buildingUk: 'вул. С. Бандери, 32д, 6а н.к., кім. 212',
    buildingEn: '32d S. Bandery St., Building 6a, Room 212',
    emails: ['miok.dept@lpnu.ua'],
    phones: [
      { number: '(032) 258-01-51', labelUk: 'Дирекція', labelEn: 'Directorate' },
      { number: '(032) 258-01-61', labelUk: 'Відділ проєктів', labelEn: 'Projects Office' }
    ],
    socials: [
      { platform: 'website', url: 'http://miok.lviv.ua/', label: 'miok.lviv.ua' },
      { platform: 'facebook', url: 'https://m.facebook.com/MIOK.LVIV.UA', label: 'Facebook' },
      { platform: 'instagram', url: 'https://www.instagram.com/miok_lviv/', label: 'Instagram' },
      { platform: 'youtube', url: 'https://www.youtube.com/@mioklive', label: 'YouTube' }
    ],
    overviewUk: 'Заснований у 1992 році Міжнародний інститут освіти, культури та зв’язків з діаспорою: міграційні дослідження, україністика й глобальні освітні мережі.',
    overviewEn: 'Founded in 1992, IIECD bridges Lviv Polytechnic and the global Ukrainian diaspora through migration studies, Ukrainian language education, and cultural diplomacy.',
    partner: {
      titleUk: 'Світовий Конґрес Українців та глобальна діаспора',
      titleEn: 'Ukrainian World Congress & Global Diaspora',
      textUk: 'Партнерами МІОКу є Світовий Конґрес Українців, Європейський Конґрес Українців, Світова Федерація Українських Жіночих Організацій, українські громади за кордоном, освітні й наукові інституції.',
      textEn: 'IIECD partners with the Ukrainian World Congress, European Congress of Ukrainians, World Federation of Ukrainian Women’s Organizations, and global Ukrainian communities.',
      url: 'https://lpnu.ua/miok/partnery-instytutu',
      linkLabelUk: 'Партнери МІОК', linkLabelEn: 'IIECD Partners'
    },
    departments: [
      { code: 'МІОК · ОСВІТА', officialUrl: 'http://miok.lviv.ua/', nameUk: 'Освітні проєкти та популяризація української мови у світі', nameEn: 'Ukrainian Language & Global Education Projects' },
      { code: 'МІОК · МІГРАЦІЯ', officialUrl: 'http://miok.lviv.ua/', nameUk: 'Дослідження міграційних процесів та глобального українства', nameEn: 'Migration Studies and Global Diaspora Research' },
      { code: 'МІОК · ДІАСПОРА', officialUrl: 'https://lpnu.ua/miok/partnery-instytutu', nameUk: 'Співпраця з українськими громадами та організаціями світу', nameEn: 'Global Diaspora Partnerships & Cultural Diplomacy' }
    ],
    documents: [
      { titleUk: 'Офіційний портал МІОК', titleEn: 'Official IIECD Website', type: 'LINK', metaUk: 'Публікації, проєкти та підручники', metaEn: 'Publications, textbooks & projects', url: 'http://miok.lviv.ua/' },
      { titleUk: 'Партнери МІОК у світі', titleEn: 'Global IIECD Partners', type: 'LINK', metaUk: 'Список партнерських організацій на lpnu.ua', metaEn: 'Partner organizations directory', url: 'https://lpnu.ua/miok/partnery-instytutu' }
    ]
  }
};
