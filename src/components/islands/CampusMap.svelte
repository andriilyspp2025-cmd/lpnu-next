<script lang="ts">
  import 'leaflet/dist/leaflet.css';
  import { onDestroy } from 'svelte';
  import { createCampusLeafletMap, osmUrl, type CampusLeafletController } from '@/lib/campus/leaflet-map';
  import type { CampusBuilding, CampusBuildingType } from '@/lib/cms/types';
  import type { Locale } from '@/lib/i18n/navigation';

  let { locale, buildings }: { locale: Locale; buildings: CampusBuilding[] } = $props();
  let filter = $state<'all' | CampusBuildingType>('all');
  let onlyShelter = $state(false);
  let onlyAccessible = $state(false);
  let selectedId = $state(buildings[0]?.id ?? 'main');
  let mapEl: HTMLDivElement | null = $state(null);
  let controller = $state<CampusLeafletController | null>(null);
  let prevFilterKey = '';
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

  function selectBuilding(b: CampusBuilding, fly = false) { selectedId = b.id; if (fly) controller?.focusBuilding(b); }

  $effect(() => {
    if (!mapEl) return;
    let active = true;
    let instance: CampusLeafletController | null = null;
    createCampusLeafletMap(mapEl, (id) => { selectedId = id; }).then((ctrl) => {
      if (!active) { ctrl.destroy(); return; }
      instance = ctrl;
      controller = ctrl;
    });
    return () => { active = false; instance?.destroy(); controller = null; };
  });

  $effect(() => {
    if (!controller) return;
    const key = `${filter}|${onlyShelter}|${onlyAccessible}`;
    const fit = prevFilterKey !== '' && prevFilterKey !== key;
    prevFilterKey = key;
    controller.syncMarkers(filtered, selected?.id ?? null, locale, fit);
  });

  onDestroy(() => { controller?.destroy(); });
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
        <div class="bg-[var(--surface-card)] border border-[var(--border-hairline)] overflow-hidden">
          <div bind:this={mapEl} class="isolate relative z-0 w-full h-[360px] sm:h-[440px]" role="region" aria-label={uk ? 'Інтерактивна карта корпусів і гуртожитків Львова' : 'Interactive Leaflet map of Lviv Polytechnic campus'}></div>
          <div class="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--surface-canvas)] flex flex-wrap gap-x-5 gap-y-1.5 text-[0.8125rem] text-[var(--ink-secondary)]">
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#0B132B]"></span>{uk ? 'Корпуси' : 'Academic'}</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#0E6BA8]"></span>{uk ? 'Бібліотеки' : 'Libraries'}</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#8B6F47]"></span>{uk ? 'Гуртожитки' : 'Dormitories'}</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#C5A059] ring-2 ring-[#0B132B]/25"></span>{uk ? 'Обраний об’єкт' : 'Selected'}</span>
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
            <button type="button" onclick={() => selectBuilding(b, true)}
              class="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer transition-colors {selected?.id === b.id ? 'bg-[var(--surface-stone)] border-l-2 border-l-[var(--brand-brass-light)]' : 'hover:bg-[var(--surface-canvas)]'}">
              <div class="min-w-0">
                <div class="text-[0.8125rem] font-semibold text-[var(--brand-brass-text)]">{uk ? b.codeUk : b.codeEn}</div>
                <div class="text-[0.9375rem] font-medium text-[var(--ink-primary)] truncate">{uk ? b.nameUk : b.nameEn}</div>
                <div class="text-[0.8125rem] text-[var(--ink-secondary)] truncate">{uk ? b.addressUk : b.addressEn}</div>
              </div>
              {#if b.accessibleEntrance}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label={uk ? 'Безбар’єрний вхід' : 'Step-free entrance'} class="text-[var(--ink-secondary)] shrink-0">
                  <circle cx="12" cy="4.5" r="2" /><path d="M12 8.5v5l3.5 2.5 1.5 3.5M12 13.5l-3 1-1.5 4M7 9.5h10" />
                </svg>
              {/if}
            </button>
          {/each}
        {/if}
      </div>
    </div>
  </div>
</section>
