<script lang="ts">
  interface Props {
    labels: {
      contrast: string;
      fontReset: string;
      font125: string;
      font150: string;
    };
  }

  let { labels }: Props = $props();
  let highContrast = $state(false);
  let fontScale = $state<'100' | '125' | '150'>('100');

  $effect(() => {
    const savedContrast = localStorage.getItem('lpnu-contrast') === 'high';
    const savedScale = localStorage.getItem('lpnu-font-scale');
    highContrast = savedContrast;
    fontScale = savedScale === '125' || savedScale === '150' ? savedScale : '100';
  });

  function toggleContrast() {
    highContrast = !highContrast;
    if (highContrast) {
      document.documentElement.setAttribute('data-contrast', 'high');
      localStorage.setItem('lpnu-contrast', 'high');
    } else {
      document.documentElement.removeAttribute('data-contrast');
      localStorage.removeItem('lpnu-contrast');
    }
  }

  function setScale(next: '100' | '125' | '150') {
    fontScale = next;
    if (next === '100') {
      document.documentElement.removeAttribute('data-font-scale');
      localStorage.removeItem('lpnu-font-scale');
    } else {
      document.documentElement.setAttribute('data-font-scale', next);
      localStorage.setItem('lpnu-font-scale', next);
    }
  }
</script>

<div class="flex flex-wrap items-center gap-1.5">
  <button
    type="button"
    onclick={toggleContrast}
    aria-pressed={highContrast}
    class="min-h-11 px-3 border border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--ink-primary)] text-xs font-semibold rounded cursor-pointer transition-colors aria-pressed:bg-[var(--brand-indigo)] aria-pressed:text-white aria-pressed:border-[var(--brand-indigo)]"
  >
    {labels.contrast}
  </button>
  {#each (['100', '125', '150'] as const) as scale}
    <button
      type="button"
      onclick={() => setScale(scale)}
      aria-pressed={fontScale === scale}
      aria-label={`Font scale ${scale}%`}
      class="min-h-11 min-w-11 px-2.5 border border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--ink-primary)] text-xs font-bold rounded cursor-pointer transition-colors aria-pressed:bg-[var(--brand-indigo)] aria-pressed:text-white aria-pressed:border-[var(--brand-indigo)]"
    >
      {scale === '100' ? labels.fontReset : scale === '125' ? labels.font125 : labels.font150}
    </button>
  {/each}
</div>
