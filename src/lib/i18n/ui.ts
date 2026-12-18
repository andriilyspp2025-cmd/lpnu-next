import type { Locale, NavLinkItem } from './navigation';

export interface UiDictionary {
  siteName: string;
  shortBrand: string;
  tagline: string;
  skipToContent: string;
  ecoNavLabel: string;
  mainNavLabel: string;
  a11yRegionLabel: string;
  contrastToggle: string;
  fontReset: string;
  font125: string;
  font150: string;
  searchLabel: string;
  menuOpen: string;
  menuClose: string;
  sectionLabel: string;
  hubAction: string;
  breadcrumbHome: string;
  breadcrumbLabel: string;
  address: string;
  dispatcher: string;
  ngosTitle: string;
  contactsTitle: string;
  ngos: NavLinkItem[];
  contacts: NavLinkItem[];
  photoCredit: string;
  copyright: string;
}

const DICT: Record<Locale, UiDictionary> = {
  uk: {
    siteName: 'Національний університет «Львівська політехніка»',
    shortBrand: 'Львівська політехніка',
    tagline: 'НУ ЛП · 1816',
    skipToContent: 'Перейти до основного вмісту',
    ecoNavLabel: 'Екосистема сервісів Львівської політехніки',
    mainNavLabel: 'Головна навігація',
    a11yRegionLabel: 'Панель доступності та вибору мови',
    contrastToggle: 'Високий контраст',
    fontReset: 'A',
    font125: 'A+',
    font150: 'A++',
    searchLabel: 'Пошук',
    menuOpen: 'Меню',
    menuClose: 'Закрити',
    sectionLabel: 'РОЗДІЛ',
    hubAction: 'Перейти до розділу',
    breadcrumbHome: 'Головна',
    breadcrumbLabel: 'Шлях навігації',
    address: '79013, м. Львів, вул. Степана Бандери, 12',
    dispatcher: 'Диспетчерська: +38 032 258-20-09',
    ngosTitle: 'Громадські організації (8)',
    contactsTitle: 'Зворотний зв’язок та підтримка',
    ngos: [
      { label: 'Товариство «Просвіта»', href: '/tovarystvo-prosvita' },
      { label: 'Первинна профспілкова організація працівників', href: '/profspilka-pratsivnykiv' },
      { label: 'Колегія студентів', href: '/kolehiia-studentiv' },
      { label: 'Наукове товариство студентів та молодих вчених (НТСА)', href: '/ntsa' },
      { label: 'Профком студентів та аспірантів', href: '/profkom-studentiv-i-aspirantiv' },
      { label: 'Асоціація випускників університету', href: '/asotsiatsiia-vypusknykiv' },
      { label: 'Наукове товариство ім. Т. Шевченка', href: 'https://ntsh.org/', external: true },
      { label: 'BEST-Lviv', href: 'https://best-lviv.org.ua/', external: true }
    ],
    contacts: [
      { label: 'Приймальна комісія (entrance@lpnu.ua)', href: 'mailto:entrance@lpnu.ua' },
      { label: 'Канцелярія університету (coffice@lpnu.ua)', href: 'mailto:coffice@lpnu.ua' },
      { label: 'Пресцентр «Центр комунікацій»', href: 'mailto:com.centre@lpnu.ua' },
      { label: 'Центр Ветеранського розвитку', href: '/tsvr' },
      { label: 'Інклюзивний освітній центр', href: '/inkliuzyvnyi-osvitnii-tsentr' },
      { label: 'Психологічна служба', href: '/ps' },
      { label: 'YouTube (@lpnu_official)', href: 'https://www.youtube.com/@lpnu_official', external: true },
      { label: 'Політика безпеки (security.txt)', href: '/.well-known/security.txt' }
    ],
    photoCredit: 'Фото: Wikimedia Commons (CC BY / CC BY-SA)',
    copyright: '© Національний університет «Львівська політехніка», 1816–2026'
  },
  en: {
    siteName: 'Lviv Polytechnic National University',
    shortBrand: 'Lviv Polytechnic',
    tagline: 'LPNU · 1816',
    skipToContent: 'Skip to main content',
    ecoNavLabel: 'Lviv Polytechnic service ecosystem',
    mainNavLabel: 'Primary navigation',
    a11yRegionLabel: 'Accessibility and language controls',
    contrastToggle: 'High contrast',
    fontReset: 'A',
    font125: 'A+',
    font150: 'A++',
    searchLabel: 'Search',
    menuOpen: 'Menu',
    menuClose: 'Close',
    sectionLabel: 'SECTION',
    hubAction: 'Open section overview',
    breadcrumbHome: 'Home',
    breadcrumbLabel: 'Breadcrumb navigation',
    address: '12 Stepana Bandery St., Lviv, 79013, Ukraine',
    dispatcher: 'Dispatcher: +38 032 258-20-09',
    ngosTitle: 'Student & Academic Organizations (8)',
    contactsTitle: 'Contacts & Support Centers',
    ngos: [
      { label: 'Prosvita Society', href: '/en/prosvita' },
      { label: 'Staff Trade Union', href: '/en/staff-union' },
      { label: 'Student Board', href: '/en/student-board' },
      { label: 'Scientific Society of Students & Young Researchers', href: '/en/ntsa' },
      { label: 'Student & Postgraduate Union', href: '/en/student-union' },
      { label: 'Alumni Association', href: '/en/alumni' },
      { label: 'Shevchenko Scientific Society', href: 'https://ntsh.org/', external: true },
      { label: 'BEST-Lviv', href: 'https://best-lviv.org.ua/', external: true }
    ],
    contacts: [
      { label: 'Admissions Office (entrance@lpnu.ua)', href: 'mailto:entrance@lpnu.ua' },
      { label: 'University Chancellery (coffice@lpnu.ua)', href: 'mailto:coffice@lpnu.ua' },
      { label: 'Communications Center', href: 'mailto:com.centre@lpnu.ua' },
      { label: 'Veteran Development Center', href: '/en/veteran-center' },
      { label: 'Inclusive Education Center', href: '/en/inclusive-center' },
      { label: 'Psychological Support Service', href: '/en/psychological-service' },
      { label: 'YouTube (@lpnu_official)', href: 'https://www.youtube.com/@lpnu_official', external: true },
      { label: 'Security Policy (security.txt)', href: '/.well-known/security.txt' }
    ],
    photoCredit: 'Photography: Wikimedia Commons (CC BY / CC BY-SA)',
    copyright: '© Lviv Polytechnic National University, 1816–2026'
  }
};

export function getUi(locale: Locale): UiDictionary {
  return DICT[locale];
}
