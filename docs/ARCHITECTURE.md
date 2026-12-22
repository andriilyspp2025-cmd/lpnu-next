# Технічна архітектура `lpnu-next`

Цей документ описує поточну реалізацію публічної вітрини (**Фаза 0**, розгорнута на [Cloudflare Workers](https://lpnu-next.2007andrii-lys.workers.dev)) та узгоджену цільову архітектуру поетапного інтегрування з інфраструктурою ІОЦ «ЦІЗ» (**Фази 1–3**).

---

## 1. П’ять шарів системи

1. **Edge & Routing (Cloudflare CDN / WAF / Origin Rules)** — маршрутизація за стратегією *Strangler Fig*, TLS, захист від DDoS/ботів, кешування публічного HTML та статики.
2. **Публічна вітрина / Thin BFF (`Astro 7.5.3` + `Svelte 5.63`)** — рендерить HTML із мінімальним JavaScript (Zero-JS за замовчуванням + 10 інтерактивних острівців), формує метатеги, `JSON-LD`, `/llms.txt` та `/api/v1/rag-feed.json`. Деплоїться на **Cloudflare Workers + Static Assets** (`cloudflare.config.ts`, `cf` CLI) або як on-prem контейнер (**`@astrojs/node` v11** + Docker/Caddy).
3. **Шар контенту (`src/lib/cms/`)** — типізований інтерфейс `CmsProvider`, що ізолює вітрину від конкретної CMS (`CMS_PROVIDER=local|drupal11|payload`). На **Фазі 1** читає публічні дані з **Drupal 11 JSON:API** за VPN; на **Фазі 3** (опціонально) дозволяє підключити **PostgreSQL + Directus** без переписування фронтенду.
4. **Єдиний конвеєр пошуку та ШІ *(Фаза 2 — майбутній Docker-sidecar у ЦІС)*** — 2-контейнерний read-only супутник у локальній мережі ЦІС: воркер/API (FastAPI + опціональний високопродуктивний парсер на Rust/Axum) та гібридний індекс (Meilisearch або PostgreSQL з ParadeDB/pgvector). Працює і на пошук `Ctrl+K`, і на контекст/MCP для ШІ-асистента.
5. **Контроль якості та безпеки (CI/CD)** — GitHub Actions (`astro check`, збірка під Node та під Cloudflare Workers, `scripts/audit-links.mjs`, Playwright E2E + `@axe-core/playwright`).

---

## 2. Схема потоків даних

```mermaid
flowchart LR
    User["Користувач / Бот / ШІ-агент"] --> CF["Cloudflare Edge (CDN, WAF, Origin Rules)"]
    CF -->|"Пілотні та мігровані URL"| Web["lpnu-next (Astro 7 + Svelte 5)"]
    CF -->|"Решта маршрутів (Strangler Fig)"| Legacy["Чинний портал lpnu.ua"]

    subgraph Hosting["Режим запуску вітрини"]
        Web
        Workers["Cloudflare Workers (Static Assets, $0/міс)"]
        OnPrem["On-prem Fallback (Node 11 + Docker + Caddy)"]
    end

    Web --> Adapter["CMS Adapter (src/lib/cms)"]
    Adapter -->|"Фаза 1: JSON:API за VPN / токеном"| Drupal["Drupal 11 (Адмінка і БД у ЦІС)"]
    Adapter -.->|"Фаза 3 (опціонально)"| Directus["PostgreSQL + Directus"]

    Web --> Geo["GEO / RAG (llms.txt, rag-feed.json)"]
    Web --> SearchClient["Пошук (src/lib/search/meili.ts)"]

    subgraph Phase2["Фаза 2 (майбутній Sidecar у LAN ЦІС)"]
        Indexer["FastAPI / опціонально Rust (PDF і дельта-синк)"]
        Index["Meilisearch або PG ParadeDB / pgvector"]
        MCP["Read-only MCP для ШІ-агента"]
        Drupal -.->|"Read-only JSON:API (<1 мс LAN)"| Indexer
        Indexer -.-> Index
        Index -.-> MCP
    end

    SearchClient -.->|"Фаза 2 (fallback у пам'яті зараз)"| Index
    Drupal -.->|"Webhook інвалідації кешу"| CF
```

---

## 3. Гібридний рендеринг та стратегія кешування

У проєкті налаштовано `output: 'server'` (`astro.config.mjs`) із вибірковим пререндерингом і контрольованим Edge-кешем:

| Тип маршруту | Приклади | Стратегія рендерингу | `Cache-Control` / заголовки |
|---|---|---|---|
| **Чисто статичні сторінки** | `/rankings`, `/en/rankings` | `export const prerender = true` (збираються у статичний HTML під час білду) | Заголовки безпеки та immutable-кеш `/_astro/*` з `public/_headers` (на Node/Docker — через `Caddyfile`) |
| **Публічні CMS HTML-сторінки** | `/`, `/en`, `/admissions`, `/institutes/*`, `/ikni`–`/miok`, `/students`, `/about`, `/news/*`, `/events` | Динамічний SSR (`Thin BFF`) + Edge-кеш | `public, max-age=0, s-maxage=300, stale-while-revalidate=86400` (`src/middleware.ts`) |
| **Пошукові сторінки з query-параметрами** | `/search`, `/en/search` | Динамічний SSR | `public, max-age=0, s-maxage=60, stale-while-revalidate=300` (`src/middleware.ts`) |
| **GEO / Sitemap ендпоінти** | `/llms.txt`, `/llms-full.txt`, `/sitemap.xml` | Динамічний endpoint (`charset=utf-8`) | `public, max-age=3600` |
| **RAG та Search API** | `/api/v1/rag-feed.json`, `/api/search.json` | Динамічний endpoint | `max-age=1800` (RAG), `max-age=60, stale-while-revalidate=300` (Search) |
| **Healthcheck** | `/api/health` | Динамічний endpoint | `no-store` (повертає `status`, `cmsProvider`, `uptimeSeconds`) |

**Чому `max-age=0, s-maxage=300, stale-while-revalidate=86400`:**
- Браузер не тримає застарілу копію після оновлення (`max-age=0`).
- **Cloudflare Edge** обслуговує архів на 33 500+ URL із кешу протягом 5 хв та миттєво віддає `stale` сторінку під час фонового оновлення протягом доби.
- На **Фазі 1** додається точкова інвалідація за URL/тегом через webhook при натисканні «Опублікувати» в Drupal.

> **Важливо про інтерактивну карту:** `CampusMap.svelte` (Leaflet) розміщено на маршрутах `/students`, `/about`, `/en/students` та `/en/about` (у `src/components/templates/HubPageView.astro`) і підвантажується через `client:visible`, тож не обтяжує початковий HTML сторінки.

---

## 4. Ізоляція збоїв (Failure Isolation)

Кожен зовнішній сервіс спроєктовано так, щоб його тимчасова недоступність не зупиняла основний портал:

| Компонент, що став недоступним | Поведінка системи | Вплив на користувачів |
|---|---|---|
| **Sidecar пошуку / ШІ (Фаза 2)** | `src/lib/search/meili.ts` ловить таймаут (`MEILI_TIMEOUT_MS`, дефолт `1200 мс`), ставить circuit-breaker на `30 с` і автоматично переходить на вбудований корпус `searchFallback` | Сайт, меню, вступ і базовий пошук продовжують працювати |
| **Drupal 11 JSON:API (Фаза 1)** | Таймаут `5000 мс` у `Drupal11CmsProvider`; на Edge діє `stale-while-revalidate=86400` для вже закешованих сторінок; при повному промаху кешу — коректна деградація | Публічні сторінки відкриваються з Edge-кешу без падіння вітрини |
| **Redis / Valkey (опціонально в on-prem)** | Не є критичним для статичних сторінок і Edge-кешу Cloudflare | Можливе тимчасове збільшення SSR-запитів |
| **Новий маршрут у пілоті** | Правило Cloudflare Origin Rules вимикається в 1 клік | Трафік повертається на чинний `lpnu.ua` за секунди |

---

## 5. Суверенітет даних, безпека та примітка щодо CSP

- **Ізоляція адмінки та БД:** на Фазі 1 Drupal 11 та його база даних фізично залишаються у контурі ЦІС за VPN / токеном. Публічний шар `lpnu-next` працює як read-only вітрина без збереження персональних даних студентів чи працівників.
- **Заголовки безпеки (`src/middleware.ts` + `public/_headers` + `Caddyfile`):**
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Strict-Transport-Security` (на рівні `Caddyfile` для on-prem і налаштувань TLS у Cloudflare)
  - `/.well-known/security.txt` за стандартом `RFC 9116`
- **Технічна примітка щодо `Content-Security-Policy`:**
  Зараз повний заголовок CSP віддається централізовано у `src/middleware.ts` (та продубльований у `Caddyfile` для on-prem), включно з дозволом `https://tile.openstreetmap.org` для карти кампусу Leaflet. Вбудований у Astro 7 механізм `security.csp` **наразі свідомо не ввімкнено**, оскільки за офіційною документацією Astro він ще не має нативної підтримки `<ClientRouter />` (View Transitions), який використовується в `BaseLayout.astro`. Перехід на вбудований `security.csp` заплановано після додавання сумісності в Astro або переходу на нативний браузерний View Transition API — із повним прогоном Playwright на відсутність `securitypolicyviolation`.
- **Чисті статичні заголовки:** на Cloudflare Workers для пререндерених сторінок (`/rankings`, `/en/rankings`) заголовки безпеки й кешу застосовує `public/_headers`; у контейнерному/Node-режимі цю роль виконує `Caddyfile`.

---

## 6. Профіль продуктивності та оцінка ресурсів

**Фактично виміряно (Фаза 0, Cloudflare Workers):**
- Тривалість збірки (`Building`): **~5 с**
- Час старту Worker (`Worker Startup Time`): **~36 мс**
- Активні біндинги: `env.ASSETS`, `env.SESSION`
- `CI / verify`: усі кроки зелені (`astro check`, Node та Cloudflare білди, `audit:links`, Playwright + `axe-core`)

**Орієнтовні потреби ресурсів (оцінка для on-prem Docker у ЦІС, підлягає заміру на пілоті):**
- *Вітрина `lpnu-next` (Node 22 + Caddy):* `0.5–1 vCPU`, `256–512 МБ RAM` (основне навантаження забирає Edge-кеш Cloudflare).
- *Sidecar Фази 2 (FastAPI/Rust + Meilisearch або PostgreSQL ParadeDB):* орієнтовно `2 vCPU`, `2–4 ГБ RAM`, `5–20 ГБ SSD` залежно від обсягу проіндексованих PDF-наказів і векторів.
- *Хмарний варіант вітрини (Cloudflare Workers Static Assets):* **$0/міс** на старті (безлімітна статика).
