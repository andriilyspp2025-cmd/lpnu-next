<script lang="ts">
  import { buildSearchEntries } from '@/lib/data/institutes';
  import type { Locale } from '@/lib/i18n/navigation';
  import { handleTabTrap } from '@/lib/ui/focus-trap';

  interface Props {
    locale: Locale;
    triggerLabel: string;
    ariaLabel: string;
    placeholder: string;
    emptyText: string;
    hintText: string;
    groupServicesLabel: string;
    groupInstitutesLabel: string;
    groupProgramsLabel: string;
    closeLabel: string;
  }

  let {
    locale, triggerLabel, ariaLabel, placeholder, emptyText, hintText,
    groupServicesLabel, groupInstitutesLabel, groupProgramsLabel, closeLabel
  }: Props = $props();

  let dialogEl: HTMLDialogElement | null = $state(null);
  let inputEl: HTMLInputElement | null = $state(null);
  let lastFocused: HTMLElement | null = null;
  let query = $state('');

  let allEntries = $derived(
    buildSearchEntries(locale, { services: groupServicesLabel, institutes: groupInstitutesLabel, programs: groupProgramsLabel })
  );

  let filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 12);
    return allEntries
      .filter((i) => i.title.toLowerCase().includes(q) || i.badge.toLowerCase().includes(q) || i.meta.toLowerCase().includes(q))
      .slice(0, 24);
  });

  function openPalette() {
    if (!dialogEl) return;
    lastFocused = document.activeElement as HTMLElement | null;
    query = '';
    if (!dialogEl.open) dialogEl.showModal();
    requestAnimationFrame(() => inputEl?.focus());
  }

  function closePalette() {
    if (dialogEl?.open) dialogEl.close();
    requestAnimationFrame(() => lastFocused?.focus());
  }

  $effect(() => {
    function onKeydown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialogEl?.open) closePalette();
        else openPalette();
      } else if (e.key === 'Escape' && dialogEl?.open) {
        e.preventDefault();
        closePalette();
      }
    }
    window.addEventListener('keydown', onKeydown);
    window.addEventListener('lpnu:open-search', openPalette);
    return () => {
      window.removeEventListener('keydown', onKeydown);
      window.removeEventListener('lpnu:open-search', openPalette);
    };
  });
</script>

<button
  type="button"
  onclick={openPalette}
  aria-label={ariaLabel}
  class="min-w-[44px] min-h-[44px] px-3 sm:px-3.5 rounded-full border border-transparent hover:border-[var(--brand-brass-light)] bg-[color-mix(in_srgb,var(--ink-primary)_5%,transparent)] hover:bg-[var(--surface-card)] text-[var(--ink-primary)] hover:text-[var(--brand-navy)] inline-flex items-center justify-center gap-2 text-[0.9375rem] font-medium cursor-pointer active:scale-[0.98] transition-all ease-editorial"
>
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
  <span class="hidden sm:inline">{triggerLabel}</span>
</button>

<dialog
  bind:this={dialogEl}
  oncancel={(e) => { e.preventDefault(); closePalette(); }}
  onkeydown={(e) => handleTabTrap(e, dialogEl)}
  onclick={(e) => { if (e.target === dialogEl) closePalette(); }}
  aria-label={ariaLabel}
  class="panel-enter rounded-xl w-[min(680px,calc(100vw-2rem))] m-auto mt-[10vh] p-0 bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-strong)] shadow-popover backdrop:bg-[rgba(18,14,56,0.52)] backdrop:backdrop-blur-[3px]"
>
  <div class="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-hairline)]">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-[var(--brand-navy)] shrink-0" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
    <input
      bind:this={inputEl}
      bind:value={query}
      type="search"
      {placeholder}
      aria-label={placeholder}
      class="w-full min-h-[40px] bg-transparent border-0 text-[1rem] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
    />
    <button
      type="button"
      onclick={closePalette}
      aria-label={closeLabel}
      class="min-h-[36px] px-2.5 border border-[var(--border-hairline)] kbd-mono text-[0.75rem] text-[var(--ink-secondary)] hover:border-[var(--brand-brass-light)] cursor-pointer"
    >
      ESC
    </button>
  </div>

  <div class="max-h-[55vh] overflow-y-auto divide-y divide-[var(--border-hairline)]">
    {#if filtered.length === 0}
      <div class="p-8 text-center text-[0.9375rem] text-[var(--ink-secondary)]">{emptyText}</div>
    {:else}
      {#each filtered as entry}
        <a
          href={entry.href}
          target={entry.external ? '_blank' : undefined}
          rel={entry.external ? 'noopener noreferrer' : undefined}
          onclick={closePalette}
          class="flex items-center justify-between gap-4 px-4 py-3.5 no-underline hover:bg-[var(--surface-canvas)] transition-colors group"
        >
          <div class="min-w-0">
            <div class="flex items-baseline gap-3">
              <span class="text-[0.8125rem] font-semibold tracking-wide text-[var(--brand-brass-text)] shrink-0">
                {entry.badge}
              </span>
              <span class="text-[0.9375rem] font-semibold text-[var(--ink-primary)] group-hover:text-[var(--brand-navy)] truncate">
                {entry.title}
              </span>
            </div>
            <div class="text-[0.875rem] text-[var(--ink-secondary)] truncate mt-0.5">{entry.meta}</div>
          </div>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="text-[var(--ink-muted)] group-hover:text-[var(--brand-brass-text)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            {#if entry.external}
              <path d="M5 11 11 5M6 5h5v5" />
            {:else}
              <path d="M3 8h10M9 4l4 4-4 4" />
            {/if}
          </svg>
        </a>
      {/each}
    {/if}
  </div>

  <div class="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[0.8125rem] text-[var(--ink-secondary)] flex items-center justify-between gap-2 tabular-nums">
    <span>{hintText}</span>
    <span class="font-medium">{filtered.length}</span>
  </div>
</dialog>
