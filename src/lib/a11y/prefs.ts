import type { Locale } from '@/lib/i18n/navigation';

export type FontSizePct = 100 | 112 | 125 | 150 | 175 | 200;
export type PaletteId = 'default' | 'sepia' | 'darkhc' | 'cool' | 'gray';

export interface A11yPrefs {
  fontSizePct: FontSizePct;
  contrast: 'default' | 'high';
  motion: 'full' | 'reduced';
  spacing: boolean;
  ruler: boolean;
  simplify: boolean;
  palette: PaletteId;
}

export const STORAGE_KEY = 'lpnu-a11y-prefs';
export const FONT_SIZES: FontSizePct[] = [100, 112, 125, 150, 175, 200];

export function defaultA11yPrefs(): A11yPrefs {
  let motion: A11yPrefs['motion'] = 'full';
  try {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      motion = 'reduced';
    }
  } catch {}
  return { fontSizePct: 100, contrast: 'default', motion, spacing: false, ruler: false, simplify: false, palette: 'default' };
}

export function loadA11yPrefs(): A11yPrefs {
  const base = defaultA11yPrefs();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    return { ...base, ...(JSON.parse(raw) as Partial<A11yPrefs>) };
  } catch {
    return base;
  }
}

export function applyA11yPrefs(p: A11yPrefs): void {
  if (typeof document === 'undefined') return;
  const el = document.documentElement;
  if (p.fontSizePct === 100) el.removeAttribute('data-fontsize');
  else el.setAttribute('data-fontsize', String(p.fontSizePct));

  if (p.contrast === 'high') el.setAttribute('data-contrast', 'high');
  else el.removeAttribute('data-contrast');

  if (p.motion === 'reduced') el.setAttribute('data-motion', 'reduced');
  else el.removeAttribute('data-motion');

  if (p.spacing) el.setAttribute('data-spacing', 'wide');
  else el.removeAttribute('data-spacing');

  if (p.ruler) el.setAttribute('data-ruler', 'on');
  else el.removeAttribute('data-ruler');

  if (p.simplify) el.setAttribute('data-simplify', 'on');
  else el.removeAttribute('data-simplify');

  if (p.palette !== 'default') el.setAttribute('data-palette', p.palette);
  else el.removeAttribute('data-palette');
}

export function saveA11yPrefs(p: A11yPrefs): void {
  applyA11yPrefs(p);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    window.dispatchEvent(new CustomEvent('lpnu-a11y-changed'));
  } catch {}
}

export function resetA11yPrefs(): A11yPrefs {
  const fresh: A11yPrefs = { fontSizePct: 100, contrast: 'default', motion: 'full', spacing: false, ruler: false, simplify: false, palette: 'default' };
  saveA11yPrefs(fresh);
  return fresh;
}

export function hasActiveA11yPrefs(p: A11yPrefs): boolean {
  return p.fontSizePct !== 100 || p.contrast === 'high' || p.motion === 'reduced' || p.spacing || p.ruler || p.simplify || p.palette !== 'default';
}

export function revealTransition(event: MouseEvent | null, apply: () => void): void {
  const root = document.documentElement;
  const reduced = root.dataset.motion === 'reduced' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startVT = (document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } }).startViewTransition;
  if (reduced || !startVT) {
    if (!reduced) {
      root.classList.add('theme-fade');
      apply();
      setTimeout(() => root.classList.remove('theme-fade'), 340);
    } else {
      apply();
    }
    return;
  }

  let x = window.innerWidth - 40;
  let y = 38;
  if (event?.currentTarget instanceof HTMLElement) {
    const r = event.currentTarget.getBoundingClientRect();
    x = event.detail ? event.clientX : r.left + r.width / 2;
    y = event.detail ? event.clientY : r.top + r.height / 2;
  }
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  root.dataset.themeTransition = 'circular';
  const vt = startVT.call(document, apply);
  vt.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 480, easing: 'cubic-bezier(0.2, 0.75, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
    );
  }).catch(() => {});
  vt.finished.finally(() => { delete root.dataset.themeTransition; }).catch(() => {});
}

export interface A11ySwitchSpec {
  key: 'contrast' | 'motion' | 'spacing' | 'ruler' | 'simplify';
  label: string;
}

export interface PaletteSpec {
  id: PaletteId;
  label: string;
  bg: string;
  accent: string;
}

export function getA11yCopy(locale: Locale) {
  const uk = locale === 'uk';
  const switches: A11ySwitchSpec[] = uk
    ? [
        { key: 'contrast', label: 'Висока контрастність' },
        { key: 'motion', label: 'Зменшити рух' },
        { key: 'spacing', label: 'Ширші інтервали тексту' },
        { key: 'ruler', label: 'Читацька лінійка' },
        { key: 'simplify', label: 'Спрощений режим читання' }
      ]
    : [
        { key: 'contrast', label: 'High contrast' },
        { key: 'motion', label: 'Reduce motion' },
        { key: 'spacing', label: 'Wider text spacing' },
        { key: 'ruler', label: 'Reading ruler' },
        { key: 'simplify', label: 'Simplified reading mode' }
      ];

  const palettes: PaletteSpec[] = [
    { id: 'default', label: uk ? 'Стандартна' : 'Default', bg: '#F6F4EF', accent: '#162F6A' },
    { id: 'sepia', label: uk ? 'Сепія' : 'Sepia', bg: '#F4ECD8', accent: '#7A4A12' },
    { id: 'darkhc', label: uk ? 'Темна контрастна' : 'Dark high-contrast', bg: '#050505', accent: '#FFD60A' },
    { id: 'cool', label: uk ? 'Холодна' : 'Cool', bg: '#EDF2FA', accent: '#1D4ED8' },
    { id: 'gray', label: uk ? 'Відтінки сірого' : 'Grayscale', bg: '#F2F2F2', accent: '#2B2B2B' }
  ];

  return {
    regionLabel: uk ? 'Налаштування доступності' : 'Accessibility controls',
    buttonLabel: uk ? 'Доступність' : 'Accessibility',
    title: uk ? 'Доступність' : 'Accessibility',
    closeLabel: uk ? 'Закрити панель доступності' : 'Close accessibility panel',
    fontSizeTitle: uk ? 'Розмір тексту' : 'Text size',
    readingTitle: uk ? 'Читання та фокус' : 'Reading & focus',
    paletteTitle: uk ? 'Палітра' : 'Color palette',
    resetIdle: uk ? 'Скинути налаштування доступності' : 'Reset accessibility settings',
    resetConfirm: uk ? 'Натисніть ще раз для підтвердження' : 'Click again to confirm reset',
    switches,
    palettes
  };
}
