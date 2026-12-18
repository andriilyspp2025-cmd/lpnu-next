# Design System Specification — `lpnu-next`

**Art Direction:** *Neo-Academic Architectural Precision (1816 × 2026) — Living Editorial Edition*  
Inspired by Julian Zachariewicz's Neo-Renaissance Main Building (warm architectural limestone, carved stone proportions, drafting hairlines) fused with top global academic benchmarks.

---

## 1. Benchmark Synthesis & Anti-Slop Ban List

### 1.1. Benchmark Synthesis (What We Adopt & Reject)
- **ETH Zurich (`ethz.ch`):** Monumental full-bleed architectural photography hero + crisp Swiss engineering gravitas.
- **Stanford (`stanford.edu`):** Cinematic editorial pacing + magazine-grade visual News Grid with rich documentary photography.
- **Aalto (`aalto.fi`):** Dynamic creative energy, vibrant accent hierarchy (`#2D5BFF` Cobalt + `#C9922B` Ochre + `#D95338` Coral), tactile hover choreography.
- **Georgia Tech (`gatech.edu`):** Effortless clarity and scannability—**rejecting** page-freezing side-drawer menus (retain our non-freezing top architectural Curtain Mega-Menu).
- **UCU (`ucu.edu.ua`):** Authentic Ukrainian academic warmth and dignified restraint on solemn blocks (`"Книга пам'яті"`, `"Політехніки – для перемоги"`).
- **MIT (`mit.edu`):** Interactive Spotlight discovery & search-first entry—**rejecting** visual clutter via generous editorial whitespace.

### 1.2. Anti-Slop Ban List (Non-Negotiable)

- **Forbid** AI-generated imagery of university buildings, campus, students, or staff; use authentic open-licensed (`Wikimedia Commons`) or official LPNU media-bank photographs attributed in `design/assets/CREDITS.md`.
- **Forbid** technical decorative kickers (`EST. 1816`, GPS coordinates over photos, uppercase monospace labels with middle dots `·`), raw URL paths inside UI cards, or custom house placeholder icons instead of the official LPNU SVG emblem (`nulp-logo-ukr.svg` / `nulp-logo-eng.svg`).
- **Forbid** neon gradients, dark-purple glassmorphism cards, or floating WebGL blobs obscuring text.
- **Forbid** flat lifeless table grids without visual depth or tonal contrast between sections; pair warm paper/stone surfaces with royal indigo (`#1E1B5E`) bands and layered tinted card shadows.
- **Forbid** scroll-jacking, parallax lag, or layout shifts (`CLS = 0`).
- **Forbid** solid marker highlight boxes overlapping human faces or photography.
- **Forbid** playful animations, bounce physics, or decorative motion inside solemn zones (`"Книга пам'яті"`, `"Політехніки – для перемоги"`).

---

## 2. Typography System

Load **local fonts ONLY** (`@fontsource-variable/unbounded`, `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-serif`, `@fontsource/ibm-plex-mono`); zero external Google Fonts requests.

| Voice | Font Family | Role & Usage | Key Styling |
|---|---|---|---|
| **Display** | `Unbounded Variable` | Hero `<h1>`, section `<h2>`, KPI numerals | Ukrainian-co-designed geometric display, `letter-spacing: -0.025em`, `line-height: 1.08` |
| **UI & Body** | `IBM Plex Sans` | Navigation, cards, badges, buttons, body prose (`tabular-nums` for figures) | Crisp Cyrillic legibility, comfortable `1rem` body copy |
| **Editorial Serif** | `IBM Plex Serif` | Lead editorial prose & quotes | Warm academic gravitas |
| **Keyboard Hint Mono** | `IBM Plex Mono` | Strictly `<kbd>Ctrl+K</kbd>` and `ESC` hints only | Never used as decorative kickers or eyebrows |

### Fluid Scale (`clamp()`)

- `--text-hero`: `clamp(2.35rem, 4.6vw, 4.35rem)` (`line-height: 1.04`, `-0.035em`)
- `--text-h2`: `clamp(1.65rem, 2.7vw, 2.65rem)` (`line-height: 1.12`, `-0.025em`)
- `--text-h3`: `clamp(1.2rem, 1.5vw, 1.55rem)` (`line-height: 1.24`, `-0.015em`)
- `--text-body`: `1rem` (`16px`, `line-height: 1.6`)
- `--text-mono`: `0.78rem` (`12.5px`, `letter-spacing: 0.06em`)

---

## 3. Color & Surface Architecture (`src/styles/tokens.css`)

