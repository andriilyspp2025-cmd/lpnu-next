<script lang="ts">
  import type { RankingEntry } from '@/lib/cms/types';
  import type { Locale } from '@/lib/i18n/navigation';

  type SortKey = 'year' | 'ua' | 'global';

  let { locale, rankings }: { locale: Locale; rankings: RankingEntry[] } = $props();
  let uk = $derived(locale === 'uk');
  let sortKey = $state<SortKey>('year');
  let sortDir = $state<'asc' | 'desc'>('desc');

  function toggleSort(key: SortKey) {
    if (sortKey === key) sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    else {
      sortKey = key;
      sortDir = key === 'year' ? 'desc' : 'asc';
    }
  }

  function ariaSort(key: SortKey): 'ascending' | 'descending' | 'none' {
    if (sortKey !== key) return 'none';
    return sortDir === 'asc' ? 'ascending' : 'descending';
  }

  let sorted = $derived.by(() => {
    const dir = sortDir === 'asc' ? 1 : -1;
    return [...rankings].sort((a, b) => {
      if (sortKey === 'year') return (a.yearNum - b.yearNum) * dir || a.uaRankNum - b.uaRankNum;
      if (sortKey === 'ua') return (a.uaRankNum - b.uaRankNum) * dir || a.globalRankNum - b.globalRankNum;
      return (a.globalRankNum - b.globalRankNum) * dir;
    });
  });

  function arrow(key: SortKey): string {
    if (sortKey !== key) return '↕';
    return sortDir === 'asc' ? '↑' : '↓';
  }
</script>

<div class="overflow-x-auto border border-[var(--border-hairline)]">
  <table class="w-full text-left border-collapse">
    <thead class="bg-[var(--surface-canvas)] border-b border-[var(--border-hairline)] text-[0.8125rem] font-semibold text-[var(--ink-muted)]">
      <tr>
        <th scope="col" class="p-4">{uk ? 'Рейтинг' : 'Ranking System'}</th>
        <th scope="col" class="p-4" aria-sort={ariaSort('year')}>
          <button type="button" onclick={() => toggleSort('year')} class="inline-flex items-center gap-1.5 font-semibold text-inherit hover:text-[var(--brand-navy)] cursor-pointer whitespace-nowrap">
            <span>{uk ? 'Рік' : 'Year'}</span>
            <span aria-hidden="true" class="text-[var(--brand-brass-text)]">{arrow('year')}</span>
          </button>
        </th>
        <th scope="col" class="p-4" aria-sort={ariaSort('ua')}>
          <button type="button" onclick={() => toggleSort('ua')} class="inline-flex items-center gap-1.5 font-semibold text-inherit hover:text-[var(--brand-navy)] cursor-pointer whitespace-nowrap">
            <span>{uk ? 'Позиція в Україні' : 'Ukraine Rank'}</span>
            <span aria-hidden="true" class="text-[var(--brand-brass-text)]">{arrow('ua')}</span>
          </button>
        </th>
        <th scope="col" class="p-4" aria-sort={ariaSort('global')}>
          <button type="button" onclick={() => toggleSort('global')} class="inline-flex items-center gap-1.5 font-semibold text-inherit hover:text-[var(--brand-navy)] cursor-pointer whitespace-nowrap">
            <span>{uk ? 'Світовий рейтинг' : 'Global Band'}</span>
            <span aria-hidden="true" class="text-[var(--brand-brass-text)]">{arrow('global')}</span>
          </button>
        </th>
        <th scope="col" class="p-4">{uk ? 'Коментар' : 'Summary'}</th>
        <th scope="col" class="p-4">{uk ? 'Джерело' : 'Source'}</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-[var(--border-hairline)] text-[0.9375rem]">
      {#each sorted as r (r.systemEn + r.year)}
        <tr class="hover:bg-[var(--surface-canvas)] transition-colors">
          <td class="p-4 font-semibold text-[var(--ink-primary)]">{uk ? r.systemUk : r.systemEn}</td>
          <td class="p-4 tabular-nums text-[var(--ink-secondary)]">{r.year}</td>
          <td class="p-4 font-semibold text-[var(--brand-brass-text)] whitespace-nowrap">{uk ? r.rankUk : r.rankEn}</td>
          <td class="p-4 tabular-nums text-[var(--ink-primary)] whitespace-nowrap">{uk ? r.scopeUk : r.scopeEn}</td>
          <td class="p-4 text-[var(--ink-secondary)]">{uk ? r.noteUk : r.noteEn}</td>
          <td class="p-4 whitespace-nowrap">
            <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" class="font-medium text-[var(--brand-navy)] hover:text-[var(--brand-brass-text)]">
              {uk ? 'Перевірити ↗' : 'Verify ↗'}
            </a>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
