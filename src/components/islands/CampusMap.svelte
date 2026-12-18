<script lang="ts">
  import { osmUrl, projectCampusBuilding } from '@/lib/campus/projection';
  import type { CampusBuilding, CampusBuildingType } from '@/lib/cms/types';
  import type { Locale } from '@/lib/i18n/navigation';

  let { locale, buildings }: { locale: Locale; buildings: CampusBuilding[] } = $props();
  let filter = $state<'all' | CampusBuildingType>('all');
  let onlyShelter = $state(false);
  let onlyAccessible = $state(false);
  let selectedId = $state(buildings[0]?.id ?? 'main');
  let uk = $derived(locale === 'uk');
  let pre = $derived(uk ? '' : '/en');

  let tabs = $derived([
    { id: 'all' as const, label: uk ? 'Усі' : 'All' },
    { id: 'academic' as const, label: uk ? 'Корпуси' : 'Academic' },
    { id: 'library' as const, label: uk ? 'Бібліотеки' : 'Libraries' },
    { id: 'dormitory' as const, label: uk ? 'Гуртожитки' : 'Dormitories' }
  ]);

  let filtered = $derived(
    buildings.filter((b) => {
      if (filter !== 'all' && b.type !== filter) return false;
      if (onlyShelter && !b.hasShelter) return false;
      if (onlyAccessible && !b.accessibleEntrance) return false;
      return true;
    })
  );

  let selected = $derived(filtered.find((b) => b.id === selectedId) ?? filtered[0] ?? null);

  function markerFill(b: CampusBuilding, active: boolean): string {
    if (active) return '#C5A059';
    if (b.type === 'library') return '#7EC8E3';
    if (b.type === 'dormitory') return '#D9CBB0';
    return '#FFFFFF';
  }
</script>

