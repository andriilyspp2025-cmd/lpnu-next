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
    { id: 'all' as const, label: uk ? 'Усі інститути' : 'All Institutes' },
    { id: 'computing' as const, label: uk ? 'ІТ та електроніка' : 'Computing & ICT' },
    { id: 'engineering' as const, label: uk ? 'Архітектура та інженерія' : 'Engineering & Design' },
    { id: 'sciences' as const, label: uk ? 'Фундаментальні науки' : 'Sciences' },
    { id: 'social' as const, label: uk ? 'Економіка, право, освіта' : 'Economics & Society' }
  ]);

  let visibleInstitutes = $derived(
    filter === 'all' ? INSTITUTES : INSTITUTES.filter((item) => item.category === filter)
  );
</script>

<section id="institutes" class="bg-[var(--surface-stone)] py-14 sm:py-18 reveal">
  <div class="max-w-[1440px] mx-auto px-[var(--gutter)]">
    <div class="mb-8 space-y-5">
      <div>
        <h2 class="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] font-bold tracking-tight text-[var(--ink-primary)] m-0">
          {uk ? 'Навчально-наукові інститути' : 'Academic and Research Institutes'}
        </h2>
        <p class="text-[1rem] text-[var(--ink-secondary)] mt-2 mb-0 max-w-2xl">
          {uk
            ? '17 навчально-наукових підрозділів, що поєднують фундаментальну підготовку з практичною інженерією та дослідженнями.'
            : 'Seventeen academic and research institutes uniting fundamental education with applied engineering and science.'}
        </p>
      </div>

      <div
        class="flex flex-nowrap overflow-x-auto gap-2 pb-1 [scrollbar-width:none]"
        role="group"
        aria-label={uk ? 'Фільтр інститутів за напрямом' : 'Filter institutes by field'}
      >
        {#each categories as cat}
          <button
            type="button"
            onclick={() => (filter = cat.id)}
            aria-pressed={filter === cat.id}
            class="min-h-11 px-4 py-2 rounded-full whitespace-nowrap shrink-0 border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[0.875rem] font-medium text-[var(--ink-primary)] hover:border-[var(--brand-indigo)] aria-pressed:bg-[var(--brand-indigo)] aria-pressed:text-white aria-pressed:border-[var(--brand-indigo)] cursor-pointer transition-colors"
          >
            {cat.label}
          </button>
        {/each}
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {#each visibleInstitutes as inst}
        <a
          href={uk ? inst.slug : `/en${inst.slug}`}
          class="bg-[var(--surface-card)] rounded-xl p-6 flex flex-col justify-between gap-4 no-underline border border-[var(--border-hairline)] card-elevated hover:-translate-y-1 hover:border-[var(--brand-indigo)] group"
        >
          <div>
            <div class="flex items-center justify-between gap-3 mb-3.5">
              <span class="px-3 py-1 rounded-full bg-[var(--brand-indigo-soft)] text-[0.8125rem] font-bold text-[var(--brand-indigo)]">
                {uk ? inst.acronymUk : inst.acronymEn}
              </span>
              <span aria-hidden="true" class="text-[var(--ink-muted)] group-hover:text-[var(--brand-indigo)] transition-transform duration-300 ease-editorial group-hover:translate-x-1">
                →
              </span>
            </div>
            <h3 class="text-[1.0625rem] font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--brand-indigo)] m-0">
              {uk ? inst.nameUk : inst.nameEn}
            </h3>
          </div>
          <p class="text-[0.875rem] text-[var(--ink-secondary)] m-0 leading-relaxed">
            {uk ? inst.focusUk : inst.focusEn}
          </p>
        </a>
      {/each}

      {#if filter === 'all'}
        <a
          href={uk ? '/vstupnyku' : '/en/vstupnyku'}
          class="rounded-xl p-6 flex flex-col justify-between gap-4 no-underline bg-gradient-to-br from-[var(--brand-indigo)] to-[var(--surface-royal)] text-white btn-primary card-elevated hover:-translate-y-1 group"
        >
          <div>
            <span class="inline-flex px-3 py-1 rounded-full bg-white/15 text-[0.8125rem] font-semibold mb-3.5">
              {uk ? 'Вступнику' : 'Admissions'}
            </span>
            <h3 class="font-display text-[1.125rem] font-semibold leading-snug m-0">
              {uk ? 'Не знаєте, що обрати?' : 'Not sure which track fits?'}
            </h3>
            <p class="text-[0.9375rem] opacity-85 mt-2 mb-0 leading-relaxed">
              {uk
                ? 'Порівняйте освітні програми за предметами НМТ та знайдіть свою спеціальність.'
                : 'Explore degree tracks by entrance exams and discover your engineering career.'}
            </p>
          </div>
          <span class="inline-flex items-center gap-2 font-semibold text-[0.9375rem]">
            <span>{uk ? 'Підбір спеціальності' : 'Program Finder'}</span>
            <span aria-hidden="true" class="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </a>
      {/if}
    </div>
  </div>
</section>
