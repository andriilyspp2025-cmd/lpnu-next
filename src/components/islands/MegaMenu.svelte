<script lang="ts">
  import type { NavGroup } from '@/lib/i18n/navigation';

  interface Props {
    groups: NavGroup[];
    navLabel: string;
    sectionLabel: string;
    hubAction: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  }

  let { groups, navLabel, sectionLabel, hubAction, menuOpenLabel, menuCloseLabel }: Props = $props();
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

<nav bind:this={navEl} aria-label={navLabel} class="flex items-center">
  <ul class="hidden lg:flex items-center gap-1 list-none m-0 p-0">
    {#each groups as group}
      <li>
        <button
          type="button"
          onclick={() => toggleDesktop(group.id)}
          aria-expanded={activeId === group.id}
          class="min-h-11 px-3.5 py-2 rounded-lg border border-transparent text-[0.9375rem] font-medium text-[var(--ink-primary)] hover:text-[var(--brand-indigo)] hover:bg-[var(--brand-indigo-soft)] aria-expanded:bg-[var(--brand-indigo-soft)] aria-expanded:text-[var(--brand-indigo)] aria-expanded:border-[var(--border-hairline)] cursor-pointer inline-flex items-center gap-1.5 transition-colors ease-editorial"
        >
          <span>{group.label}</span>
          <span aria-hidden="true" class="text-[0.7rem] opacity-70">{activeId === group.id ? '▴' : '▾'}</span>
        </button>
      </li>
    {/each}
  </ul>

  <button
    type="button"
    onclick={() => (mobileOpen = !mobileOpen)}
    aria-expanded={mobileOpen}
    aria-controls="lpnu-mobile-drawer"
    aria-label={mobileOpen ? menuCloseLabel : menuOpenLabel}
    class="lg:hidden min-w-11 min-h-11 px-2.5 sm:px-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)] text-[0.9375rem] font-semibold cursor-pointer inline-flex items-center justify-center gap-2"
  >
    <span class="hidden sm:inline">{mobileOpen ? menuCloseLabel : menuOpenLabel}</span>
    <span aria-hidden="true">{mobileOpen ? '✕' : '≡'}</span>
  </button>

  {#if activeGroup}
    <div class="hidden lg:block fixed left-0 right-0 top-[76px] z-50 bg-[var(--surface-card)] border-y border-[var(--border-hairline)] shadow-popover">
      <div class="max-w-[1440px] mx-auto px-[var(--gutter)] py-8 grid grid-cols-[320px_1fr] gap-12">
        <div class="pr-8 border-r border-[var(--border-hairline)]">
          <div class="text-[0.8125rem] font-semibold text-[var(--brand-indigo)] mb-2">{sectionLabel}</div>
          <a
            href={activeGroup.hubHref}
            onclick={closeAll}
            class="font-display text-lg font-semibold text-[var(--ink-primary)] no-underline hover:text-[var(--brand-indigo)] block mb-2.5"
          >
            {activeGroup.label}
          </a>
          <p class="text-[0.9375rem] text-[var(--ink-secondary)] leading-relaxed m-0 mb-5">{activeGroup.description}</p>
          <a
            href={activeGroup.hubHref}
            onclick={closeAll}
            class="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[var(--brand-indigo)] no-underline hover:underline"
          >
            <span>{hubAction}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <ul class="grid grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-2 list-none m-0 p-0 content-start">
          {#each activeGroup.items as item}
            <li>
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onclick={closeAll}
                class="flex items-center justify-between gap-2 min-h-11 px-3.5 py-2 rounded-lg border border-transparent hover:border-[var(--border-hairline)] hover:bg-[var(--brand-indigo-soft)] no-underline text-[0.9375rem] font-medium text-[var(--ink-primary)] hover:text-[var(--brand-indigo)] transition-colors ease-editorial"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" class="text-[0.875rem] text-[var(--ink-muted)]">{item.external ? '↗' : '→'}</span>
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  {/if}

  {#if mobileOpen}
    <div id="lpnu-mobile-drawer" class="lg:hidden fixed inset-x-0 top-[76px] max-h-[calc(100vh-76px)] overflow-y-auto z-50 bg-[var(--surface-card)] border-b border-[var(--border-strong)] px-[var(--gutter)] py-4 shadow-popover">
      <div class="divide-y divide-[var(--border-hairline)]">
        {#each groups as group}
          <div class="py-2">
            <button
              type="button"
              onclick={() => (expandedMobileId = expandedMobileId === group.id ? null : group.id)}
              aria-expanded={expandedMobileId === group.id}
              class="w-full min-h-12 flex items-center justify-between text-left font-display text-[0.95rem] font-semibold text-[var(--ink-primary)] cursor-pointer"
            >
              <span>{group.label}</span>
              <span aria-hidden="true">{expandedMobileId === group.id ? '−' : '+'}</span>
            </button>
            {#if expandedMobileId === group.id}
              <ul class="list-none m-0 pl-3 pb-2 space-y-1">
                {#each group.items as item}
                  <li>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      onclick={closeAll}
                      class="flex items-center justify-between min-h-11 py-2 text-[0.9375rem] text-[var(--ink-secondary)] no-underline hover:text-[var(--brand-indigo)]"
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true">{item.external ? '↗' : '→'}</span>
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
