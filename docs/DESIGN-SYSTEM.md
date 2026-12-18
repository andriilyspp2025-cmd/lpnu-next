# Design System Specification — `lpnu-next`

**Art Direction:** *Neo-Academic Architectural Precision (1816 × 2026)*  
Inspired by Julian Zachariewicz's Neo-Renaissance Main Building (warm architectural limestone, carved stone proportions, drafting hairlines) fused with ETH Zurich / MIT Media Lab / Aalto Swiss editorial clarity.

---

## 1. Anti-Slop Ban List (Non-Negotiable)

- **Forbid** neon gradients, dark-purple glassmorphism cards, or floating WebGL blobs obscuring text.
- **Forbid** generic 3-card pastel SaaS icon grids or drop-shadow clutter (`1px` structural hairlines replace heavy shadows).
- **Forbid** scroll-jacking, parallax lag, or layout shifts (`CLS = 0`).
- **Forbid** solid marker highlight boxes overlapping human faces or photography.
- **Forbid** playful animations, bounce physics, or decorative motion inside solemn zones (`"Книга пам'яті"`, `"Політехніки – для перемоги"`).

---

## 2. Three-Voice Typography System

Load **local variable fonts ONLY** (`@fontsource-variable/*`); zero external Google Fonts requests.

| Voice | Font Family | Role & Usage | Key Styling |
|---|---|---|---|
| **Architectural Display & UI** | `Manrope Variable` | Headlines, nav, buttons, body prose | Display `letter-spacing: -0.035em`, tight `line-height: 1.04`, crisp Cyrillic geometry |
| **Editorial Heritage Serif** | `Literata Variable` | `1816` prestige accents, `"З ректорського столу"`, `"Книга пам'яті"`, quotes | Optical sizing, warm academic gravitas |
| **Precision Technical Mono** | `JetBrains Mono Variable` | Indices (`01 / ІКНІ`), codes (`F2 / 121`), NMT scores, `49.8355° N 24.0144° E`, `Ctrl+K`, `12 ms` | Tabular numerals (`font-variant-numeric: tabular-nums`) |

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
| `--surface-canvas` | `#F6F5F0` | Warm Architectural Limestone primary page canvas |
| `--surface-card` | `#FFFFFF` | Pure crisp surface for cards, tables, modals |
| `--surface-stone` | `#ECEAE2` | Subtle stone band for utility strips, filters, tabs |
| `--surface-obsidian` | `#0E1026` | Solemn Obsidian band (`"Книга пам'яті"`, `"Політехніки – для перемоги"`) & deep footer |
| `--border-hairline` | `#DFDDD3` / `#C5C2B4` | Swiss 12-col drafting grid lines (`1px solid`) |
| `--ink-primary` | `#101324` | `> 16:1` WCAG AAA primary text on limestone/white |
| `--ink-secondary` | `#484C63` | `> 7.2:1` WCAG AAA body copy and metadata |
| `--ink-muted` | `#666A80` | `>= 4.8:1` WCAG AA captions and mono indices |
| `--brand-indigo` | `#2E3192` / `#1B1E66` | LPNU Heritage Indigo crest, active borders, primary CTAs |
| `--brand-signal` | `#0076A8` | Interactive links and active focus accents |
| `--brand-ochre` | `#B8862B` | Scholarly Drafting Ochre—strictly for rankings, `1816` heritage, badges |
| `[data-contrast="high"]` | `#000000` / `#FFFFFF` / `#FFE600` | Native WCAG AAA High-Contrast mode (`2px` crisp borders & focus rings) |

---

## 4. Grid, Geometry & Tap Targets

- **Grid:** `max-width: 1440px` centered Swiss 12-column grid with exposed `1px` architectural hairlines.
- **Radii:** Sharp architectural frames (`0px`–`4px`) for structural blocks, tables, and media vs `9999px` tactile pills strictly for Role Chips (`"Вступнику"`, `"Студенту"`, `"Працівнику"`, `"Випускнику"`), filter tabs, and `Ctrl+K` badges.
- **Mobile (`390×844`):** `0px` horizontal overflow; all interactive controls `>= 44×44px` (target `48px`); `maximum-scale=1` strictly forbidden.

---

## 5. Dynamic Motion Choreography (Awards-Grade Craft + WCAG)

- **Master Curve:** `--ease-arch: cubic-bezier(0.22, 1, 0.36, 1)` (decisive architectural deceleration; zero cartoon overshoot).
- **6 Purposeful Interactions:**
  1. **Hairline Draw:** Section dividers animate `scaleX(0 -> 1)` along `--ease-arch`.
  2. **Masked Reveal:** Hero headline lines reveal via `clip-path` / `translateY` (`<= 650ms`).
  3. **Tactile Index Rows:** 17-institute table rows shift indigo accent rule + mono index on hover.
  4. **Full-Width Architectural Curtain Mega-Menu:** Clean grid overlay revealing multi-column hubs + direct parent links.
  5. **`Ctrl+K` Instant Command Search:** Instantaneous client/Meilisearch filtering with live facet pills and elapsed ms telemetry.
  6. **Pausable Gallery Trust Ribbon:** Smooth infinite partner marquee (`Tech Startup School`, `Tech Business School`, `SID City`, `ISO 9001:2015`, `Erasmus+`) with explicit Pause/Resume toggle and hover-pause.
- **Hard Guardrails:** Solemn Zone Restraint (zero playful motion on memorial sections) + `@media (prefers-reduced-motion: reduce)` disables all transitions and animations globally.

---

## 6. Key Template Visual Blueprints

- **Home (`/` & `/en`):** Asymmetrical 12-col hero (left: heritage mono eyebrow, `<h1>`, inline command search, 4 role pills; right: interactive architectural elevation blueprint with 4 switches) + bottom 4-cell KPI strip (`1816`, `17`, `32 651`, `#3`), interactive 17-institute Swiss Index, Admissions Anti-PDF table, Solemn Obsidian band, Asymmetric editorial news/events grid, Pausable trust ribbon, Unified footer.
- **Admissions (`/vstupnyku`):** Interactive `ProgramFinder` + `NmtCalculator` + HTML comparison tables + timeline + `FAQPage` schema.
- **17 Institutes (`/[institute]`):** Unified editorial header, breadcrumbs, localized dean contacts, department grid, program list, news.
- **Rankings (`/rankings`):** Sortable HTML tables with ochre rank badges and explicit `dateModified`.
- **404 (`/404`):** Helpful architectural error screen with instant search trigger and top role links.
