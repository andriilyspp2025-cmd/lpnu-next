<script lang="ts">
  import type { FullNewsItem, NewsCategory } from '@/lib/cms/types';
  import type { Locale } from '@/lib/i18n/navigation';
  import { imageSources } from '@/lib/ui/media';

  let { locale, items }: { locale: Locale; items: FullNewsItem[] } = $props();
  let filter = $state<'all' | NewsCategory>('all');
  let tabEls = $state<Record<string, HTMLButtonElement | null>>({});
  let barLeft = $state(0);
  let barWidth = $state(0);
  let uk = $derived(locale === 'uk');
  let pre = $derived(uk ? '' : '/en');

  let cats = $derived([
    { id: 'all' as const, label: uk ? 'Усі публікації' : 'All stories' },
    { id: 'international' as const, label: uk ? 'Міжнародна співпраця' : 'International' },
    { id: 'university' as const, label: uk ? 'Університет' : 'University' },
    { id: 'research' as const, label: uk ? 'Наука' : 'Research' },
    { id: 'students' as const, label: uk ? 'Студентство' : 'Students' }
  ]);

  let visible = $derived(filter === 'all' ? items : items.filter((n) => n.category === filter));

  function syncUnderline() {
    const el = tabEls[filter];
    if (!el) return;
    barLeft = el.offsetLeft;
    barWidth = el.offsetWidth;
  }

  $effect(() => { filter; uk; requestAnimationFrame(syncUnderline); });
</script>

<section class="bg-[var(--surface-card)] py-12 sm:py-16">
  <div class="max-w-[1440px] mx-auto px-[var(--gutter)] space-y-10">
    <div class="relative flex flex-nowrap overflow-x-auto gap-6 border-b border-[var(--border-hairline)] [scrollbar-width:none]" role="tablist">
      {#each cats as c}
        <button
          bind:this={tabEls[c.id]}
          type="button"
          role="tab"
          aria-selected={filter === c.id}
          onclick={() => (filter = c.id)}
          class="min-h-[44px] py-3 whitespace-nowrap shrink-0 text-[0.9375rem] cursor-pointer transition-colors {filter === c.id ? 'font-semibold text-[var(--brand-navy)]' : 'font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'}"
        >{c.label}</button>
      {/each}
      <div aria-hidden="true" class="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[var(--brand-brass-light)] transition-all duration-300 ease-editorial" style={`width: ${barWidth}px; transform: translateX(${barLeft}px);`}></div>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
      {#each visible as item}
        {@const img = imageSources(item.image)}
        <article class="group flex flex-col justify-between border-b border-[var(--border-hairline)] pb-6">
          <div>
            <a href={`${pre}/news/${item.slug}`} class="block overflow-hidden aspect-[16/10] bg-[var(--surface-stone)] mb-4">
              <picture class="contents"><source srcset={img.avif} type="image/avif" /><source srcset={img.webp} type="image/webp" /><img src={img.fallback} alt={uk ? item.altUk : item.altEn} width="720" height="450" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]" /></picture>
            </a>
            <div class="flex items-center gap-3 text-[0.8125rem] mb-2">
              <span class="font-semibold text-[var(--brand-brass-text)]">{uk ? item.badgeUk : item.badgeEn}</span>
              <span aria-hidden="true" class="w-px h-3 bg-[var(--border-strong)]"></span>
              <time class="text-[var(--ink-muted)] tabular-nums">{uk ? item.dateUk : item.dateEn}</time>
            </div>
            <h2 class="font-display text-[1.15rem] font-medium leading-snug text-[var(--ink-primary)] m-0">
              <a href={`${pre}/news/${item.slug}`} class="no-underline text-inherit group-hover:text-[var(--brand-navy)] group-hover:underline">
                {uk ? item.titleUk : item.titleEn}
              </a>
            </h2>
            <p class="text-[0.9375rem] text-[var(--ink-secondary)] leading-relaxed mt-2 mb-0">{uk ? item.summaryUk : item.summaryEn}</p>
          </div>
          <a href={`${pre}/news/${item.slug}`} class="mt-4 inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-[var(--brand-navy)] hover:text-[var(--brand-brass-text)] no-underline">
            <span>{uk ? 'Читати матеріал' : 'Read story'}</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="transition-transform group-hover:translate-x-1"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </a>
        </article>
      {/each}
    </div>
  </div>
</section>
