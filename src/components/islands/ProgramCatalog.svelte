<script lang="ts">
  import type { DegreeLevel, EducationalProgram, InstituteItem, StudyForm } from '@/lib/cms/types';
  import type { Locale } from '@/lib/i18n/navigation';

  let { locale, programs, institutes }: { locale: Locale; programs: EducationalProgram[]; institutes: InstituteItem[] } = $props();
  let degree = $state<'all' | DegreeLevel>('all');
  let form = $state<'all' | StudyForm>('all');
  let institute = $state<string>('all');
  let query = $state('');
  let tabEls = $state<Record<string, HTMLButtonElement | null>>({});
  let barLeft = $state(0);
  let barWidth = $state(0);
  let uk = $derived(locale === 'uk');

  let degreeTabs = $derived([
    { id: 'all' as const, label: uk ? 'Усі рівні' : 'All degrees' },
    { id: 'bachelor' as const, label: uk ? 'Бакалаврат' : 'Bachelor' },
    { id: 'master' as const, label: uk ? 'Магістратура' : 'Master' },
    { id: 'phd' as const, label: uk ? 'Аспірантура (PhD)' : 'Doctoral (PhD)' }
  ]);

  let filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return programs.filter((p) => {
      if (degree !== 'all' && p.degree !== degree) return false;
      if (form !== 'all' && !p.forms.includes(form)) return false;
      if (institute !== 'all' && p.instituteSlug !== institute) return false;
      if (!q) return true;
      return (
        p.code.toLowerCase().includes(q) ||
        p.titleUk.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.summaryUk.toLowerCase().includes(q) ||
        p.summaryEn.toLowerCase().includes(q)
      );
    });
  });

  function instName(slug: string): string {
    const found = institutes.find((i) => i.slug === slug);
    return found ? (uk ? found.acronymUk : found.acronymEn) : slug;
  }

  function formatTuition(prog: EducationalProgram): string {
    const val = form === 'part-time' && prog.tuitionPartTimeUahPerYear ? prog.tuitionPartTimeUahPerYear : prog.tuitionUahPerYear;
    const formatted = String(val).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return uk ? `${formatted} грн/рік` : `${formatted} UAH/yr`;
  }

  function syncUnderline() {
    const el = tabEls[degree];
    if (!el) return;
    barLeft = el.offsetLeft;
    barWidth = el.offsetWidth;
  }

  $effect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('q');
      if (q) query = q;
    } catch {}
  });

  $effect(() => { degree; uk; requestAnimationFrame(syncUnderline); });
</script>

