# `lpnu-next` — 6-Phase Development Roadmap

Target workspace: `d:\project\lpnu-next`. Goal: preserve **100% feature and URL parity** while upgrading UI, Task-First UX, search (`5–20 ms`), `WCAG 2.1 AA`, SEO/GEO, and Security by Design.

---

## 0. Current Inventory Snapshot (2026-12-18, `feat/phase-5-e2e-cloudrun`)

| Phase | Completion | Implemented | Remaining |
|---|---:|---|---|
| **Phase 1: Foundation & Layout** | **100%** | `Astro 5` + `Svelte 5` + `Tailwind v4`, `tokens.css`, `global.css`, `BaseLayout`, `Header`, `Footer`, `MegaMenu`, `AccessibilityPopover`, `src/middleware.ts`, `security.txt` (`target="_blank"`), `Caddyfile`, `docker-compose.yml`, pruned unused fonts | — |
| **Phase 2: Schema, CMS & Data** | **100%** | Unified `src/lib/cms/` (`types.ts`, `adapter.ts`, `local.ts`, `drupal11.ts`, `payload.ts`), typed datasets (17 institutes, 125 departments, 66 campus facilities incl. all 47 official buildings & 19 active dorms, programs w/ tuition & quotas, NMT rules, 8 FAQs, 12 Erasmus+ projects, compliance) | — |
| **Phase 3: Pages & Islands** | **100%** | `/` + `/en`, 17 institutes, 125 departments, `/programs`, `/admissions` + NMT calculator + FAQ accordion, Leaflet `CampusMap.svelte`, sortable `RankingsTable.svelte`, `ErasmusGrid.astro`, `AVIF`/`WebP` optimization, `/news`, `/events`, `/about`, `/memory`, 9 orgs, `/accessibility`, `/transparency`, `/privacy`, `/404` | — |
| **Phase 4: Search, SEO, GEO & RAG** | **100%** | `src/lib/seo/schema.ts` (JSON-LD + `twitter:card` + `og:image:alt`), `/llms.txt`, `/llms-full.txt`, `/api/v1/rag-feed.json`, `src/lib/search/{types,corpus,fallback,meili}.ts`, `scripts/index-meili.ts`, `/api/search.json`, `/search` (`/en/search`), lazy-fetched `CommandPalette.svelte`, `sitemap.xml.ts` | Live Meilisearch service deployment |
| **Phase 5: E2E, Cloud Run & Demo** | **100%** | `Playwright` + `@axe-core/playwright` (`22/22` tests passing), `.github/workflows/ci.yml`, `scripts/audit-links.mjs` (`352` routes), Lighthouse Desktop `100/100/100/100` & Mobile `99/100/100/100` (`+100` Agentic Browsing), `/api/health`, 4-stage Cloud Run `Dockerfile` (`PORT=8080`, non-root `node`), `.dockerignore`, `docs/DEPLOY-CLOUD-RUN.md` | Live Cloud Run deploy (`europe-central2`) |
| **Phase 6: Live CMS & Cutover** | **0%** | — | VPN `Drupal 11 JSON:API` / `Payload CMS 3` + `PostgreSQL 17`, `33,507` URL migration + `301` map, webhooks, Cloudflare Strangler Fig |

### Branch Transition & Execution Order
1. **Pre-merge polish (`feat/phase-1-foundation`):** set `external: true` on `security.txt`, prune unused fonts -> PR to `dev` -> PR to `main`.
2. **`feat/phase-2-cms-adapter`:** introduce `src/lib/cms/` (`CmsProvider`, `local.ts`, `drupal11.ts`, `payload.ts`) + campus/FAQ datasets.
3. **`feat/phase-3-campus-map-polish`:** build `CampusMap.svelte`, sortable rankings, FAQ accordion, Erasmus+ grid, `AVIF`/`WebP`.
4. **`feat/phase-4-seo-geo-search`:** add `schema.ts` (`JSON-LD`, `twitter:card`), `/llms.txt`, `/api/v1/rag-feed.json`, `Meilisearch`, lazy search payload (`institutes.js` trim).
5. **`feat/phase-5-e2e-cloudrun`:** add `Playwright` + `@axe-core/playwright`, GitHub Actions, Cloud Run `Dockerfile` + `/api/health`, Lighthouse gate, live demo.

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

