let cleanupController: AbortController | null = null;
let initialized = false;

function isReducedMotion(): boolean {
  const el = document.documentElement;
  return (
    el.dataset.motion === 'reduced' ||
    el.dataset.simplify === 'on' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function formatCount(val: number, fmt: string | undefined, prefix: string): string {
  if (fmt === 'space') {
    return `${prefix}${val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`;
  }
  return `${prefix}${val}`;
}

function setupPageEffects(): void {
  cleanupController?.abort();
  cleanupController = new AbortController();
  const { signal } = cleanupController;
  const reduced = isReducedMotion();

  const revealNodes = document.querySelectorAll<HTMLElement>('.reveal, .reveal-stagger');
  if (reduced || !('IntersectionObserver' in window)) {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
  } else if (revealNodes.length) {
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            revObs.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
    );
    revealNodes.forEach((el) => revObs.observe(el));
    signal.addEventListener('abort', () => revObs.disconnect());
  }

  const countNodes = document.querySelectorAll<HTMLElement>('[data-count-to]');
  if (countNodes.length && !reduced && 'IntersectionObserver' in window) {
    const cntObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          cntObs.unobserve(el);
          const target = Number(el.dataset.countTo || '0');
          const fmt = el.dataset.countFormat;
          const prefix = el.dataset.countPrefix ?? '';
          if (!Number.isFinite(target) || target <= 0) return;
          const start = performance.now();
          const duration = 880;
          const tick = (now: number) => {
            if (signal.aborted) return;
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            const cur = Math.round(target * eased);
            el.textContent = formatCount(t >= 1 ? target : cur, fmt, prefix);
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.2 }
    );
    countNodes.forEach((el) => cntObs.observe(el));
    signal.addEventListener('abort', () => cntObs.disconnect());
  }

  const heroImg = document.querySelector<HTMLElement>('[data-hero-parallax]');
  if (!reduced && heroImg) {
    let raf = 0;
    const updateHero = () => {
      raf = 0;
      const y = Math.min(window.scrollY, 640);
      const scale = 1.02 + y * 0.00012;
      heroImg.style.transform = `translate3d(0, ${(y * 0.05).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    };
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(updateHero); }, { passive: true, signal });
  }

  if (!reduced) {
    document.querySelectorAll<HTMLElement>('[data-spotlight-group]').forEach((group) => {
      const cells = group.querySelectorAll<HTMLElement>('.spotlight-cell');
      if (!cells.length) return;
      let raf = 0;
      let lx = 0;
      let ly = 0;
      const paint = () => {
        raf = 0;
        cells.forEach((cell) => {
          const r = cell.getBoundingClientRect();
          cell.style.setProperty('--mx', `${(lx - r.left).toFixed(1)}px`);
          cell.style.setProperty('--my', `${(ly - r.top).toFixed(1)}px`);
        });
      };
      group.addEventListener('pointermove', (e) => {
        lx = e.clientX;
        ly = e.clientY;
        if (!raf) raf = requestAnimationFrame(paint);
      }, { passive: true, signal });
    });
  }

  const ruler = document.getElementById('reading-ruler');
  if (ruler) {
    let rRaf = 0;
    let ry = -100;
    window.addEventListener('pointermove', (e) => {
      if (document.documentElement.dataset.ruler !== 'on') return;
      ry = e.clientY;
      if (!rRaf) {
        rRaf = requestAnimationFrame(() => {
          rRaf = 0;
          ruler.style.transform = `translate3d(0, ${Math.round(ry - 27)}px, 0)`;
        });
      }
    }, { passive: true, signal });
  }
}

export function initPageEffects(): void {
  if (initialized) return;
  initialized = true;
  const schedule = () => requestAnimationFrame(setupPageEffects);
  document.addEventListener('astro:page-load', schedule);
  document.addEventListener('astro:before-swap', () => cleanupController?.abort());
  window.addEventListener('lpnu-a11y-changed', schedule);
}
