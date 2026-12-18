import type { Locale, NavLinkItem } from './navigation';

export interface UiDictionary {
  siteName: string;
  shortBrand: string;
  skipToContent: string;
  mainNavLabel: string;
  a11yRegionLabel: string;
  a11yButtonLabel: string;
  a11yMenuTitle: string;
  contrastToggle: string;
  reduceMotionToggle: string;
  fontScaleLabel: string;
  fontReset: string;
  font125: string;
  font150: string;
  searchLabel: string;
  searchTrigger: string;
  searchPlaceholder: string;
  searchEmpty: string;
  searchHint: string;
  searchGroupServices: string;
  searchGroupInstitutes: string;
  searchGroupPrograms: string;
  closeLabel: string;
  langSwitchLabel: string;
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
  legalLinks: NavLinkItem[];
  photoCredit: string;
  copyright: string;
}

const DICT: Record<Locale, UiDictionary> = {
  uk: {
    siteName: 'Національний університет «Львівська політехніка»',
    shortBrand: 'Львівська політехніка',
    skipToContent: 'Перейти до основного вмісту',
    mainNavLabel: 'Головна навігація',
    a11yRegionLabel: 'Налаштування доступності та інтерфейсу',
    a11yButtonLabel: 'Доступність',
    a11yMenuTitle: 'Налаштування доступності',
    contrastToggle: 'Високий контраст',
    reduceMotionToggle: 'Зменшення руху',
    fontScaleLabel: 'Розмір тексту',
    fontReset: 'A',
    font125: 'A+',
    font150: 'A++',
    searchLabel: 'Швидкий пошук по сайту',
    searchTrigger: 'Пошук',
    searchPlaceholder: 'Пошук інститутів, програм, сервісів…',
    searchEmpty: 'Збігів не знайдено. Спробуйте назву інституту (напр. ІКНІ) або напрям.',
    searchHint: 'Натисніть Enter, щоб перейти · Esc — закрити',
    searchGroupServices: 'Цифрові сервіси',
    searchGroupInstitutes: 'Навчально-наукові інститути',
    searchGroupPrograms: 'Освітні програми',
    closeLabel: 'Закрити',
    langSwitchLabel: 'Вибір мови інтерфейсу',
    menuOpen: 'Меню',
    menuClose: 'Закрити',
    sectionLabel: 'Розділ',
    hubAction: 'Перейти до розділу',
    breadcrumbHome: 'Головна',
    breadcrumbLabel: 'Шлях навігації',
    address: '79013, м. Львів, вул. Степана Бандери, 12',
    dispatcher: 'Диспетчерська: +38 032 258-20-09',
    ngosTitle: 'Громадські організації',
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
      { label: 'Політика безпеки (security.txt)', href: '/.well-known/security.txt', external: true }
    ],
    legalLinks: [
      { label: 'Заява про доступність', href: '/accessibility' },
      { label: 'Публічна інформація', href: '/transparency' },
      { label: 'Політика конфіденційності', href: '/privacy' },
      { label: 'Карта сайту', href: '/sitemap.xml' }
    ],
    photoCredit: 'Фото: НУ «Львівська політехніка» та Wikimedia Commons',
    copyright: '© Національний університет «Львівська політехніка»'
  },
  en: {
    siteName: 'Lviv Polytechnic National University',
    shortBrand: 'Lviv Polytechnic',
    skipToContent: 'Skip to main content',
    mainNavLabel: 'Primary navigation',
    a11yRegionLabel: 'Accessibility and interface preferences',
    a11yButtonLabel: 'Accessibility',
    a11yMenuTitle: 'Accessibility Settings',
    contrastToggle: 'High contrast',
    reduceMotionToggle: 'Reduce motion',
    fontScaleLabel: 'Text scale',
    fontReset: 'A',
    font125: 'A+',
    font150: 'A++',
    searchLabel: 'Quick site search',
    searchTrigger: 'Search',
    searchPlaceholder: 'Search institutes, programs, services…',
    searchEmpty: 'No results found. Try an institute code (e.g. ICSIT) or field.',
    searchHint: 'Press Enter to open · Esc to close',
    searchGroupServices: 'Digital Services',
    searchGroupInstitutes: 'Academic Institutes',
    searchGroupPrograms: 'Featured Programs',
    closeLabel: 'Close',
    langSwitchLabel: 'Interface language selector',
    menuOpen: 'Menu',
    menuClose: 'Close',
    sectionLabel: 'Section',
    hubAction: 'Open section overview',
    breadcrumbHome: 'Home',
    breadcrumbLabel: 'Breadcrumb navigation',
    address: '12 Stepana Bandery St., Lviv, 79013, Ukraine',
    dispatcher: 'Dispatcher: +38 032 258-20-09',
    ngosTitle: 'Student & Academic Organizations',
    contactsTitle: 'Contacts & Support Centers',
    ngos: [
      { label: 'Prosvita Society', href: '/en/prosvita' },
      { label: 'Staff Trade Union', href: '/en/staff-union' },
      { label: 'Student Board', href: '/en/student-board' },
      { label: 'Scientific Society of Students & Young Researchers', href: '/en/ntsa' },
      { label: 'Student & Postgraduate Union', href: '/en/student-union' },
      { label: 'Alumni Association', href: '/en/alumni-association' },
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
      { label: 'Security Policy (security.txt)', href: '/.well-known/security.txt', external: true }
    ],
    legalLinks: [
      { label: 'Accessibility Statement', href: '/en/accessibility' },
      { label: 'Public Information', href: '/en/transparency' },
      { label: 'Privacy & Cookies', href: '/en/privacy' },
      { label: 'Sitemap', href: '/sitemap.xml' }
    ],
    photoCredit: 'Photography: Lviv Polytechnic & Wikimedia Commons',
    copyright: '© Lviv Polytechnic National University'
  }
};

export function getUi(locale: Locale): UiDictionary {
  return DICT[locale];
}
