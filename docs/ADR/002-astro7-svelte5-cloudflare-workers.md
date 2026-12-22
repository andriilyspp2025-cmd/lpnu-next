# ADR-002: Astro 7 + Svelte 5 на Cloudflare Workers Static Assets (з on-prem Docker fallback)

- **Статус:** Прийнято (реалізовано у Фазі 0)
- **Дата:** 2026-12-22

## Контекст

Публічна вітрина університету є переважно контентно-інформаційною (90%+ сторінок — читання тексту, таблиць, новин, контактів), із точковими інтерактивними сценаріями (пошук `Ctrl+K`, калькулятор НМТ, карта кампусу, панель доступності). Крім того, під час переходу на актуальний стек `@astrojs/cloudflare` v13+ офіційно прибрано підтримку Cloudflare Pages на користь **Cloudflare Workers + Static Assets** та конфігурації `cloudflare.config.ts` (`cf` CLI).

## Рішення

- **Фреймворк:** `Astro 7.5.3` (`output: 'server'`, `Vite 8.4.5` / Rolldown) із гібридним режимом (`prerender = true` для чисто статичних сторінок `/rankings`, `/en/rankings`).
- **Інтерактивність:** `Svelte 5.63.0` (`@astrojs/svelte 9.1.7`, Runes) — 10 ізольованих острівців замість важкого SPA-рантайму.
- **Основний Edge-таргет:** `@astrojs/cloudflare 15.0.0` на **Cloudflare Workers Static Assets** через типізований `cloudflare.config.ts` (`@cloudflare/config`, `workersDev: true`, `previewUrls: true`) та `cf` CLI (`npm run deploy:cf`). Заголовки для пререндереної статики задаються через `public/_headers`.
- **On-prem fallback:** `@astrojs/node 11.2.2` + `Dockerfile` / `docker-compose.yml` / `Caddyfile` — дозволяє в будь-який момент запустити той самий код на серверах ЦІС.

## Чому перейшли з Cloudflare Pages на Workers

1. Починаючи з `@astrojs/cloudflare` v13+, Pages adapter більше не підтримується командою Astro — сучасний стандарт Cloudflare це Workers + Static Assets (`env.ASSETS` + `env.SESSION`).
2. `cloudflare.config.ts` забезпечує типізовану перевірку конфігурації замість застарілого `wrangler.jsonc`.
3. Виміряний результат деплою: збірка `~5 с`, `Worker Startup Time ~36 мс`, вартість у межах **`$0/міс`** для безлімітної статики.

## Наслідки

- **Плюси:** мінімальний JS на клієнті, стабільний `WCAG 2.1 AA`, відсутність vendor lock-in (одна кодова база для Cloudflare Workers і локального Docker/Node), передбачувана вартість.
- **Обмеження (зафіксовано):** вбудований в Astro 7 `security.csp` наразі не підтримує `<ClientRouter />`, тому CSP тимчасово віддається у `src/middleware.ts` та `Caddyfile` (див. [`../ARCHITECTURE.md`](../ARCHITECTURE.md)).
