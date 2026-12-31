# JapsEasy — Cloudflare Pages, D1 Database & REST API Architecture Blueprint

> **Product:** JapsEasy (rebranded from working title KotobaKai) — Conversation-First Japanese Learning PWA (JLPT N5–N1, MVP Target Deployment #1 through N3)
> **Target Runtime:** Cloudflare Pages (`*.pages.dev`) + Pages Functions (Hono) + Cloudflare D1 (SQLite) + Optional Workers AI (`$0/month` Free Tier)
> **Baseline Date:** `2026-12-31` | **Stack:** Vite + React + TypeScript + Hono (`hono/cloudflare-pages`) + Zod `>=4.5.0` + Wrangler `>=4.x`

---

## 1. Cloudflare Pages + Pages Functions + D1 Deployment Architecture ($0 Free Tier)

### 1.1 High-Level Request & Isolation Topology

```text
Browser / PWA Client (Vite + React + Tailwind + Service Worker)
  │
  ├── Static Assets & SPA Routes (/ , /jlpt/* , /lessons/* , /srs , /dictionary , /settings , /credits , /assets/* , /data/*)
  │     └── Served directly by Cloudflare Pages Edge (dist/)
  │         • 0 Pages Functions invocations (unlimited free static requests & bandwidth)
  │         • Automatic SPA fallback to dist/index.html (NO root dist/404.html!)
  │         • Dictionary Tap-to-Lookup & pre-segmented Furigana run 100% locally (<50 ms, 0 API calls)
  │
  └── Dynamic API Routes (/api/* ONLY, enforced by public/_routes.json)
        └── functions/api/[[route]].ts ──► Hono App (server/app.ts via hono/cloudflare-pages)
              ├── Security Middleware: Origin/CSRF check, 16 KiB body cap, structured JSON error handler
              ├── Auth Middleware: HttpOnly cookie / Bearer token ──► Web Crypto SHA-256 ──► D1 sessions
              ├── Cloudflare D1 Binding (DB -> japseasy-db): indexed queries & atomic DB.batch() writes
              └── 5-Tier AI Failover Router (for /api/chat/turn)
                    ├── Tier 0: Request-level BYOK header (X-BYOK-Provider + X-BYOK-Key; NEVER stored/logged)
                    ├── Tier 1: Cerebras Free (gpt-oss-120b) ──► Gemini Flash (3.8 Flash / Flash-Lite)
                    ├── Tier 2: Groq (qwen/qwen3.8-27b ──► gpt-oss-120b ──► gpt-oss-20b)
                    ├── Tier 3: Cloudflare Workers AI binding (env.AI -> @cf/meta/llama-3.1-8b-instruct-fp8-fast)
                    ├── Tier 4: OpenRouter :free (openrouter/free)
                    └── Tier 5: Deterministic Local Guided Dialogue Fallback (0 tokens, 0 keys required)
```

### 1.2 Exact `wrangler.jsonc` for Cloudflare Pages (`*.pages.dev`)

> **Important Wrangler Pages Configuration Rules:**
> 1. The presence of `"pages_build_output_dir": "./dist"` tells Wrangler this is a **Cloudflare Pages** project. Do **NOT** add Worker-only fields such as `"main"` or `"assets"` (they conflict with Pages schema validation; `ASSETS` is reserved by Pages).
> 2. Never put API keys or secrets in `"vars"` — provision them with `npx wrangler pages secret put` (remote) and `.dev.vars` (local, gitignored).
> 3. Run `npx wrangler types` after any binding change to generate `worker-configuration.d.ts` instead of hand-maintaining a drifting `Env` interface.
> 4. Keep `"compatibility_date": "2026-12-31"` and `"compatibility_flags": ["nodejs_compat"]`.

```jsonc
// wrangler.jsonc (root of JapsEasy repository)
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "japseasy",
  "pages_build_output_dir": "./dist",
  "compatibility_date": "2026-12-31",
  "compatibility_flags": ["nodejs_compat"],

  // Non-secret runtime configuration (safe to commit)
  "vars": {
    "APP_ENV": "production",
    "APP_VERSION": "1.0.0",
    "DAILY_FREE_AI_TURNS": "20",
    "DAILY_FREE_STT_SEC": "180",
    "MAX_TURNS_PER_SESSION": "10",
    "MAX_SRS_SAVE_PER_CALL": "3",
    "ENABLE_WORKERS_AI": "true",
    "WORKERS_AI_MODEL": "@cf/meta/llama-3.1-8b-instruct-fp8-fast",
    "CEREBRAS_MODEL": "gpt-oss-120b",
    "GEMINI_MODEL_PRIMARY": "gemini-3.8-flash",
    "GEMINI_MODEL_LITE": "gemini-3.8-flash-lite",
    "GROQ_MODELS_CSV": "qwen/qwen3.8-27b,openai/gpt-oss-120b,openai/gpt-oss-20b",
    "OPENROUTER_MODEL": "openrouter/free"
  },

  // Cloudflare D1 Serverless SQLite Database
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "japseasy-db",
      "database_id": "REPLACE_WITH_D1_DATABASE_ID_FROM_WRANGLER_D1_CREATE",
      "migrations_dir": "migrations"
    }
  ],

  // Optional Workers AI binding (Tier 3 edge fallback; code safely skips Tier 3 if unbound)
  "ai": {
    "binding": "AI"
  }
}
```

> **Note on Observability & Future Workers Static Assets Migration:**
> - **Cloudflare Pages** streams live structured logs via `npx wrangler pages deployment tail --project-name=japseasy` and Pages Functions dashboard logs (top-level Workers-only `observability` blocks can emit schema warnings in Pages `wrangler.jsonc`, so keep structured JSON `console.log(JSON.stringify({...}))` and `console.error(JSON.stringify({...}))` mandatory in every middleware/handler).
> - If JapsEasy later migrates from Cloudflare Pages to **Workers Static Assets** (recommended by Cloudflare if Cron Triggers or Durable Objects are needed post-MVP), replace `pages_build_output_dir` with `"main": "server/worker.ts"`, `"assets": { "directory": "./dist", "not_found_handling": "single-page-application" }`, and enable `"observability": { "enabled": true, "logs": { "enabled": true, "head_sampling_rate": 1 }, "traces": { "enabled": true, "head_sampling_rate": 0.01 } }`. Because all route logic lives in `server/app.ts`, migrating requires only a 5-line entrypoint swap.

### 1.3 Static Asset Routing & Security Headers (`public/_routes.json` & `public/_headers`)

Vite copies everything inside `public/` into `dist/`. Place these two files in `public/`:

**`public/_routes.json`** — guarantees static assets and client-side SPA routes NEVER invoke Pages Functions:
```json
{
  "version": 1,
  "include": ["/api/*"],
  "exclude": []
}
```

> **SPA Fallback Guardrail:** Do **NOT** create `public/404.html` or `dist/404.html`. On Cloudflare Pages, omitting a root `404.html` automatically serves `dist/index.html` with HTTP `200` for unmatched non-`/api/*` routes (e.g., `/lessons/n5-01`, `/srs`, `/credits`), enabling seamless React Router deep links at zero Function cost.

**`public/_headers`** — security & immutable asset caching headers:
```text
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), geolocation=(), microphone=(self)
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; media-src 'self' blob:; worker-src 'self'; manifest-src 'self'; base-uri 'self'; frame-ancestors 'none'

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/data/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800
```

> Notice `connect-src 'self'`: even when BYOK is enabled, the browser calls same-origin `/api/chat/turn` over HTTPS (avoiding third-party browser CORS issues and enforcing consistent pipe formatting + session logging).

### 1.4 Clean Backend Directory Layout & Pages Functions Entrypoint

Keep shared backend logic in `server/` (outside `functions/`) so Cloudflare Pages file-based routing **never** accidentally exposes helper modules as public HTTP endpoints. Only one tiny catch-all file exists inside `functions/`:

```text
japseasy/
├── functions/
│   └── api/
│       └── [[route]].ts          # Thin Pages Functions mount: export const onRequest = handle(app)
├── server/
│   ├── app.ts                    # Hono app factory, middleware, error handler, route mounting
│   ├── types.ts                  # AppBindings (extends generated Env + secrets) & AppVariables
│   ├── db/
│   │   ├── client.ts             # Parameterized D1 helpers & batch utilities
│   │   └── sm2.ts                # Deterministic SM-2 micro-SRS algorithm (pure TS, <0.05 ms)
│   ├── auth/
│   │   └── session.ts            # Web Crypto token generation, SHA-256 hashing, timingSafeEqual, cookies
│   ├── ai/
│   │   ├── router.ts             # 5-Tier AI Failover Router + Tier-0 BYOK + Tier-5 fallback
│   │   ├── providers.ts          # Cerebras, Gemini, Groq, Workers AI, OpenRouter adapters
│   │   ├── prompt.ts             # Compressed EN prompt builder + zero-LLM running summary updater
│   │   └── parser.ts             # Resilient 3-stage JA|EN|FIX|TIP|NEXT pipe parser
│   ├── data/
│   │   └── lesson-prompts.ts     # Compact (~8 KB) server-side registry of N5–N3 starter prompts & Tier-5 scripts
│   ├── schemas/
│   │   └── api.ts                # Shared Zod (>=4.5.0) request/response schemas & inferred TS types
│   └── routes/
│       ├── health.ts             # GET /api/health
│       ├── session.ts            # POST /api/session/bootstrap
│       ├── me.ts                 # GET /api/me, PATCH /api/me/preferences
│       ├── progress.ts           # GET /api/progress, POST /api/progress
│       ├── srs.ts                # GET /api/srs/due, POST /api/srs/items, POST /api/srs/review
│       ├── quota.ts              # GET /api/quota
│       └── chat.ts               # POST /api/chat/start, POST /api/chat/turn
├── migrations/
│   └── 0001_init.sql             # Indexed D1 SQLite schema (7 tables)
├── public/
│   ├── _routes.json
│   └── _headers
├── worker-configuration.d.ts     # Generated via `npx wrangler types` (never hand-edited)
└── wrangler.jsonc
```

**`functions/api/[[route]].ts`**:
```ts
import { handle } from "hono/cloudflare-pages";
import { app } from "../../server/app";

// Pages Functions catch-all mounted exclusively on /api/*
export const onRequest = handle(app);
```

**`server/types.ts`**:
```ts
/// <reference path="../worker-configuration.d.ts" />

// Secret bindings set via `wrangler pages secret put` (remote) or `.dev.vars` (local).
// All AI provider keys are optional: with zero keys configured, Tier-5 Guided Fallback runs cleanly.
export interface SecretBindings {
  SESSION_PEPPER?: string;
  CEREBRAS_API_KEY?: string;
  GEMINI_API_KEY?: string;
  GROQ_API_KEY?: string;
  OPENROUTER_API_KEY?: string;
}

// Extends Wrangler-generated `Env` (DB, AI?, vars) without duplicating binding declarations.
export type AppBindings = Env & SecretBindings;

export interface AuthUser {
  id: string;
  handle: string;
  email_optional: string | null;
  lang_ui: "id" | "en";
  current_jlpt: "N5" | "N4" | "N3" | "N2" | "N1";
  created_at: number;
  updated_at: number;
}

export interface AppVariables {
  requestId: string;
  user?: AuthUser;
  sessionTokenHash?: string;
}

export type AppEnv = {
  Bindings: AppBindings;
  Variables: AppVariables;
};
```

**`server/app.ts` (Skeleton & Runtime Guardrails)**:
```ts
import { Hono } from "hono";
import type { AppEnv } from "./types";
import { healthRoutes } from "./routes/health";
import { sessionRoutes } from "./routes/session";
import { meRoutes } from "./routes/me";
import { progressRoutes } from "./routes/progress";
import { srsRoutes } from "./routes/srs";
import { quotaRoutes } from "./routes/quota";
import { chatRoutes } from "./routes/chat";

export const app = new Hono<AppEnv>().basePath("/api");

// 1. Request ID + strict 16 KiB body size cap + same-origin CSRF guard for mutations
app.use("*", async (c, next) => {
  const requestId = crypto.randomUUID();
  c.set("requestId", requestId);
  c.header("X-Request-Id", requestId);
  c.header("Cache-Control", "no-store");

  if (c.req.method === "POST" || c.req.method === "PATCH" || c.req.method === "DELETE") {
    const contentLength = Number(c.req.header("content-length") ?? "0");
    if (contentLength > 16_384) {
      return c.json(
        { ok: false, error: { code: "PAYLOAD_TOO_LARGE", message: "Request body exceeds 16 KiB limit." }, request_id: requestId },
        413,
      );
    }
    // Defense-in-depth CSRF check when Origin header is present
    const origin = c.req.header("origin");
    if (origin) {
      const reqOrigin = new URL(c.req.url).origin;
      if (origin !== reqOrigin) {
        return c.json(
          { ok: false, error: { code: "FORBIDDEN_ORIGIN", message: "Cross-origin mutation rejected." }, request_id: requestId },
          403,
        );
      }
    }
  }

  await next();
});

// 2. Mount modular route groups
app.route("/health", healthRoutes);
app.route("/session", sessionRoutes);
app.route("/me", meRoutes);
app.route("/progress", progressRoutes);
app.route("/srs", srsRoutes);
app.route("/quota", quotaRoutes);
app.route("/chat", chatRoutes);

// 3. Explicit 404 & Error Handler (NEVER use passThroughOnException)
app.notFound((c) =>
  c.json(
    { ok: false, error: { code: "NOT_FOUND", message: "API route not found." }, request_id: c.get("requestId") },
    404,
  ),
);

app.onError((err, c) => {
  const requestId = c.get("requestId") ?? crypto.randomUUID();
  // Structured JSON log; NEVER log Authorization, Cookie, or X-BYOK-Key headers
  console.error(
    JSON.stringify({
      level: "error",
      event: "unhandled_api_error",
      request_id: requestId,
      method: c.req.method,
      path: new URL(c.req.url).pathname,
      error_name: err instanceof Error ? err.name : "UnknownError",
      error_message: err instanceof Error ? err.message.slice(0, 300) : String(err).slice(0, 300),
    }),
  );
  return c.json(
    { ok: false, error: { code: "INTERNAL_ERROR", message: "Unexpected server error." }, request_id: requestId },
    500,
  );
});
```

### 1.5 Asset-First Routing Security Rules

Cloudflare Pages evaluates static files inside `dist/` **before** any Function or auth middleware runs. Enforce these strict boundaries:
1. **Zero Secrets in `public/` or `dist/`:** Never place `.env`, `.dev.vars`, private prompt datasets, API keys, service tokens, or user exports anywhere Vite can bundle or copy into `dist/`.
2. **No `VITE_*` API Keys:** Never prefix backend provider keys with `VITE_` (Vite statically inlines `VITE_*` values into client JS). Only public UI flags (e.g., `VITE_APP_NAME=JapsEasy`) may use `VITE_`.
3. **BYOK Hygiene:** User BYOK keys live strictly in the user's browser (`localStorage`), travel only in HTTPS request headers (`X-BYOK-Provider`, `X-BYOK-Key`) to `/api/chat/turn`, and are **never** stored in D1, echoed in responses, or emitted to logs.
4. **No Floating Promises or `ctx` Destructuring:** Any background housekeeping (such as opportunistic deletion of expired sessions or rolling cookie expiry extension) must be invoked directly via `c.executionCtx.waitUntil(promise)` — never destructure `const { waitUntil } = c.executionCtx` (throws `Illegal invocation`).
5. **No Request-Scoped Module Globals:** Never store user IDs, tokens, request objects, or response streams in module-level `let`/`var` variables.

### 1.6 CPU Time Budget (P95 < 7 ms vs 10 ms Workers Free Limit)

Cloudflare Workers / Pages Functions Free enforces a hard **10 ms CPU time cap per invocation** (breaching it terminates the request with **Error 1102**). Network I/O wait time (D1 roundtrips and upstream LLM `fetch` latency) does **not** count toward CPU time.

| Processing Step (Per `/api/chat/turn` Request) | Typical CPU | P95 Budget | Engineering Constraint |
|---|---:|---:|---|
| Hono route dispatch + CSRF / size checks | 0.15 ms | 0.30 ms | Flat `/api/*` trie, zero wildcard SSR |
| Cookie parse + Web Crypto `SHA-256` token hash | 0.12 ms | 0.25 ms | Native `crypto.subtle.digest`, **zero JWT/jose/bcrypt/PBKDF2** |
| Request JSON parse + **Zod >= 4.5.0** validation | 0.45 ms | 1.10 ms | Zod 4.5+ avoids legacy schema heap bloat; 16 KiB body cap |
| D1 row bind + response decode (`DB.batch()`) | 0.35 ms | 0.90 ms | Indexed queries only; max 8 rows fetched for 4-turn window |
| Prompt assembly + deterministic EN summary update | 0.25 ms | 0.60 ms | Pre-indexed `lesson-prompts.ts` (~8 KB); zero Kuromoji/morphing |
| Upstream LLM JSON parse + 3-stage pipe parser | 0.35 ms | 0.95 ms | Output capped `<= 160` tokens; linear string parsing (no ReDoS) |
| Response JSON serialization + structured log | 0.20 ms | 0.45 ms | Compact JSON envelope |
| **Total Worker CPU Time** | **~1.87 ms** | **~4.55 ms** | **Safe margin > 5 ms below 10 ms Error 1102 ceiling (P95 < 7 ms)** |

**Strict Forbidden Patterns inside Pages Functions:**
- **ZERO** runtime Japanese morphological tokenizers (`kuromoji`, `mecab`, `budoux`, `tiny-segmenter`) — all lesson Furigana & Tap-to-Lookup segments are pre-computed at build time in static JSON (`dist/data/`).
- **ZERO** large dictionary JSON imports inside `server/` — `dictionary.json` is fetched statically by the browser from `dist/data/dictionary.json`.
- **ZERO** heavy JWT/crypto libraries (`jsonwebtoken`, `jose`, `bcryptjs`) or high-iteration `PBKDF2` (`> 10,000` iterations easily breaches 10 ms CPU).
- **ZERO** unbounded `await response.text()` / `await response.arrayBuffer()` without timeouts and size caps.
- **MANDATORY** `zod >= 4.5.0` (per Cloudflare Workers best practices to minimize isolate heap retention under the 128 MB memory limit).

### 1.7 Free-Tier Resource & DAU Capacity Envelope

| Layer | Cloudflare Free Quota | JapsEasy Design Target / DAU | Sustainable DAU | Guardrail |
|---|---|---|---|---|
| Pages Static Assets | Unlimited req & bandwidth (max 25 MiB/file, 20K files) | UI + static lessons + dictionary | Unlimited | `public/_routes.json` restricts Functions to `/api/*` |
| Pages Functions | 100,000 req/day, 10 ms CPU/req | ~30 API calls/DAU (20 chat + 10 sync/SRS) | **~3,300 DAU** | P95 CPU < 7 ms; zero static-asset Function hits |
| D1 Rows Read | 5,000,000 rows/day | ~140 rows/DAU (all indexed) | **~35,700 DAU** | Covering indexes on every hot `WHERE` / `ORDER BY` |
| D1 Rows Written | 100,000 rows/day | ~48–65 rows/DAU (batched) | **~1,500–2,000 DAU** | `DB.batch()` + max 3 SRS saves/call + 10 turns/session |
| Shared Free AI Pool | Cerebras + Gemini + Groq (3 models) + Workers AI (8K chat Neurons) + OpenRouter | 20 free turns/user/day | **~90–210 DAU** | BYOK + Tier-5 0-token Guided Fallback removes hard wall |

---

## 2. Complete Indexed D1 SQLite Schema & Migrations (`migrations/0001_init.sql`)

### 2.1 Schema Design Decisions (JLPT N5–N1 Ready, Minimal Rows Read/Written)

- **7 Lean Tables** cleanly extending the PRD's 6 tables by adding `sessions` (lightweight Web Crypto hashed opaque tokens for instant zero-friction guest onboarding + optional recovery-key upgrade across devices) and adding `jlpt_level` (`N5`–`N1`), granular 4-step flags (`listening_done`, `shadowing_done`, `roleplay_done`), and structured pipe fields (`text_en`, `fix_note`, `next_hint`) without extra join tables.
- **All Timestamps** stored as `INTEGER` Unix epoch milliseconds (`Date.now()`) for fast numeric range indexes (`due_at <= ?`, `expires_at < ?`) with zero string date parsing overhead.
- **JLPT Scope Separation:** Database `CHECK` constraints accept `'N5', 'N4', 'N3', 'N2', 'N1'` from day one so zero destructive schema migrations are needed when N2 and N1 unlock post-MVP.
- **Zero Workers KV Dependency for User Data:** All mutable user state lives in D1 (100K writes/day vs KV's tight 1K writes/day limit).

### 2.2 Exact SQL Migration (`migrations/0001_init.sql`)

```sql
-- ============================================================================
-- JapsEasy D1 Schema Migration 0001: Initial Tables & Covering Indexes
-- Dialect: Cloudflare D1 (SQLite 3)
-- Timestamps: Unix epoch milliseconds (INTEGER)
-- ============================================================================

PRAGMA foreign_keys = ON;

-- 1. Users (instant zero-friction guest profile + optional handle/email/recovery upgrade)
CREATE TABLE IF NOT EXISTS users (
  id                TEXT    PRIMARY KEY,
  handle            TEXT    NOT NULL,
  email_optional    TEXT,
  guest_token_hash  TEXT,
  lang_ui           TEXT    NOT NULL DEFAULT 'id' CHECK (lang_ui IN ('id', 'en')),
  current_jlpt      TEXT    NOT NULL DEFAULT 'N5' CHECK (current_jlpt IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  created_at        INTEGER NOT NULL,
  updated_at        INTEGER NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_optional
  ON users (email_optional)
  WHERE email_optional IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_guest_token_hash
  ON users (guest_token_hash)
  WHERE guest_token_hash IS NOT NULL;

-- 2. Sessions (Web Crypto 32-byte random token -> SHA-256 hex stored as PRIMARY KEY)
CREATE TABLE IF NOT EXISTS sessions (
  token_hash        TEXT    PRIMARY KEY,
  user_id           TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at        INTEGER NOT NULL,
  created_at        INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id
  ON sessions (user_id);

CREATE INDEX IF NOT EXISTS idx_sessions_expires_at
  ON sessions (expires_at);

-- 3. Lesson Progress (tracks the 4-Step Conversation-First Loop per lesson across N5-N1)
CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id           TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id         TEXT    NOT NULL,
  jlpt_level        TEXT    NOT NULL CHECK (jlpt_level IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  listening_done    INTEGER NOT NULL DEFAULT 0 CHECK (listening_done IN (0, 1)),
  shadowing_done    INTEGER NOT NULL DEFAULT 0 CHECK (shadowing_done IN (0, 1)),
  roleplay_done     INTEGER NOT NULL DEFAULT 0 CHECK (roleplay_done IN (0, 1)),
  best_score        INTEGER NOT NULL DEFAULT 0 CHECK (best_score BETWEEN 0 AND 100),
  completed_at      INTEGER,
  updated_at        INTEGER NOT NULL,
  PRIMARY KEY (user_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_jlpt
  ON lesson_progress (user_id, jlpt_level);

-- 4. Micro-SRS Items (max 3 correction/phrase cards saved per session, SM-2 scheduled)
CREATE TABLE IF NOT EXISTS srs_items (
  id                TEXT    PRIMARY KEY,
  user_id           TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id         TEXT    NOT NULL,
  jlpt_level        TEXT    NOT NULL CHECK (jlpt_level IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  surface_ja        TEXT    NOT NULL,
  reading           TEXT    NOT NULL DEFAULT '',
  romaji            TEXT    NOT NULL DEFAULT '',
  gloss_en          TEXT    NOT NULL,
  gloss_id          TEXT    NOT NULL,
  register_note     TEXT    NOT NULL DEFAULT '',
  due_at            INTEGER NOT NULL,
  interval_d        INTEGER NOT NULL DEFAULT 1 CHECK (interval_d >= 0),
  ease              REAL    NOT NULL DEFAULT 2.5 CHECK (ease >= 1.3 AND ease <= 3.5),
  reps              INTEGER NOT NULL DEFAULT 0 CHECK (reps >= 0),
  lapses            INTEGER NOT NULL DEFAULT 0 CHECK (lapses >= 0),
  created_at        INTEGER NOT NULL,
  updated_at        INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_srs_items_user_due
  ON srs_items (user_id, due_at);

CREATE UNIQUE INDEX IF NOT EXISTS idx_srs_items_user_lesson_surface
  ON srs_items (user_id, lesson_id, surface_ja);

CREATE INDEX IF NOT EXISTS idx_srs_items_user_jlpt
  ON srs_items (user_id, jlpt_level);

-- 5. Roleplay Chat Sessions (rolling EN summary + turn counter + last provider used)
CREATE TABLE IF NOT EXISTS chat_sessions (
  id                TEXT    PRIMARY KEY,
  user_id           TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id         TEXT    NOT NULL,
  jlpt_level        TEXT    NOT NULL CHECK (jlpt_level IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  register          TEXT    NOT NULL CHECK (register IN ('teineigo', 'futsuukei')),
  summary_en        TEXT    NOT NULL DEFAULT '',
  turns_used        INTEGER NOT NULL DEFAULT 0 CHECK (turns_used >= 0),
  provider_used     TEXT    NOT NULL DEFAULT 'tier5-fallback',
  created_at        INTEGER NOT NULL,
  updated_at        INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_chat_sessions_user_updated
  ON chat_sessions (user_id, updated_at DESC);

-- 6. Roleplay Chat Turns (composite PK natively indexes recent 4-turn rolling window)
CREATE TABLE IF NOT EXISTS chat_turns (
  session_id        TEXT    NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
  turn_no           INTEGER NOT NULL CHECK (turn_no >= 1),
  role              TEXT    NOT NULL CHECK (role IN ('user', 'assistant')),
  text_ja           TEXT    NOT NULL,
  text_en           TEXT    NOT NULL DEFAULT '',
  fix_note          TEXT    NOT NULL DEFAULT '',
  tip_en            TEXT    NOT NULL DEFAULT '',
  next_hint         TEXT    NOT NULL DEFAULT '',
  created_at        INTEGER NOT NULL,
  PRIMARY KEY (session_id, turn_no)
);

-- 7. Daily Quota (UTC calendar day YYYY-MM-DD; only incremented on shared free-tier AI/STT)
CREATE TABLE IF NOT EXISTS daily_quota (
  user_id           TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day_utc           TEXT    NOT NULL,
  ai_turns          INTEGER NOT NULL DEFAULT 0 CHECK (ai_turns >= 0),
  stt_sec           INTEGER NOT NULL DEFAULT 0 CHECK (stt_sec >= 0),
  PRIMARY KEY (user_id, day_utc)
);
```

### 2.3 D1 `DB.batch()` Patterns (Atomic Writes & Write-Quota Efficiency)

Cloudflare D1 executes `env.DB.batch([...])` inside a single SQLite transaction over one RPC hop, minimizing both network latency and partial-write bugs.

#### Pattern A — Batch SRS Review Submission (`POST /api/srs/review`)
1. Client queues up to 25 card ratings (`1=Again, 2=Hard, 3=Good, 4=Easy`) and submits them in **one** request (instead of 25 separate requests).
2. Server fetches only the matching `srs_items` owned by `user.id` in a single `SELECT ... WHERE user_id = ? AND id IN (?, ...)`, computes deterministic SM-2 scheduling server-side, and commits all updates in **one `DB.batch()`**:

```ts
// server/db/sm2.ts — pure, deterministic SM-2 (< 0.05 ms CPU per batch)
export interface Sm2State {
  interval_d: number;
  ease: number;
  reps: number;
  lapses: number;
}

export interface Sm2Next extends Sm2State {
  due_at: number;
}

const DAY_MS = 86_400_000;
const TEN_MIN_MS = 600_000;

export function computeSm2(current: Sm2State, rating: 1 | 2 | 3 | 4, nowMs: number): Sm2Next {
  let { interval_d, ease, reps, lapses } = current;

  if (rating === 1) {
    // Again: reset streak, record lapse, re-show in 10 minutes
    reps = 0;
    lapses += 1;
    interval_d = 0;
    ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
    return { interval_d, ease, reps, lapses, due_at: nowMs + TEN_MIN_MS };
  }

  if (rating === 2) {
    // Hard: gentle step forward, slight ease penalty
    reps = Math.max(1, reps);
    interval_d = interval_d <= 1 ? 1 : Math.max(2, Math.round(interval_d * 1.2));
    ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
  } else if (rating === 3) {
    // Good: standard SM-2 progression (1d -> 6d -> interval * ease)
    reps += 1;
    if (reps === 1) interval_d = 1;
    else if (reps === 2) interval_d = 6;
    else interval_d = Math.min(180, Math.max(1, Math.round(interval_d * ease)));
  } else {
    // Easy (rating === 4): accelerated interval + ease bonus
    reps += 1;
    if (reps === 1) interval_d = 4;
    else if (reps === 2) interval_d = 10;
    else interval_d = Math.min(365, Math.max(2, Math.round(interval_d * ease * 1.3)));
    ease = Math.min(3.5, Number((ease + 0.15).toFixed(2)));
  }

  return { interval_d, ease, reps, lapses, due_at: nowMs + interval_d * DAY_MS };
}
```

```ts
// Batched D1 commit inside POST /api/srs/review
const statements: D1PreparedStatement[] = computedUpdates.map((u) =>
  c.env.DB.prepare(
    `UPDATE srs_items
        SET due_at = ?, interval_d = ?, ease = ?, reps = ?, lapses = ?, updated_at = ?
      WHERE id = ? AND user_id = ?`,
  ).bind(u.due_at, u.interval_d, u.ease, u.reps, u.lapses, nowMs, u.id, user.id),
);

await c.env.DB.batch(statements);
```

#### Pattern B — Atomic Chat Turn + Rolling Summary + Conditional Quota Increment (`POST /api/chat/turn`)
Saves `user` turn + `assistant` turn + updated `chat_sessions` + conditional `daily_quota` increment in **one** `DB.batch()` transaction. Crucially, `daily_quota.ai_turns` is **only incremented when a shared free-tier AI provider (Tiers 1–4) served the turn** — BYOK (Tier 0) and Local Guided Fallback (Tier 5) write 0 quota rows:

```ts
const batchStmts: D1PreparedStatement[] = [
  c.env.DB.prepare(
    `INSERT INTO chat_turns (session_id, turn_no, role, text_ja, text_en, fix_note, tip_en, next_hint, created_at)
     VALUES (?, ?, 'user', ?, '', '', '', '', ?)`,
  ).bind(session.id, userTurnNo, payload.user_text_ja, nowMs),

  c.env.DB.prepare(
    `INSERT INTO chat_turns (session_id, turn_no, role, text_ja, text_en, fix_note, tip_en, next_hint, created_at)
     VALUES (?, ?, 'assistant', ?, ?, ?, ?, ?, ?)`,
  ).bind(
    session.id,
    assistantTurnNo,
    parsed.ja,
    parsed.en,
    parsed.fix,
    parsed.tip,
    parsed.next,
    nowMs,
  ),

  c.env.DB.prepare(
    `UPDATE chat_sessions
        SET summary_en = ?, turns_used = turns_used + 1, provider_used = ?, updated_at = ?
      WHERE id = ? AND user_id = ?`,
  ).bind(nextSummaryEn, aiResult.providerUsed, nowMs, session.id, user.id),
];

// Only consume shared daily free quota on Tiers 1–4 (never on Tier-0 BYOK or Tier-5 Fallback)
if (aiResult.consumesFreeQuota) {
  batchStmts.push(
    c.env.DB.prepare(
      `INSERT INTO daily_quota (user_id, day_utc, ai_turns, stt_sec)
       VALUES (?, ?, 1, 0)
       ON CONFLICT (user_id, day_utc)
       DO UPDATE SET ai_turns = ai_turns + 1`,
    ).bind(user.id, dayUtc),
  );
}

await c.env.DB.batch(batchStmts);
```

#### Pattern C — Idempotent SRS Card Save (`POST /api/srs/items`, Max 3 Cards)
```ts
const stmts = parsed.items.map((item) =>
  c.env.DB.prepare(
    `INSERT INTO srs_items (
       id, user_id, lesson_id, jlpt_level, surface_ja, reading, romaji,
       gloss_en, gloss_id, register_note, due_at, interval_d, ease, reps, lapses,
       created_at, updated_at
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 2.5, 0, 0, ?, ?)
     ON CONFLICT (user_id, lesson_id, surface_ja) DO UPDATE SET
       reading = excluded.reading,
       romaji = excluded.romaji,
       gloss_en = excluded.gloss_en,
       gloss_id = excluded.gloss_id,
       register_note = excluded.register_note,
       updated_at = excluded.updated_at`,
  ).bind(
    crypto.randomUUID(),
    user.id,
    parsed.lesson_id,
    parsed.jlpt_level,
    item.surface_ja,
    item.reading,
    item.romaji,
    item.gloss_en,
    item.gloss_id,
    item.register_note,
    nowMs, // Due immediately for first review, or nowMs + DAY_MS per frontend preference
    nowMs,
    nowMs,
  ),
);
await c.env.DB.batch(stmts);
```

#### D1 Write-Budget Audit (Proving Comfortably < 100K Rows Written / Day)
- **1 complete 8-turn roleplay session:** `1` (`chat_sessions` insert) + `8 × 4` (2 `chat_turns` + 1 `chat_sessions` update + 1 `daily_quota` upsert) = **33 rows written**.
- **Save 3 correction cards + 1 lesson progress upsert:** `3 + 1` = **4 rows written**.
- **Review 10 due SRS cards (1 batch call):** **10 rows written**.
- **Total per active user completing 1 full lesson + SRS review:** **~47 rows written/day** (or ~80 rows/day for heavy 2-session users).
- **At 1,000 DAU:** ~47,000–80,000 rows written/day — **safely below Cloudflare D1's 100,000 writes/day Free Tier ceiling**, with reads around ~160,000/day (**3.2%** of the 5,000,000 reads/day quota).

---

## 3. Strict REST API Contract (TypeScript + Zod >= 4.5.0 Schemas)

### 3.1 Shared Primitives, Envelopes & Error Codes

```ts
// server/schemas/api.ts
import { z } from "zod"; // Requires zod >= 4.5.0

export const JlptLevelSchema = z.enum(["N5", "N4", "N3", "N2", "N1"]);
export type JlptLevel = z.infer<typeof JlptLevelSchema>;

// Active playable MVP levels in Target Deployment #1
export const ActiveMvpJlptSchema = z.enum(["N5", "N4", "N3"]);
export type ActiveMvpJlpt = z.infer<typeof ActiveMvpJlptSchema>;

export const LangUiSchema = z.enum(["id", "en"]);
export type LangUi = z.infer<typeof LangUiSchema>;

export const RegisterSchema = z.enum(["teineigo", "futsuukei"]);
export type Register = z.infer<typeof RegisterSchema>;

export const ByokProviderSchema = z.enum(["gemini", "groq", "openrouter", "cerebras"]);
export type ByokProvider = z.infer<typeof ByokProviderSchema>;

// Compatible with canonical lesson slugs (e.g., "n5-01", "n5-01-greetings", "n4-03-clinic", "n3-01-keigo")
export const LessonIdSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9][a-z0-9_-]{1,63}$/, "Invalid lesson_id format");

export const HandleSchema = z
  .string()
  .trim()
  .min(2)
  .max(32)
  .regex(/^[\p{L}\p{N}_ .-]+$/u, "Handle contains unsupported characters");

export const ApiErrorSchema = z.object({
  ok: z.literal(false),
  error: z.object({
    code: z.enum([
      "BAD_REQUEST",
      "VALIDATION_ERROR",
      "UNAUTHORIZED",
      "FORBIDDEN_ORIGIN",
      "NOT_FOUND",
      "PAYLOAD_TOO_LARGE",
      "SESSION_TURN_LIMIT",
      "BYOK_AUTH_FAILED",
      "UPSTREAM_UNAVAILABLE",
      "DB_ERROR",
      "INTERNAL_ERROR",
    ]),
    message: z.string(),
    details: z.record(z.string(), z.unknown()).optional(),
    retry_after_sec: z.number().int().positive().optional(),
  }),
  request_id: z.string(),
});

export type ApiSuccess<T> = {
  ok: true;
  data: T;
  request_id: string;
};
```

### 3.2 Authentication & Lightweight Web Crypto Session Mechanism

- **Zero-Friction Guest Onboarding:** On first visit, the PWA calls `POST /api/session/bootstrap`. If no valid session exists, the server generates a **32-byte cryptographically random token** via `crypto.getRandomValues(new Uint8Array(32))` encoded as URL-safe Base64 (`43` chars), computes its `SHA-256` hex hash via `crypto.subtle.digest("SHA-256", ...)`, and stores **only `token_hash`** in `sessions` (raw token is never persisted in D1).
- **Transport:** Issued simultaneously as:
  1. `Set-Cookie: japseasy_sid=<rawToken>; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000; Secure` (`Secure` omitted automatically only on `http://localhost` / `http://127.0.0.1` local dev).
  2. `fallback_token` in the bootstrap JSON response (stored optionally in client `sessionStorage`/`localStorage` only if cookie persistence fails in embedded mobile webviews, sent as `Authorization: Bearer <rawToken>`).
- **Optional Cross-Device Recovery / Handle Upgrade (CPU-Safe):** Instead of slow `PBKDF2`/`bcrypt` (which risks Cloudflare's 10 ms CPU limit), guest accounts can optionally generate or supply a high-entropy recovery passphrase (`min 16 chars`, e.g. `JE-XXXX-XXXX-XXXX-XXXX`) paired with `handle`. Server computes `SHA-256(SESSION_PEPPER + ":" + handle.toLowerCase() + ":" + passphrase)` via `crypto.subtle.digest` (< 0.15 ms CPU) and compares hashes in constant time using `crypto.subtle.timingSafeEqual` over equal-length 32-byte SHA-256 digests.
- **Rolling Expiry & Pruning:** Sessions expire after 30 days. When a valid session has `< 7 days` remaining, middleware extends `expires_at` and deletes up to 50 expired sessions asynchronously via `c.executionCtx.waitUntil(...)`.

```ts
// server/auth/session.ts (Web Crypto helpers — 0 external deps, < 0.2 ms CPU)
export function generateOpaqueToken(byteLen = 32): string {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function timingSafeStringEqual(provided: string, expected: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(provided)),
    crypto.subtle.digest("SHA-256", enc.encode(expected)),
  ]);
  return crypto.subtle.timingSafeEqual(a, b);
}
```

---

### 3.3 Endpoint-by-Endpoint Specification

#### 1) `GET /api/health` (Public)
Verifies Pages Function liveness and D1 connectivity (`SELECT 1 AS ok`).

- **Auth:** None
- **Response `200 OK` (or `503 Service Unavailable` if D1 fails):**
```ts
export const HealthResponseSchema = z.object({
  status: z.enum(["ok", "degraded"]),
  service: z.literal("japseasy-api"),
  version: z.string(),
  d1: z.object({
    connected: z.boolean(),
    latency_ms: z.number().nonnegative(),
  }),
  workers_ai_bound: z.boolean(),
  timestamp_utc: z.string(),
});
```

---

#### 2) `POST /api/session/bootstrap` (Public / Idempotent)
Restores an active session from cookie/Bearer token, creates an instant guest account, or upgrades/restores using an optional handle + recovery passphrase.

- **Auth:** Optional (`Cookie: japseasy_sid=...` or `Authorization: Bearer ...`)
- **Request Schema:**
```ts
export const SessionBootstrapRequestSchema = z
  .object({
    action: z.enum(["bootstrap", "upgrade", "restore"]).default("bootstrap"),
    handle: HandleSchema.optional(),
    email_optional: z.string().trim().email().max(120).nullable().optional(),
    passphrase: z.string().min(12).max(128).optional(),
    lang_ui: LangUiSchema.optional(),
    current_jlpt: ActiveMvpJlptSchema.optional(),
  })
  .default({ action: "bootstrap" });
```
- **Behavior:**
  - `action: "bootstrap"` (default): If valid cookie/Bearer exists, returns `restored: true` + `user` without creating a new row (returns `fallback_token: null`). Otherwise creates new `users` + `sessions` rows in one `DB.batch()`, sets `Set-Cookie`, returns `restored: false` + `fallback_token`.
  - `action: "upgrade"`: Requires active session + `handle` + `passphrase` (`>=12 chars`); updates `users.handle`, `users.email_optional`, and `users.guest_token_hash = sha256(pepper + ":" + handle.toLowerCase() + ":" + passphrase)`.
  - `action: "restore"`: Requires `handle` + `passphrase`; locates user by `guest_token_hash` (constant-time verified), creates a fresh `sessions` row, sets `Set-Cookie`, and returns restored `user` + `fallback_token`.
- **Response `200 OK` / `201 Created`:**
```ts
export const UserProfileSchema = z.object({
  id: z.string().uuid(),
  handle: z.string(),
  email_optional: z.string().nullable(),
  has_recovery_upgrade: z.boolean(),
  lang_ui: LangUiSchema,
  current_jlpt: JlptLevelSchema,
  created_at: z.number().int(),
  updated_at: z.number().int(),
});

export const SessionBootstrapResponseSchema = z.object({
  restored: z.boolean(),
  expires_at: z.number().int(),
  fallback_token: z.string().nullable(),
  user: UserProfileSchema,
});
```

---

#### 3) `GET /api/me` & `PATCH /api/me/preferences` (Authenticated)

- **`GET /api/me`** — Returns authenticated user profile + lightweight dashboard counters (read in a single `DB.batch()` of 3 indexed queries).
```ts
export const MeResponseSchema = z.object({
  user: UserProfileSchema,
  stats: z.object({
    lessons_completed: z.number().int().nonnegative(),
    srs_due_count: z.number().int().nonnegative(),
    srs_total_count: z.number().int().nonnegative(),
  }),
});
```

- **`PATCH /api/me/preferences`** — Updates UI language (`id`/`en`), active study JLPT level (`N5`/`N4`/`N3` active in MVP), and/or display `handle`.
```ts
export const UpdatePreferencesRequestSchema = z
  .object({
    lang_ui: LangUiSchema.optional(),
    current_jlpt: ActiveMvpJlptSchema.optional(), // MVP Target Deployment #1 active levels: N5, N4, N3
    handle: HandleSchema.optional(),
    email_optional: z.string().trim().email().max(120).nullable().optional(),
  })
  .refine((v) => Object.keys(v).length > 0, {
    message: "At least one preference field must be provided.",
  });

export const UpdatePreferencesResponseSchema = z.object({
  user: UserProfileSchema,
});
```

---

#### 4) `GET /api/progress` & `POST /api/progress` (Authenticated)

Canonical MVP curriculum module counts (aligned with Curriculum spec): `N5 = 6`, `N4 = 5`, `N3 = 5` (16 active MVP modules), plus Roadmap tracks `N2 = 4`, `N1 = 4` (visible as roadmap previews, locked in MVP).

- **`GET /api/progress`** (Optional query: `?jlpt=N5|N4|N3|N2|N1`)
```ts
export const LessonProgressItemSchema = z.object({
  lesson_id: LessonIdSchema,
  jlpt_level: JlptLevelSchema,
  listening_done: z.boolean(),
  shadowing_done: z.boolean(),
  roleplay_done: z.boolean(),
  best_score: z.number().int().min(0).max(100),
  completed_at: z.number().int().nullable(),
  updated_at: z.number().int(),
});

export const JlptMasterySummarySchema = z.object({
  jlpt_level: JlptLevelSchema,
  track_status: z.enum(["active", "roadmap"]),
  total_lessons: z.number().int().positive(),
  completed_lessons: z.number().int().nonnegative(),
  steps_completed: z.number().int().nonnegative(), // sum of listening+shadowing+roleplay flags
  total_steps: z.number().int().positive(),        // total_lessons * 3
  mastery_pct: z.number().int().min(0).max(100),   // Math.round((steps_completed / total_steps) * 100)
  avg_best_score: z.number().int().min(0).max(100),
  unlocked: z.boolean(),
});

export const GetProgressResponseSchema = z.object({
  lessons: z.array(LessonProgressItemSchema),
  jlpt_summary: z.array(JlptMasterySummarySchema), // Always ordered [N5, N4, N3, N2, N1]
});
```

> **Unlock Logic:** `N5` is always `unlocked: true`. `N4` and `N3` are accessible immediately if the learner selected them during onboarding/preferences (`current_jlpt`) OR when the previous level reaches `>= 70%` mastery (recommended progression). `N2` and `N1` always return `track_status: "roadmap", unlocked: false` in Target Deployment #1.

- **`POST /api/progress`** — Monotonic idempotent upsert (never downgrades completed flags or `best_score`).
```ts
export const UpsertProgressRequestSchema = z
  .object({
    lesson_id: LessonIdSchema,
    jlpt_level: ActiveMvpJlptSchema, // Only N5-N3 writable in MVP
    listening_done: z.boolean().optional(),
    shadowing_done: z.boolean().optional(),
    roleplay_done: z.boolean().optional(),
    score: z.number().int().min(0).max(100).optional(),
  })
  .refine(
    (v) =>
      v.listening_done !== undefined ||
      v.shadowing_done !== undefined ||
      v.roleplay_done !== undefined ||
      v.score !== undefined,
    { message: "Provide at least one step flag or score." },
  );

export const UpsertProgressResponseSchema = z.object({
  lesson: LessonProgressItemSchema,
  jlpt_summary: z.array(JlptMasterySummarySchema),
});
```

SQL upsert pattern used by `POST /api/progress`:
```sql
INSERT INTO lesson_progress (
  user_id, lesson_id, jlpt_level,
  listening_done, shadowing_done, roleplay_done, best_score, completed_at, updated_at
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
ON CONFLICT (user_id, lesson_id) DO UPDATE SET
  listening_done = MAX(lesson_progress.listening_done, excluded.listening_done),
  shadowing_done = MAX(lesson_progress.shadowing_done, excluded.shadowing_done),
  roleplay_done  = MAX(lesson_progress.roleplay_done,  excluded.roleplay_done),
  best_score     = MAX(lesson_progress.best_score,     excluded.best_score),
  completed_at   = CASE
    WHEN lesson_progress.completed_at IS NOT NULL THEN lesson_progress.completed_at
    WHEN MAX(lesson_progress.listening_done, excluded.listening_done) = 1
     AND MAX(lesson_progress.shadowing_done, excluded.shadowing_done) = 1
     AND MAX(lesson_progress.roleplay_done,  excluded.roleplay_done)  = 1
    THEN excluded.updated_at
    ELSE NULL
  END,
  updated_at = excluded.updated_at;
```

---

#### 5) `GET /api/srs/due`, `POST /api/srs/items`, `POST /api/srs/review` (Authenticated)

- **`GET /api/srs/due`** (Query params: `?limit=20&jlpt=N5|N4|N3`, `limit` clamped `1..50`)
  - Uses covering index `idx_srs_items_user_due (user_id, due_at)` (`WHERE user_id = ? AND due_at <= ? ORDER BY due_at ASC LIMIT ?`).
```ts
export const SrsItemSchema = z.object({
  id: z.string().uuid(),
  lesson_id: LessonIdSchema,
  jlpt_level: JlptLevelSchema,
  surface_ja: z.string(),
  reading: z.string(),
  romaji: z.string(),
  gloss_en: z.string(),
  gloss_id: z.string(),
  register_note: z.string(),
  due_at: z.number().int(),
  interval_d: z.number().int().nonnegative(),
  ease: z.number(),
  reps: z.number().int().nonnegative(),
  lapses: z.number().int().nonnegative(),
  created_at: z.number().int(),
  updated_at: z.number().int(),
});

export const GetSrsDueResponseSchema = z.object({
  due_items: z.array(SrsItemSchema),
  due_count: z.number().int().nonnegative(),
  total_count: z.number().int().nonnegative(),
  next_due_at: z.number().int().nullable(),
});
```

- **`POST /api/srs/items`** — Saves **at most 3** correction/phrase cards per session/call via `DB.batch()` (enforcing PRD Step 4 micro-SRS cap).
```ts
export const SrsItemCreateInputSchema = z.object({
  surface_ja: z.string().trim().min(1).max(120),
  reading: z.string().trim().max(160).default(""),
  romaji: z.string().trim().max(200).default(""),
  gloss_en: z.string().trim().min(1).max(200),
  gloss_id: z.string().trim().min(1).max(200),
  register_note: z.string().trim().max(240).default(""),
});

export const SaveSrsItemsRequestSchema = z.object({
  lesson_id: LessonIdSchema,
  jlpt_level: ActiveMvpJlptSchema,
  items: z.array(SrsItemCreateInputSchema).min(1).max(3), // PRD strict max 3 cards
});

export const SaveSrsItemsResponseSchema = z.object({
  saved_count: z.number().int().min(1).max(3),
  items: z.array(SrsItemSchema),
});
```

- **`POST /api/srs/review`** — Submits 1–25 card reviews in a single `DB.batch()` transaction using server-computed SM-2.
```ts
export const SrsReviewEntrySchema = z.object({
  item_id: z.string().uuid(),
  rating: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]), // 1=Again, 2=Hard, 3=Good, 4=Easy
});

export const SubmitSrsReviewRequestSchema = z.object({
  reviews: z.array(SrsReviewEntrySchema).min(1).max(25),
});

export const SubmitSrsReviewResponseSchema = z.object({
  updated_count: z.number().int().nonnegative(),
  results: z.array(
    z.object({
      item_id: z.string().uuid(),
      due_at: z.number().int(),
      interval_d: z.number().int().nonnegative(),
      ease: z.number(),
      reps: z.number().int().nonnegative(),
      lapses: z.number().int().nonnegative(),
    }),
  ),
  remaining_due_count: z.number().int().nonnegative(),
});
```

---

#### 6) `GET /api/quota` (Authenticated)
Returns the user's current UTC daily quota usage and detects optional client BYOK readiness (`X-BYOK-Provider` header ONLY; raw key never needed or echoed).

- **Headers (Optional):** `X-BYOK-Provider: gemini | groq | openrouter | cerebras`, `X-BYOK-Enabled: true`
- **Response `200 OK`:**
```ts
export const QuotaResponseSchema = z.object({
  day_utc: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  resets_at_utc: z.string(), // ISO-8601 next 00:00:00Z
  ai_turns_used: z.number().int().nonnegative(),
  ai_turns_limit: z.number().int().positive(),     // Default 20
  ai_turns_remaining: z.number().int().nonnegative(),
  stt_sec_used: z.number().int().nonnegative(),
  stt_sec_limit: z.number().int().positive(),      // Default 180
  byok_active: z.boolean(),
  byok_provider: ByokProviderSchema.nullable(),
  fallback_available: z.literal(true),             // Tier-5 always available
});
```

---

#### 7) `POST /api/chat/start` & `POST /api/chat/turn` (Authenticated)

- **`POST /api/chat/start`** — Initializes a guided roleplay session (max 10 turns). Seeds the scenario's opening partner line directly from `server/data/lesson-prompts.ts` (**0 AI tokens spent on opening!**).
```ts
export const ChatStartRequestSchema = z.object({
  lesson_id: LessonIdSchema,
  jlpt_level: ActiveMvpJlptSchema,
  register: RegisterSchema.default("teineigo"),
});

export const ParsedAssistantTurnSchema = z.object({
  ja: z.string().min(1),
  en: z.string(),
  fix: z.string(),     // "ok" when learner's Japanese is natural, else concise correction
  tip: z.string(),     // Short EN grammar/register/anime-bridge note
  next: z.string(),    // Actionable hint for learner's next turn
});

export const ChatStartResponseSchema = z.object({
  session_id: z.string().uuid(),
  lesson_id: LessonIdSchema,
  jlpt_level: ActiveMvpJlptSchema,
  register: RegisterSchema,
  max_turns: z.number().int().positive(), // 10
  turns_used: z.literal(0),
  opening_turn: ParsedAssistantTurnSchema,
});
```

- **`POST /api/chat/turn`** — Executes one learner turn through the compressed EN prompt pipeline + 5-Tier AI Failover Router + resilient pipe parser + atomic `DB.batch()` commit.
  - **Optional BYOK Headers:** `X-BYOK-Provider: gemini|groq|openrouter|cerebras`, `X-BYOK-Key: <key>`
```ts
export const ChatTurnRequestSchema = z.object({
  session_id: z.string().uuid(),
  user_text_ja: z.string().trim().min(1).max(320),
  allow_fallback_on_byok_error: z.boolean().default(false),
});

export const ChatTurnResponseSchema = z.object({
  session_id: z.string().uuid(),
  turn_no: z.number().int().positive(),
  turns_used: z.number().int().positive(),
  turns_remaining: z.number().int().nonnegative(),
  session_complete: z.boolean(),
  assistant: ParsedAssistantTurnSchema,
  routing: z.object({
    tier_used: z.union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
    ]),
    provider_used: z.string(), // e.g., "byok:groq", "cerebras:gpt-oss-120b", "workers-ai:llama-3.1-8b-fp8", "tier5-fallback"
    byok_used: z.boolean(),
    fallback_reason: z.enum(["none", "quota_exhausted", "no_keys_configured", "providers_unavailable"]).default("none"),
    latency_ms: z.number().int().nonnegative(),
  }),
  quota: z.object({
    ai_turns_used: z.number().int().nonnegative(),
    ai_turns_limit: z.number().int().positive(),
    ai_turns_remaining: z.number().int().nonnegative(),
  }),
});
```

---

## 4. 5-Tier AI Failover Router, Prompt Compression & Tier-5 Guided Fallback

### 4.1 Exact Failover Priority Order

```text
Incoming POST /api/chat/turn
  │
  ├─► [Check session.turns_used >= MAX_TURNS_PER_SESSION (10)] ──► 409 SESSION_TURN_LIMIT
  │
  ├─► [TIER 0] Request-Level BYOK (X-BYOK-Provider + X-BYOK-Key present?)
  │     • Calls selected provider directly (gemini | groq | openrouter | cerebras)
  │     • NEVER stored in D1, NEVER logged, NEVER consumes shared daily_quota
  │     • On 401/403 (bad key): return 400 BYOK_AUTH_FAILED (unless allow_fallback_on_byok_error=true)
  │     • On 429/5xx/timeout: if allow_fallback_on_byok_error=true -> drop to Tier 5; else return 502 with retry_after_sec
  │
  ├─► [Check Shared Free Daily Quota: daily_quota.ai_turns >= 20?]
  │     • YES ──► Skip Tiers 1–4 immediately; serve TIER 5 (fallback_reason: "quota_exhausted", 0 tokens)
  │
  ├─► [TIER 1] High-Volume Free Pool
  │     • 1A: Cerebras Free (`gpt-oss-120b`, 1M TPD) if CEREBRAS_API_KEY set
  │     • 1B: Google Gemini (`gemini-3.8-flash` -> `gemini-3.8-flash-lite`) if GEMINI_API_KEY set
  │
  ├─► [TIER 2] Low-Latency Multi-Model Rotation — Groq (if GROQ_API_KEY set)
  │     • Ordered model cascade (100 RPD per model = 300 RPD combined):
  │         1. `qwen/qwen3.8-27b`
  │         2. `openai/gpt-oss-120b`
  │         3. `openai/gpt-oss-20b`
  │     • Parses `retry-after` & `x-ratelimit-remaining-requests` on EVERY response
  │
  ├─► [TIER 3] Cloudflare Workers AI Edge Fallback (if env.AI bound & ENABLE_WORKERS_AI === "true")
  │     • Model: `@cf/meta/llama-3.1-8b-instruct-fp8-fast` via direct `c.env.AI.run(...)` binding
  │     • ~7.39 Neurons/turn (610 in / 140 out); strictly @cf/* hosted model ONLY (NEVER proxied 3rd-party)
  │     • Reserves ~20% of 10,000 Neurons/day for future P1 Whisper STT
  │
  ├─► [TIER 4] Emergency Spillover — OpenRouter `:free` (if OPENROUTER_API_KEY set)
  │     • Model: `openrouter/free` (50 RPD at $0; scales to 1,000 RPD if $10 credits added)
  │
  └─► [TIER 5] Deterministic Local Guided Dialogue Fallback (0 tokens, 100% uptime guarantee)
        • Always succeeds even with ZERO API keys and NO env.AI binding!
        • Uses deterministic turn progression from `server/data/lesson-prompts.ts` + register/vocab heuristics
```

### 4.2 Provider Adapters, Rate-Limit Headers & Isolate-Safe Failover

| Tier | Provider | Endpoint / Binding | Timeout | Retryable Failover Triggers | Rate-Limit Header Parsing |
|---:|---|---|---:|---|---|
| 1A | Cerebras | `POST https://api.cerebras.ai/v1/chat/completions` | 8 s | `429, 500, 502, 503, 504`, timeout, network error | `retry-after`, `x-ratelimit-remaining-requests-day` |
| 1B | Gemini | `POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent` | 9 s | `429, 500, 503, 504`, timeout, empty candidate | `retry-after` (fallback 60 s cooldown on 429) |
| 2 | Groq | `POST https://api.groq.com/openai/v1/chat/completions` | 7 s | `429, 404` (deprecated preview), `500–504`, timeout | `retry-after`, `x-ratelimit-remaining-requests`, `x-ratelimit-reset-requests` |
| 3 | Workers AI | `c.env.AI.run("@cf/meta/llama-3.1-8b-instruct-fp8-fast", { messages, max_tokens: 160, temperature: 0.4 })` | 9 s | Quota exhausted error, binding error, timeout | Hard platform cap at 10K Neurons/day (no paid overage on Free) |
| 4 | OpenRouter | `POST https://openrouter.ai/api/v1/chat/completions` | 10 s | `402, 429, 500–504`, timeout | `retry-after`, `x-ratelimit-remaining` |
| 5 | Local Fallback | In-process `runTier5GuidedFallback(...)` | < 1 ms | Never fails | Unlimited (0 tokens) |

**Groq Header Handling & Isolate-Safety Rule:**
- Parse `retry-after` (integer seconds or HTTP-date) and `x-ratelimit-remaining-requests`. If HTTP `429` OR `remaining === 0`, immediately advance to the next Groq model (`qwen/qwen3.8-27b` -> `openai/gpt-oss-120b` -> `openai/gpt-oss-20b`) and record an ephemeral per-isolate cooldown timestamp (`Map<string, number>`, holding **ONLY** provider+model string keys and UTC expiry epoch ms — strictly **zero user/request data** and bounded to `< 12` keys!).
- **Total Waterfall Wall-Clock Cap:** Track `deadlineMs = Date.now() + 20_000`. Before invoking each tier, if remaining budget `< 2_500 ms`, drop immediately to **Tier 5** so the user always gets a crisp response within ~20 s.
- **Zero-Leak BYOK Redaction:**
```ts
export function sanitizeProviderError(raw: unknown): string {
  const msg = raw instanceof Error ? raw.message : String(raw);
  // Strip any bearer tokens or key query params before structured logging
  return msg
    .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, "Bearer [REDACTED]")
    .replace(/([?&]key=)[^&\s]+/gi, "$1[REDACTED]")
    .slice(0, 240);
}
```

### 4.3 Compressed EN Prompt Strategy & 4-Turn Rolling Context Window

Per PRD token-efficiency analysis:
- Keep the **static English system prompt prefix byte-identical** across requests so Groq `gpt-oss` prompt caching excludes cached prefix tokens from rate limits.
- Cap LLM output to **`max_tokens: 160`** (critical because Workers AI output tokens cost **8.47x** more Neurons than input tokens: 34,868 vs 4,119 Neurons/1M).
- Fetch **only the last 4 turn pairs (8 rows)** from `chat_turns` via `PRIMARY KEY (session_id, turn_no)`:
  ```sql
  SELECT turn_no, role, text_ja, text_en
    FROM chat_turns
   WHERE session_id = ?
   ORDER BY turn_no DESC
   LIMIT 8;
  ```
  (Reverse in JS to chronological order before sending to the LLM.)

**Exact Static System Prompt Prefix (~180 tokens, identical across all lessons for prompt cache hits):**
```text
You are JapsEasy's Japanese conversation partner and micro-coach.
Rules:
1. Stay strictly in the assigned role, JLPT level, and speech register (teineigo=desu/masu polite; futsuukei=natural casual, no keigo).
2. Reply in ONE single line with EXACTLY five pipe-separated fields:
JA:<1-2 natural Japanese sentences>|EN:<short English translation>|FIX:<"ok" if learner's Japanese is natural, else 1 tiny correction>|TIP:<max 12-word English grammar or anime-vs-real-life nuance tip>|NEXT:<max 10-word hint for learner's next Japanese reply>
3. No markdown, no extra lines, no romaji in JA, total output <= 140 tokens.
```

**Dynamic Scenario + Summary Message (~120–160 tokens):**
```text
Lesson: {lesson_id} | Level: {jlpt_level} | Register: {register}
Scenario: {lesson.starter_prompt_en}
Running summary: {session.summary_en || "Conversation just started."}
Turn: {turns_used + 1}/{max_turns}
```

**Zero-Extra-LLM-Call Running EN Summary Updater:**
Instead of making a second LLM request to summarize history, update `chat_sessions.summary_en` deterministically in `< 0.05 ms` CPU right after parsing the assistant turn:
```ts
// server/ai/prompt.ts
export function updateRunningSummaryEn(
  prevSummary: string,
  turnNo: number,
  userJa: string,
  assistantEn: string,
  fixNote: string,
): string {
  const snippet = `T${turnNo}: U("${userJa.slice(0, 42)}") -> A("${assistantEn.slice(0, 64)}")${
    fixNote && fixNote.toLowerCase() !== "ok" ? ` [fix:${fixNote.slice(0, 36)}]` : ""
  }`;
  const combined = prevSummary ? `${prevSummary}; ${snippet}` : snippet;
  // Hard budget <= 420 chars (~100 tokens) keeping the newest context segments
  if (combined.length <= 420) return combined;
  const parts = combined.split("; ");
  while (parts.length > 1 && parts.join("; ").length > 420) {
    parts.shift();
  }
  return parts.join("; ").slice(-420);
}
```

### 4.4 Resilient 3-Stage Pipe Parser (`JA:...|EN:...|FIX:...|TIP:...|NEXT:...`)

LLMs occasionally add line breaks, full-width colons (`：`), or markdown fences. The parser guarantees a valid `ParsedAssistantTurn` object 100% of the time:

```ts
// server/ai/parser.ts
export interface ParsedAssistantTurn {
  ja: string;
  en: string;
  fix: string;
  tip: string;
  next: string;
}

const DEFAULT_FALLBACK: ParsedAssistantTurn = {
  ja: "なるほど！もう少し詳しく教えてくれますか。",
  en: "I see! Could you tell me a bit more?",
  fix: "ok",
  tip: "Try answering with one complete Japanese clause.",
  next: "Add one detail using desu/masu or casual form.",
};

export function parsePipeResponse(
  rawText: string,
  lessonFallback: Partial<ParsedAssistantTurn> = {},
): ParsedAssistantTurn {
  const cleaned = rawText
    .replace(/^```[a-z]*\s*/i, "")
    .replace(/```$/i, "")
    .replace(/\r\n/g, "\n")
    .trim();

  // Stage 1: Canonical single-line or multiline pipe/label extraction
  const fieldRegex = /(?:^|\||\n)\s*(JA|EN|FIX|TIP|NEXT)\s*[:：]\s*([\s\S]*?)(?=(?:\||\n)\s*(?:JA|EN|FIX|TIP|NEXT)\s*[:：]|$)/gi;
  const found: Partial<Record<"JA" | "EN" | "FIX" | "TIP" | "NEXT", string>> = {};
  for (const match of cleaned.matchAll(fieldRegex)) {
    const key = match[1].toUpperCase() as "JA" | "EN" | "FIX" | "TIP" | "NEXT";
    const val = match[2].replace(/\s+/g, " ").trim();
    if (val && !found[key]) found[key] = val;
  }

  if (found.JA) {
    return {
      ja: found.JA.slice(0, 280),
      en: (found.EN ?? lessonFallback.en ?? "").slice(0, 280),
      fix: (found.FIX ?? "ok").slice(0, 200),
      tip: (found.TIP ?? lessonFallback.tip ?? "Keep practicing this sentence pattern.").slice(0, 220),
      next: (found.NEXT ?? lessonFallback.next ?? "Reply naturally to continue the dialogue.").slice(0, 180),
    };
  }

  // Stage 2: JSON recovery (if a provider returned JSON despite pipe instructions)
  if (cleaned.startsWith("{")) {
    try {
      const obj = JSON.parse(cleaned) as Record<string, unknown>;
      const ja = String(obj.ja ?? obj.JA ?? "").trim();
      if (ja) {
        return {
          ja: ja.slice(0, 280),
          en: String(obj.en ?? obj.EN ?? lessonFallback.en ?? "").trim().slice(0, 280),
          fix: String(obj.fix ?? obj.FIX ?? "ok").trim().slice(0, 200),
          tip: String(obj.tip ?? obj.TIP ?? lessonFallback.tip ?? "").trim().slice(0, 220),
          next: String(obj.next ?? obj.NEXT ?? lessonFallback.next ?? "").trim().slice(0, 180),
        };
      }
    } catch {
      // Fall through to Stage 3
    }
  }

  // Stage 3: Raw Japanese-line extraction fallback (never crashes UI)
  const firstLine = cleaned.split("\n").map((l) => l.trim()).find(Boolean);
  const hasJapanese = firstLine && /[\u3040-\u30ff\u4e00-\u9faf]/.test(firstLine);
  return {
    ja: hasJapanese ? firstLine.slice(0, 280) : (lessonFallback.ja ?? DEFAULT_FALLBACK.ja),
    en: lessonFallback.en ?? DEFAULT_FALLBACK.en,
    fix: "ok",
    tip: lessonFallback.tip ?? DEFAULT_FALLBACK.tip,
    next: lessonFallback.next ?? DEFAULT_FALLBACK.next,
  };
}
```

### 4.5 Tier-5 Local Guided Dialogue Fallback (0 Tokens, Deterministic Demo Guarantee)

Every MVP lesson (`N5` 6 modules, `N4` 5 modules, `N3` 5 modules) registers a compact entry in `server/data/lesson-prompts.ts`:

```ts
export interface GuidedFallbackStep {
  ja: string;
  en: string;
  expected_keywords: string[]; // Lightweight kana/kanji check for deterministic FIX feedback
  tip_en: string;
  next_hint: string;
}

export interface ServerLessonPromptSpec {
  lesson_id: string;
  jlpt_level: "N5" | "N4" | "N3";
  starter_prompt_en: string;
  opening: Record<"teineigo" | "futsuukei", ParsedAssistantTurn>;
  fallback_script: Record<"teineigo" | "futsuukei", GuidedFallbackStep[]>; // 4 deterministic turns
}
```

**Deterministic Heuristic Feedback in Tier-5 (`< 0.1 ms` CPU):**
1. Picks `step = spec.fallback_script[register][Math.min(turnsUsed, script.length - 1)]`.
2. Checks lightweight register consistency:
   - If `register === "teineigo"` and learner's message ends in plain casual markers (`だよ|だね|じゃん|ううん`) without `です/ます/ください/お願いします`, emits `fix: "Try polite endings (です / ます) in Teineigo mode."`.
   - If `register === "futsuukei"` and learner uses formal `でございます` / `かしこまりました`, emits `fix: "In Futsuukei (casual), drop stiff keigo for a friendlier tone."`.
   - Otherwise checks if learner input is non-empty Japanese (`/[\u3040-\u30ff\u4e00-\u9faf]/`): returns `"ok"` if valid Japanese, or `"Try typing at least one Japanese word (hiragana/katakana/kanji)!"` if pure romaji/English.
3. Returns the exact `ChatTurnResponseSchema` with `tier_used: 5`, `provider_used: "tier5-fallback"`, `consumesFreeQuota: false`.

> **Result:** Cloning JapsEasy and running `npm run build && npx wrangler pages dev dist` with **zero API keys** provides a 100% functional, interactive N5–N3 listening, shadowing, roleplay, and D1-backed SRS demo immediately!

---

## 5. Local Dev, D1 Migration & Cloudflare Pages Deployment Runbook

### 5.1 Prerequisites & Recommended Dependencies

- **Node.js:** `>= 20.19 LTS`
- **Backend / CF Packages:**
  - `hono` (`^4.x`, using `hono/cloudflare-pages`)
  - `zod` (`>= 4.5.0` — mandatory per Workers heap-memory best practices)
  - `wrangler` (`^4.x` as `devDependency`, invoked via `npx wrangler` so project-local version is always used)
  - `@cloudflare/vitest-plugin` + `vitest` (for Workers-runtime unit/integration tests of `/api/*` + local D1)

### 5.2 Local Secret Template (`.dev.vars.example` -> copy to gitignored `.dev.vars`)

```dotenv
# .dev.vars (LOCAL DEVELOPMENT ONLY — MUST BE IN .gitignore! NEVER COMMIT!)
# Optional: if all AI keys are left blank, JapsEasy automatically runs Tier-5 Guided Fallback (0 tokens).

SESSION_PEPPER=dev-local-pepper-replace-with-32-byte-random-hex

# Tier 1A — Cerebras Free (1M TPD)
CEREBRAS_API_KEY=

# Tier 1B — Google Gemini API Free Tier
GEMINI_API_KEY=

# Tier 2 — Groq Free Tier (qwen3.8-27b -> gpt-oss-120b -> gpt-oss-20b)
GROQ_API_KEY=

# Tier 4 — OpenRouter :free Spillover
OPENROUTER_API_KEY=
```

> **`.gitignore` Mandatory Entries:** `.dev.vars`, `.env`, `.env.*`, `.wrangler/`, `dist/`.

### 5.3 Standard `package.json` Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "cf:types": "wrangler types",
    "db:migrate:local": "wrangler d1 migrations apply japseasy-db --local",
    "db:migrate:remote": "wrangler d1 migrations apply japseasy-db --remote",
    "pages:dev": "wrangler pages dev dist",
    "pages:dev:proxy": "wrangler pages dev --proxy 5173 -- npm run dev",
    "pages:deploy": "wrangler pages deploy dist --project-name=japseasy",
    "test:api": "vitest run"
  }
}
```

### 5.4 Step-by-Step Local Development Workflow

1. **Generate Wrangler Binding Types (`worker-configuration.d.ts`):**
   ```bash
   npx wrangler types
   ```
2. **Apply Local D1 Migrations (Creates local SQLite state under `.wrangler/state/v3/d1`):**
   ```bash
   npx wrangler d1 migrations apply japseasy-db --local
   ```
3. **Run Locally (Two Clean Options):**
   - **Option A — Production-Parity Static + Pages Functions Preview (Recommended for Verification):**
     ```bash
     npm run build
     npx wrangler pages dev dist
     ```
     Serves both the built PWA (`dist/`) and `/api/*` Pages Functions + local D1 on `http://127.0.0.1:8788`.
   - **Option B — Fast Vite HMR + Live Pages Functions (Single Command or 2 Terminals):**
     ```bash
     # Terminal 1: Vite frontend on http://127.0.0.1:5173 (vite.config.ts proxies /api -> http://127.0.0.1:8788)
     npm run dev
     # Terminal 2: Pages Functions + local D1 on http://127.0.0.1:8788
     npx wrangler pages dev dist --port 8788
     ```
     *(Or unified proxy mode: `npx wrangler pages dev --proxy 5173 -- npm run dev`.)*

### 5.5 Production Provisioning & Cloudflare Pages Deployment Runbook

1. **Authenticate Wrangler:**
   ```bash
   npx wrangler login
   npx wrangler whoami
   ```
2. **Create Remote D1 Database:**
   ```bash
   npx wrangler d1 create japseasy-db
   ```
   Copy the returned `database_id` UUID into `wrangler.jsonc` under `d1_databases[0].database_id`, then re-run `npx wrangler types`.
3. **Apply Remote D1 Schema Migrations:**
   ```bash
   npx wrangler d1 migrations apply japseasy-db --remote
   ```
4. **Create Cloudflare Pages Project (`japseasy.pages.dev`):**
   ```bash
   npx wrangler pages project create japseasy --production-branch=main
   ```
5. **Provision Encrypted Production Secrets (Interactive Stdin — Never Pass Values on CLI):**
   ```bash
   npx wrangler pages secret put SESSION_PEPPER --project-name=japseasy
   # Optional free-tier AI keys (add any subset; omit any to skip that tier cleanly):
   npx wrangler pages secret put CEREBRAS_API_KEY --project-name=japseasy
   npx wrangler pages secret put GEMINI_API_KEY --project-name=japseasy
   npx wrangler pages secret put GROQ_API_KEY --project-name=japseasy
   npx wrangler pages secret put OPENROUTER_API_KEY --project-name=japseasy
   ```
6. **Build & Deploy to Cloudflare Pages (`https://japseasy.pages.dev`):**
   ```bash
   npm run build
   npx wrangler pages deploy dist --project-name=japseasy
   ```
7. **Stream Live Production Function Logs:**
   ```bash
   npx wrangler pages deployment tail --project-name=japseasy
   ```

### 5.6 Cloudflare Pages GitHub Integration Notes

If connecting the GitHub repository in **Cloudflare Dashboard -> Workers & Pages -> japseasy**:
- **Production branch:** `main`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable (Build):** `NODE_VERSION = 20`
- **Bindings Source of Truth:** Because `wrangler.jsonc` is committed at repo root, Cloudflare Pages reads `d1_databases`, `ai`, `compatibility_date`, `compatibility_flags`, and non-secret `vars` directly from `wrangler.jsonc` (avoid duplicating conflicting bindings in the Dashboard UI).
- **Secrets in Dashboard vs CLI:** Add `SESSION_PEPPER` and optional AI provider secrets (`CEREBRAS_API_KEY`, `GEMINI_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY`) as encrypted **Secrets** in Dashboard -> Settings -> Variables and Secrets (for both Production and Preview environments if needed) OR via `wrangler pages secret put`.
- **Preview Branch Isolation:** Preview deployments (`<branch>.japseasy.pages.dev`) are **public URLs** by default. Do not bind production D1 to Preview unless explicitly intended; configure a separate `env.preview.d1_databases` preview DB ID in `wrangler.jsonc` if branch previews will test D1 writes.
- **Database Migrations on Release:** Cloudflare Pages Git builds do **not** run `wrangler d1 migrations apply --remote` automatically. Run remote migrations explicitly before pushing schema-dependent releases (or via a dedicated GitHub Actions step using a scoped D1 API token).

### 5.7 End-to-End API Smoke Verification Checklist

Run against `http://127.0.0.1:8788` (local) or `https://japseasy.pages.dev` (production):

| # | Endpoint | Check | Expected Result |
|---|---|---|---|
| 1 | `GET /api/health` | D1 connectivity (`SELECT 1`) | `200`, `data.status === "ok"`, `data.d1.connected === true` |
| 2 | `POST /api/session/bootstrap` | Guest creation + cookie | `201`, `Set-Cookie: japseasy_sid=...; HttpOnly; SameSite=Lax`, `data.user.current_jlpt === "N5"` |
| 3 | `PATCH /api/me/preferences` | Switch `lang_ui: "en"`, `current_jlpt: "N4"` | `200`, updated profile persisted on subsequent `GET /api/me` |
| 4 | `POST /api/progress` -> `GET /api/progress` | Mark `n5-01` listening+shadowing+roleplay | `200`, `completed_at` populated, `N5` `completed_lessons === 1` |
| 5 | `POST /api/srs/items` (4 items) | Enforce max-3 validation | `400 VALIDATION_ERROR` |
| 6 | `POST /api/srs/items` (3 items) -> `GET /api/srs/due` -> `POST /api/srs/review` | Batched D1 insert + SM-2 update | `200`, `due_at` pushed forward (`+1d` on Good, `+4d` on Easy) |
| 7 | `POST /api/chat/start` -> `POST /api/chat/turn` (0 API keys) | Tier-5 Guided Fallback | `200`, `routing.tier_used === 5`, `assistant.ja/en/fix/tip/next` all populated, `daily_quota.ai_turns === 0` |
| 8 | `POST /api/chat/turn` with `X-BYOK-Provider` + `X-BYOK-Key` | Tier-0 BYOK routing & zero-leak | `200`, `routing.tier_used === 0`, `byok_used === true`, `daily_quota.ai_turns` unchanged, zero key in logs/D1 |
| 9 | `GET /lessons/n5-01` (SPA route) | `_routes.json` static bypass | `200 text/html` (`dist/index.html`), **0 Pages Function invocations** |
