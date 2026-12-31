# JapsEasy — Master Architecture, Reconciliation Contract & Delivery Plan

> **Product:** **JapsEasy** — Conversation-First Japanese Learning PWA (JLPT N5–N1; Deployment #1 MVP interactive through **N3**)
> **Hosting & Database:** Cloudflare Pages (`*.pages.dev`) + Pages Functions (`Hono`) + Cloudflare D1 (SQLite) + Optional Workers AI (`$0/month` Free Tier)
> **Repository:** `https://github.com/Siddiq-Ahrais/JapsEasy` (Public)

---

## 1. Blueprint Index (Single Source of Truth)

| Document | Scope |
|---|---|
| [`docs/01-architecture-userflow-n5-n1.md`](./01-architecture-userflow-n5-n1.md) | Website structure, Anti-Slop Washi/Sumi design system, ID/EN i18n, PWA offline shell, complete JLPT **N5 → N4 → N3 → N2 → N1** user flows, and 8-slice feature sequence |
| [`docs/02-curriculum-dialogs-n5-n3-roadmap-n2-n1.md`](./02-curriculum-dialogs-n5-n3-roadmap-n2-n1.md) | 16 original N5–N3 conversational modules (6 N5, 5 N4, 5 N3), 8 N2–N1 roadmap modules, dual-register Teineigo vs Futsuukei dialogs, Tier-5 0-token fallback trees, 61-entry starter `dictionary.json`, and `/credits` legal compliance |
| [`docs/03-cloudflare-pages-d1-api-contract.md`](./03-cloudflare-pages-d1-api-contract.md) | Cloudflare Pages `wrangler.jsonc`, `public/_routes.json` & `_headers`, 7-table indexed D1 migration (`migrations/0001_init.sql`), strict Zod `>=4.5.0` REST contracts, Web Crypto session auth (<7 ms CPU), 5-Tier AI Failover Router + BYOK + Tier-5 fallback |

---

## 2. Locked Cross-Blueprint Reconciliation Rules

Whenever any detail differs slightly between `01`, `02`, and `03`, **these locked decisions win**:

1. **Canonical JLPT Routes:**
   - `/levels` (Full JLPT N5 → N1 Journey Map)
   - `/levels/:jlpt` (`n5`, `n4`, `n3` active MVP tracks; `n2`, `n1` structured zero-404 Roadmap Previews)
   - `/lessons/:lessonId` (4-Step Lesson Studio synced with `?step=listen|shadow|roleplay|cards`)
   - Supporting routes: `/`, `/placement`, `/srs`, `/dictionary`, `/settings`, `/credits`
2. **Backend Directory & Cloudflare Pages Routing:**
   - Keep **only** `functions/api/[[route]].ts` inside `functions/` (exporting `onRequest = handle(app)` from `hono/cloudflare-pages`).
   - Place all shared server logic inside `server/` (`server/app.ts`, `server/types.ts`, `server/db/`, `server/auth/`, `server/ai/`, `server/data/`, `server/schemas/`, `server/routes/`) so Cloudflare Pages never exposes helper modules as routes.
   - Use `public/_routes.json` (`{ "version": 1, "include": ["/api/*"], "exclude": [] }`) + `public/_headers`. Do **not** add `public/404.html` or conflicting `_redirects`; Cloudflare Pages natively serves `dist/index.html` (HTTP 200) for all non-`/api/*` SPA paths.
3. **Static Dictionary Location:**
   - Ship static pre-segmented dictionary at `public/data/dictionary.json` (fetched once & cached in memory + Service Worker; `< 50 ms` client-side Tap-to-Lookup, `0` Pages Functions invocations, well under 25 MiB limit).
4. **Full SRS Phrasebook API Surface:**
   - In addition to `GET /api/srs/due`, `POST /api/srs/items` (max 3 per call), and `POST /api/srs/review` (`DB.batch()`), Feature 7 also exposes:
     - `GET /api/srs/items` (list all saved user phrasebook cards, optional `?jlpt=N5|N4|N3`, capped at 200)
     - `DELETE /api/srs/items/:id` (delete card strictly scoped to `WHERE id = ? AND user_id = ?`)
5. **Quick Placement Check:**
   - Use the balanced **6-question zero-token placement check** from `docs/02` (2 N5, 2 N4, 2 N3; scores `0–2 -> N5`, `3–4 -> N4`, `5–6 -> N3`, always allowing manual user override).
6. **Hard Security, License & Free-Tier Guardrails:**
   - **Zero secrets in `dist/` or `public/`**, zero `VITE_*` API keys, BYOK keys stored strictly in browser `localStorage` and forwarded only via `X-BYOK-Provider` / `X-BYOK-Key` headers (never saved to D1 or logged).
   - **Zero copyrighted IRODORI files/text/illustrations** — 100% original authored dialogs + outbound official links to Japan Foundation IRODORI Indonesia & Global + persistent `/credits` links (footer, Settings, Dictionary Drawer).
   - **P95 CPU < 7 ms** in Pages Functions: use Web Crypto `SHA-256` + `zod >= 4.5.0`; zero runtime JWT/bcrypt/Kuromoji inside Functions.
   - **100% Out-of-the-Box Demo Guarantee:** With zero AI keys configured, Tier-5 Local Guided Dialogue Fallback runs cleanly so all 16 N5–N3 lessons and D1 progress/SRS work end-to-end.

---

## 3. Ordered 8-Feature Branch & Merge Plan (Target Deployment #1: N5–N3)

Every feature is built on a dedicated branch, independently verified (`typecheck`, `lint`, `test`, `build`, contract & anti-slop review), then merged 1-by-1 into `main` (`--no-ff`) and pushed with a full feature & verification description.

| # | Branch | Scope |
|---|---|---|
| **1** | `feat/01-foundation-design-system-shell` | Vite + React + TypeScript + Tailwind v4 Washi/Sumi design tokens, ID/EN i18n, Desktop Rail + Mobile Bottom Nav + Lesson Studio Shell, UI primitives, `/credits` full attribution page & route scaffolding |
| **2** | `feat/02-cloudflare-pages-d1-session-api` | `wrangler.jsonc`, `public/_routes.json`, `public/_headers`, `migrations/0001_init.sql` (7 indexed tables), Hono Pages Functions (`functions/api/[[route]].ts` + `server/`), Web Crypto session bootstrap, `/api/health`, `/api/me`, `/api/progress`, `/api/quota`, frontend `SessionContext` |
| **3** | `feat/03-curriculum-data-jlpt-journey-map` | 16 original N5–N3 lesson modules (6 N5, 5 N4, 5 N3) + 8 N2–N1 roadmap specs, 6-question `/placement`, adaptive Onboarding / Study Hub (`/`), JLPT Journey Map (`/levels`), and `/levels/:jlpt` (including zero-404 N2/N1 Roadmap Previews with live N3 prerequisite meter) |
| **4** | `feat/04-lesson-listening-tap-dictionary` | `public/data/dictionary.json`, client `<50 ms` search & lookup engine, Web Speech API `ja-JP` TTS manager, Lesson Workspace Step 1 (3-Pass Tiered Listening + Furigana/Romaji toggles + `DictionaryDrawer`), and standalone `/dictionary` explorer |
| **5** | `feat/05-dual-register-shadowing-studio` | Step 2 Dual-Register Comparator (`Teineigo` vs `Futsuukei` + Anime-Bridge warnings) and interactive Role Mute A/B Shadowing player with timed speaking window, speed control, and line loop |
| **6** | `feat/06-ai-roleplay-failover-byok-fallback` | 5-Tier AI Failover Router (`server/ai/*`), compressed EN prompt + 4-turn rolling window + zero-LLM running summary, resilient 3-stage pipe parser, `POST /api/chat/start` & `/api/chat/turn`, Step 3 Roleplay UI, `QuotaBar`, `ByokModal` (localStorage-only), and deterministic Tier-5 0-token Guided Fallback |
| **7** | `feat/07-correction-cards-micro-srs-deck` | D1 batch SM-2 SRS API (`GET /api/srs/due`, `GET /api/srs/items`, `POST /api/srs/items` max 3, `POST /api/srs/review`, `DELETE /api/srs/items/:id`), Step 4 Correction Cards selector, live Dictionary `+ Save to SRS`, and `/srs` Review Deck + Phrasebook |
| **8** | `feat/08-settings-pwa-offline-qa-polish` | `/settings` control panel (language, theme, active JLPT, TTS voices, BYOK, handle/recovery upgrade, SRS export), PWA manifest + Service Worker (`public/sw.js`) + offline mutation sync queue, Vitest automated test suite, asset-first security audit, and production Cloudflare Pages + D1 deploy verification |
