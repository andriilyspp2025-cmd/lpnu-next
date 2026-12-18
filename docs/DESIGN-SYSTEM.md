# Design System Specification — `lpnu-next`

**Art Direction:** *European Technical University Architectural Editorial (ETH Zurich · TU Delft · Bauhaus)*  
Sharp planes, hairline drafting grids, unframed monumental campus photography, high-contrast typographic cadence, and authentic Lviv Polytechnic identity (`#312783` · `#1C1654` · `#0095D9`).

---

## 1. Anti-Slop & Anti-SaaS Rules (Non-Negotiable)

- **No Pill-Spam:** Forbid rounded pill badges (`rounded-full`) for hero tags, institute acronyms, category tabs, or news labels. Use sharp structural typography, borderless tabs with a sliding active underline, and crisp architectural rules.
- **No SaaS Card-itis:** Forbid repeating grids of rounded (`rounded-xl`/`rounded-2xl`) white drop-shadow boxes. Use alternating tonal planes separated by `1px` hairlines (`--border-hairline`) and asymmetric magazine columns.
- **No Unicode UI Glyphs:** Never use raw `▾`, `→`, `↗`, `≡`, `✕`, `+`, `−` inside UI icons or arrows; render uniform `1.5px`-stroke inline SVGs.
- **No Decorative Technical Costume:** Forbid `EST. 1816`, GPS coordinates on photography, uppercase monospace eyebrows, `01..17` list indexes, `SRV-01` tags, or raw `/ikni` paths in public UI.
- **Authentic Media Only:** All emblems and photos come from official `lpnu.ua` SVG logos and verified Wikimedia/LPNU press assets in `public/images/CREDITS.md`.

---

## 2. Unified Engineering Typography

Zero competing display-vs-serif clashes. Self-hosted local fonts only (`@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`):

| Voice | Font Family | Role & Styling |
|---|---|---|
| **Display & Headings** | `IBM Plex Sans` (`600`–`700`) | Hero `<h1>` (`-0.035em`, `line-height: 1.04`), section `<h2>`, monumental KPI numerals (`tabular-nums`), `text-wrap: balance` |
| **UI & Editorial Body** | `IBM Plex Sans` (`400`–`600`) | Navigation, filter tabs, editorial summaries (`1rem`, `line-height: 1.6`, `text-wrap: pretty`, comfortable `45–75ch` measure) |
| **Keyboard Hints Only** | `IBM Plex Mono` (`500`) | Strictly `<kbd>Ctrl+K</kbd>` and `ESC` shortcut keys inside search |

---

## 3. Color & Tonal Rhythm (`src/styles/tokens.css`)

| Token | Value | Purpose |
|---|---|---|
| `--surface-canvas` | `#F6F4EF` | Warm architectural paper canvas (Hero, Newsroom) |
| `--surface-card` | `#FFFFFF` | Crisp architectural white surface (Institute Directory, Popovers) |
| `--surface-stone` | `#EBE8E0` | Subtle warm stone fallback surface for unframed media frames |
| `--surface-royal` | `#1C1654` | Deep Polytechnic Royal Indigo dark section (Monumental Numbers, Community & Memory) |
| `--surface-obsidian` | `#120E38` | Deep midnight indigo footer surface |
| `--ink-primary` | `#14151F` | Deep graphite primary ink (`> 16:1` AAA on paper/white) |
| `--ink-secondary` | `#434659` | Body & description ink (`> 8.5:1`) |
| `--ink-muted` | `#5F647A` | Subtle timestamps & secondary labels (`>= 5.3:1`) |
| `--brand-indigo` | `#312783` | Official LPNU emblem royal indigo & primary actions |
| `--brand-indigo-deep` | `#241C6A` | Primary CTA hover tone |
| `--brand-cyan` | `#0095D9` | Living LPNU electric cyan accent (sliding underlines, selection, hover motion) |
| `--brand-cyan-text` | `#006E9F` | High-contrast accessible cyan for text links/tags on light paper (`>= 5.3:1`) |
| `--brand-cyan-bright` | `#4CC3FF` | Crisp electric cyan accent on `#1C1654` dark indigo surfaces |
| `--border-hairline` | `rgba(20, 21, 31, 0.13)` | Crisp architectural grid hairlines |
| `[data-contrast="high"]` | `#000000` / `#FFFFFF` / `#FFE600` | Native WCAG AAA high-contrast mode + inverted white header emblem |

---

## 4. Responsive, Motion & `A++` Scaling Guardrails

- **Fixed Pixel Gutter (`clamp(20px, 3vw, 48px)`):** Prevents viewport gutter explosion when `html[data-font-scale='150']` (`A++`) scales `root em`.
- **Adaptive Header Collapse:** Desktop inline nav (`.nav-desktop-wrap`) gracefully hands off to the compact `"Меню"` drawer button (`.nav-mobile-wrap`) at `< 1560px` under `A++` (`150%`) and `< 1280px` under `A+` (`125%`) so zero header collisions ever occur.
- **Architectural Geometry:** `0px`–`2px` sharp radii on containers and controls; unframed full-bleed Hero photography with scroll-linked GPU parallax (`[data-hero-parallax]`); sliding underline physics (`cubic-bezier(0.22, 1, 0.36, 1)`); instant degradation under `prefers-reduced-motion` and `[data-reduce-motion='true']`.
