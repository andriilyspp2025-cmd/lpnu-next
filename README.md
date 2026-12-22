# lpnu-next

> **Нуль змін для редакторів • Нуль простою • Поетапне впровадження**

Сучасна decoupled-вітрина, інклюзивний інтерфейс та AI-ready шар для **Національного університету «Львівська політехніка»**, спроєктовані для безпечної співпраці з наявною університетською інфраструктурою (**Drupal 11 JSON:API** за VPN) без заміни звичних робочих процесів кафедр і пресцентру.

- **Живе демо (Cloudflare Workers):** [https://lpnu-next.2007andrii-lys.workers.dev](https://lpnu-next.2007andrii-lys.workers.dev)
- **Стан збірки:** `CI / verify` зелений (`astro check`, Node та Cloudflare Workers білди, `audit:links`, Playwright + `axe-core`)
- **Продуктивність деплою (Cloudflare Workers):** `Building` ~5 с • `Worker Startup Time` ~36 мс • активні `env.ASSETS` та `env.SESSION`

---

## Чому ця архітектура зручна для ІОЦ «ЦІЗ»

Класичний монолітний портал поєднує в одному контурі редакторську роботу, пошук і високе публічне навантаження. Розділення шарів вирішує ці об’єктивні архітектурні компроміси без перебудови внутрішньої системи університету:

1. **Нуль змін для редакторів на старті:** працівники 125 кафедр і 17 інститутів продовжують працювати у звичному **Drupal 11 за VPN**; перенавчання чи міграція адмінки на старті не потрібні.
2. **Закон і безбар’єрність:** вбудована відповідність **`WCAG 2.1 AA` / `ДСТУ EN 301 549:2022`** (панель доступності з масштабуванням до `200%`, 5 палітр включно з контрастною, читацька лінійка, клавіатурна навігація, `/accessibility`) та сторінки прозорості (`/transparency`, `/privacy`).
3. **Економія ресурсів і стійкість у пік вступу:** гібридний рендеринг + Edge-кешування (`s-maxage` + `stale-while-revalidate`) дозволяють зняти `95%+` зовнішнього трафіку з університетських PHP-серверів без закупівлі нового обладнання.
4. **Суверенітет даних і безпека:** база даних та адмінка фізично залишаються в ІОЦ «ЦІЗ» за VPN; на публічну вітрину потрапляє лише відкрита інформація; застосовано суворі HTTP-заголовки безпеки (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `/.well-known/security.txt`).
5. **Низький bus factor і прогнозованість бюджету:** стандартний стек, мінімальні експлуатаційні витрати (**`$0/міс`** на Cloudflare Workers Static Assets або повністю локальний on-prem запуск на серверах ЦІС) — без валютних сюрпризів pay-as-you-go для Держказначейства.

---

## Реалізований технологічний стек (Фаза 0)

| Шар | Технологія (фактичні версії з `package.json`) | Роль |
|---|---|---|
| **Фреймворк / Hybrid SSR** | **Astro `7.5.3`** (`output: 'server'`, TypeScript `strict`) | Zero-JS за замовчуванням, пререндеринг чисто статичних маршрутів (`/rankings`, `/en/rankings`), вбудований i18n (`UK` / `EN`) |
| **Збирач** | **Vite `8.4.5`** (Rolldown) | Швидка детермінована збірка клієнтського та серверного бандлів |
| **Інтерактивні острівці** | **Svelte `5.63.0`** (`@astrojs/svelte` `9.1.7`, Runes) | 10 ізольованих острівців лише для інтерактиву (пошук `Ctrl+K`, калькулятор НМТ, карта кампусу, панель доступності) |
| **Стилізація** | **Tailwind CSS `4.3.5`** (`@tailwindcss/vite`) + локальні шрифти | Дизайн-система з `@fontsource` (`Inter Tight Variable`, `Cormorant Garamond`, `IBM Plex Mono`) без зовнішніх запитів |
| **Edge-деплой** | **`@astrojs/cloudflare` `15.0.0`** + **`cf` `1.3.0`** | Cloudflare Workers + Static Assets (`cloudflare.config.ts`, `env.ASSETS`, `env.SESSION`, `public/_headers`) |
| **On-prem fallback** | **`@astrojs/node` `11.2.2`** + Docker / Caddy | Повноцінний запуск у локальному контурі ЦІС або контейнері (`Dockerfile`, `docker-compose.yml`, `Caddyfile`) |
| **CMS-контракт** | **`src/lib/cms/`** (`local` \| `drupal11` \| `payload`) | Типізований адаптер, що перемикається через `CMS_PROVIDER` (Фаза 1 підключає Drupal 11 JSON:API) |
| **Пошук і GEO/AI** | **`src/lib/search/meili.ts`** (з fallback) + **`src/lib/seo/`** | `/api/search.json`, `/llms.txt`, `/llms-full.txt`, `/api/v1/rag-feed.json`, `Schema.org JSON-LD`, `/sitemap.xml` |
| **Якість і тести** | **Playwright `1.66.1`** + **`@axe-core/playwright` `4.14.1`** | E2E-тести, перевірка доступності `WCAG 2.1 AA`, `scripts/audit-links.mjs`, GitHub Actions CI |

> **Статус наповнення:** на поточному етапі (Фаза 0) у репозиторії реалізовано повний фронтенд-каркас на локальному типізованому датасеті (`17` інститутів, `125` кафедр, `66` об’єктів кампусу, калькулятор НМТ, `UK`/`EN` паритет, `10` Svelte-острівців). Підключення до бойового Drupal 11 заплановано на **Фазу 1**, локальний Docker-sidecar пошуку та ШІ — на **Фазу 2**, опціональна модернізація CMS (`PostgreSQL` + `Directus`) — на **Фазу 3**.

---

## Навігація по документації

| Документ | Для кого / що всередині |
|---|---|
| **[`docs/PROPOSAL_CZI.md`](./docs/PROPOSAL_CZI.md)** | Короткий Executive Summary пілоту для керівництва ІОЦ «ЦІЗ» та кафедри |
| **[`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)** | 5-шарова архітектура, схема потоків даних, кешування, Failure Isolation, безпека та примітка щодо CSP |
| **[`docs/ROADMAP.md`](./docs/ROADMAP.md)** | Єдиний поетапний план (`Фаза 0` → `Фаза 3`) з оцінками, ризиками та точками безпечної зупинки |
| **[`docs/AI_INTEGRATION.md`](./docs/AI_INTEGRATION.md)** | Конвеєр «1 індексатор → 2 споживачі», уже готові RAG-ендпоінти, MCP-інструменти та `docker-compose` Фази 2 |
| **[`docs/ADR/`](./docs/ADR/001-strangler-fig-over-drupal.md)** | 4 Architecture Decision Records: Strangler Fig · Astro 7 + Workers · Sidecar vs Lambda · Альтернативи стека |
| **[`docs/DESIGN-SYSTEM.md`](./docs/DESIGN-SYSTEM.md)** | Кольорові токени, типографіка та принципи дизайн-системи |
| **[`docs/DEPLOY-CLOUD-RUN.md`](./docs/DEPLOY-CLOUD-RUN.md)** | Довідковий runbook контейнерного деплою (`Dockerfile`, `PORT=8080`, `/api/health`) |

Окремі рішення ADR:
- [`001-strangler-fig-over-drupal.md`](./docs/ADR/001-strangler-fig-over-drupal.md)
- [`002-astro7-svelte5-cloudflare-workers.md`](./docs/ADR/002-astro7-svelte5-cloudflare-workers.md)
- [`003-sidecar-search-ai-vs-lambdas.md`](./docs/ADR/003-sidecar-search-ai-vs-lambdas.md)
- [`004-stack-alternatives-evaluation.md`](./docs/ADR/004-stack-alternatives-evaluation.md)

---

## Фактична структура репозиторію

```text
lpnu-next/
├── .github/workflows/ci.yml      # GitHub Actions CI (check, Node + Workers builds, audit, Playwright)
├── astro.config.mjs              # Перемикач адаптерів Cloudflare Workers / Node standalone
├── cloudflare.config.ts          # Типізована конфігурація Workers (@cloudflare/config)
├── Dockerfile                    # Багатоетапна збірка Node для on-prem / контейнерного запуску
├── docker-compose.yml            # Локальний стек (astro, meilisearch, valkey, caddy)
├── Caddyfile                     # Reverse-proxy та заголовки безпеки для on-prem
├── .env.example                  # Документовані змінні середовища
├── public/
│   ├── _headers                  # Заголовки безпеки та immutable-кеш для статичних асетів Workers
│   ├── .well-known/security.txt  # Контакт безпеки (RFC 9116)
│   ├── images/                   # Автентичні фото кампусу та векторні емблеми (див. CREDITS.md)
│   └── robots.txt
├── scripts/
│   ├── audit-links.mjs           # Аудит посилань, заголовків, SEO та security headers
│   └── index-meili.ts            # Скрипт індексації пошукового корпусу в Meilisearch
├── src/
│   ├── middleware.ts             # Security headers, Edge Cache-Control та gzip для Node runtime
│   ├── components/
│   │   ├── islands/              # 10 Svelte 5 острівців (AccessibilityPopover, CampusMap, CommandPalette,
│   │   │                         # InstituteIndex, MegaMenu, NewsArchive, NmtCalculator, ProgramCatalog,
│   │   │                         # RankingsTable, SearchPage)
│   │   ├── layout/               # BaseLayout-елементи: Header, Footer, Breadcrumbs
│   │   ├── sections/             # Статичні секції сторінок
│   │   └── templates/            # Повні шаблони подань (UK/EN)
│   ├── data/                     # Типізовані локальні дані для Фази 0 (інститути, кафедри, НМТ, кампус)
│   ├── lib/
│   │   ├── cms/                  # adapter.ts, types.ts, local.ts, drupal11.ts, payload.ts, env.ts
│   │   ├── search/               # corpus.ts, fallback.ts, meili.ts, types.ts
│   │   └── seo/                  # schema.ts (JSON-LD), geo.ts (llms.txt + RAG feed)
│   └── pages/
│       ├── index.astro, en/      # Двомовні головні та внутрішні сторінки
│       ├── [slug].astro          # Хаби та інститути (/ikni–/miok, /admissions, /students, /about...)
│       ├── rankings/             # Пререндерені статичні маршрути (prerender = true)
│       ├── llms.txt.ts           # Компактний індекс для ШІ-асистентів
│       ├── llms-full.txt.ts      # Повний Markdown-контекст для RAG
│       ├── sitemap.xml.ts        # Динамічна карта сайту
│       └── api/                  # health.ts, search.json.ts, v1/rag-feed.json.ts
└── tests/e2e/                    # Playwright + @axe-core/playwright (a11y, mobile, interactions, api-geo)
```

---

## Швидкий старт

**Вимоги:** Node.js **`>=22.23.4`** (зафіксовано в `.nvmrc`: **`22.24.0`**).

```bash
# 1. Встановлення залежностей
npm ci

# 2. Локальний сервер розробки
npm run dev

# 3. Перевірка типів і продакшн-збірка (Node standalone)
npm run check
npm run build
npm run start

# 4. E2E-тести та аудит посилань (на запущеному Node-сервері)
npm run audit:links
npm run test:e2e
```

### Збірка та деплой на Cloudflare Workers

```bash
# Linux / macOS
DEPLOY_TARGET=cloudflare npm run build
npm run deploy:cf   # виконує cf deploy

# Windows PowerShell
$env:DEPLOY_TARGET='cloudflare'
npm run build
npm run deploy:cf
```

### On-prem запуск через Docker Compose (сервери ЦІС)

```bash
docker compose up --build -d
```

Усі змінні оточення (`CMS_PROVIDER`, `DRUPAL_BASE_URL`, `MEILI_HOST` тощо) описані в [`.env.example`](./.env.example).
