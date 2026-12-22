# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Prospective students & applicants (`Вступнику`):** researching the 17 academic institutes, NMT subject requirements, entrance tracks, and admissions calendar (`vstup.lpnu.ua`).
- **Current students (`Студенту`):** accessing class timetables, VNS learning environment (`student.lpnu.ua`), degree curricula (`directory.lpnu.ua`), library (`library.lpnu.ua`), and campus support centers.
- **Faculty & researchers (`Працівнику`):** navigating the electronic research archive (`ena.lpnu.ua`), Academic Council schedule, Erasmus+ / Horizon Europe projects, and governance docs.
- **Alumni & external partners (`Випускнику`, media, international institutions):** following university updates, rankings (`THE WUR`, `QS`), `Tech Startup School`, `SID City`, and diaspora/civic initiatives.

## Product Purpose

Official Ukrainian (`/`), English (`/en`), high-contrast, and screen-reader accessible digital gateway of Lviv Polytechnic National University (`Національний університет «Львівська політехніка»`) preserving 100% feature and URL parity while delivering modern information architecture, fast discovery (`Ctrl+K`), and `WCAG 2.1 AA` compliance.

## Positioning

Institutional academic and engineering portal grounded in authentic university identity (founded in `1816`, `17` canonical institute hubs `/ikni`–`/miok`, `32,651` students, `#3` in Ukraine in `THE WUR`), rather than generic commercial SaaS templates.

## Operating Context

- **Framework & Stack:** `Astro 7.5.3` Hybrid SSR (`Vite 8` / Rolldown, `@astrojs/cloudflare` v15 Workers Static Assets + `@astrojs/node` v11 fallback), `Svelte 5.63` Runes interactive islands, `Tailwind CSS v4.3.5`, self-hosted fonts only (`Inter Tight`, `Cormorant Garamond`, `IBM Plex Mono`).
- **Subdomain Ecosystem:** `directory.lpnu.ua`, `vstup.lpnu.ua`, `student.lpnu.ua`, `library.lpnu.ua`, `ena.lpnu.ua`, `tsus.lpnu.ua`.
- **Viewports:** Desktop `1440px`, Laptop `1280px`, Mobile `375px` (`0px` horizontal overflow).

## Capabilities and Constraints

- Preserve all 17 canonical short institute slugs (`/ikni`, `/ikta`, `/ikte`, `/imfn`, `/iard`, `/ibib`, `/igdg`, `/iesk`, `/imit`, `/ikhkht`, `/ipmt`, `/inem`, `/ivbi`, `/igsn`, `/ippo`, `/ipro`, `/miok`), 125 department subpages, and 2026 NMT weights calculator across UK/EN parity.
- Maintain statutory compliance pages (`/accessibility` for `ДСТУ EN 301 549:2022` / `WCAG 2.1 AA`, `/transparency` for Art. 30 Law of Ukraine on Education, `/privacy` for GDPR & Ukrainian Law No. 2297-VI), dynamic `/sitemap.xml` (350 routes), and `src/middleware.ts` HTTP security headers.
- Keep zero technical decorative kickers (`EST. 1816`, GPS coordinates, numeric `01..17` prefixes, `SRV-01`, raw slugs in UI cards).
- Every `.astro` and `.svelte` component file strictly `<= 160` lines; `Svelte 5` Runes only (`$props`, `$state`, `$derived`, `$effect`).
- Zero horizontal scroll (`scrollWidth <= innerWidth`), working `Ctrl+K` instant directory with keyboard focus-trap, non-colliding `A` / `A+` / `A++` (`100%/150%/200%`) font scaling, high-contrast theme, wide spacing, reading ruler, 4 vision palettes, and `localStorage`-only persistence.

## Brand Commitments

- **Official SVG Emblems:** `public/images/nulp-logo-ukr.svg`, `public/images/nulp-logo-eng.svg`, inverse white variants (`-white.svg`), and 15 vectorized institute emblems (`public/images/institutes/*.svg` + `-hero.svg`).
- **Official Colors:** Midnight Navy (`#0B132B` / `#0F1A36`), Royal Navy (`#162F6A`), Architectural Brass (`#C5A059` / `#9E7B34`), Warm Architectural Stone (`#F6F4EF`).
- **Verbatim Ukrainian Entities:** `Національний університет «Львівська політехніка»`, `Вступнику`, `Студенту`, `Працівнику`, `Випускнику`, `Книга пам'яті`, `Політехніки – для перемоги`, `Зимовий вступ`, `З ректорського столу`, `Tech Startup School`, `SID City`.

## Evidence on Hand

- Real campus photography (`Wikimedia Commons`, CC-licensed): `public/images/lpnu-main-building.jpg`, `public/images/lpnu-assembly-hall.jpg`, `public/images/lpnu-library.jpg`, `public/images/lpnu-side-facade.jpg`.
- Real press photography (`lpnu.ua` newsroom, Dec 2026): `public/images/news-europarliament.jpg`, `public/images/news-veterans-center.jpg`, `public/images/news-global-science.jpg`.
- Attributions recorded in `public/images/CREDITS.md` (zero AI-generated university imagery).

## Product Principles

1. Direct task entry (admissions, programs, institutes, student portal) within one screen without bureaucratic noise.
2. Sharp European academic and architectural precision over SaaS cards or rounded pill badges.
3. True `WCAG 2.1 AA` resilience across `100%`, `150%` (`A+`), `200%` (`A++`), and high-contrast viewing modes.

## Accessibility & Inclusion

- Standard target: `WCAG 2.1 AA` and Ukrainian national standard `ДСТУ EN 301 549`.
- Interactive tap targets `>= 44×44px`; visible keyboard `:focus-visible` outlines (`#0095D9` / `#312783`, `#FFE600` in High Contrast); never restrict user pinch-to-zoom (`maximum-scale` forbidden).
