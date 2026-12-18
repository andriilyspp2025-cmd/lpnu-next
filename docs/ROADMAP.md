# `lpnu-next` — 6-Phase Development Roadmap

Target workspace: `d:\project\lpnu-next`. Goal: preserve **100% feature and URL parity** while upgrading UI, Task-First UX, search (`5–20 ms`), `WCAG 2.1 AA`, SEO/GEO, and Security by Design.

---

## 1. Feature Parity Matrix (100% Retention + Upgrades)

| # | Domain | Retained Capabilities & Verbatim Entities | `lpnu-next` Upgrades |
|---:|---|---|---|
| **1** | **Home (`/` + `/en`)** | Crest/brand, `UK \| EN`, search, news, events, `"Зимовий вступ"`, `"З ректорського столу"`, `"Політехніки – для перемоги"`, `"Книга пам'яті"`, `"Tech Startup School"`, `"Tech Business School"`, `"SID City"`, 4 featured topics (*Rector's report, Institute achievements, Excursion, Rankings*). | Task-First hero: institutional positioning, key stats (`1816`, `17` institutes, `32,651` students, `#3` Ukraine `THE WUR`), central `Ctrl+K` search, role shortcuts, clean image cards, 100% `/en` parity. |
| **2** | **Navigation & IA** | 5 topic sections (`"Політехніка"`, `"Інститути"`, `"Освіта"`, `"Наука"`, `"Проєкти"`) + 4 roles (`"Вступнику"`, `"Студенту"`, `"Працівнику"`, `"Випускнику"`). | Columnar `MegaMenu.svelte` with clickable hubs, separate role bar, cross-subdomain `EcosystemBar` (`directory.lpnu.ua`, `vstup.lpnu.ua`, `student.lpnu.ua`, `library.lpnu.ua`, `ena.lpnu.ua`), universal breadcrumbs, fixed typos/labels, `https://` everywhere. |
| **3** | **Admissions (`/vstupnyku`)** | `vstup.edbo.gov.ua`, `vstup.lpnu.ua`, prep courses, admissions contacts, official PDFs. | `ProgramFinder.svelte` (filters by institute, degree, NMT subjects, tuition), `NmtCalculator.svelte`, timeline, semantic HTML tables, `FAQPage` JSON-LD (PDFs as secondary downloads). |
| **4** | **17 Institutes** | All 17 canonical short URLs (`/ikni`, `/ikta`, `/ikte`, `/iard`, `/ibib`, `/ivbi`, `/igdg`, `/igsn`, `/inem`, `/iesk`, `/imit`, `/ipmt`, `/ipro`, `/ippo`, `/imfn`, `/ikhkht`, `/miok`), departments, leadership, programs. | Unified `src/pages/[institute].astro` template, full `<title>` (full name + acronym), localized contacts, department grid, mobile pinch-to-zoom enabled (`WCAG 1.4.4`). |
| **5** | **Role & Academic Hubs** | `"Студенту"`, `"Працівнику"`, `"Випускнику"`, `"Освіта"`, `"Наука"`, `"Проєкти"`, schedules, VNS, dorms, scholarships, thesis councils, NTB, ENA, grants. | Clean card layouts + interactive `CampusMap.svelte` (academic buildings, dorms, dean's offices, library, shelters). |
| **6** | **About & Rankings** | `/lvivska-politekhnika`, Strategy 2030, sustainability, student stats, QS / `THE WUR` / national rankings. | Replace raster stat sliders/prose with structured HTML cards, sortable tables, and accurate `dateModified`. |
| **7** | **Footer & Social Infra** | 8 NGOs (`"Просвіта"`, `"Колегія студентів"`, `"НТСА"`, `"Асоціація випускників"`, `"НТШ"`, `"BEST-Lviv"`, staff/student unions), 16 contacts (`"Ветеранський центр"`, `"Інклюзивний освітній центр"`, `"Психологічна служба"`, socials, etc.), `ISO 9001:2015`, 12 `Erasmus+` projects. | Unified `UK`/`EN` footer parity, clean project logo grid, zero broken links/images. |
| **8** | **Search & AI Readiness** | Site search + university AI assistant integration. | `Meilisearch` (`5–20 ms`, `Ctrl+K`, UK/EN typo tolerance, facets), `/llms.txt`, `/llms-full.txt`, `/api/v1/rag-feed.json`, publish webhooks. |
| **9** | **A11y, SEO, Perf & Security** | Base styles, metadata, TLS. | `AccessibilityBar.svelte` (`WCAG 2.1 AA` / `ДСТУ EN 301 549`), `>= 48px` mobile tap targets, `AVIF`/`WebP` + `lazy` + `width`/`height`, full JSON-LD, `hreflang`, helpful `/404`, VPN-isolated CMS, `HSTS`/`CSP`/`security.txt`. |

---

## 2. Phase Flow

```mermaid
flowchart LR
    P1["Phase 1: Foundation, Tokens & Layout"] --> P2["Phase 2: Typed Schema & CMS Adapter"]
    P2 --> P3["Phase 3: Flagship Pages & Svelte Islands"]
    P3 --> P4["Phase 4: Meilisearch, SEO, GEO & RAG API"]
    P4 --> P5["Phase 5: Playwright, Axe, Lighthouse & Demo"]
    P5 --> P6["Phase 6: Live CMS, 33k Migration & Strangler Fig"]
```

---

## 3. Execution Phases & Definitions of Done

### Phase 1 (Week 1) — Foundation, Design System & Accessible Layout
- **Stack:** `astro@5`, `@astrojs/svelte`, `@astrojs/node`, `svelte@5`, `tailwindcss@4`, `@fontsource/inter`, `@fontsource/roboto`, TS `strict`.
- **Files:** `package.json`, `astro.config.mjs`, `tsconfig.json`, `docker-compose.yml`, `Caddyfile` (`HSTS`, `CSP`, `Referrer-Policy`, `Permissions-Policy`, `/.well-known/security.txt`), `src/styles/tokens.css`, `src/layouts/BaseLayout.astro`, `src/components/layout/{EcosystemBar,Header,Breadcrumbs,Footer}.astro`, `src/components/islands/{MegaMenu,AccessibilityBar}.svelte`.
- **DoD:** Clean `npm run check` & `build`; `0px` mobile overflow (`390×844`); tap targets `>= 48px`; working contrast/font-scale controls.

### Phase 2 (Weeks 1–2) — Typed Content Model, CMS Adapter & Seed Data
- **Files:** `src/lib/cms/types.ts` (`UniversityOverview`, `Institute`, `EducationalProgram`, `NewsItem`, `EventItem`, `RankingTable`, `FaqItem`, `CampusBuilding`, `FooterDirectory`, `NavigationTree`), `src/lib/cms/adapter.ts` (`CmsProvider`), `src/lib/cms/local.ts` + segmented `src/data/*.json` (`uk`/`en` for 17 institutes, sample programs, rankings, news, events, FAQ), plus stubs `src/lib/cms/drupal11.ts` (`JSON:API`) and `src/lib/cms/payload.ts`.
- **DoD:** Zero hardcoded content arrays in templates; 100% strict TS parity across `uk`/`en`.

### Phase 3 (Weeks 2–3) — Flagship Pages & Interactive Islands (`Svelte 5`)
- **Files:** `src/pages/index.astro`, `src/pages/en/index.astro`, `src/pages/vstupnyku.astro` (`ProgramFinder.svelte`, `NmtCalculator.svelte`), `src/pages/[institute].astro` (all 17 short slugs), `src/pages/lvivska-politekhnika.astro`, `src/pages/rankings.astro`, `src/pages/studentu.astro` (`CampusMap.svelte`), `src/pages/nauka.astro`, `src/pages/404.astro`.
- **DoD:** All 17 institute routes live; admissions flows HTML-first; zero untranslated UI strings.

### Phase 4 (Week 3) — Instant Search (`Meilisearch`), SEO, GEO & RAG API
- **Files:** `src/lib/search/meili.ts`, `scripts/index-meili.ts`, `src/components/islands/InstantSearch.svelte` (`Ctrl+K`), `src/pages/search.astro`, `src/lib/seo/schema.ts`, `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`, `src/pages/api/v1/rag-feed.json.ts`, `sitemap.xml`, `robots.txt`.
- **DoD:** Search responds `< 20 ms`; valid JSON-LD and `hreflang` (`uk`, `en`, `x-default`) on all routes; `/llms.txt` and RAG API return `HTTP 200`.

### Phase 5 (Week 4) — E2E Tests, Quality Gates & Pitch Environment
- **Files:** `tests/e2e/` (`Playwright` + `@axe-core/playwright` covering 17 institute URLs, `390×844` layout, `WCAG 2.1 AA`, `hreflang`, search latency).
- **DoD:** 100% E2E pass; Lighthouse `>= 95/100` across all 4 categories; live demo deployed for presentation.

### Phase 6 (Post-Approval) — Production CMS, Migration & Strangler Fig Cutover
- **Scope:** Connect VPN-isolated `Drupal 11 JSON:API` or `Payload CMS 3` + `PostgreSQL 17`; migrate `33,507` historical URLs + media; enforce full `301` redirect map (including `lp.edu.ua`); wire CMS webhooks to Meilisearch, Cloudflare purge, and AI RAG pipeline; roll out incrementally via Cloudflare (`next.lpnu.ua` -> core routes -> full portal).
