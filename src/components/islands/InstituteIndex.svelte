<script lang="ts">
  import { INSTITUTES, type InstituteCategory } from '@/lib/data/institutes';
  import type { Locale } from '@/lib/i18n/navigation';

  interface Props {
    locale: Locale;
  }

  let { locale }: Props = $props();
  let filter = $state<'all' | InstituteCategory>('all');

  let uk = $derived(locale === 'uk');

  let categories = $derived([
    { id: 'all' as const, label: uk ? 'Усі 17' : 'All 17' },
    { id: 'computing' as const, label: uk ? 'ІТ та електроніка' : 'Computing & ICT' },
    { id: 'engineering' as const, label: uk ? 'Архітектура та інженерія' : 'Engineering & Design' },
    { id: 'sciences' as const, label: uk ? 'Фундаментальні науки' : 'Sciences' },
    { id: 'social' as const, label: uk ? 'Економіка, право, освіта' : 'Economics & Society' }
  ]);

  let visibleInstitutes = $derived(
    filter === 'all' ? INSTITUTES : INSTITUTES.filter((item) => item.category === filter)
  );
</script>

<section id="institutes" class="max-w-[1440px] mx-auto px-[var(--gutter)] py-10 sm:py-14 reveal">
  <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[var(--border-hairline)]">
    <div>
      <div class="mono-num text-[0.875rem] tracking-[0.12em] uppercase font-medium text-[var(--brand-indigo)] mb-2">
        {uk ? 'СТРУКТУРА УНІВЕРСИТЕТУ · 17 ПІДРОЗДІЛІВ' : 'ACADEMIC DIRECTORY · 17 INSTITUTES'}
      </div>
      <h2 class="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] font-bold tracking-tight text-[var(--ink-primary)] m-0">
        {uk ? 'Навчально-наукові інститути' : 'Academic and Research Institutes'}
      </h2>
    </div>

    <div class="flex flex-wrap gap-1.5" role="group" aria-label={uk ? 'Фільтр інститутів за напрямом' : 'Filter institutes by field'}>
      {#each categories as cat}
        <button
          type="button"
          onclick={() => (filter = cat.id)}
          aria-pressed={filter === cat.id}
          class="min-h-11 px-3.5 py-2 border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[0.875rem] font-medium text-[var(--ink-primary)] hover:border-[var(--brand-indigo)] aria-pressed:bg-[var(--brand-indigo)] aria-pressed:text-white aria-pressed:border-[var(--brand-indigo)] cursor-pointer transition-colors"
        >
          {cat.label}
        </button>
      {/each}
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-[var(--border-hairline)] gap-px border-x border-b border-[var(--border-hairline)]">
    {#each visibleInstitutes as inst}
      <a
        href={uk ? inst.slug : `/en${inst.slug}`}
        class="bg-[var(--surface-card)] hover:bg-[var(--brand-indigo-soft)] p-5 flex flex-col justify-between gap-4 no-underline transition-colors group"
      >
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="mono-num text-[0.875rem] font-medium text-[var(--ink-muted)]">{inst.code}</span>
            <span class="mono-num text-[0.875rem] font-bold px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--surface-stone)] text-[var(--brand-indigo)]">
              {uk ? inst.acronymUk : inst.acronymEn}
            </span>
          </div>
          <span class="mono-num text-[0.8125rem] text-[var(--ink-muted)] group-hover:text-[var(--brand-indigo)]">
            {inst.slug} →
          </span>
        </div>

        <h3 class="text-[1rem] font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--brand-indigo)] m-0">
          {uk ? inst.nameUk : inst.nameEn}
        </h3>
      </a>
    {/each}
  </div>
</section>
