<script lang="ts">
  import {
    FOURTH_SUBJECTS, calculateNmtScore, type FourthSubject, type NmtProgramRule
  } from '@/lib/admissions/nmt';
  import type { Locale } from '@/lib/i18n/navigation';

  let { locale, rules }: { locale: Locale; rules: NmtProgramRule[] } = $props();
  let uk = $derived(locale === 'uk');
  let selectedId = $state(rules[0]?.id ?? '');
  let fourth = $state<FourthSubject>('physics');
  let scores = $state<[number, number, number, number]>([168, 174, 160, 172]);
  let tkScore = $state(165);
  let isPriority12 = $state(true);

  let rule = $derived(rules.find((p) => p.id === selectedId) ?? rules[0]);
  let result = $derived(calculateNmtScore(rule, fourth, scores, tkScore, isPriority12));
  let fourthLabel = $derived.by(() => {
    const f = FOURTH_SUBJECTS.find((s) => s.id === fourth) ?? FOURTH_SUBJECTS[0];
    return uk ? f.labelUk : f.labelEn;
  });
  let bestLabels = $derived(
    result.bestSubjects
      .map((id) => FOURTH_SUBJECTS.find((s) => s.id === id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .map((x) => (uk ? x.labelUk : x.labelEn))
      .join(', ')
  );
  let fixedItems = $derived([
    { label: uk ? 'Українська мова' : 'Ukrainian Language', k: rule.k1, min: rule.subjectMins?.p1 ?? 100 },
    { label: uk ? 'Математика' : 'Mathematics', k: rule.k2, min: rule.subjectMins?.p2 ?? 100 },
    { label: uk ? 'Історія України' : 'History of Ukraine', k: rule.k3, min: rule.subjectMins?.p3 ?? 100 }
  ]);
</script>

<div class="bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
  <div class="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
    <div>
      <div class="text-[0.8125rem] font-semibold text-[var(--brand-brass-text)] mb-1">
        {uk ? 'Офіційна методика 2026 (Додатки 5 та 7)' : 'Official 2026 Methodology (Dodatok 5 & 7)'}
      </div>
      <h2 class="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)] m-0">
        {uk ? 'Калькулятор конкурсного балу НМТ' : 'Competitive NMT Score Calculator'}
      </h2>
    </div>
    <div class="text-right">
      <div class="text-[0.8125rem] text-[var(--ink-muted)]">{uk ? 'Конкурсний бал (КБ)' : 'Competitive Score'}</div>
      <div id="nmt-result" class="font-display text-3xl sm:text-4xl font-medium tabular-nums text-[var(--brand-navy)]">
        {result.score.toFixed(3)}
      </div>
    </div>
  </div>

  <div class="grid md:grid-cols-2 gap-4">
    <div>
      <label for="nmt-preset" class="block text-[0.875rem] font-medium text-[var(--ink-secondary)] mb-1.5">
        {uk ? 'Спеціальність / освітня програма' : 'Specialty / Degree Program'}
      </label>
      <select id="nmt-preset" bind:value={selectedId} class="w-full min-h-[44px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
        {#each rules as p}
          <option value={p.id}>{p.code} — {uk ? p.titleUk : p.titleEn}</option>
        {/each}
      </select>
    </div>
    <div>
      <label for="nmt-fourth" class="block text-[0.875rem] font-medium text-[var(--ink-secondary)] mb-1.5">
        {uk ? '4-й предмет НМТ (на вибір)' : '4th NMT Subject (Elective)'}
      </label>
      <select id="nmt-fourth" bind:value={fourth} class="w-full min-h-[44px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
        {#each FOURTH_SUBJECTS as fs}
          <option value={fs.id}>{uk ? fs.labelUk : fs.labelEn} (k4 = {rule.k4[fs.id]})</option>
        {/each}
      </select>
    </div>
  </div>

  <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {#each fixedItems as item, i}
      <label class="block p-4 border border-[var(--border-hairline)] bg-[var(--surface-canvas)]">
        <div class="flex items-center justify-between gap-2 text-[0.8125rem] font-medium text-[var(--ink-secondary)] mb-2">
          <span>{item.label}</span>
          <span class="tabular-nums font-semibold text-[var(--brand-brass-text)]">k{i + 1}={item.k}</span>
        </div>
        <input type="number" min="100" max="200" step="1" bind:value={scores[i]} aria-label={item.label}
          class="w-full min-h-[42px] px-3 rounded-md border border-[var(--border-strong)] bg-[var(--surface-card)] text-[1.125rem] font-medium tabular-nums text-[var(--ink-primary)]" />
        {#if item.min > 100}
          <div class="text-[0.75rem] text-[var(--ink-muted)] mt-1 tabular-nums">{uk ? `Мін. бал: ${item.min}` : `Min: ${item.min}`}</div>
        {/if}
      </label>
    {/each}
    <label class="block p-4 border border-[var(--brand-brass-light)] bg-[var(--surface-canvas)]">
      <div class="flex items-center justify-between gap-2 text-[0.8125rem] font-medium text-[var(--ink-secondary)] mb-2">
        <span class="truncate">{fourthLabel}</span>
        <span id="nmt-k4-badge" class="tabular-nums font-semibold text-[var(--brand-brass-text)] shrink-0">k4={result.k4Active}</span>
      </div>
      <input type="number" min="100" max="200" step="1" bind:value={scores[3]} aria-label={fourthLabel}
        class="w-full min-h-[42px] px-3 rounded-md border border-[var(--border-strong)] bg-[var(--surface-card)] text-[1.125rem] font-medium tabular-nums text-[var(--ink-primary)]" />
      <div class="text-[0.75rem] text-[var(--ink-muted)] mt-1 tabular-nums">k4_max={result.k4Max} ({bestLabels})</div>
    </label>
  </div>

  {#if rule.kt}
    <label class="block p-4 border border-[var(--brand-navy)] bg-[var(--surface-canvas)] max-w-sm">
      <div class="flex items-center justify-between gap-2 text-[0.8125rem] font-semibold text-[var(--brand-navy)] mb-2">
        <span>{uk ? 'Творчий конкурс (ТК)' : 'Creative Competition (TK)'}</span>
        <span class="tabular-nums">kт={rule.kt} · min {rule.tkMin}</span>
      </div>
      <input type="number" min="100" max="200" step="1" bind:value={tkScore}
        class="w-full min-h-[42px] px-3 rounded-md border border-[var(--border-strong)] bg-[var(--surface-card)] text-[1.125rem] font-medium tabular-nums text-[var(--ink-primary)]" />
    </label>
  {/if}

  <label class="inline-flex items-center gap-2.5 text-[0.9375rem] text-[var(--ink-primary)] cursor-pointer select-none">
    <input type="checkbox" bind:checked={isPriority12} class="w-4 h-4 accent-[var(--brand-navy)]" />
    <span>{uk ? 'Заява з пріоритетом 1 або 2 (дає ГК = 1.02 для спеціальностей особливої підтримки)' : 'Priority 1 or 2 application (applies 1.02 sector boost for eligible engineering tracks)'}</span>
  </label>

  {#if result.outOfRange || result.belowSubjectMin || result.belowTkMin || result.belowTotalMin}
    <div role="status" class="p-4 border border-[var(--brand-brass-light)] bg-[var(--surface-stone)] text-[0.875rem] text-[var(--ink-primary)] space-y-1">
      {#if result.outOfRange}<div>{uk ? 'Увага: бали НМТ мають бути в діапазоні 100–200 (значення поза межами автоматично обмежуються формулою).' : 'Note: Subject scores must be between 100 and 200.'}</div>{/if}
      {#if result.belowSubjectMin}<div>{uk ? 'Один із предметів нижчий за мінімальний поріг, встановлений правилами для цієї ОП.' : 'One subject score is below the program minimum requirement.'}</div>{/if}
      {#if result.belowTkMin}<div>{uk ? `Оцінка творчого конкурсу нижча за мінімальні ${rule.tkMin} балів.` : `Creative exam score is below ${rule.tkMin}.`}</div>{/if}
      {#if result.belowTotalMin}<div>{uk ? `Орієнтовний поріг допуску для цієї програми — ${result.effectiveMin} балів.` : `Minimum threshold for this program is ${result.effectiveMin}.`}</div>{/if}
    </div>
  {/if}

  <div class="pt-4 border-t border-[var(--border-hairline)] space-y-3 text-[0.875rem] text-[var(--ink-secondary)]">
    <div id="nmt-formula-detail" class="tabular-nums font-medium text-[var(--ink-primary)]">
      {uk ? 'Формула МОН' : 'Formula'}:
      (k1·{scores[0]} + k2·{scores[1]} + k3·{scores[2]} + {result.k4Active}·{scores[3]}{rule.kt ? ` + ${rule.kt}·${tkScore}` : ''})
      / ({rule.k1} + {rule.k2} + {rule.k3} + ({result.k4Max}+{result.k4Active})/2{rule.kt ? ` + ${rule.kt}` : ''})
      × РК {result.rk.toFixed(2)} × ГК {result.gk.toFixed(2)}
      = <span class="text-[var(--brand-navy)] font-semibold">{result.score.toFixed(3)}</span>
      <span class="text-[var(--ink-muted)] ml-2">({uk ? `знаменник ${result.denom.toFixed(3)}, поріг ${result.effectiveMin}` : `denom ${result.denom.toFixed(3)}, threshold ${result.effectiveMin}`})</span>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-3">
      <a href="https://lpnu.ua/sites/default/files/2021/12/31/paragraphs/37607/dodatok-5-22-06-2026_0.pdf" target="_blank" rel="noopener noreferrer" class="font-medium text-[var(--ink-secondary)] hover:text-[var(--brand-navy)]">
        {uk ? 'Офіційна таблиця коефіцієнтів ЛП (Додаток 5 PDF) ↗' : 'Official LPNU Weights Table (Dodatok 5 PDF) ↗'}
      </a>
      <a href={uk ? `/institutes${rule.instituteSlug}` : `/en/institutes${rule.instituteSlug}`} class="font-semibold text-[var(--brand-navy)] hover:text-[var(--brand-brass-text)] no-underline">
        {uk ? 'Сторінка профільного інституту →' : 'View Host Institute →'}
      </a>
    </div>
  </div>
</div>
