# JapsEasy

[![Live App](https://img.shields.io/badge/Live-japseasy.pages.dev-243B6B?style=flat-square&logo=cloudflarepages&logoColor=white)](https://japseasy.pages.dev)
[![Release](https://img.shields.io/github/v/release/Siddiq-Ahrais/JapsEasy?style=flat-square&color=2A6B4B)](https://github.com/Siddiq-Ahrais/JapsEasy/releases)
[![License](https://img.shields.io/badge/License-Apache_2.0-A86812?style=flat-square)](./LICENSE)
[![Stack](https://img.shields.io/badge/Cloudflare-Pages_%2B_D1_%2B_Workers_AI-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/pages/)

**JapsEasy** is a conversation-first Japanese learning Progressive Web App (PWA) crafted for Indonesian and English self-learners who want to turn passive anime-subtitle listening into active, real-world Japanese speaking.

It is engineered for **$0/month** serverless operation on **Cloudflare Pages + Pages Functions (Hono) + Cloudflare D1 (SQLite) + Workers AI**, complete with an offline-capable PWA shell, strict no-email username/password + Cloudflare Turnstile authentication, 8-variant Japanese script color-coding with synchronized Web Speech API karaoke highlighting (`0.3x`–`1.15x`), a 5-tier AI failover router, and a D1-backed SM-2 spaced repetition deck.

- **Live Deployment:** [https://japseasy.pages.dev](https://japseasy.pages.dev)
- **Curriculum Scope (v1.0.0):** 16 original interactive modules across **JLPT N5 (6)**, **JLPT N4 (5)**, and **JLPT N3 (5)** + 6-question Quick Placement Check + structured preview roadmap for **JLPT N2 (4)** and **JLPT N1 (4)**.

---

## Table of Contents

1. [High-Level System Architecture](#high-level-system-architecture)
2. [How JapsEasy Works (End-to-End Mechanics)](#how-japseasy-works-end-to-end-mechanics)
   - [1. Strict No-Email Authentication & Edge Security](#1-strict-no-email-authentication--edge-security)
   - [2. The 4-Step Conversation-First Learning Loop](#2-the-4-step-conversation-first-learning-loop)
   - [3. 8-Variant Japanese Script Coloring & Hybrid TTS Mora-Sync](#3-8-variant-japanese-script-coloring--hybrid-tts-mora-sync)
   - [4. 5-Tier AI Failover Router & Pipe Protocol](#4-5-tier-ai-failover-router--pipe-protocol)
   - [5. Micro-SRS SM-2 Scheduler & Offline-First PWA Sync](#5-micro-srs-sm-2-scheduler--offline-first-pwa-sync)
3. [Database Schema (Cloudflare D1 / SQLite)](#database-schema-cloudflare-d1--sqlite)
4. [REST API Reference](#rest-api-reference)
5. [Frontend Routes & Repository Layout](#frontend-routes--repository-layout)
6. [Tech Stack](#tech-stack)
7. [Local Development & Verification](#local-development--verification)
8. [Production Deployment (Cloudflare Pages + D1)](#production-deployment-cloudflare-pages--d1)
9. [Versioning & GitHub Releases](#versioning--github-releases)
10. [License & Open-Data Attributions](#license--open-data-attributions)

---

## High-Level System Architecture

JapsEasy separates **static learning delivery** (zero-cost edge CDN + Service Worker precache) from **stateful API & AI orchestration** (Cloudflare Pages Functions mounted exclusively on `/api/*` via `public/_routes.json`).

```mermaid
flowchart TB
  subgraph Client["Browser / Installable PWA (React 19 + TypeScript + Tailwind v4)"]
    UI["Pages & 4-Step Lesson Workspace\n(Listening · Shadowing · Roleplay · Cards)"]
    Script["8-Variant Script Analyzer\nsrc/lib/japaneseScript.ts"]
    TTS["Hybrid TTS Mora-Sync Engine\nWeb Speech API onboundary + Mora Ticker"]
    Dict["Offline Tap-to-Lookup Dictionary\npublic/data/dictionary.json (<50ms)"]
    Queues["Offline Resilience\nService Worker + Progress Queue + Review Buffer"]
    BYOK["Local-Only BYOK Storage\nlocalStorage (sent via HTTPS headers only)"]
  end

  subgraph Edge["Cloudflare Edge (japseasy.pages.dev)"]
    CDN["Cloudflare Pages Static Assets\nHTML, JS/CSS Chunks, Lazy N5/N4/N3 Bundles"]
    Fn["Pages Functions Catch-All (/api/*)\nfunctions/api/[[route]].ts -> Hono (server/app.ts)"]
    Middleware["Security Middleware\nOrigin Check · 16 KiB Stream Cap · Request ID · No-Store"]
    Auth["Auth & Session Engine\nPBKDF2-SHA256 (100k) · SHA-256 Sessions · Turnstile"]
    Router["5-Tier AI Failover Router\n20s Budget · Per-Model Cooldown · Pipe Parser"]
  end

  subgraph Data["Cloudflare Managed Services & External Providers"]
    D1[("Cloudflare D1 (SQLite 3)\njapseasy-db (APAC)\n7 Normalized Tables")]
    Turnstile["Cloudflare Turnstile\nSiteverify API"]
    AI["Upstream AI Tiers\nT0 BYOK -> T1 Cerebras/Gemini -> T2 Groq\n-> T3 Workers AI -> T4 OpenRouter -> T5 Local Fallback"]
  end

  UI --> Script
  UI --> TTS
  UI --> Dict
  UI --> Queues
  UI --> BYOK
  Client -- "GET static assets & lazy chunks" --> CDN
  Client -- "HTTPS JSON + HttpOnly Cookie / Bearer + X-BYOK-*" --> Fn
  Fn --> Middleware --> Auth
  Middleware --> Router
  Auth --> D1
  Auth --> Turnstile
  Fn --> D1
  Router --> AI
```

### Architectural Invariants
- **Single-Origin API Mount:** `public/_routes.json` routes strictly `/api/*` to `functions/api/[[route]].ts` (wrapping the Hono app in `server/app.ts`), so static pages, JSON dictionaries, icons, and lazy lesson bundles never consume Worker invocations.
- **Lazy Curriculum Code-Splitting:** N5, N4, and N3 lesson data (`src/data/lessons/n5.ts`, `n4.ts`, `n3.ts`) are split into separate Vite chunks and precached automatically into `dist/sw.js` at build time via the custom Vite plugin in `vite.config.ts`.
- **Zero-Trust Payload & Origin Guards:** Every `POST`, `PATCH`, and `DELETE` request is checked against same-origin headers, capped at **16 KiB** both via `Content-Length` and streaming `ReadableStream` byte counting, validated strictly with **Zod v4**, and returned with `Cache-Control: no-store` and a per-request `X-Request-Id`.
- **Strict Security Headers:** `public/_headers` enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, immutable caching for hashed `/assets/*`, and a locked `Content-Security-Policy` permitting only `'self'`, Google Fonts, and `https://challenges.cloudflare.com`.

---

## How JapsEasy Works (End-to-End Mechanics)

### 1. Strict No-Email Authentication & Edge Security

JapsEasy requires **zero email address** — users register with a unique case-insensitive `username`, a `password`, and a Cloudflare Turnstile challenge. All study routes are protected behind `RequireAuth` (`src/App.tsx`); only `/login` and `/credits` are publicly accessible.

```mermaid
sequenceDiagram
  actor User
  participant Web as React Client (/login)
  participant CF as Cloudflare Turnstile
  participant API as Hono API (/api/auth/*)
  participant D1 as Cloudflare D1

  User->>Web: Enter username + password
  Web->>CF: Render invisible/managed widget (action: login|register)
  CF-->>Web: One-time cf_turnstile_response token
  Web->>API: POST /api/auth/register or /api/auth/login
  API->>CF: POST /turnstile/v0/siteverify (secret + token + remoteip)
  CF-->>API: { success, action, hostname }
  Note over API: Fail-closed if action mismatch or hostname not in TURNSTILE_HOSTNAMES
  API->>API: PBKDF2-SHA256 (100,000 iters, 16B random salt + SESSION_PEPPER)
  Note over API: Dummy PBKDF2 run on missing user prevents timing enumeration
  API->>D1: Batch INSERT/SELECT user + SHA-256(32B opaque token) in sessions
  API-->>Web: Set HttpOnly Secure SameSite=Lax cookie (japseasy_sid) + profile & stats
```

Key security mechanics:
- **Password Hashing (`server/auth/password.ts`):** Uses Cloudflare Workers Web Crypto `SubtleCrypto` PBKDF2-SHA256 at **100,000 iterations** with a unique 16-byte random salt per user combined with server secret `SESSION_PEPPER`. Verification executes constant-work dummy derivation when an account does not exist and compares digests with `timingSafeEqual`.
- **Opaque Token Sessions (`server/auth/session.ts`):** Generates 32-byte cryptographically random URL-safe tokens (43 chars). Only the **SHA-256 hex digest** is persisted in D1 (`sessions.token_hash`). Sessions live for **30 days** and perform non-blocking sliding refresh + expired-row cleanup via `c.executionCtx.waitUntil(...)` when remaining TTL falls below 7 days.
- **Turnstile Fail-Closed Validation (`server/auth/turnstile.ts`):** Verifies `success === true`, exact `action` (`login` or `register`), and allowlisted `hostname` (`TURNSTILE_HOSTNAMES`, strictly `japseasy.pages.dev` in production) with a 10-second abort timeout.
- **Legacy Session Hygiene (`migrations/0003_revoke_legacy_guest_sessions.sql`):** Revokes any pre-auth guest sessions and enforces `username_lower IS NOT NULL AND password_hash IS NOT NULL` on every session lookup.

---

### 2. The 4-Step Conversation-First Learning Loop

Every lesson module (`N5-01` through `N3-05`) guides learners through four tightly coupled stages inside `LessonWorkspacePage.tsx`:

| Step | Component | Purpose & Mechanics |
| --- | --- | --- |
| **1. Tiered Listening** | `Step1Listening.tsx` | 3 progressive passes: **1 · Tanpa Teks** (ears-only comprehension) → **2 · Skrip Jepang** (Furigana, Romaji, 8-variant script colors, live karaoke reading highlight) → **3 · Arti EN & ID**. Tapping any word opens `DictionaryDrawer.tsx` (`<50 ms` offline lookup from `dictionary.json` with Kanji breakdown, stroke counts, register notes, and 1-click SRS save). |
| **2. Dual-Register Shadowing** | `Step2Shadowing.tsx` | Side-by-side **Teineigo** (polite daily `です/ます` or office keigo) vs **Futsuukei** (casual / anime speech) with transformation chips, safety warnings (`safe-everywhere`, `friends-only`, `anime-caution`, `rude-to-strangers`), loop line, and **Role Mute A / B** timed speaking countdowns (`calcShadowWindowMs` scaled dynamically for `0.3x`–`1.15x`). |
| **3. Guided AI Roleplay** | `Step3Roleplay.tsx` | 8–10 turn interactive conversation with live register/grammar feedback (`JA\|EN\|FIX\|TIP\|NEXT`), inline speed control (`0.3x`–`1.15x`), synchronized reading highlight per assistant bubble, daily quota meter (`QuotaBar.tsx`), optional BYOK modal (`ByokModal.tsx`), and seamless fallback to offline **Tier-5 Guided Branching Trees**. Learners can star up to 3 corrections for Step 4. |
| **4. Correction Cards & Micro-SRS** | `Step4Cards.tsx` | Combines starred Roleplay corrections (`sessionStorage`) with curated `starterSrsPhrases`, capped at **max 3 cards per lesson** to prevent review fatigue, upserted atomically into D1 `srs_items`. |

---

### 3. 8-Variant Japanese Script Coloring & Hybrid TTS Mora-Sync

To help learners visually parse mixed Japanese writing while listening at slow or natural speeds, JapsEasy implements a deterministic character analyzer (`src/lib/japaneseScript.ts`) paired with a hybrid speech progress engine (`src/lib/tts.ts`).

#### 8-Variant Script Color Classification (`Skema A`)
Every token in all 16 lessons is verified by automated tests (`tests/dictionary-curriculum.test.ts` and `tests/japanese-script-tts.test.ts`) to concatenate byte-for-byte into `text_ja` with zero UTF-16 offset drift.

| # | Variant | Detection Rule | Sumi Dark Token | Washi Light Token |
| --- | --- | --- | --- | --- |
| 1 | **Kanji** (漢字) | `[\p{Script=Han}々〆]` | `#F6C86E` | `#9A4D00` |
| 2 | **Furigana** (`<rt>`) | Ruby reading annotations above Kanji | `#F0B982` | `#A6520B` |
| 3 | **Hiragana dasar** | Unvoiced hiragana (`は`, `め`, `ま`, `し`, `て`, …) | `#EDF2FA` | `#1A1D24` |
| 4 | **Dakuten / Handakuten** | Voiced/semi-voiced hiragana (`が`–`ぽ`, `ゔ`) | `#99C2FF` | `#1D4ED8` |
| 5 | **Katakana** | Katakana characters (`ア`, `ン`, `デ`, `ド`, …) | `#5CE1E6` | `#0E7490` |
| 6 | **Kecil / Panjang (Komoji)** | Small yōon/sokuon/chōonpu (`ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶー`) | `#F48FB1` | `#BE185D` |
| 7 | **Partikel** (助詞) | Exact standalone particle tokens (`は`, `が`, `を`, `に`, `で`, `から`, `まで`, …) in tokenized lessons | `#6EE7A8` | `#166534` |
| 8 | **Tanda baca** | Punctuation & pauses (`。`, `、`, `！`, `？`, `「」`) | `#8A92A3` | `#666C7A` |

*(Users can toggle `Warna huruf` / `Script colors` inline in Step 1, Step 2, Step 3, or configure the global default in `/settings`.)*

#### Hybrid Web Speech API Sync & `0.3x`–`1.15x` Playback
Browser Japanese TTS voices behave inconsistently across platforms (Windows SAPI voices emit word-level `onboundary` events, whereas online Google voices often emit none). `createSpeechProgressTracker` solves both cases:
1. **Phonetic Mora Segmentation (`buildReadingSteps`):**
   - Groups base kana + following small yōon glides (e.g., `デ` + `ィ` → `ディ`, `し` + `ゃ` → `しゃ`) into a single spoken mora.
   - Keeps `っ` / `ッ` (sokuon) and `ー` (chōonpu) as dedicated 1-mora rhythmic beats.
   - Weights Kanji `<ruby>` units by the actual mora count of their furigana reading (e.g., `来(き)` = 1 mora, `願(ねが)` = 2 morae, `東京(とうきょう)` = 4 morae).
   - Treats punctuation (`。`, `、`) as silent breath pauses (`isPause: true`) with zero-width highlight ranges so bright pills never flash awkwardly on periods.
2. **Boundary Calibration + Sub-Stepping:**
   - Starts ticking on `utterance.onstart` scaled by `BASE_MORA_MS / rate` across **`0.3x`, `0.5x`, `0.75x`, `0.85x`, `0.95x`, `1.0x`, `1.15x`**.
   - Whenever `utterance.onboundary` fires (`charIndex`, `charLength`), the tracker snaps to the real voice offset, exponentially blends observed voice pace into `moraMs`, and smoothly sub-steps mora-by-mora within multi-character words (releasing its cap gracefully if the engine stops emitting boundaries).
   - Freezes cleanly on `pauseSpeaking(true)` (excluding paused elapsed time from calibration) and resets to `null` on `stop`, `onend`, or `onerror`.
3. **Zero-Layout-Shift High-Contrast Active Highlight:**
   - Active characters switch to an inverted high-contrast pill (`#FFE066` background / `#0E1117` text in Sumi Dark; `#181B22` background / `#FFF7D6` text in Washi Light) using `box-shadow` expansion (no margin/padding reflow) + a variant-colored underline, while unread (`0.38` opacity) and already-read (`0.64` opacity) characters recede softly.

---

### 4. 5-Tier AI Failover Router & Pipe Protocol

Roleplay turns (`POST /api/chat/turn`) run through `server/ai/router.ts` with a strict **20-second aggregate deadline** and per-model cooldown cache so rate limits (`429`) or provider outages never stall a lesson:

```mermaid
flowchart LR
  Req["POST /api/chat/turn"] --> CheckBYOK{"X-BYOK-Key\nheader present?"}
  CheckBYOK -- "Yes (Tier 0)" --> T0["User's Own Key\n(Cerebras / Gemini / Groq / OpenRouter)\n0 Free Quota Consumed"]
  CheckBYOK -- "No" --> Quota{"Daily Free Quota\n< 20 turns?"}
  Quota -- "Exhausted" --> T5["Tier 5: Deterministic\n0-Token Guided Fallback\n+ Local Register Check"]
  Quota -- "Available" --> T1["Tier 1: Cerebras (gpt-oss-120b)\n-> Gemini (3.8-flash / flash-lite)"]
  T1 -- "429 / 5xx / timeout" --> T2["Tier 2: Groq Free Pool\n(qwen3.8-27b -> gpt-oss-120b -> 20b)"]
  T2 -- "429 / 5xx / timeout" --> T3["Tier 3: Cloudflare Workers AI\n(@cf/meta/llama-3.1-8b-instruct-fp8-fast)"]
  T3 -- "Unavailable" --> T4["Tier 4: OpenRouter\n(openrouter/free)"]
  T4 -- "Unavailable" --> T5
```

- **Token Efficiency (`server/ai/prompt.ts` & `server/ai/parser.ts`):** Prompts instruct the model to reply in a single pipe-delimited line (`JA:...|EN:...|FIX:...|TIP:...|NEXT:...`, `<= 140` output tokens). Context sent upstream is bounded to the lesson spec, a rolling 420-character English summary (`chat_sessions.summary_en`), and at most the last 8 turn rows (`chat_turns`).
- **Atomic Quota Concurrency Guard (`server/routes/chat.ts`):** Free turns increment `daily_quota` inside a single D1 `db.batch(...)` using `ON CONFLICT DO UPDATE ... WHERE ai_turns < ? RETURNING ai_turns` paired with `WHERE changes() = 1` guards on dependent `chat_turns` and `chat_sessions` writes — preventing concurrent tabs from overspending daily quota.
- **Zero-Persistence BYOK Privacy:** User API keys stay exclusively in browser `localStorage`, travel over HTTPS headers (`X-BYOK-Provider`, `X-BYOK-Key`), are rejected if accidentally pasted inside chat text, and are never written to D1 or structured logs.

---

### 5. Micro-SRS SM-2 Scheduler & Offline-First PWA Sync

- **SM-2 Spaced Repetition (`shared/sm2.ts` & `server/routes/srs.ts`):**
  - `1 · Again`: resets `reps = 0`, increments `lapses`, reduces `ease` by `0.2` (floor `1.3`), schedules re-review in **10 minutes**.
  - `2 · Hard`: keeps `reps >= 1`, scales interval by `1.2x`, reduces `ease` by `0.15`.
  - `3 · Good`: standard progression (`1d → 6d → round(interval × ease)`, capped at `180d`).
  - `4 · Easy`: accelerated progression (`4d → 10d → round(interval × ease × 1.3)`, capped at `365d`) with `+0.15` ease bonus (ceiling `3.5`).
  - Reviews are buffered client-side (`src/lib/reviewBuffer.ts`) and flushed in batches of up to 5 cards (or on `visibilitychange` / `online` / queue completion) via `POST /api/srs/review`, deduplicating repeated ratings per card in a single D1 batch transaction.
- **Offline Progress Queue & Service Worker (`src/lib/offlineQueue.ts`, `public/sw.js`):**
  - Completed lesson steps queue locally when offline and auto-sync once connectivity returns.
  - At `vite build` time, `vite.config.ts` injects every hashed `/assets/*` chunk (including lazy `n5`, `n4`, `n3` bundles) into `dist/sw.js`, caches `/data/dictionary.json` and app icons, serves cached `/index.html` cleanly on offline navigation, and cleans up stale asset hashes on activation.

---

## Database Schema (Cloudflare D1 / SQLite)

Schema is managed sequentially across `migrations/0001_init.sql`, `0002_username_password_auth.sql`, and `0003_revoke_legacy_guest_sessions.sql` with `PRAGMA foreign_keys = ON` and Unix millisecond timestamps:

| Table | Primary Key / Unique Indexes | Responsibility |
| --- | --- | --- |
| `users` | `id` (PK), `idx_users_username_lower` (unique), `idx_users_email_optional` (unique), `idx_users_guest_token_hash` (unique) | Account identity (`username`, `username_lower`, `handle`), PBKDF2 `password_salt`/`password_hash`, `lang_ui` (`id`/`en`), `current_jlpt` (`N5`–`N1`). |
| `sessions` | `token_hash` (PK), `idx_sessions_user_id`, `idx_sessions_expires_at` | SHA-256 digests of active 30-day session tokens cascading on user delete. |
| `lesson_progress` | `(user_id, lesson_id)` (PK), `idx_lesson_progress_user_jlpt` | Monotonic flags (`listening_done`, `shadowing_done`, `roleplay_done`), `best_score` (0–100), and first `completed_at` timestamp. |
| `srs_items` | `id` (PK), `idx_srs_items_user_due`, `idx_srs_items_user_lesson_surface` (unique), `idx_srs_items_user_jlpt` | Saved phrases/corrections with SM-2 fields (`due_at`, `interval_d`, `ease`, `reps`, `lapses`). |
| `chat_sessions` | `id` (PK), `idx_chat_sessions_user_updated` | Active/past roleplay sessions storing `register`, rolling `summary_en`, `turns_used`, and `provider_used`. |
| `chat_turns` | `(session_id, turn_no)` (PK) | Ordered `user` and `assistant` turns (`text_ja`, `text_en`, `fix_note`, `tip_en`, `next_hint`). |
| `daily_quota` | `(user_id, day_utc)` (PK) | Per-UTC-day (`YYYY-MM-DD`) free-tier `ai_turns` and `stt_sec` usage counters. |

---

## REST API Reference

All endpoints are served under `/api/*` via Hono (`server/app.ts`) and return `{ ok: true, data, request_id }` or `{ ok: false, error: { code, message }, request_id }`.

| Method & Path | Auth | Description |
| --- | --- | --- |
| `GET /api/health` | Public | Probes D1 connectivity (`SELECT 1`), latency, `APP_VERSION`, and Workers AI binding status. |
| `GET /api/auth/config` | Public | Returns public `turnstile_sitekey` and `auth_required: true`. |
| `POST /api/auth/register` | Public + Turnstile | Creates a no-email username/password account, issues `japseasy_sid` cookie, and returns initial profile + stats. |
| `POST /api/auth/login` | Public + Turnstile | Verifies Turnstile + PBKDF2 password, creates a 30-day session, and returns profile + progress/SRS stats. |
| `POST /api/auth/logout` | Cookie / Bearer | Revokes active session hash(es) in D1 and clears `japseasy_sid`. |
| `POST /api/session/bootstrap` | Cookie / Bearer | Checks and restores an existing authenticated session (strict no-guest mode; returns `401` if unauthenticated). |
| `GET /api/me` | Required | Returns authenticated user profile and aggregate stats (`lessons_completed`, `srs_due_count`, `srs_total_count`). |
| `PATCH /api/me/preferences` | Required | Updates `handle`, `lang_ui`, `current_jlpt`, or optional email. |
| `GET /api/progress?jlpt=` | Required | Lists per-lesson completion state and JLPT track mastery summary (including N3 → N2 readiness). |
| `POST /api/progress` | Required | Upserts monotonic step completion flags (`listening_done`, `shadowing_done`, `roleplay_done`) and `best_score`. |
| `GET /api/quota` | Required | Reports remaining UTC daily free AI turns, reset timestamp, and active BYOK status (never accepts `X-BYOK-Key` on GET). |
| `POST /api/chat/start` | Required | Starts a roleplay session for a given `lesson_id`, `jlpt_level`, and `register`, returning the opening assistant turn. |
| `POST /api/chat/turn` | Required | Processes one learner Japanese reply through the 5-tier AI router (or Tier-0 BYOK / Tier-5 fallback) and persists turn history + rolling summary atomically. |
| `GET /api/srs/due` | Required | Fetches currently due SRS cards ordered by `due_at ASC` with counts and `next_due_at`. |
| `GET /api/srs/items` | Required | Lists saved phrasebook cards filterable by JLPT level (`limit` up to 200). |
| `POST /api/srs/items` | Required | Upserts up to 3 cards atomically in a single D1 batch (`ON CONFLICT ... RETURNING`). |
| `POST /api/srs/review` | Required | Applies batched SM-2 ratings (`1`–`4`) to owned cards and returns updated schedules + `remaining_due_count`. |
| `DELETE /api/srs/items/:id` | Required | Permanently deletes an owned SRS card from the user's deck. |

---

## Frontend Routes & Repository Layout

### Frontend Routes (`src/App.tsx`)
- **Public:** `/login` (Login & Register with Turnstile), `/credits` (Open-Data Licenses & IRODORI Official Links)
- **Protected (`RequireAuth`):** `/` (Study Hub), `/levels` (JLPT N5–N1 Journey Map), `/levels/:jlpt` (Track detail & roadmap preview), `/placement` (6-question Quick Placement Check), `/lessons/:lessonId` (4-Step Lesson Workspace), `/srs` (Review Queue & Phrasebook), `/dictionary` (Offline Dictionary Explorer), `/settings` (Study Defaults, Audio Speed/Voice, BYOK, Profile, Offline Sync & JSON Export)

### Repository Structure
```text
JapsEasy/
├── functions/api/[[route]].ts     # Cloudflare Pages Functions catch-all entry for Hono
├── server/
│   ├── app.ts                     # Hono app, security middleware, routes, error handler
│   ├── ai/                        # 5-tier failover router, provider clients, pipe parser, prompt builder
│   ├── auth/                      # PBKDF2 password hashing, opaque SHA-256 sessions, Turnstile siteverify
│   ├── data/                      # Per-lesson roleplay prompts & Tier-5 fallback scripts
│   ├── db/                        # D1 query helpers & SM-2 adapter
│   ├── routes/                    # /auth, /me, /progress, /quota, /chat, /srs handlers
│   └── schemas/                   # Zod v4 request validation schemas
├── shared/                        # Shared TypeScript API contracts & pure SM-2 algorithm
├── migrations/                    # D1 SQLite migrations (0001_init -> 0003_revoke_legacy_guest_sessions)
├── public/
│   ├── data/dictionary.json       # Curated offline JMdict/KANJIDIC2 starter dictionary
│   ├── sw.js                      # Service Worker template (assets injected at Vite build)
│   ├── _headers                   # Cloudflare Pages security headers & CSP
│   ├── _routes.json               # Mounts Pages Functions strictly on /api/*
│   └── manifest.webmanifest       # Installable PWA manifest + icons
├── src/
│   ├── components/
│   │   ├── auth/                  # Cloudflare Turnstile React widget
│   │   ├── byok/                  # Local-only BYOK key manager modal & form
│   │   ├── japanese/              # RubyToken, ScriptText, ScriptLegend, AnnotatedLine, DictionaryDrawer
│   │   ├── layout/                # AppShell, LessonShell, LanguageSwitch, OfflineBanner
│   │   ├── lesson/                # Step1Listening, Step2Shadowing, Step3Roleplay, Step4Cards, QuotaBar
│   │   ├── roadmap/               # Post-MVP N2/N1 roadmap preview cards
│   │   └── ui/                    # Reusable Washi/Sumi UI primitives
│   ├── data/lessons/              # Lazy-loaded N5 (6), N4 (5), N3 (5) dual-register lesson modules
│   ├── i18n/                      # Complete Indonesian (id) & English (en) message catalogs
│   ├── lib/                       # api, byok, dictionary, japaneseScript, offlineQueue, reviewBuffer, sm2, storage, tts
│   ├── pages/                     # Route-level React pages
│   ├── state/                     # SessionContext & ThemeContext (Light Washi / Dark Sumi)
│   └── styles/                    # Tailwind v4 theme + 8-variant script & reading highlight tokens
├── tests/                         # Vitest automated verification suite (6 files, 36 tests)
├── docs/                          # Architectural blueprints & contracts
├── .github/release.yml            # GitHub automated release note categorization
├── LICENSE                        # Apache License 2.0
└── wrangler.jsonc                 # Cloudflare Pages + D1 + Workers AI bindings & runtime vars
```

---

## Tech Stack

- **Frontend:** React 19, TypeScript 5.9, Vite 8, React Router 7, Tailwind CSS v4, Lucide Icons, Web Speech API (`speechSynthesis`)
- **Backend & Edge Runtime:** Cloudflare Pages Functions, Hono 4, Zod 4, Web Crypto API (`SubtleCrypto` PBKDF2-SHA256 & SHA-256)
- **Storage & AI:** Cloudflare D1 (SQLite 3), Cloudflare Workers AI (`@cf/meta/llama-3.1-8b-instruct-fp8-fast`), Cloudflare Turnstile, plus free-tier upstream adapters (Cerebras, Gemini, Groq, OpenRouter)
- **Tooling & QA:** Vitest 5, ESLint 10 (`typescript-eslint` + `eslint-plugin-react-hooks`), Wrangler 4

---

## Local Development & Verification

### 1. Prerequisites
- Node.js `>= 20` and npm
- Optional: Cloudflare account & `wrangler` CLI login (only needed for remote D1 / Pages deploy)

### 2. Setup Environment & Local D1
```bash
# Install dependencies
npm install

# Create local secrets file (never commit .dev.vars)
cp .dev.vars.example .dev.vars
# For local auth testing without a live Turnstile domain, use Cloudflare's test keys in .dev.vars:
#   TURNSTILE_SECRET=1x0000000000000000000000000000000AA
#   TURNSTILE_HOSTNAMES=example.com,localhost,127.0.0.1

# Apply all D1 migrations locally
npm run db:migrate:local
```

### 3. Run Locally
```bash
# Full-stack local preview (Static SPA + Pages Functions /api/* + local D1)
npm run build
npm run pages:dev

# Or Vite HMR dev server (proxies /api -> http://127.0.0.1:8788)
npm run dev
```

### 4. Quality Gates & Automated Tests
```bash
npm run typecheck   # TypeScript strict check (tsc --noEmit)
npm run lint        # ESLint + React Hooks immutability rules
npm test            # Vitest suite (6 files, 36 tests)
npm run build       # Production Vite bundle + SW asset precache injection
```

Test coverage (`tests/`):
- `tests/auth-turnstile.test.ts` — PBKDF2 hashing/timing safety, Turnstile Siteverify action/hostname rejection, auth gate & legacy session revocation
- `tests/api-schemas-security.test.ts` — Zod payload bounds, BYOK key leak prevention, CSRF origin checks
- `tests/dictionary-curriculum.test.ts` — All 16 lessons alignment (`tokens` / `ruby_segments` ↔ `text_ja`), 61 dictionary IDs, placement & roadmap tracks
- `tests/japanese-script-tts.test.ts` — 8-variant script classifier, zero-gap UTF-16 offsets across all 16 lessons, mora grouping (`ディ`, `願(ねが)`), hybrid TTS tracker (`0.3x`–`1.0x`, `onboundary`, pause/resume), and Shadowing window scaling
- `tests/pipe-parser.test.ts` — Single-line `JA|EN|FIX|TIP|NEXT` parser resilience & fallback handling
- `tests/sm2.test.ts` — SM-2 scheduling intervals, ease bounds, and lapse recovery

---

## Production Deployment (Cloudflare Pages + D1)

```bash
# Authenticate Wrangler with your Cloudflare account
npx wrangler login

# Provision remote D1 database (first time only; update database_id in wrangler.jsonc)
npx wrangler d1 create japseasy-db

# Apply remote D1 migrations
npm run db:migrate:remote

# Configure required production secrets in Cloudflare Pages Dashboard or via Wrangler:
#   SESSION_PEPPER, TURNSTILE_SECRET
# Optional shared free-tier AI keys (if omitted, Workers AI + Tier-5 Guided Fallback still run):
#   CEREBRAS_API_KEY, GEMINI_API_KEY, GROQ_API_KEY, OPENROUTER_API_KEY

# Build & deploy production bundle + Functions to Cloudflare Pages
npm run build
npm run pages:deploy
```

### Detailed Design Blueprints
- [`docs/00-MASTER-CONTRACT.md`](./docs/00-MASTER-CONTRACT.md) — Master contract & 8-feature delivery plan
- [`docs/01-architecture-userflow-n5-n1.md`](./docs/01-architecture-userflow-n5-n1.md) — UI system & JLPT N5–N1 user flow
- [`docs/02-curriculum-dialogs-n5-n3-roadmap-n2-n1.md`](./docs/02-curriculum-dialogs-n5-n3-roadmap-n2-n1.md) — Original dual-register curriculum & legal compliance
- [`docs/03-cloudflare-pages-d1-api-contract.md`](./docs/03-cloudflare-pages-d1-api-contract.md) — Cloudflare Pages, D1 schema & REST API contract

---

## Versioning & GitHub Releases

JapsEasy follows [Semantic Versioning (SemVer)](https://semver.org/) (`vMAJOR.MINOR.PATCH`), synchronized across `package.json`, `wrangler.jsonc` (`APP_VERSION`), and [GitHub Releases](https://github.com/Siddiq-Ahrais/JapsEasy/releases).

Release notes are automatically grouped via [`.github/release.yml`](./.github/release.yml) into **Features & Curriculum**, **Audio, Script & UI Polish**, **Security & Authentication**, **Bug Fixes**, and **Documentation & Maintenance**.

---

## License & Open-Data Attributions

### Application Source Code & Original Curriculum
Copyright © 2026 **Ahmad Raisul Siddiq**.

JapsEasy's application source code, backend API, UI components, and 100% original authored JLPT N5–N3 conversation dialogs, dual-register comparisons, anime-bridge cultural notes, roleplay fallback trees, and Indonesian glosses are licensed under the **[Apache License, Version 2.0](./LICENSE)**.

### Third-Party Open Lexical Data & Official References
Bundled and referenced third-party open lexical datasets retain their original licenses and are **not** relicensed under Apache-2.0. Full disclosures and links are permanently accessible in-app at **`/credits`** (`src/data/credits.ts`):
- **JMdict / EDICT & KANJIDIC2 / RADKFILE** — Electronic Dictionary Research and Development Group (EDRDG), licensed under **CC BY-SA 4.0**.
- **Tatoeba** — Community example sentences (**CC BY 2.0 FR**) and audio (**CC0 1.0**).
- **Planned Open Datasets (P1/P2):** KanjiVG (**CC BY-SA 3.0**), Kanji alive (**CC BY 4.0**), Kanjium (**CC BY-SA 4.0**).
- **IRODORI (The Japan Foundation):** JapsEasy is an independent project not affiliated with or endorsed by The Japan Foundation, never re-hosts IRODORI files, and only links directly to official Japan Foundation portals.