### Phase 1 (Week 1) — Foundation, Design System & Accessible Layout (100% Done)
- **Stack:** `astro@5`, `@astrojs/svelte`, `@astrojs/node`, `svelte@5`, `tailwindcss@4`, `@fontsource-variable/inter-tight`, `@fontsource/cormorant-garamond`, `@fontsource/ibm-plex-mono`, TS `strict`.
- **Files:** `package.json`, `astro.config.mjs`, `tsconfig.json`, `docker-compose.yml`, `Caddyfile`, `src/middleware.ts`, `public/.well-known/security.txt`, `src/styles/{tokens,global}.css`, `src/layouts/BaseLayout.astro`, `src/components/layout/{Header,Breadcrumbs,Footer}.astro`, `src/components/islands/{MegaMenu,AccessibilityPopover}.svelte`.
- **Status:** `[x]` Build, `0px` mobile overflow, `A/A+/A++` (`100%/150%/200%`), High Contrast, focus-traps verified; `[x]` `target="_blank"` on `security.txt` footer/privacy link and pruned unused legacy font packages.

### Phase 2 (Weeks 1–2) — Typed Content Model, CMS Adapter & Seed Data (100% Done)
- **Done (`src/data/*.ts`, `src/lib/cms/`):** `[x]` `src/lib/cms/` (`types.ts`, `adapter.ts`, `local.ts`, `drupal11.ts`, `payload.ts`); `[x]` typed datasets for 17 institutes, 125 departments, 66 campus facilities (`campus.ts`), programs with tuition/quotas (`programs.ts`), 2026 NMT rules (`nmt-coefficients.ts`), 8 admissions FAQs (`faq.ts`), 12 Erasmus+ projects (`erasmus.ts`), news/events (`news-full.ts`), hubs/orgs (`pages.ts`, `pages-community.ts`), compliance (`compliance.ts`).

### Phase 3 (Weeks 2–3) — Flagship Pages & Interactive Islands (100% Done)
- **Done:** `[x]` Bilingual `/` + `/en`, `/admissions` (`/vstupnyku`, `NmtCalculator.svelte`, `AdmissionsFaq.astro`), `/programs` (`ProgramCatalog.svelte`), 17 institutes + 125 departments, `/about`, `/rankings` (sortable `RankingsTable.svelte`), `/news`, `/events`, `/science`, `/projects` (`ErasmusGrid.astro`), `/memory`, 9 community pages, `/accessibility`, `/transparency`, `/privacy`, `/404`, Leaflet `CampusMap.svelte`, `AVIF`/`WebP` image optimization.

### Phase 4 (Week 3) — Instant Search (`Meilisearch`), SEO, GEO & RAG API (100% Done)
- **Done:** `[x]` `src/lib/search/{types,corpus,fallback,meili}.ts`, `scripts/index-meili.ts`, `/api/search.json`, `/search` (`/en/search`), lazy-fetched `CommandPalette.svelte` (`Ctrl+K`); `[x]` `src/lib/seo/schema.ts` (JSON-LD + `twitter:card` + `og:image:alt`); `[x]` `/llms.txt`, `/llms-full.txt`, `/api/v1/rag-feed.json`, `robots.txt`, `sitemap.xml.ts`.

### Phase 5 (Week 4) — E2E Tests, Quality Gates & Cloud Run Readiness (100% Done)
- **Done:** `[x]` `playwright.config.ts` & `tests/e2e/{a11y,mobile,interactions,api-geo}.spec.ts` (`22/22` passing incl. 8 WCAG 2.1 AA `axe-core` audits, 8 `390×844` overflow checks, `Ctrl+K` typo search + `/search`, NMT `k4`, `CampusMap`, `RankingsTable`, `200%` + High Contrast); `[x]` `.github/workflows/ci.yml`; `[x]` `scripts/audit-links.mjs` (`352` routes, `0` errors); `[x]` `/api/health`, Cloud Run 4-stage `Dockerfile`, `.dockerignore`, `docs/DEPLOY-CLOUD-RUN.md` (`europe-central2`); `[x]` SSR `gzip` middleware + responsive hero AVIF/WebP `srcset` -> **Lighthouse Desktop `100/100/100/100`, Mobile `99/100/100/100`**.

### Phase 6 (Post-Approval) — Production CMS, Migration & Strangler Fig Cutover (0% Todo)
- **Remaining:** `[ ]` Connect VPN-isolated `Drupal 11 JSON:API` or `Payload CMS 3` + `PostgreSQL 17`; migrate `33,507` historical URLs + media; enforce `301` redirect map (`lp.edu.ua`); wire CMS webhooks to Meilisearch/RAG; progressive Cloudflare Strangler Fig rollout (`next.lpnu.ua` -> core routes -> full portal).