<section id="campus-map" class="bg-[var(--surface-canvas)] py-14 sm:py-20 border-t border-[var(--border-hairline)]">
  <div class="max-w-[1440px] mx-auto px-[var(--gutter)] space-y-6">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div class="text-[0.8125rem] font-semibold text-[var(--brand-brass-text)] mb-1">{uk ? 'Навігація кампусом' : 'Campus Navigation'}</div>
        <h2 class="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink-primary)] m-0">
          {uk ? 'Інтерактивна карта кампусу' : 'Interactive Campus Map'}
        </h2>
      </div>
      <div class="text-[0.875rem] font-medium text-[var(--ink-muted)] tabular-nums">{filtered.length} / {buildings.length}</div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
      <div class="flex flex-nowrap overflow-x-auto gap-4 [scrollbar-width:none]" role="tablist" aria-label={uk ? 'Тип об’єкта кампусу' : 'Campus building type'}>
        {#each tabs as t}
          <button type="button" role="tab" aria-selected={filter === t.id} onclick={() => (filter = t.id)}
            class="min-h-[44px] px-1 whitespace-nowrap shrink-0 text-[0.9375rem] border-b-2 transition-colors cursor-pointer {filter === t.id ? 'border-[var(--brand-brass-light)] font-semibold text-[var(--brand-navy)]' : 'border-transparent font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'}"
          >{t.label}</button>
        {/each}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" aria-pressed={onlyShelter} onclick={() => (onlyShelter = !onlyShelter)}
          class="min-h-[40px] px-3.5 rounded-full border text-[0.875rem] font-medium cursor-pointer transition-colors {onlyShelter ? 'bg-[var(--brand-navy)] text-white border-[var(--brand-navy)]' : 'bg-[var(--surface-card)] text-[var(--ink-primary)] border-[var(--border-strong)] hover:border-[var(--brand-brass-light)]'}"
        >{uk ? 'Укриття' : 'Shelters'}</button>
        <button type="button" aria-pressed={onlyAccessible} onclick={() => (onlyAccessible = !onlyAccessible)}
          class="min-h-[40px] px-3.5 rounded-full border text-[0.875rem] font-medium cursor-pointer transition-colors {onlyAccessible ? 'bg-[var(--brand-navy)] text-white border-[var(--brand-navy)]' : 'bg-[var(--surface-card)] text-[var(--ink-primary)] border-[var(--border-strong)] hover:border-[var(--brand-brass-light)]'}"
        >{uk ? 'Безбар’єрність' : 'Accessible'}</button>
      </div>
    </div>

    <div class="grid lg:grid-cols-12 gap-6 items-start">
      <div class="lg:col-span-7 space-y-4">
        <div class="navy-atmosphere border border-white/15 p-3 sm:p-4 overflow-hidden">
          <svg viewBox="0 0 640 420" class="w-full h-auto block" role="img" aria-label={uk ? 'Схема корпусів, бібліотек і гуртожитків Львівської політехніки' : 'Map of Lviv Polytechnic buildings, libraries, and dormitories'}>
            <g stroke="rgba(255,255,255,0.08)" stroke-width="1">
              <line x1="0" y1="84" x2="640" y2="84" /><line x1="0" y1="168" x2="640" y2="168" />
              <line x1="0" y1="252" x2="640" y2="252" /><line x1="0" y1="336" x2="640" y2="336" />
              <line x1="160" y1="0" x2="160" y2="420" /><line x1="320" y1="0" x2="320" y2="420" /><line x1="480" y1="0" x2="480" y2="420" />
            </g>
            <g fill="rgba(255,255,255,0.48)" font-size="11" font-family="inherit">
              <text x="28" y="232">{uk ? 'вул. С. Бандери · Старосольських' : 'Bandery · Starosolskykh St.'}</text>
              <text x="28" y="396">{uk ? 'Студмістечко (вул. Лукаша · Сахарова)' : 'Student Dormitories Zone'}</text>
            </g>
            <g fill="none" stroke="rgba(197,160,89,0.4)" stroke-dasharray="4 4">
              <rect x="24" y="24" width="152" height="72" /><rect x="496" y="84" width="124" height="78" /><rect x="470" y="320" width="150" height="78" />
            </g>
            <g fill="rgba(197,160,89,0.88)" font-size="10.5" font-weight="600">
              <text x="34" y="42">{uk ? 'Під Голоском' : 'Pid Holoskom'}</text>
              <text x="506" y="102">{uk ? 'вул. Кн. Романа' : 'Kniazia Romana'}</text>
              <text x="480" y="338">{uk ? 'вул. Лазаренка' : 'Lazarenka St.'}</text>
            </g>
            {#each filtered as b}
              {@const pt = projectCampusBuilding(b)}
              {@const active = selected?.id === b.id}
              <g role="button" tabindex="0" aria-label={`${uk ? b.codeUk : b.codeEn}: ${uk ? b.nameUk : b.nameEn}`}
                onclick={() => (selectedId = b.id)}
                onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectedId = b.id; } }}
                class="cursor-pointer focus:outline-none">
                {#if active}<circle cx={pt.x} cy={pt.y} r="15" fill="rgba(197,160,89,0.28)" stroke="#C5A059" stroke-width="1.5" />{/if}
                <circle cx={pt.x} cy={pt.y} r={active ? 8 : 6} fill={markerFill(b, active)} stroke="#0B132B" stroke-width="1.5" />
              </g>
            {/each}
          </svg>
          <div class="mt-3 pt-3 border-t border-white/15 flex flex-wrap gap-4 text-[0.8125rem] text-white/80">
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-white"></span>{uk ? 'Корпуси' : 'Academic'}</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#7EC8E3]"></span>{uk ? 'Бібліотеки' : 'Libraries'}</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#D9CBB0]"></span>{uk ? 'Гуртожитки' : 'Dormitories'}</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#C5A059]"></span>{uk ? 'Обраний об’єкт' : 'Selected'}</span>
          </div>
        </div>

        {#if selected}
          <div class="bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 space-y-3">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div class="text-[0.8125rem] font-semibold text-[var(--brand-brass-text)]">{uk ? selected.codeUk : selected.codeEn}</div>
                <h3 class="font-display text-xl font-medium text-[var(--ink-primary)] m-0 mt-0.5">{uk ? selected.nameUk : selected.nameEn}</h3>
                <div class="text-[0.9375rem] text-[var(--ink-secondary)] mt-1">{uk ? selected.addressUk : selected.addressEn}</div>
              </div>
              <a href={osmUrl(selected.lat, selected.lng)} target="_blank" rel="noopener noreferrer" class="text-[0.875rem] font-semibold text-[var(--brand-navy)] hover:text-[var(--brand-brass-text)] shrink-0">OpenStreetMap ↗</a>
            </div>
            <p class="text-[0.9375rem] text-[var(--ink-secondary)] m-0 leading-relaxed">{uk ? selected.summaryUk : selected.summaryEn}</p>
            <div class="flex flex-wrap gap-x-6 gap-y-2 pt-3 border-t border-[var(--border-hairline)] text-[0.875rem]">
              <span class="font-medium text-[var(--ink-primary)]">{uk ? 'Укриття:' : 'Shelter:'} <span class="font-normal text-[var(--ink-secondary)]">{uk ? selected.shelterNoteUk : selected.shelterNoteEn}</span></span>
              <span class="font-medium text-[var(--ink-primary)]">{uk ? 'Вхід:' : 'Access:'} <span class="font-normal text-[var(--ink-secondary)]">{selected.accessibleEntrance ? (uk ? 'безбар’єрний' : 'step-free') : (uk ? 'потребує супроводу' : 'assisted access')}</span></span>
            </div>
            {#if selected.instituteSlugs?.length}
              <div class="flex flex-wrap gap-2 pt-1">
                {#each selected.instituteSlugs as slug}
                  <a href={`${pre}/institutes${slug}`} class="text-[0.875rem] font-semibold text-[var(--brand-navy)] hover:text-[var(--brand-brass-text)] underline">{slug.slice(1).toUpperCase()} →</a>
                {/each}
              </div>
            {/if}
          </div>
        {/if}
      </div>

      <div class="lg:col-span-5 bg-[var(--surface-card)] border border-[var(--border-hairline)] max-h-[540px] overflow-y-auto divide-y divide-[var(--border-hairline)]">
        {#if filtered.length === 0}
          <div class="p-8 text-center text-[0.9375rem] text-[var(--ink-secondary)]">{uk ? 'За обраними фільтрами об’єктів не знайдено.' : 'No buildings match the selected filters.'}</div>
        {:else}
          {#each filtered as b}
            <button type="button" onclick={() => (selectedId = b.id)}
              class="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer transition-colors {selected?.id === b.id ? 'bg-[var(--surface-stone)] border-l-2 border-l-[var(--brand-brass-light)]' : 'hover:bg-[var(--surface-canvas)]'}">
              <div class="min-w-0">
                <div class="text-[0.8125rem] font-semibold text-[var(--brand-brass-text)]">{uk ? b.codeUk : b.codeEn}</div>
                <div class="text-[0.9375rem] font-medium text-[var(--ink-primary)] truncate">{uk ? b.nameUk : b.nameEn}</div>
                <div class="text-[0.8125rem] text-[var(--ink-secondary)] truncate">{uk ? b.addressUk : b.addressEn}</div>
              </div>
              <span class="text-[0.8125rem] text-[var(--ink-muted)] shrink-0 tabular-nums">{b.accessibleEntrance ? '♿' : ''}</span>
            </button>
          {/each}
        {/if}
      </div>
    </div>
  </div>
</section>
