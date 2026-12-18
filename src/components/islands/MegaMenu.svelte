<script lang="ts">
  import type { NavGroup } from '@/lib/i18n/navigation';

  interface Props {
    mode: 'desktop' | 'mobile';
    groups: NavGroup[];
    navLabel: string;
    sectionLabel: string;
    hubAction: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  }

  let { mode, groups, navLabel, sectionLabel, hubAction, menuOpenLabel, menuCloseLabel }: Props = $props();
  let activeId = $state<string | null>(null);
  let mobileOpen = $state(false);
  let expandedMobileId = $state<string | null>(null);
  let navEl: HTMLElement | null = $state(null);

  let activeGroup = $derived(groups.find((g) => g.id === activeId) ?? null);

  function toggleDesktop(id: string) {
    activeId = activeId === id ? null : id;
  }

  function closeAll() {
    activeId = null;
    mobileOpen = false;
  }

  $effect(() => {
    const onKeydown = (e: KeyboardEvent) => { if (e.key === 'Escape') closeAll(); };
    const onPointer = (e: MouseEvent) => { if (navEl && !navEl.contains(e.target as Node)) activeId = null; };
    window.addEventListener('keydown', onKeydown);
    document.addEventListener('click', onPointer);
    return () => {
      window.removeEventListener('keydown', onKeydown);
      document.removeEventListener('click', onPointer);
    };
  });
</script>

{#snippet linkArrow(ext?: boolean)}
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="shrink-0 text-[var(--ink-muted)]">
    {#if ext}<path d="M5 11 11 5M6 5h5v5" />{:else}<path d="M3 8h10M9 4l4 4-4 4" />{/if}
  </svg>
{/snippet}

<nav bind:this={navEl} aria-label={navLabel} class="flex items-center">
  {#if mode === 'desktop'}
    <ul class="flex items-center gap-1 list-none m-0 p-0">
      {#each groups as group}
        <li>
          <button
            type="button"
            onclick={() => toggleDesktop(group.id)}
            aria-expanded={activeId === group.id}
            class="link-underline min-h-[44px] px-3 py-2 text-[0.9375rem] font-medium whitespace-nowrap text-[var(--ink-primary)] hover:text-[var(--brand-navy)] aria-expanded:text-[var(--brand-navy)] cursor-pointer inline-flex items-center gap-1.5 transition-colors ease-editorial"
          >
            <span>{group.label}</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="transition-transform duration-200 {activeId === group.id ? 'rotate-180' : ''}">
              <path d="M2.5 4.5 6 8l3.5-3.5" />
            </svg>
          </button>
        </li>
      {/each}
    </ul>
  {:else}
    <button
      type="button"
      onclick={() => (mobileOpen = !mobileOpen)}
      aria-expanded={mobileOpen}
      aria-controls="lpnu-mobile-drawer"
      aria-label={mobileOpen ? menuCloseLabel : menuOpenLabel}
      class="min-w-[44px] min-h-[44px] px-2.5 sm:px-3.5 rounded-full border border-transparent hover:border-[var(--brand-brass-light)] bg-[color-mix(in_srgb,var(--ink-primary)_5%,transparent)] hover:bg-[var(--surface-card)] text-[var(--ink-primary)] hover:text-[var(--brand-navy)] text-[0.9375rem] font-semibold cursor-pointer inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-all ease-editorial"
    >
      <span class="hidden sm:inline">{mobileOpen ? menuCloseLabel : menuOpenLabel}</span>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        {#if mobileOpen}
          <path d="M4 4l10 10M14 4 4 14" />
        {:else}
          <path d="M2.5 5h13M2.5 9h13M2.5 13h13" />
        {/if}
      </svg>
    </button>
  {/if}

  {#if mode === 'desktop' && activeGroup}
    <div class="panel-enter absolute left-0 right-0 top-full z-50 bg-[var(--surface-card)] border-y border-[var(--border-strong)] shadow-popover">
      <div class="max-w-[1440px] mx-auto px-[var(--gutter)] py-8 grid grid-cols-[320px_1fr] gap-12">
        <div class="pr-8 border-r border-[var(--border-hairline)]">
          <div class="text-[0.8125rem] font-semibold text-[var(--brand-brass-text)] mb-2">{sectionLabel}</div>
          <a href={activeGroup.hubHref} onclick={closeAll} class="font-display text-lg font-semibold text-[var(--ink-primary)] no-underline hover:text-[var(--brand-navy)] block mb-2.5">
            {activeGroup.label}
          </a>
          <p class="text-[0.9375rem] text-[var(--ink-secondary)] leading-relaxed m-0 mb-5">{activeGroup.description}</p>
          <a href={activeGroup.hubHref} onclick={closeAll} class="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[var(--brand-navy)] no-underline border-b border-[var(--brand-brass-light)] pb-0.5">
            <span>{hubAction}</span>
            {@render linkArrow(false)}
          </a>
        </div>

        <ul class="grid grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-1 list-none m-0 p-0 content-start">
          {#each activeGroup.items as item}
            <li>
              <a href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined} onclick={closeAll} class="flex items-center justify-between gap-2 min-h-[44px] px-3 py-2 border-b border-[var(--border-hairline)] hover:border-[var(--brand-brass-light)] no-underline text-[0.9375rem] font-medium text-[var(--ink-primary)] hover:text-[var(--brand-navy)] transition-colors">
                <span>{item.label}</span>
                {@render linkArrow(item.external)}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  {/if}

  {#if mode === 'mobile' && mobileOpen}
    <div id="lpnu-mobile-drawer" class="panel-enter absolute inset-x-0 top-full max-h-[calc(100vh-80px)] overflow-y-auto z-50 bg-[var(--surface-card)] border-b border-[var(--border-strong)] px-[var(--gutter)] py-4 shadow-popover">
      <div class="divide-y divide-[var(--border-hairline)]">
        {#each groups as group}
          <div class="py-1">
            <button
              type="button"
              onclick={() => (expandedMobileId = expandedMobileId === group.id ? null : group.id)}
              aria-expanded={expandedMobileId === group.id}
              class="w-full min-h-[48px] flex items-center justify-between text-left font-display text-[1rem] font-semibold text-[var(--ink-primary)] cursor-pointer"
            >
              <span>{group.label}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="shrink-0">
                {#if expandedMobileId === group.id}
                  <path d="M3 8h10" />
                {:else}
                  <path d="M3 8h10M8 3v10" />
                {/if}
              </svg>
            </button>
            {#if expandedMobileId === group.id}
              <ul class="list-none m-0 pl-3 pb-3 space-y-1">
                {#each group.items as item}
                  <li>
                    <a href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined} onclick={closeAll} class="flex items-center justify-between min-h-[44px] py-2 text-[0.9375rem] text-[var(--ink-secondary)] no-underline hover:text-[var(--brand-navy)]">
                      <span>{item.label}</span>
                      {@render linkArrow(item.external)}
                    </a>
                  </li>
                {/each}
              </ul>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  {/if}
</nav>
