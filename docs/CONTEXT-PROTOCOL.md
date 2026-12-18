# Context & Diff Protocol (`lpnu-next`)

Mandatory token-efficiency rules for every session. Target: **60–80% fewer tokens** with zero loss of precision.

---

## 1. Targeted Read Budget

1. **Locate first:** Search by filename, `rg`, or `Select-String`, then read only `40–100` lines around the target symbol. Never read files `> 150–200` lines in full.
2. **Read Blacklist (never load into context):**
   - `package-lock.json`, `pnpm-lock.yaml`
   - `node_modules/`, `dist/`, `.astro/`, `.output/`
   - `data.ms/`, `.meilisearch/`, `playwright-report/`, `test-results/`
   - `*.min.js`, `*.min.css`
   - Bulk `src/data/*.json` (inspect schemas or first `30` lines only).
3. **Contracts over implementations:** Read `src/lib/cms/types.ts` and `src/lib/cms/adapter.ts`—avoid loading `local.ts`, `drupal11.ts`, or `src/data/` unless editing them.

---

## 2. Surgical Diff Protocol

- Patch existing files via `edit_file` (`2–5` unique context lines), never full-file rewrites.
- Batch multiple edits per file (`Edits[]`) and run independent reads/searches in parallel.
- **Atomic scope:** Never reformat adjacent lines, reorder unrelated imports, or touch whitespace outside the task.

---

## 3. Modular File & Data Splitting

- Keep `.astro` and `.svelte` components `<= 150–200` lines; extract sections (`Hero.astro`, `StatsStrip.astro`, `NewsGrid.astro`).
- Split `src/data/` by entity and locale (`institutes.uk.json`, `programs.uk.json`, `navigation.uk.json`, `rankings.uk.json`).

---

## 4. Quiet PowerShell 5.1 Output

```powershell
# Quiet dependency install
npm install --no-audit --no-fund --loglevel=error

# Tail-only build/test logs (30-40 lines max)
npm run build 2>&1 | Select-Object -Last 40

# Compact diff review
git diff --stat
git diff -- src/components/layout/Header.astro
```

---

## 5. Session Handoff & Model Tiering

- **Chat discipline:** Never paste created/edited file code into chat; report file links, check/build results, and next action.
- **3-point session resume:** `AGENTS.md` + `docs/ROADMAP.md` + `git log -n 5 --stat`. Run `/compact` after completing a major phase.
- **Model tiering:** Use planning/high model for architecture, contracts (`types.ts`, `adapter.ts`, `schema.ts`), and debugging; use fast execution model for routine UI sections, `src/data/`, and E2E tests.
