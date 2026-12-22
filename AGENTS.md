# AGENTS.md — `lpnu-next` Engineering Standards

Mandatory rules for all AI agents and engineers working in `d:\project\lpnu-next`.

---

## 0. Language Policy (Top-Level Mandatory Rule)

1. **Chat Communication (Ukrainian ONLY):** Always communicate with the user in Ukrainian (status updates, questions, summaries, explanations).
2. **Repository & Engineering Artifacts:** Write code comments, JSDoc, Git commit messages, `AGENTS.md`, and `PRODUCT.md` in concise English. Stakeholder-facing docs (`README.md`, `docs/PROPOSAL_CZI.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, `docs/AI_INTEGRATION.md`, `docs/ADR/`) are written in Ukrainian with English technical terms.
3. **Website Content & Proper Nouns (Verbatim Original):** Never translate official Ukrainian UI labels or university entities. Keep verbatim in quotes:
   - `Національний університет «Львівська політехніка»`
   - Top nav & roles: `"Політехніка"`, `"Інститути"`, `"Освіта"`, `"Наука"`, `"Проєкти"`, `"Вступнику"`, `"Студенту"`, `"Працівнику"`, `"Випускнику"`
   - Institutional blocks: `"Зимовий вступ"`, `"З ректорського столу"`, `"Політехніки – для перемоги"`, `"Книга пам'яті"`, `"Ветеранський центр"`, `"Інклюзивний освітній центр"`, `"Психологічна служба"`, `"Tech Startup School"`, `"Tech Business School"`, `"SID City"`

---

## 1. Project Context

- **`lpnu-next`** (`d:\project\lpnu-next`): Decoupled, accessible, AI-ready portal for `Національний університет «Львівська політехніка»`.
- Consult `README.md`, `docs/ROADMAP.md`, and `docs/CONTEXT-PROTOCOL.md` before coding.
- **Core rule:** 100% feature and URL parity—re-architect and accelerate every existing service without dropping functionality.

---

## 2. Context & Diff Protocol (Enforced Every Session)

Full command reference: `docs/CONTEXT-PROTOCOL.md`.
- **Targeted Reads:** Search first (`rg`/filename), then read `40–100` line slices only. **Never read:** `package-lock.json`, `node_modules/`, `dist/`, `.astro/`, `.output/`, `data.ms/`, `playwright-report/`, `*.min.*`, or bulk `src/data/*.json`. Read `src/lib/cms/types.ts` and `adapter.ts` for contracts.
- **Surgical Diffs:** Patch via `edit_file` (`2–5` context lines); batch `Edits[]` and parallel reads. Strict atomic scope—zero unrelated reformatting.
- **Modularity:** Keep `.astro`/`.svelte` `<= 150–200` lines; split `src/data/` by entity and locale (`institutes.uk.json`, etc.).
- **Quiet Terminal & Handoff:** Use `--no-audit --no-fund --loglevel=error`, `| Select-Object -Last 40`, and `git diff --stat`. Never dump file code into chat. Run `/compact` after phases. Resume new sessions from `AGENTS.md` + `docs/ROADMAP.md` + `git log -n 5 --stat`.

---

## 3. Tech Stack & Coding Standards

- **Astro 7.5.3** (`output: 'server'`, Vite 8 / Rolldown, `@astrojs/cloudflare` v15 for Workers Static Assets via `cloudflare.config.ts` + `cf` CLI, `@astrojs/node` v11 for Docker/on-prem fallback, TS `strict: true`): Static/content layouts and pages in `.astro` (Zero-JS default), hybrid `prerender = true` on purely static routes (`/rankings`, `/en/rankings`).
- **Svelte 5.63** (`@astrojs/svelte` v9): Interactive islands ONLY (10 islands: `AccessibilityPopover`, `CampusMap`, `CommandPalette`, `InstituteIndex`, `MegaMenu`, `NewsArchive`, `NmtCalculator`, `ProgramCatalog`, `RankingsTable`, `SearchPage`). Use **Svelte 5 Runes ONLY** (`$state`, `$derived`, `$effect`, `$props`); forbid `export let` and `$:`.
- **Tailwind CSS v4.3.5 + Design Tokens:** Define palette and a11y states in `src/styles/tokens.css`. Bundle local fonts ONLY (`@fontsource-variable/inter-tight`, `@fontsource/cormorant-garamond`, `@fontsource/ibm-plex-mono`); forbid external Google Fonts. Follow `docs/DESIGN-SYSTEM.md` (Neo-Academic Architectural Precision—zero generic AI-slop UI).
- **CMS Adapter (`src/lib/cms/`):** Forbid hardcoded content arrays in components. Fetch all data via typed `CmsProvider` (`adapter.ts`, `local.ts`, `drupal11.ts`, `payload.ts`), switched via `CMS_PROVIDER`.
- **Search (`Meilisearch`):** Route all search/filtering via `src/lib/search/meili.ts` (`< 20 ms`, UK/EN typo-tolerant, faceted).

---

## 4. Feature Parity & Routing

- **Preserve all 17 canonical short institute URLs:** `/ikni`, `/ikta`, `/ikte`, `/iard`, `/ibib`, `/ivbi`, `/igdg`, `/igsn`, `/inem`, `/iesk`, `/imit`, `/ipmt`, `/ipro`, `/ippo`, `/imfn`, `/ikhkht`, `/miok`.
- **Preserve all portals, orgs & badges:** Role/topic hubs, `EcosystemBar` (`directory.lpnu.ua`, `vstup.lpnu.ua`, `student.lpnu.ua`, `library.lpnu.ua`, `ena.lpnu.ua`), `ISO 9001:2015`, 8 NGOs (`"Просвіта"`, `"Колегія студентів"`, `"НТСА"`, `"Асоціація випускників"`, `"НТШ"`, `"BEST-Lviv"`, unions), and 12 `Erasmus+` projects.
- **100% `UK`/`EN` Parity:** Zero untranslated UI strings in `uk` (no `"Search"`, no English dean's office labels), zero phantom CSS-hidden locales (`de, es, fr, it, pl, zh-hans`), synced footer/news/events.

---

## 5. Accessibility (`WCAG 2.1 AA` / `ДСТУ EN 301 549`)

- **Headings & Landmarks:** Exactly 1 `<h1>` inside `<main>` (never on header logo); 0 empty headings; no skipped levels; `<header>`, `<nav aria-label>`, `<main id="main-content">`, `<footer>`, focus-visible skip link.
- **Mobile (`390×844`):** `0px` horizontal overflow; tap targets `>= 44×44px` (target `48px`); **forbid** `maximum-scale=1` or `user-scalable=no` in viewport meta.
- **Media & Links:** Authentic open-source (`Wikimedia Commons`) or official LPNU media-bank photography ONLY with attribution in `CREDITS.md` (**forbid AI-generated photos** of LPNU buildings, campus, students, or staff). Contextual `alt` (forbid boilerplate), explicit `width`/`height`, `AVIF`/`WebP`, `loading="lazy"` below fold (`fetchpriority="high"` on LCP hero). Add `rel="noopener noreferrer"` to all `target="_blank"` links.

---

## 6. SEO, GEO & RAG Contract

- **Meta:** Per-page unique `<title>` (no leading `|`; full institute name + acronym), `<meta name="description">`, `canonical`, `hreflang` (`uk`, `en`, `x-default`), full `og:*` and `twitter:card`.
- **Schema.org JSON-LD (`src/lib/seo/schema.ts`):** Emit `CollegeOrUniversity` (`sameAs`), `WebSite` (`SearchAction`), `BreadcrumbList`, `Course`, `Event`, `NewsArticle`, `FAQPage` with `dateModified`.
- **HTML-First Data:** Render admissions rules, tuition, schedules, and rankings as semantic HTML tables (PDF supplementary only). Maintain live `/llms.txt`, `/llms-full.txt`, `/api/v1/rag-feed.json`, `sitemap.xml`, and `robots.txt` (`Sitemap:`).

---

## 7. Security by Design & Workflow

- **Security:** `https://` links only; zero secrets/`.env` in Git; never disclose unpatched third-party flaws in repo; sanitize dynamic HTML (`set:html`/`{@html}`); enforce `Caddyfile` headers (`HSTS`, `CSP`, `X-Frame-Options: SAMEORIGIN`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `/.well-known/security.txt` per `RFC 9116`).
- **Environment & Git:** Windows PowerShell 5.1 (`;` not `&&`, run `npm.cmd` instead of `npm`); `SHA-256` Git isolated to `d:\project\lpnu-next`. **Branching Ruleset:** NEVER push directly to `main` or `dev`; create `feat/*`, `fix/*`, or `docs/*` branches off `dev`, commit & push feature branches, and merge via PR into `dev`. Conventional Commits.
- **Pre-commit Gates:** Phase 1+ `npm run check` & `npm run build`; Phase 5+ `npm run test:e2e` (`Playwright` + `@axe-core/playwright`). Update `README.md` and `docs/ROADMAP.md` checkboxes upon phase completion.
