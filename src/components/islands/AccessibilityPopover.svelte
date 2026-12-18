<script lang="ts">
  interface Props {
    regionLabel: string;
    buttonLabel: string;
    menuTitle: string;
    contrastLabel: string;
    reduceMotionLabel: string;
    fontScaleLabel: string;
    fontReset: string;
    font125: string;
    font150: string;
    closeLabel: string;
  }

  let {
    regionLabel, buttonLabel, menuTitle, contrastLabel, reduceMotionLabel,
    fontScaleLabel, fontReset, font125, font150, closeLabel
  }: Props = $props();

  let open = $state(false);
  let highContrast = $state(false);
  let reduceMotion = $state(false);
  let fontScale = $state<'100' | '125' | '150'>('100');
  let wrapper: HTMLDivElement | null = $state(null);

  function syncAttr(attr: string, storageKey: string, val: string | null) {
    try {
      if (val) {
        document.documentElement.setAttribute(attr, val);
        localStorage.setItem(storageKey, val);
      } else {
        document.documentElement.removeAttribute(attr);
        localStorage.removeItem(storageKey);
      }
    } catch {}
  }

  $effect(() => {
    try {
      highContrast = document.documentElement.getAttribute('data-contrast') === 'high';
      reduceMotion = document.documentElement.getAttribute('data-reduce-motion') === 'true';
      const s = document.documentElement.getAttribute('data-font-scale');
      if (s === '125' || s === '150') fontScale = s;
    } catch {}
  });

  $effect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open = false; };
    const onPointer = (e: MouseEvent) => { if (wrapper && !wrapper.contains(e.target as Node)) open = false; };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onPointer);
    };
  });

  function toggleContrast() {
    highContrast = !highContrast;
    syncAttr('data-contrast', 'lpnu-contrast', highContrast ? 'high' : null);
  }

  function toggleReduceMotion() {
    reduceMotion = !reduceMotion;
    syncAttr('data-reduce-motion', 'lpnu-reduce-motion', reduceMotion ? 'true' : null);
  }

  function setScale(next: '100' | '125' | '150') {
    fontScale = next;
    syncAttr('data-font-scale', 'lpnu-font-scale', next === '100' ? null : next);
  }
</script>

<div bind:this={wrapper} class="relative inline-flex" role="region" aria-label={regionLabel}>
  <button
    type="button"
    onclick={() => (open = !open)}
    aria-expanded={open}
    aria-controls="lpnu-a11y-popover"
    aria-label={buttonLabel}
    title={buttonLabel}
    class="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:border-[var(--brand-indigo)] hover:text-[var(--brand-indigo)] transition-colors cursor-pointer"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <circle cx="12" cy="5.5" r="2" />
      <path d="M5 9.5h14M12 9.5v5.5m0 0-3.5 5m3.5-5 3.5 5" />
    </svg>
  </button>

  {#if open}
    <div id="lpnu-a11y-popover" class="absolute right-0 top-[calc(100%+10px)] w-[296px] z-50 rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-4 shadow-popover">
      <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border-hairline)]">
        <span class="text-[0.875rem] font-semibold text-[var(--ink-primary)]">{menuTitle}</span>
        <button type="button" onclick={() => (open = false)} aria-label={closeLabel} class="w-8 h-8 rounded-md inline-flex items-center justify-center text-[var(--ink-secondary)] hover:bg-[var(--surface-stone)] hover:text-[var(--ink-primary)] cursor-pointer">✕</button>
      </div>

      <div class="space-y-2.5">
        <button
          type="button"
          onclick={toggleContrast}
          aria-pressed={highContrast}
          class="w-full min-h-11 px-3.5 rounded-lg flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[0.9375rem] font-medium text-[var(--ink-primary)] aria-pressed:bg-[var(--brand-indigo)] aria-pressed:text-white aria-pressed:border-[var(--brand-indigo)] cursor-pointer transition-colors"
        >
          <span>{contrastLabel}</span>
          <span class="w-3 h-3 rounded-full border border-current {highContrast ? 'bg-current' : 'bg-transparent'}" aria-hidden="true"></span>
        </button>

        <button
          type="button"
          onclick={toggleReduceMotion}
          aria-pressed={reduceMotion}
          class="w-full min-h-11 px-3.5 rounded-lg flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[0.9375rem] font-medium text-[var(--ink-primary)] aria-pressed:bg-[var(--brand-indigo)] aria-pressed:text-white aria-pressed:border-[var(--brand-indigo)] cursor-pointer transition-colors"
        >
          <span>{reduceMotionLabel}</span>
          <span class="w-3 h-3 rounded-full border border-current {reduceMotion ? 'bg-current' : 'bg-transparent'}" aria-hidden="true"></span>
        </button>

        <div class="pt-1.5">
          <div class="text-[0.8125rem] font-medium text-[var(--ink-secondary)] mb-2">{fontScaleLabel}</div>
          <div class="grid grid-cols-3 gap-1.5" role="group" aria-label={fontScaleLabel}>
            {#each [['100', fontReset], ['125', font125], ['150', font150]] as [val, label]}
              <button
                type="button"
                onclick={() => setScale(val as '100' | '125' | '150')}
                aria-pressed={fontScale === val}
                class="min-h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[0.9375rem] font-semibold text-[var(--ink-primary)] aria-pressed:bg-[var(--brand-indigo)] aria-pressed:text-white aria-pressed:border-[var(--brand-indigo)] cursor-pointer transition-colors"
              >
                {label}
              </button>
            {/each}
          </div>
        </div>
      </div>
    </div>
  {/if}
</div>
