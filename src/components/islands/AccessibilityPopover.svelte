<script lang="ts">
  import {
    FONT_SIZES, type A11yPrefs, type FontSizePct, type PaletteId,
    defaultA11yPrefs, getA11yCopy, hasActiveA11yPrefs, loadA11yPrefs,
    resetA11yPrefs, revealTransition, saveA11yPrefs
  } from '@/lib/a11y/prefs';
  import type { Locale } from '@/lib/i18n/navigation';

  let { locale }: { locale: Locale } = $props();
  let open = $state(false);
  let resetArmed = $state(false);
  let prefs = $state<A11yPrefs>(defaultA11yPrefs());
  let wrapper: HTMLDivElement | null = $state(null);
  let triggerBtn: HTMLButtonElement | null = $state(null);
  let copy = $derived(getA11yCopy(locale));
  let isModified = $derived(hasActiveA11yPrefs(prefs));

  $effect(() => {
    prefs = loadA11yPrefs();
    const sync = () => { prefs = loadA11yPrefs(); };
    window.addEventListener('lpnu-a11y-changed', sync);
    return () => window.removeEventListener('lpnu-a11y-changed', sync);
  });

  function closePopover(restoreFocus = false) {
    open = false;
    if (restoreFocus) requestAnimationFrame(() => triggerBtn?.focus());
  }

  $effect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closePopover(true); };
    const onClick = (e: MouseEvent) => { if (wrapper && !wrapper.contains(e.target as Node)) closePopover(false); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  });

  function updatePrefs(next: A11yPrefs, ev: MouseEvent | null = null, withReveal = false) {
    const commit = () => { prefs = next; saveA11yPrefs(next); };
    if (withReveal) revealTransition(ev, commit);
    else commit();
  }

  function isSwitchOn(key: 'contrast' | 'motion' | 'spacing' | 'ruler' | 'simplify'): boolean {
    if (key === 'contrast') return prefs.contrast === 'high';
    if (key === 'motion') return prefs.motion === 'reduced';
    return prefs[key];
  }

  function toggleSwitch(key: 'contrast' | 'motion' | 'spacing' | 'ruler' | 'simplify', ev: MouseEvent) {
    const next = { ...prefs };
    if (key === 'contrast') next.contrast = prefs.contrast === 'high' ? 'default' : 'high';
    else if (key === 'motion') next.motion = prefs.motion === 'reduced' ? 'full' : 'reduced';
    else next[key] = !prefs[key];
    updatePrefs(next, ev, key === 'contrast');
  }

  function handleReset(ev: MouseEvent) {
    if (!resetArmed) {
      resetArmed = true;
      setTimeout(() => { resetArmed = false; }, 4500);
      return;
    }
    resetArmed = false;
    revealTransition(ev, () => { prefs = resetA11yPrefs(); });
  }
</script>