| Token | Value | Contrast / Purpose |
|---|---|---|
| `--surface-canvas` | `#F7F5F0` | Warm Architectural Paper primary page canvas |
| `--surface-card` | `#FFFFFF` | Elevated white cards, modals, controls |
| `--surface-stone` | `#EFECE4` | Warm stone contrasting section band for the 17-institute directory |
| `--surface-royal` | `#1E1B5E` | Deep LPNU Royal Indigo impact band for KPIs and digital ecosystem |
| `--surface-obsidian` | `#14123D` | Deep midnight indigo footer & solemn heritage surfaces |
| `--border-hairline` | `rgba(21, 22, 33, 0.09)` | Crisp structural hairlines |
| `--ink-primary` | `#151621` | `> 16:1` WCAG AAA primary text |
| `--ink-secondary` | `#45485C` | `> 8.5:1` WCAG AAA body copy and descriptions |
| `--ink-muted` | `#656980` | `>= 5.2:1` WCAG AA subtle captions |
| `--brand-indigo` | `#312783` | Official Lviv Polytechnic emblem indigo (links, CTAs, active controls) |
| `--brand-indigo-deep` | `#1E1B5E` | Hover & deeper brand surface tone |
| `--brand-cobalt` | `#463BA8` | Lifted indigo accent |
| `--brand-indigo-soft` | `#EFEEF8` | Soft indigo tint for pills and hover states |
| `--brand-gold` | `#D4A952` | Restrained scholarly highlight on dark royal indigo only |
| `[data-contrast="high"]` | `#000000` / `#FFFFFF` / `#FFE600` | Native WCAG AAA High-Contrast mode (`2px–3px` crisp focus rings & borders) |

---

## 4. Grid, Geometry & Tap Targets

- **Grid:** `max-width: 1440px` centered Swiss 12-column grid with exposed `1px` architectural hairlines.
- **Radii:** Sharp architectural frames (`0px`–`4px`) for structural blocks, tables, and media vs `9999px` tactile pills strictly for Role Chips (`"Вступнику"`, `"Студенту"`, `"Працівнику"`, `"Випускнику"`), filter tabs, and `Ctrl+K` badges.
- **Mobile (`390×844`):** `0px` horizontal overflow; all interactive controls `>= 44×44px` (target `48px`); `maximum-scale=1` strictly forbidden.

---

## 5. Dynamic Motion Choreography (Awards-Grade Craft + WCAG)

- **Master Curve:** `--ease-arch: cubic-bezier(0.22, 1, 0.36, 1)` (decisive architectural deceleration; zero cartoon overshoot).
- **7 Purposeful Dynamic Interactions & Photography Rules:**
  1. **Photography Art Direction:** Steady monumental Main Building photo in Hero (`>= 7:1` scrim contrast, zero distracting background image flashing); 16:9 editorial cards with masked hover zoom (`scale(1.04)` over `620ms` `--ease-arch`); zero text-highlight markers over faces.
  2. **Scroll-Reveal Stagger (`IntersectionObserver`):** Subtle `16px` rise + fade (`is-visible`) on editorial cards and KPI count-up strip.
  3. **Hairline Draw:** Section dividers animate `scaleX(0 -> 1)` along `--ease-arch`.
  4. **Solid Architectural Spotlight Card:** Crisp solid card (`var(--surface-card)` + top indigo accent) with manual interactive tabs (`01 Вступ`, `02 Наука`, `03 THE #3`)—no translucent glass blur.
  5. **Tactile Index Rows:** 17-institute table rows shift indigo accent rule + mono index on hover.
  6. **Full-Width Architectural Curtain Mega-Menu:** Non-freezing grid overlay revealing multi-column hubs + direct parent links.
  7. **`Ctrl+K` Instant Command Search & Pausable Gallery Ribbon:** Instant client/Meilisearch filtering + infinite partner marquee (`Tech Startup School`, `Tech Business School`, `SID City`, `ISO 9001:2015`, `Erasmus+`) with Pause/Resume toggle.
- **Hard Guardrails:** Solemn Zone Restraint (zero playful motion on memorial sections) + `@media (prefers-reduced-motion: reduce)` disables all transitions and animations globally.

---

## 6. Key Template Visual Blueprints

- **Home (`/` & `/en`):** Full-bleed photographic Hero (`ETH Zurich` × `Stanford` × `MIT` with 3-slide Spotlight switcher, `Ctrl+K` bar, 4 role pills) + 4-cell KPI strip (`1816`, `17`, `32 651`, `#3`), Filterable University News Magazine Grid, Upcoming Events Calendar Strip, 4 Signature Institutional Highlights Bento, Interactive 17-institute Swiss Index, Admissions Anti-PDF table, Solemn Obsidian band, Pausable trust ribbon, Unified footer.
- **Admissions (`/vstupnyku`):** Interactive `ProgramFinder` + `NmtCalculator` + HTML comparison tables + timeline + `FAQPage` schema.
- **17 Institutes (`/[institute]`):** Unified editorial header, breadcrumbs, localized dean contacts, department grid, program list, news.
- **Rankings (`/rankings`):** Sortable HTML tables with ochre rank badges and explicit `dateModified`.
- **404 (`/404`):** Helpful architectural error screen with instant search trigger and top role links.
