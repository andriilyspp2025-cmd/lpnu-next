<script lang="ts">
  import { buildSearchEntries } from '@/lib/data/institutes';
  import type { Locale } from '@/lib/i18n/navigation';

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
  let query = $state('');

  let allEntries = $derived(
    buildSearchEntries(locale, {
      services: groupServicesLabel,
      institutes: groupInstitutesLabel,
      programs: groupProgramsLabel
    })
  );

  let filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 10);
    return allEntries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );
  });

  function openPalette() {
    if (!dialogEl) return;
    query = '';
    if (!dialogEl.open) dialogEl.showModal();
    requestAnimationFrame(() => inputEl?.focus());
  }

  function closePalette() {
    if (dialogEl?.open) dialogEl.close();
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
  class="min-w-11 min-h-11 px-2.5 sm:px-3.5 border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:border-[var(--brand-indigo)] inline-flex items-center justify-center gap-2.5 text-[0.9375rem] font-medium cursor-pointer transition-colors"
>
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
  <span class="hidden sm:inline">{triggerLabel}</span>
  <kbd class="hidden md:inline-block mono-num text-[0.75rem] px-1.5 py-0.5 border border-[var(--border-hairline)] bg-[var(--surface-stone)] text-[var(--ink-secondary)]">
    Ctrl+K
  </kbd>
</button>

<dialog
  bind:this={dialogEl}
  oncancel={(e) => { e.preventDefault(); closePalette(); }}
  onclick={(e) => { if (e.target === dialogEl) closePalette(); }}
  aria-label={ariaLabel}
  class="w-[min(680px,calc(100vw-2rem))] m-auto mt-[10vh] p-0 bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-strong)] shadow-popover backdrop:bg-[rgba(12,18,38,0.45)] backdrop:backdrop-blur-[2px]"
>
  <div class="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-hairline)]">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-[var(--brand-indigo)] shrink-0" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
    <input
      bind:this={inputEl}
      bind:value={query}
      type="search"
      {placeholder}
      aria-label={placeholder}
      class="w-full min-h-10 bg-transparent border-0 text-[1rem] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
    />
    <button
      type="button"
      onclick={closePalette}
      aria-label={closeLabel}
      class="min-h-9 px-2.5 border border-[var(--border-hairline)] mono-num text-[0.75rem] text-[var(--ink-secondary)] hover:border-[var(--brand-indigo)] cursor-pointer"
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
          class="flex items-baseline justify-between gap-4 px-4 py-3 no-underline hover:bg-[var(--brand-indigo-soft)] transition-colors group"
        >
          <div class="min-w-0">
            <div class="flex items-center gap-2.5">
              <span class="mono-num text-[0.75rem] font-semibold text-[var(--brand-indigo)] shrink-0">{entry.code}</span>
              <span class="text-[0.9375rem] font-semibold text-[var(--ink-primary)] group-hover:text-[var(--brand-indigo)] truncate">
                {entry.title}
              </span>
            </div>
            <div class="text-[0.875rem] text-[var(--ink-secondary)] truncate mt-0.5">{entry.meta}</div>
          </div>
          <span class="mono-num text-[0.75rem] text-[var(--ink-muted)] shrink-0">{entry.external ? '↗' : '→'}</span>
        </a>
      {/each}
    {/if}
  </div>

  <div class="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--surface-stone)] mono-num text-[0.75rem] text-[var(--ink-secondary)] flex items-center justify-between gap-2">
    <span>{hintText}</span>
    <span>{filtered.length}</span>
  </div>
</dialog>
