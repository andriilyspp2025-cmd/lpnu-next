<script lang="ts">
  import { PROGRAMS } from '@/data/programs';
  import type { Locale } from '@/lib/i18n/navigation';

  let { locale }: { locale: Locale } = $props();
  let uk = $derived(locale === 'uk');
  let presets = PROGRAMS.filter((p) => p.degree === 'bachelor').slice(0, 10);
  let selectedId = $state(presets[0].id);
  let scores = $state<[number, number, number, number]>([168, 174, 160, 172]);

  let current = $derived(presets.find((p) => p.id === selectedId) ?? presets[0]);
  let competitive = $derived.by(() => {
    const w = current.nmtWeights;
    const sumW = w[0] + w[1] + w[2] + w[3];
    const clamp = (v: number) => Math.min(200, Math.max(100, Number(v) || 100));
    const weighted = w[0] * clamp(scores[0]) + w[1] * clamp(scores[1]) + w[2] * clamp(scores[2]) + w[3] * clamp(scores[3]);
    return (weighted / sumW).toFixed(2);
  });

  let subjects = $derived(
    uk
      ? ['Українська мова', 'Математика', 'Історія України', 'Предмет на вибір']
      : ['Ukrainian Language', 'Mathematics', 'History of Ukraine', 'Elective Subject']
  );
</script>

<div class="bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 sm:p-8">
  <div class="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
    <div>
      <div class="text-[0.8125rem] font-semibold text-[var(--brand-brass-text)] mb-1">{uk ? 'Калькулятор вступника' : 'Score Estimator'}</div>
      <h2 class="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)] m-0">
        {uk ? 'Розрахунок конкурсного балу НМТ' : 'Competitive NMT Score Calculator'}
      </h2>
    </div>
    <div class="text-right">
      <div class="text-[0.8125rem] text-[var(--ink-muted)]">{uk ? 'Орієнтовний бал' : 'Estimated score'}</div>
      <div class="font-display text-3xl sm:text-4xl font-medium tabular-nums text-[var(--brand-navy)]">{competitive}</div>
    </div>
  </div>

  <div class="mt-6 space-y-6">
    <div>
      <label for="nmt-preset" class="block text-[0.875rem] font-medium text-[var(--ink-secondary)] mb-2">
        {uk ? 'Спеціальність (коефіцієнти k1–k4)' : 'Specialty (subject weights k1–k4)'}
      </label>
      <select id="nmt-preset" bind:value={selectedId} class="w-full min-h-[44px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
        {#each presets as p}
          <option value={p.id}>{p.code} — {uk ? p.titleUk : p.titleEn}</option>
        {/each}
      </select>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {#each subjects as label, i}
        <label class="block p-4 border border-[var(--border-hairline)] bg-[var(--surface-canvas)]">
          <div class="flex items-center justify-between gap-2 text-[0.8125rem] font-medium text-[var(--ink-secondary)] mb-2">
            <span>{label}</span>
            <span class="tabular-nums font-semibold text-[var(--brand-brass-text)]">k{i + 1}={current.nmtWeights[i]}</span>
          </div>
          <input
            type="number"
            min="100"
            max="200"
            step="1"
            bind:value={scores[i]}
            class="w-full min-h-[42px] px-3 rounded-md border border-[var(--border-strong)] bg-[var(--surface-card)] text-[1.125rem] font-medium tabular-nums text-[var(--ink-primary)]"
          />
        </label>
      {/each}
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-hairline)] text-[0.875rem] text-[var(--ink-secondary)]">
      <span>
        {Number(competitive) >= 150
          ? uk ? 'Високі шанси на бюджетне та контрактне місце.' : 'Strong competitiveness for state-funded and tuition tracks.'
          : Number(competitive) >= 130
            ? uk ? 'Достатній бал для участі в конкурсі на більшість спеціальностей.' : 'Eligible baseline for general admissions competition.'
            : uk ? 'Перевірте мінімальний поріг для обраної спеціальності в приймальній комісії.' : 'Verify minimum threshold requirements with Admissions Office.'}
      </span>
      <a href={uk ? `/institutes${current.instituteSlug}` : `/en/institutes${current.instituteSlug}`} class="font-semibold text-[var(--brand-navy)] hover:text-[var(--brand-brass-text)] no-underline">
        {uk ? 'Про інститут →' : 'View Institute →'}
      </a>
    </div>
  </div>
</div>