<div bind:this={wrapper} class="relative inline-flex" role="region" aria-label={copy.regionLabel}>
  <button
    bind:this={triggerBtn}
    type="button"
    onclick={() => (open = !open)}
    aria-expanded={open}
    aria-controls="lpnu-a11y-popover"
    aria-label={copy.buttonLabel}
    title={copy.buttonLabel}
    class="relative min-w-[44px] min-h-[44px] rounded-full inline-flex items-center justify-center border border-transparent hover:border-[var(--brand-brass-light)] bg-[color-mix(in_srgb,var(--ink-primary)_5%,transparent)] hover:bg-[var(--surface-card)] text-[var(--ink-primary)] hover:text-[var(--brand-navy)] active:scale-[0.98] transition-all ease-editorial cursor-pointer"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <circle cx="12" cy="5.5" r="2" />
      <path d="M5 9.5h14M12 9.5v5.5m0 0-3.5 5m3.5-5 3.5 5" />
    </svg>
    {#if isModified}<span aria-hidden="true" class="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[var(--brand-brass-light)]"></span>{/if}
  </button>

  {#if open}
    <div id="lpnu-a11y-popover" class="panel-enter fixed sm:absolute right-4 sm:right-0 top-[76px] sm:top-[calc(100%+10px)] w-[min(25rem,calc(100vw-2rem))] max-h-[80dvh] overflow-y-auto z-50 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-4 sm:p-5 shadow-popover">
      <div class="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[var(--border-hairline)]">
        <span class="font-display text-[1rem] font-semibold text-[var(--ink-primary)]">{copy.title}</span>
        <button type="button" onclick={() => closePopover(true)} aria-label={copy.closeLabel} class="w-9 h-9 rounded-full inline-flex items-center justify-center text-[var(--ink-secondary)] hover:bg-[var(--surface-stone)] hover:text-[var(--ink-primary)] cursor-pointer transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13" /></svg>
        </button>
      </div>

      <div class="space-y-4">
        <div>
          <div class="text-[0.8125rem] font-semibold text-[var(--ink-muted)] mb-2">{copy.fontSizeTitle}</div>
          <div class="grid grid-cols-3 gap-1.5" role="group" aria-label={copy.fontSizeTitle}>
            {#each FONT_SIZES as pct}
              <button
                type="button"
                onclick={() => updatePrefs({ ...prefs, fontSizePct: pct as FontSizePct })}
                aria-pressed={prefs.fontSizePct === pct}
                class="min-h-[40px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[0.875rem] font-medium tabular-nums text-[var(--ink-primary)] hover:border-[var(--brand-brass-light)] aria-pressed:bg-[var(--brand-navy)] aria-pressed:text-white aria-pressed:border-[var(--brand-navy)] cursor-pointer transition-colors"
              >{pct}%</button>
            {/each}
          </div>
        </div>

        <div class="pt-3 border-t border-[var(--border-hairline)]">
          <div class="text-[0.8125rem] font-semibold text-[var(--ink-muted)] mb-2">{copy.readingTitle}</div>
          <div class="space-y-1.5">
            {#each copy.switches as item}
              {@const checked = isSwitchOn(item.key)}
              <button
                type="button"
                role="switch"
                aria-checked={checked}
                onclick={(e) => toggleSwitch(item.key, e)}
                class="w-full min-h-[44px] px-3 rounded-lg flex items-center justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--surface-canvas)] hover:border-[var(--brand-brass-light)] text-[0.9375rem] font-medium text-[var(--ink-primary)] text-left cursor-pointer transition-colors"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" class="w-10 h-5 rounded-full p-0.5 shrink-0 transition-colors duration-200 {checked ? 'bg-[var(--brand-navy)]' : 'bg-[var(--ink-muted)]'}">
                  <span class="block w-4 h-4 rounded-full bg-[var(--surface-card)] transition-transform duration-200 ease-editorial {checked ? 'translate-x-5' : 'translate-x-0'}"></span>
                </span>
              </button>
            {/each}
          </div>
        </div>

        <div class="pt-3 border-t border-[var(--border-hairline)]">
          <div class="text-[0.8125rem] font-semibold text-[var(--ink-muted)] mb-2">{copy.paletteTitle}</div>
          <div class="grid grid-cols-2 gap-1.5" role="group" aria-label={copy.paletteTitle}>
            {#each copy.palettes as pal}
              <button
                type="button"
                onclick={(e) => updatePrefs({ ...prefs, palette: pal.id as PaletteId }, e, true)}
                aria-pressed={prefs.palette === pal.id}
                class="min-h-[40px] px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] hover:border-[var(--brand-brass-light)] text-[0.8125rem] font-medium text-[var(--ink-primary)] aria-pressed:bg-[var(--brand-navy)] aria-pressed:text-white aria-pressed:border-[var(--brand-navy)] inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span aria-hidden="true" class="w-4 h-4 rounded-sm shrink-0 border border-black/15" style={`background: linear-gradient(135deg, ${pal.bg} 55%, ${pal.accent} 55%);`}></span>
                <span class="truncate">{pal.label}</span>
              </button>
            {/each}
          </div>
        </div>

        <button
          type="button"
          onclick={handleReset}
          class="w-full min-h-[42px] px-3 rounded-lg border border-[var(--border-hairline)] hover:border-[var(--brand-brass-light)] text-[0.875rem] font-medium cursor-pointer transition-colors {resetArmed ? 'bg-[var(--brand-navy)] text-white btn-primary' : 'bg-[var(--surface-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'}"
        >
          {resetArmed ? copy.resetConfirm : copy.resetIdle}
        </button>
      </div>
    </div>
  {/if}
</div>
