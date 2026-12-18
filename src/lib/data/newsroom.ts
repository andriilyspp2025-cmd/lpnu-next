import type { Locale } from '@/lib/i18n/navigation';

export interface NewsArticle {
  badge: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  href: string;
}

export interface UniversityEvent {
  day: string;
  month: string;
  category: string;
  title: string;
  href: string;
}

const NEWS_UK: NewsArticle[] = [
  {
    badge: 'Міжнародна співпраця',
    date: '18 грудня 2026',
    title: 'Наталія Шаховська в Європарламенті представила бачення відбудови України через знання та інновації',
    summary: 'Ректорка Львівської політехніки виступила в Брюсселі щодо ролі інженерних університетів у технологічному відновленні держави.',
    image: '/images/news-europarliament.jpg',
    alt: 'Делегація Львівської політехніки в Європейському парламенті',
    href: 'https://lpnu.ua/news/nataliia-shakhovska-v-yevroparlamenti-predstavyla-bachennia-vidbudovy-ukrainy-cherez-znannia'
  },
  {
    badge: 'Університет',
    date: '18 грудня 2026',
    title: 'У Львівській політехніці планують створити Центр комплексного відновлення та реінтеграції ветеранів',
    summary: 'Університет розширює ветеранську інфраструктуру у співпраці з громадським сектором та міжнародними партнерами.',
    image: '/images/news-veterans-center.jpg',
    alt: 'Представлення проєкту Центру комплексного відновлення у Львівській політехніці',
    href: 'https://lpnu.ua/news/u-lvivskii-politekhnitsi-planuiut-stvoryty-tsentr-kompleksnoho-vidnovlennia-ta-reintehratsii'
  },
  {
    badge: 'Наука',
    date: '18 грудня 2026',
    title: 'Доцента Львівської політехніки Олександра Березка обрали до правління Глобальної федерації мереж відтворюваності',
    summary: 'Представник університету увійшов до п’ятірки керівної ради GFRN разом із науковцями з Німеччини, Франції та Швейцарії.',
    image: '/images/news-global-science.jpg',
    alt: 'Перший склад правління Глобальної федерації мереж відтворюваності GFRN',
    href: 'https://lpnu.ua/news/dotsenta-lvivskoi-politekhniky-oleksandra-berezka-obraly-do-pravlinnia-hlobalnoi-federatsii'
  }
];

const NEWS_EN: NewsArticle[] = [
  {
    badge: 'International',
    date: '18 December 2026',
    title: 'Rector Nataliia Shakhovska Presents Ukraine’s Knowledge-Driven Recovery Vision at the European Parliament',
    summary: 'Addressing European partners in Brussels on the strategic role of Ukrainian engineering universities.',
    image: '/images/news-europarliament.jpg',
    alt: 'Lviv Polytechnic delegation at the European Parliament',
    href: 'https://lpnu.ua/news/nataliia-shakhovska-v-yevroparlamenti-predstavyla-bachennia-vidbudovy-ukrainy-cherez-znannia'
  },
  {
    badge: 'University',
    date: '18 December 2026',
    title: 'Lviv Polytechnic Plans Comprehensive Veteran Recovery and Reintegration Center',
    summary: 'Expanding accessible campus support, psychological services, and retraining programs.',
    image: '/images/news-veterans-center.jpg',
    alt: 'Veteran recovery center presentation at Lviv Polytechnic',
    href: 'https://lpnu.ua/news/u-lvivskii-politekhnitsi-planuiut-stvoryty-tsentr-kompleksnoho-vidnovlennia-ta-reintehratsii'
  },
  {
    badge: 'Research',
    date: '18 December 2026',
    title: 'Associate Professor Oleksandr Berezko Elected to the Inaugural GFRN Board',
    summary: 'Lviv Polytechnic joins researchers from Germany, France, Brazil, and Switzerland on the Global Federation of Reproducibility Networks board.',
    image: '/images/news-global-science.jpg',
    alt: 'Inaugural board members of the Global Federation of Reproducibility Networks',
    href: 'https://lpnu.ua/news/dotsenta-lvivskoi-politekhniky-oleksandra-berezka-obraly-do-pravlinnia-hlobalnoi-federatsii'
  }
];

