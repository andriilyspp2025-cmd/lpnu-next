# Design System Specification — `lpnu-next`

**Art Direction:** *European Technical University Architectural Editorial (ETH Zurich · TU Delft · Bauhaus)*  
Architectural stone, Midnight Navy (`#0B132B` / `#0F1A36`), Architectural Brass (`#C5A059` / `#9E7B34`), refined typographic hierarchy (`Inter Tight` + `Cormorant Garamond`), and unframed monumental campus photography.

---

## 1. Anti-Slop & Anti-SaaS Rules (Non-Negotiable)

- **No Pill-Spam:** Forbid rounded pill badges (`rounded-full`) for hero tags, institute acronyms, category tabs, or news labels. Use clean typography, borderless tabs with sliding brass underline, and crisp `1px` architectural dividers.
- **No SaaS Card-itis:** Forbid repeating grids of rounded (`rounded-xl`/`rounded-2xl`) white drop-shadow boxes. Use alternating tonal planes, subtle ambient lighting, cursor-following spotlight cells on dark Navy bands, and asymmetric magazine columns.
- **No Bulky Ultra-Heavy Display Headings:** Use weight `500`–`600` (`Inter Tight Variable`) with tight tracking (`-0.03em`) instead of `800`/`900` banner weights.
- **No Unicode UI Glyphs:** Render uniform `1.5px`-stroke inline SVGs everywhere.
- **Authentic Media Only:** Official harmonized Navy `#162F6A` / white `#FFFFFF` SVG crests (`lpnu.ua`) and verified Wikimedia / LPNU press assets in `public/images/CREDITS.md`.

---

## 2. Typography System

Self-hosted local fonts only (`@fontsource-variable/inter-tight`, `@fontsource/cormorant-garamond`, `@fontsource/ibm-plex-mono`):

| Voice | Font Family | Role & Styling |
|---|---|---|
| **Display & Architectural Numerals** | `Inter Tight Variable` (`500`–`600`) | Hero `<h1>` (`-0.03em`, `line-height: 1.05`), section `<h2>`, KPI numerals (`tabular-nums`, `weight: 500`), `text-wrap: balance` |
| **Editorial Serif Accent** | `Cormorant Garamond` (`500` Italic) | Sparing Hero prestige italic accent (`«Львівська політехніка»`, *«з 1816 року»*) |
| **UI & Editorial Body** | `Inter Tight Variable` (`400`–`600`) | Navigation, filter tabs, summaries (`1rem`, `line-height: 1.6`, `text-wrap: pretty`) |
| **Keyboard Hints Only** | `IBM Plex Mono` (`500`) | Strictly `<kbd>Ctrl+K</kbd>` and `ESC` shortcut keys inside search |

---

## 3. Color & Tonal Rhythm (`src/styles/tokens.css`)

| Token | Value | Purpose |
|---|---|---|
| `--surface-canvas` | `#F6F4EF` | Warm architectural stone canvas (Hero, Newsroom) |
| `--surface-card` | `#FFFFFF` | Crisp architectural white surface (Institute Directory, Popovers) |
| `--surface-stone` | `#ECE8DF` | Warm stone image fallback surface |
| `--surface-navy` | `#0B132B` | Deep Midnight Navy dark section with ambient radial glow & grain |
| `--surface-navy-elevated` | `#0F1A36` | Elevated Midnight Navy surface (Spotlight cards, Community block) |
| `--surface-obsidian` | `#070D1E` | Deepest Midnight Navy footer surface |
| `--ink-primary` | `#0B132B` | Deep Navy graphite ink (`> 16:1` AAA on stone/white) |
| `--ink-secondary` | `#3E465C` | Body & description ink (`> 8.5:1`) |
| `--ink-muted` | `#5B6378` | Timestamps & secondary labels (`>= 5.4:1`) |
| `--brand-navy` | `#162F6A` | Primary Royal Navy CTA background & official SVG crest |
| `--brand-brass` | `#C5A059` | Architectural Brass accent on dark Midnight Navy (`7.2:1` contrast) |
| `--brand-brass-light` | `#9E7B34` | Brass hairlines, underlines, focus rings, and icons on light paper |
| `--brand-brass-text` | `#7E6022` | Accessible dark brass text on light stone/white (`>= 5.2:1` WCAG AA) |
| `[data-contrast="high"]` | `#000000` / `#FFFFFF` / `#FFE600` | Native WCAG AAA high-contrast mode + inverted white header emblem |

---

## 4. Responsive, Motion & `A++` Scaling Guardrails

- **Fixed Pixel Gutter (`clamp(16px, 3vw, 48px)`):** Prevents mobile overflow (`375px`) and gutter explosion under `A++`.
- **Adaptive Header Collapse:** Desktop inline nav hands off to `"Меню"` drawer at `< 1560px` (`A++`) and `< 1280px` (`A+`).
- **Tactile Choreography:** Hero staggered `heroEnter` (`cubic-bezier(0.22, 1, 0.36, 1)`), cursor-following `.spotlight-cell` radial brass glow on dark sections, sliding underline on institute tabs, and instant disable under `prefers-reduced-motion` / `[data-reduce-motion='true']` / `[data-contrast='high']`.