<section class="bg-[var(--surface-card)] py-12 sm:py-16">
  <h2 class="sr-only">{uk ? 'Список освітніх програм' : 'Degree Programs List'}</h2>
  <div class="max-w-[1440px] mx-auto px-[var(--gutter)] space-y-6">
    <div class="grid md:grid-cols-[1fr_240px_180px] gap-3">
      <input
        bind:value={query}
        type="search"
        placeholder={uk ? 'Пошук за назвою або кодом (напр. F2, 121, кібербезпека)…' : 'Search by title or code (e.g. F2, 121, cybersecurity)…'}
        aria-label={uk ? 'Пошук освітніх програм' : 'Search programs'}
        class="min-h-[44px] px-4 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
      />
      <select bind:value={institute} aria-label={uk ? 'Фільтр за інститутом' : 'Filter by institute'} class="min-h-[44px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
        <option value="all">{uk ? 'Усі інститути (17)' : 'All institutes (17)'}</option>
        {#each institutes as inst}
          <option value={inst.slug}>{uk ? `${inst.acronymUk} — ${inst.nameUk}` : `${inst.acronymEn} — ${inst.nameEn}`}</option>
        {/each}
      </select>
      <select bind:value={form} aria-label={uk ? 'Форма навчання' : 'Study form'} class="min-h-[44px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
        <option value="all">{uk ? 'Усі форми' : 'All forms'}</option>
        <option value="full-time">{uk ? 'Денна' : 'Full-time'}</option>
        <option value="part-time">{uk ? 'Заочна' : 'Part-time'}</option>
      </select>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)]">
      <div class="relative flex flex-nowrap overflow-x-auto gap-6 [scrollbar-width:none]" role="tablist" aria-label={uk ? 'Рівень освіти' : 'Degree level'}>
        {#each degreeTabs as t}
          <button
            bind:this={tabEls[t.id]}
            type="button"
            role="tab"
            aria-selected={degree === t.id}
            onclick={() => (degree = t.id)}
            class="min-h-[44px] py-3 whitespace-nowrap shrink-0 text-[0.9375rem] cursor-pointer transition-colors {degree === t.id ? 'font-semibold text-[var(--brand-navy)]' : 'font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'}"
          >{t.label}</button>
        {/each}
        <div aria-hidden="true" class="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[var(--brand-brass-light)] transition-all duration-300 ease-editorial" style={`width: ${barWidth}px; transform: translateX(${barLeft}px);`}></div>
      </div>
      <div class="text-[0.875rem] font-medium text-[var(--ink-muted)] tabular-nums pb-2">
        {filtered.length} / {programs.length}
      </div>
    </div>

    {#if filtered.length === 0}
      <div class="py-12 text-center border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[var(--ink-secondary)]">
        {uk ? 'За вибраними критеріями програм не знайдено. Спробуйте скинути фільтри.' : 'No programs matched your filters.'}
      </div>
    {:else}
      <div class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
        {#each filtered as prog}
          <a href={uk ? `/institutes${prog.instituteSlug}` : `/en/institutes${prog.instituteSlug}`} class="py-5 px-2 -mx-2 grid lg:grid-cols-[120px_1fr_auto] items-center gap-3 sm:gap-6 no-underline hover:bg-[var(--surface-canvas)] transition-colors group">
            <div class="flex items-center gap-2 lg:block">
              <span class="font-display text-[0.875rem] font-semibold text-[var(--brand-brass-text)] tabular-nums block">{prog.code}</span>
              <span class="text-[0.8125rem] text-[var(--ink-muted)]">{instName(prog.instituteSlug)} · {uk ? prog.durationUk : prog.durationEn}</span>
            </div>
            <div class="min-w-0">
              <h3 class="text-[1.0625rem] font-medium text-[var(--ink-primary)] group-hover:text-[var(--brand-navy)] m-0">{uk ? prog.titleUk : prog.titleEn}</h3>
              <p class="text-[0.875rem] text-[var(--ink-secondary)] mt-1 mb-0">{uk ? prog.summaryUk : prog.summaryEn}</p>
              <div class="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.8125rem] tabular-nums text-[var(--ink-muted)]">
                <span>{uk ? 'Контракт:' : 'Tuition:'} <strong class="font-medium text-[var(--ink-primary)]">{formatTuition(prog)}</strong></span>
                <span>{uk ? 'Ліценз. обсяг:' : 'Quota:'} <strong class="font-medium text-[var(--ink-primary)]">{prog.licensedQuota}</strong></span>
              </div>
            </div>
            <span class="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-[var(--ink-muted)] group-hover:text-[var(--brand-brass-text)] shrink-0">
              <span>{uk ? 'Детальніше' : 'Details'}</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="transition-transform group-hover:translate-x-1"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </span>
          </a>
        {/each}
      </div>
      <p class="text-[0.8125rem] text-[var(--ink-muted)] m-0">
        {uk
          ? 'Вартість контракту наведена орієнтовно (2025/2026) та уточнюється у наказах Приймальної комісії на vstup.lpnu.ua.'
          : 'Contract tuition fees are indicative (2025/2026) and confirmed by official Admissions Office orders at vstup.lpnu.ua.'}
      </p>
    {/if}
  </div>
</section>
