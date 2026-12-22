# Інтеграція пошуку та ШІ (`lpnu-next`)

Концепція **`lpnu-next`**: **один read-only конвеєр індексації → два споживачі** — миттєвий пошук `Ctrl+K` для людей (`10–30 мс`) і чистий верифікований контекст (RAG / MCP) для університетського ШІ-асистента, без додаткового навантаження на Drupal 11.

---

## 1. Що вже реалізовано в репозиторії (Фаза 0 / Фаза 1)

Ці точки входу працюють **без жодного додаткового бекенду** вже на Фазі 0 і після підключення `Drupal11CmsProvider` на Фазі 1:

| Ендпоінт / модуль | Файл у репозиторії | Призначення та кешування |
|---|---|---|
| **`/llms.txt`** | `src/pages/llms.txt.ts` (`src/lib/seo/geo.ts`) | Компактний Markdown-індекс порталу для LLM і пошукових агентів (`Cache-Control: public, max-age=3600`) |
| **`/llms-full.txt`** | `src/pages/llms-full.txt.ts` (`src/lib/seo/geo.ts`) | Розширений Markdown-контекст (інститути, програми, коефіцієнти НМТ, FAQ, кампус, події, новини) |
| **`/api/v1/rag-feed.json`** | `src/pages/api/v1/rag-feed.json.ts` | Структуровані RAG-чанки з фільтрацією `?locale=uk\|en` і `?type=...` (`>200` чанків: `17` інститутів, `125` кафедр, `66` об’єктів кампусу тощо; `max-age=1800`) |
| **`/api/search.json`** | `src/pages/api/search.json.ts` (`src/lib/search/meili.ts`) | Фасетний пошук із підтримкою `Meilisearch` та автоматичним fallback на локальний корпус (`circuit-breaker` `30 с`, таймаут `1200 мс`) |
| **`JSON-LD` розмітка** | `src/lib/seo/schema.ts` | Семантичні сутності `Schema.org` для пошукових систем і Knowledge Graph |
| **`scripts/index-meili.ts`** | `scripts/index-meili.ts` | Утиліта повної переіндексації корпусу в `Meilisearch` через `MEILI_HOST` |

---

## 2. Цільова архітектура Фази 2 (запланований Docker-sidecar у LAN ЦІС)

> **Статус:** нижче описано проєкт майбутньої **Фази 2**. Код FastAPI / Rust-сервісу в цьому репозиторії на Фазі 0 навмисно не створюється, щоб не ускладнювати пілот Фази 1.

```mermaid
flowchart LR
    Drupal["Drupal 11 JSON:API (за VPN у ЦІС)"] -->|"Дельта-синк (read-only)"| Worker["Воркер / API (FastAPI або опц. Rust/Axum)"]
    Worker -->|"Очищення HTML і парсинг PDF-наказів"| Index["Гібридний індекс (Meilisearch або PG ParadeDB/pgvector)"]
    Index -->|"BM25 + вектори (10–30 мс)"| SearchUI["Пошук Ctrl+K та /search"]
    Index -->|"Read-only MCP інструменти"| Agent["Університетський ШІ-асистент"]
```

**Чому один конвеєр на два споживачі:**
- **Очищення HTML і парсинг PDF-наказів / положень** виконуються один раз у фоновому воркері — без дублювання логіки й витрат CPU на повторну обробку.
- **Гібридний пошук (BM25 + вектори):**
  - *BM25* точно знаходить прізвища, абревіатури (`ІКНІ`, `НМТ`), номери наказів і виправляє одруківки.
  - *Векторний шар* закриває семантичні запити («куди звернутися щодо академічної відпустки», «гуртожитки біля головного корпусу»).
- **Failure Isolation:** sidecar працює як read-only downstream-супутник. У разі його зупинки чи оновлення публічна вітрина та адмінка Drupal продовжують працювати без змін.

---

## 3. Специфікація read-only MCP-інструментів (Фаза 2)

Для безпечної інтеграції університетського ШІ-агента через Model Context Protocol (MCP) пропонується мінімальний набір **виключно read-only** інструментів із обов’язковим поверненням джерел (URL / дата оновлення / назва документа):

| Інструмент | Вхідні параметри | Що повертає |
|---|---|---|
| **`search_university_docs`** | `query: string`, `locale?: "uk" \| "en"`, `docType?: "order" \| "news" \| "regulation" \| "page"`, `limit?: number` | Топ фрагментів (BM25 + vector rerank) із `title`, `url`, `dateModified`, `excerpt`, `sourceType` |
| **`get_admission_rules`** | `specialtyCode?: string`, `degree?: "bachelor" \| "master" \| "phd"`, `locale?: "uk" \| "en"` | Структуровані правила вступу, предмети НМТ, вагові коефіцієнти та посилання на першоджерело |
| **`find_institute_contacts`** | `instituteOrDept: string`, `locale?: "uk" \| "en"` | Назва підрозділу, абревіатура, офіційні контакти, посилання на сторінку інституту/кафедри |
| **`get_campus_location`** | `query: string`, `category?: "building" \| "dormitory" \| "shelter" \| "library"` | Назва об’єкта, адреса, координати та посилання на мапу кампусу |

Усі відповіді мають містити канонічне посилання на сторінку `lpnu.ua`, щоб користувач міг миттєво перевірити першоджерело.

---

## 4. Мінімальний шаблон `docker-compose` для Фази 2 (орієнтир)

Приклад легкого 2-контейнерного супутника всередині локальної мережі ЦІС (не підключено до поточного `docker-compose.yml` — запускатиметься на Фазі 2):

```yaml
services:
  search-index:
    image: getmeili/meilisearch:v1.12   # або PostgreSQL 17 з ParadeDB / pgvector
    restart: unless-stopped
    environment:
      MEILI_ENV: production
      MEILI_NO_ANALYTICS: "true"
      MEILI_MASTER_KEY: ${MEILI_API_KEY}
    volumes:
      - search_index_data:/meili_data
    networks:
      - czi_internal

  search-sidecar:
    image: lpnu/search-sidecar:phase2   # FastAPI (опціонально Rust/Axum для PDF/дельт)
    restart: unless-stopped
    environment:
      DRUPAL_BASE_URL: ${DRUPAL_BASE_URL}
      DRUPAL_API_TOKEN: ${DRUPAL_API_TOKEN}
      MEILI_HOST: http://search-index:7700
      MEILI_API_KEY: ${MEILI_API_KEY}
    depends_on:
      - search-index
    networks:
      - czi_internal

volumes:
  search_index_data:

networks:
  czi_internal:
    internal: true
```

> Детальне обґрунтування вибору локального Docker-sidecar замість AWS Lambda / serverless-функцій наведено в [`docs/ADR/003-sidecar-search-ai-vs-lambdas.md`](./ADR/003-sidecar-search-ai-vs-lambdas.md).
