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

  let activeGroup = $derived(groups.find((g) => g.id === activeId) ?? null);

  function toggleDesktop(id: string) {
    activeId = activeId === id ? null : id;
  }

  function closeAll() {
    activeId = null;
    mobileOpen = false;
  }

  $effect(() => {
    function onKeydown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeAll();
    }
    window.addEventListener('keydown', onKeydown);
    return () => window.removeEventListener('keydown', onKeydown);
  });
</script>

<nav aria-label={navLabel} class="flex items-center">
  <ul class="hidden lg:flex items-center gap-1 list-none m-0 p-0">
    {#each groups as group}
      <li>
        <button
          type="button"
          onclick={() => toggleDesktop(group.id)}
          aria-expanded={activeId === group.id}
          class="min-h-12 px-3.5 py-2 rounded border border-transparent text-[0.9375rem] font-semibold text-[var(--ink-primary)] hover:bg-[var(--brand-indigo-tint)] hover:text-[var(--brand-indigo)] aria-expanded:bg-[var(--brand-indigo-tint)] aria-expanded:text-[var(--brand-indigo)] aria-expanded:border-[var(--border-hairline)] cursor-pointer inline-flex items-center gap-1.5 transition-colors"
        >
          <span>{group.label}</span>
          <span aria-hidden="true" class="text-xs">▾</span>
        </button>
      </li>
    {/each}
  </ul>

  <button
    type="button"
    onclick={() => (mobileOpen = !mobileOpen)}
    aria-expanded={mobileOpen}
    aria-controls="lpnu-mobile-drawer"
    class="lg:hidden min-h-12 min-w-12 px-3 border border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--ink-primary)] rounded font-bold text-sm cursor-pointer"
  >
    {mobileOpen ? menuCloseLabel : menuOpenLabel}
  </button>
</nav>

{#if activeGroup}
  <div class="hidden lg:block fixed left-0 right-0 top-[121px] z-50 bg-[var(--surface-card)] border-b-2 border-[var(--brand-indigo)] shadow-2xl">
    <div class="max-w-[1440px] mx-auto px-[var(--gutter)] py-8 grid grid-cols-[300px_1fr] gap-10">
      <div class="border-r border-[var(--border-hairline)] pr-6 flex flex-col justify-between gap-4">
        <div>
          <span class="font-mono-tech text-xs font-bold text-[var(--brand-indigo)]">{sectionLabel}</span>
          <h2 class="font-display text-xl font-bold mt-1 mb-2 text-[var(--ink-primary)]">{activeGroup.label}</h2>
          <p class="text-sm text-[var(--ink-secondary)] m-0">{activeGroup.description}</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <a href={activeGroup.hubHref} onclick={closeAll} class="min-h-12 px-4 inline-flex items-center gap-2 bg-[var(--brand-indigo)] text-white text-sm font-bold rounded no-underline">
            <span>{hubAction} →</span>
          </a>
          <button type="button" onclick={closeAll} aria-label={menuCloseLabel} class="min-h-12 min-w-12 px-3 border border-[var(--border-strong)] rounded text-sm font-bold cursor-pointer">✕</button>
        </div>
      </div>

      <ul class="grid grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-2 list-none m-0 p-0 content-start">
        {#each activeGroup.items as item}
          <li>
            <a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              onclick={closeAll}
              class="min-h-12 px-2.5 py-2 flex items-center justify-between border-b border-[var(--border-hairline)] text-[var(--ink-primary)] hover:text-[var(--brand-indigo)] hover:pl-3.5 no-underline font-medium transition-all"
            >
              <span>{item.label}</span>
              <span aria-hidden="true">{item.external ? '↗' : '→'}</span>
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </div>
{/if}

{#if mobileOpen}
  <div id="lpnu-mobile-drawer" class="lg:hidden fixed inset-x-0 top-[121px] max-h-[calc(100vh-121px)] overflow-y-auto z-50 bg-[var(--surface-card)] border-b-2 border-[var(--brand-indigo)] px-[var(--gutter)] py-4 shadow-xl">
    <ul class="list-none m-0 p-0 grid gap-2">
      {#each groups as group}
        <li class="border border-[var(--border-hairline)] rounded overflow-hidden">
          <button
            type="button"
            onclick={() => (expandedMobileId = expandedMobileId === group.id ? null : group.id)}
            aria-expanded={expandedMobileId === group.id}
            class="w-full min-h-12 px-4 flex items-center justify-between font-bold text-left bg-[var(--surface-stone)] text-[var(--ink-primary)] cursor-pointer"
          >
            <span>{group.label}</span>
            <span aria-hidden="true">{expandedMobileId === group.id ? '−' : '+'}</span>
          </button>
          {#if expandedMobileId === group.id}
            <ul class="list-none m-0 p-2 grid gap-1 bg-[var(--surface-card)]">
              <li>
                <a href={group.hubHref} onclick={closeAll} class="min-h-12 px-3 flex items-center justify-between font-bold text-[var(--brand-indigo)] no-underline">
                  <span>{hubAction}</span><span aria-hidden="true">→</span>
                </a>
              </li>
              {#each group.items as item}
                <li>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onclick={closeAll}
                    class="min-h-12 px-3 flex items-center justify-between text-sm text-[var(--ink-primary)] no-underline border-t border-[var(--border-hairline)]"
                  >
                    <span>{item.label}</span><span aria-hidden="true">{item.external ? '↗' : '→'}</span>
                  </a>
                </li>
              {/each}
            </ul>
          {/if}
        </li>
      {/each}
    </ul>
  </div>
{/if}
