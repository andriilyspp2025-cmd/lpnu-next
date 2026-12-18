<script lang="ts">
  import type { InstituteCategory, InstituteItem } from '@/lib/cms/types';
  import type { Locale } from '@/lib/i18n/navigation';

  interface Props {
    locale: Locale;
    institutes: InstituteItem[];
    showSearch?: boolean;
    useDirectoryUrls?: boolean;
  }

  let { locale, institutes, showSearch = false, useDirectoryUrls = false }: Props = $props();
  let filter = $state<'all' | InstituteCategory>('all');
  let query = $state('');
  let tabEls = $state<Record<string, HTMLButtonElement | null>>({});
  let barLeft = $state(0);
  let barWidth = $state(0);
  let uk = $derived(locale === 'uk');

  let categories = $derived([
    { id: 'all' as const, label: uk ? 'Усі інститути' : 'All Institutes' },
    { id: 'computing' as const, label: uk ? 'ІТ та електроніка' : 'Computing & ICT' },
    { id: 'engineering' as const, label: uk ? 'Архітектура та інженерія' : 'Engineering & Design' },
    { id: 'sciences' as const, label: uk ? 'Фундаментальні науки' : 'Sciences' },
    { id: 'social' as const, label: uk ? 'Економіка, право, освіта' : 'Economics & Society' }
  ]);

  let visibleInstitutes = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return institutes.filter((item) => {
      if (filter !== 'all' && item.category !== filter) return false;
      if (!q) return true;
      return (
        item.acronymUk.toLowerCase().includes(q) ||
        item.acronymEn.toLowerCase().includes(q) ||
        item.nameUk.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.focusUk.toLowerCase().includes(q) ||
        item.focusEn.toLowerCase().includes(q)
      );
    });
  });

  function instHref(slug: string): string {
    const base = useDirectoryUrls ? `/institutes${slug}` : slug;
    return uk ? base : `/en${base}`;
  }

  function syncUnderline() {
    const el = tabEls[filter];
    if (!el) return;
    barLeft = el.offsetLeft;
    barWidth = el.offsetWidth;
  }

  $effect(() => { filter; uk; requestAnimationFrame(syncUnderline); });
  $effect(() => {
    window.addEventListener('resize', syncUnderline);
    return () => window.removeEventListener('resize', syncUnderline);
  });
</script>

<section id="institutes" class="bg-[var(--surface-card)] py-16 sm:py-24 border-b border-[var(--border-hairline)] reveal">
  <div class="max-w-[1440px] mx-auto px-[var(--gutter)]">
    <div class="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h2 class="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-medium tracking-[-0.03em] text-[var(--ink-primary)] m-0">
          {uk ? 'Навчально-наукові інститути' : 'Academic and Research Institutes'}
        </h2>
        <p class="text-[1rem] text-[var(--ink-secondary)] mt-2 mb-0 max-w-2xl">
          {uk
            ? '17 навчально-наукових підрозділів, де фундаментальна підготовка поєднується з інженерною практикою та дослідженнями.'
            : 'Seventeen academic and research institutes uniting fundamental education with engineering practice and science.'}
        </p>
      </div>
      <div class="text-[0.9375rem] font-medium text-[var(--ink-muted)] tabular-nums">
        {visibleInstitutes.length} / {institutes.length}
      </div>
    </div>

    {#if showSearch}
      <div class="mb-5">
        <input
          bind:value={query}
          type="search"
          placeholder={uk ? 'Пошук інституту за абревіатурою або напрямом…' : 'Filter institutes by acronym, name, or field…'}
          aria-label={uk ? 'Пошук інституту' : 'Search institutes'}
          class="w-full md:max-w-md min-h-[44px] px-4 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
        />
      </div>
    {/if}

    <div class="relative flex flex-nowrap overflow-x-auto gap-6 sm:gap-8 border-b border-[var(--border-hairline)] [scrollbar-width:none]" role="tablist" aria-label={uk ? 'Фільтр інститутів за напрямом' : 'Filter institutes by field'}>
      {#each categories as cat}
        <button
          bind:this={tabEls[cat.id]}
          type="button"
          role="tab"
          aria-selected={filter === cat.id}
          onclick={() => (filter = cat.id)}
          class="min-h-[44px] py-3 whitespace-nowrap shrink-0 text-[0.9375rem] sm:text-[1rem] cursor-pointer transition-colors {filter === cat.id ? 'font-semibold text-[var(--brand-navy)]' : 'font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'}"
        >{cat.label}</button>
      {/each}
      <div aria-hidden="true" class="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[var(--brand-brass-light)] transition-all duration-300 ease-editorial" style={`width: ${barWidth}px; transform: translateX(${barLeft}px);`}></div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 border-x border-[var(--border-hairline)]">
      {#each visibleInstitutes as inst}
        <a
          href={instHref(inst.slug)}
          class="p-6 flex items-center justify-between gap-4 no-underline border-b border-[var(--border-hairline)] lg:odd:border-r hover:bg-[var(--surface-canvas)] active:scale-[0.995] transition-all ease-editorial group"
        >
          <div class="grid sm:grid-cols-[88px_1fr] items-baseline gap-1 sm:gap-4 min-w-0">
            <span class="font-display text-[0.875rem] font-semibold tracking-wide text-[var(--brand-brass-text)] shrink-0">
              {uk ? inst.acronymUk : inst.acronymEn}
            </span>
            <div class="min-w-0">
              <h3 class="text-[1.0625rem] font-medium leading-snug text-[var(--ink-primary)] group-hover:text-[var(--brand-navy)] m-0 transition-colors">
                {uk ? inst.nameUk : inst.nameEn}
              </h3>
              <p class="text-[0.875rem] text-[var(--ink-secondary)] mt-1 mb-0">{uk ? inst.focusUk : inst.focusEn}</p>
            </div>
          </div>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--brand-brass-text)] group-hover:translate-x-1 transition-all ease-editorial"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
        </a>
      {/each}

      {#if filter === 'all' && !query.trim()}
        <a href={uk ? '/admissions' : '/en/admissions'} class="navy-atmosphere p-6 flex items-center justify-between gap-4 no-underline border-b border-[var(--border-hairline)] hover:border-[var(--brand-brass)] text-white transition-colors group">
          <div class="relative z-10">
            <div class="text-[0.8125rem] font-medium text-[var(--brand-brass)] mb-1">{uk ? 'Вступнику' : 'Admissions'}</div>
            <h3 class="text-[1.0625rem] font-semibold leading-snug text-white m-0">{uk ? 'Не знаєте, що обрати? Підбір спеціальності' : 'Not sure which track fits? Program Finder'}</h3>
            <p class="text-[0.875rem] text-white/80 mt-1 mb-0">{uk ? 'Порівняйте програми за предметами НМТ та балами.' : 'Compare degree tracks by exam requirements.'}</p>
          </div>
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="relative z-10 shrink-0 text-[var(--brand-brass)] transition-transform duration-300 group-hover:translate-x-1"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
        </a>
      {/if}
    </div>
  </div>
</section>
