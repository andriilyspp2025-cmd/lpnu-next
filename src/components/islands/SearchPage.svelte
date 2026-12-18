<script lang="ts">
  import type { Locale } from '@/lib/i18n/navigation';
  import { getSearchFilterTabs, type SearchApiResponse, type SearchFilterType } from '@/lib/search/types';

  interface Props {
    locale: Locale;
    initialQuery: string;
    initialType: SearchFilterType;
    initialData: SearchApiResponse;
  }

  let { locale, initialQuery, initialType, initialData }: Props = $props();
  let query = $state(initialQuery);
  let activeType = $state<SearchFilterType>(initialType);
  let data = $state<SearchApiResponse>(initialData);
  let loading = $state(false);
  let errorMsg = $state('');
  let uk = $derived(locale === 'uk');
  let tabs = $derived(getSearchFilterTabs(locale));
  let allCount = $derived(Object.values(data.facets).reduce((acc, n) => acc + n, 0));
  let abortCtrl: AbortController | null = null;
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;

  function syncUrl(q: string, t: SearchFilterType) {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (q.trim()) url.searchParams.set('q', q.trim());
    else url.searchParams.delete('q');
    if (t !== 'all') url.searchParams.set('type', t);
    else url.searchParams.delete('type');
    window.history.replaceState({}, '', url.pathname + url.search);
  }

  async function runSearch(q: string, t: SearchFilterType) {
    abortCtrl?.abort();
    abortCtrl = new AbortController();
    loading = true;
    errorMsg = '';
    syncUrl(q, t);
    try {
      const qs = new URLSearchParams({ locale, q: q.trim(), type: t, limit: '48' });
      const res = await fetch(`/api/search.json?${qs.toString()}`, { signal: abortCtrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      data = (await res.json()) as SearchApiResponse;
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') return;
      errorMsg = uk ? 'Не вдалося виконати пошук. Спробуйте ще раз.' : 'Search request failed. Please try again.';
    } finally {
      loading = false;
    }
  }

  function scheduleSearch(q: string, t: SearchFilterType) {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => { void runSearch(q, t); }, 180);
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (debounceTimer) clearTimeout(debounceTimer);
    void runSearch(query, activeType);
  }

  function selectTab(id: SearchFilterType) {
    activeType = id;
    if (debounceTimer) clearTimeout(debounceTimer);
    void runSearch(query, id);
  }

  function tabCount(id: SearchFilterType): number {
    return id === 'all' ? allCount : (data.facets[id] ?? 0);
  }
</script>

<section class="bg-[var(--surface-canvas)] py-12 sm:py-16 min-h-[55vh]">
  <div class="max-w-[1440px] mx-auto px-[var(--gutter)] space-y-8">
    <form method="get" action={uk ? '/search' : '/en/search'} onsubmit={handleSubmit} class="flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <label for="portal-search-input" class="sr-only">{uk ? 'Пошуковий запит' : 'Search query'}</label>
        <input id="portal-search-input" name="q" type="search" bind:value={query} oninput={() => scheduleSearch(query, activeType)}
          placeholder={uk ? 'Інститут, кафедра, код спеціальності, корпус або новина…' : 'Institute, department, program code, building, or news…'}
          class="w-full min-h-[48px] px-4 bg-[var(--surface-card)] border border-[var(--border-strong)] focus:border-[var(--brand-brass-light)] rounded-lg text-[1rem] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]" />
      </div>
      {#if activeType !== 'all'}<input type="hidden" name="type" value={activeType} />{/if}
      <button type="submit" class="min-h-[48px] px-7 rounded-full bg-[var(--brand-navy)] hover:bg-[var(--brand-navy-soft)] text-white font-semibold text-[0.9375rem] cursor-pointer shrink-0 transition-colors">
        {uk ? 'Знайти' : 'Search'}
      </button>
    </form>

    <div role="tablist" aria-label={uk ? 'Фільтр за типом результатів' : 'Filter by content type'}
      class="flex flex-nowrap overflow-x-auto gap-5 border-b border-[var(--border-hairline)] [scrollbar-width:none]">
      {#each tabs as tab}
        <button type="button" role="tab" aria-selected={activeType === tab.id} onclick={() => selectTab(tab.id)}
          class="min-h-[44px] pb-2.5 whitespace-nowrap shrink-0 text-[0.9375rem] border-b-2 transition-colors cursor-pointer inline-flex items-center gap-2 {activeType === tab.id ? 'border-[var(--brand-brass-light)] font-semibold text-[var(--brand-navy)]' : 'border-transparent font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'}">
          <span>{tab.label}</span>
          <span class="text-[0.8125rem] tabular-nums text-[var(--ink-muted)]">{tabCount(tab.id)}</span>
        </button>
      {/each}
    </div>

    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <h2 class="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)] m-0">
        {query.trim() ? (uk ? `Результати для «${query.trim()}»` : `Results for "${query.trim()}"`) : (uk ? 'Швидкий індекс порталу' : 'Portal Directory Index')}
      </h2>
      <p class="text-[0.875rem] text-[var(--ink-secondary)] m-0 tabular-nums" aria-live="polite">
        {loading ? (uk ? 'Пошук…' : 'Searching…') : `${data.totalHits} ${uk ? 'збігів' : 'matches'} · ${data.processingTimeMs} ms`}
      </p>
    </div>

    {#if errorMsg}
      <div role="alert" class="p-5 bg-[var(--surface-card)] border border-[var(--border-strong)] text-[var(--ink-primary)] text-[0.9375rem]">{errorMsg}</div>
    {:else if data.hits.length === 0}
      <div class="p-10 bg-[var(--surface-card)] border border-[var(--border-hairline)] text-center space-y-2">
        <p class="text-[1rem] font-medium text-[var(--ink-primary)] m-0">{uk ? 'За вашим запитом нічого не знайдено.' : 'No results matched your query.'}</p>
        <p class="text-[0.9375rem] text-[var(--ink-secondary)] m-0">{uk ? 'Спробуйте інший запит або перейдіть на вкладку «Усі».' : 'Try another term or switch to the "All" tab.'}</p>
      </div>
    {:else}
      <div class="bg-[var(--surface-card)] border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
        {#each data.hits as hit}
          <a href={hit.href} target={hit.external ? '_blank' : undefined} rel={hit.external ? 'noopener noreferrer' : undefined}
            class="p-5 sm:p-6 flex items-center justify-between gap-4 no-underline hover:bg-[var(--surface-stone)] transition-colors group">
            <div class="min-w-0 space-y-1">
              <div class="text-[0.8125rem] font-semibold text-[var(--brand-brass-text)]">{hit.badge}</div>
              <div class="font-display text-lg font-medium text-[var(--ink-primary)] group-hover:text-[var(--brand-navy)] leading-snug">{hit.title}</div>
              <p class="text-[0.9375rem] text-[var(--ink-secondary)] m-0 leading-relaxed line-clamp-2">{hit.description}</p>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="text-[var(--ink-muted)] group-hover:text-[var(--brand-brass-text)] shrink-0 transition-transform group-hover:translate-x-0.5">
              {#if hit.external}<path d="M5 11 11 5M6 5h5v5" />{:else}<path d="M3 8h10M9 4l4 4-4 4" />{/if}
            </svg>
          </a>
        {/each}
      </div>
    {/if}
  </div>
</section>