const EVENTS_UK: UniversityEvent[] = [
  {
    day: '22',
    month: 'грудня',
    category: 'Вчена рада',
    title: 'Засідання Вченої ради Національного університету «Львівська політехніка»',
    href: 'https://lpnu.ua/events/zasidannia-vchenoi-rady-natsionalnoho-universytetu-lvivska-politekhnika'
  },
  {
    day: '15',
    month: 'січня',
    category: 'Вступникам',
    title: 'Старт олімпіади та відкритих конкурсів Nulp Open 2027 для учнів і студентів коледжів',
    href: 'https://lpnu.ua/events/zaproshuiemo-studentiv-shkoliariv-ta-uchniv-koledzhiv-pryiniaty-uchast-v-nulp-open-2027'
  },
  {
    day: '20',
    month: 'січня',
    category: 'Безбар’єрність',
    title: 'Лекторій «Бачити розумом: незрячі математики в історії науки та сучасні засоби доступності»',
    href: 'https://lpnu.ua/events/bachyty-rozumom-nezriachi-matematyky-v-istorii-nauky-ta-suchasni-zasoby-dostupnosti'
  },
  {
    day: '25',
    month: 'січня',
    category: 'ІТ та ігри',
    title: 'Global Game Jam 2027 на базі кампусу Львівської політехніки',
    href: 'https://lpnu.ua/events/global-game-jam-2027-povertaietsia-i-my-zaproshuiemo-tebe'
  }
];

const EVENTS_EN: UniversityEvent[] = [
  {
    day: '22',
    month: 'Dec',
    category: 'Senate',
    title: 'Session of the Academic Council of Lviv Polytechnic National University',
    href: 'https://lpnu.ua/events/zasidannia-vchenoi-rady-natsionalnoho-universytetu-lvivska-politekhnika'
  },
  {
    day: '15',
    month: 'Jan',
    category: 'Admissions',
    title: 'Nulp Open 2027 Academic Competition for High School & College Students',
    href: 'https://lpnu.ua/events/zaproshuiemo-studentiv-shkoliariv-ta-uchniv-koledzhiv-pryiniaty-uchast-v-nulp-open-2027'
  },
  {
    day: '20',
    month: 'Jan',
    category: 'Inclusion',
    title: 'Open Seminar: Visual Accessibility in Mathematics and Modern Assistive Technologies',
    href: 'https://lpnu.ua/events/bachyty-rozumom-nezriachi-matematyky-v-istorii-nauky-ta-suchasni-zasoby-dostupnosti'
  },
  {
    day: '25',
    month: 'Jan',
    category: 'IT & Innovation',
    title: 'Global Game Jam 2027 at Lviv Polytechnic Campus',
    href: 'https://lpnu.ua/events/global-game-jam-2027-povertaietsia-i-my-zaproshuiemo-tebe'
  }
];

export function getNews(locale: Locale): NewsArticle[] {
  return locale === 'uk' ? NEWS_UK : NEWS_EN;
}

export function getEvents(locale: Locale): UniversityEvent[] {
  return locale === 'uk' ? EVENTS_UK : EVENTS_EN;
}

export interface HeritageLink {
  label: string;
  href: string;
  external?: boolean;
}

export function getHeritageLinks(locale: Locale): HeritageLink[] {
  const uk = locale === 'uk';
  return [
    { label: '«Книга пам\'яті»', href: uk ? '/knyha-pamiati' : '/en/memory-book' },
    { label: '«Політехніки – для перемоги»', href: uk ? '/politekhniky-dlia-peremohy' : '/en/for-victory' },
    { label: uk ? '«Зимовий вступ» та підготовка' : 'Winter Admissions Track', href: uk ? '/vstupnyku' : '/en/vstupnyku' },
    { label: 'Tech Startup School · SID City', href: 'https://tsus.lpnu.ua', external: true }
  ];
}
