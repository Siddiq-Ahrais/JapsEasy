# JapsEasy — Website Architecture, Anti-Slop Design System & JLPT N5–N1 User Flow Blueprint

**Document ID:** `01-architecture-userflow-n5-n1.md`  
**Product:** **JapsEasy** *(rebranded from working title KotobaKai)*  
**Platform:** Cloudflare Pages (`*.pages.dev`) + Pages Functions (Hono) + Cloudflare D1 (SQLite) + Offline-First PWA  
**Target Deployment #1 Scope:** Full interactive conversation-first learning for **JLPT N5, N4, N3** (16 original modules) + structured, zero-404 Roadmap Previews for **JLPT N2 & N1** (8 planned modules).  
**Companion Blueprints:** Aligns with `02-curriculum-dialogs-n5-n3-roadmap-n2-n1.md` (curriculum, static pre-segmented lessons, `dictionary.json`, legal attribution) and `03-cloudflare-pages-d1-api-contract.md` (D1 schema, REST/Zod contracts, 5-tier AI failover router).

---

## 1. Product Identity & Anti-Slop Design System

### 1.1 Brand & Pedagogical Positioning
- **Brand Name:** **JapsEasy** (Japanese wordmark accent: `日本語会話` used discreetly in editorial headers, never as decorative wallpaper).
- **Mission:** Bridge passive anime-subtitle listening into active, real-world Japanese conversation — explicitly contrasting **Teineigo** (*desu/masu* polite everyday speech) against **Futsuukei** (casual / anime speech) so learners never accidentally sound rude to strangers, clerks, or *senpai*.
- **Target Persona:** Indonesian self-learners (18–30) who watch subtitled anime, know or are learning hiragana/katakana, read basic English comfortably for AI hints, and rely on crisp Indonesian glosses as their safety net.
- **Language Split Architecture (Zero-Waste Token Model):**
  - **UI Language Toggle (`lang_ui: 'id' | 'en'`):** Full natural Indonesian and English interface toggle persisted in `localStorage` and synced to `PATCH /api/me/preferences`.
  - **AI Backend Pivot (`EN`):** System prompt, running summary, and structured fields (`EN`, `FIX`, `TIP`, `NEXT`) stay in compressed English on the backend to maximize token-based free-tier quotas (Cerebras 1M TPD, Cloudflare Workers AI 10K Neurons) and prompt-cache prefix reuse.
  - **Static Frontend Glosses (`ID` + `EN`):** Every lesson turn and `dictionary.json` entry ships curated natural Indonesian & English glosses in static edge assets (**0 AI tokens**, `<50 ms` lookup, works offline).

### 1.2 Visual Direction: Japanese Editorial Study Craft
JapsEasy rejects noisy "gamified SaaS" aesthetics (neon purple gradients, floating XP sparkles, confetti popups, redundant status pills). Instead, it embodies a **modern Japanese editorial study notebook & dictionary**: warm paper clarity, disciplined hairline rules, generous line-height for furigana ruby text, and vermilion *hanko*-inspired focal accents.

#### Color Tokens (Light "Washi" & Dark "Sumi" Modes — WCAG AA/AAA)
Define in `src/styles/tokens.css` and expose via Tailwind v4 `@theme`:

| Semantic Token | Light Mode (`Washi`) | Dark Mode (`Sumi Night`) | Usage Rule |
|---|---|---|---|
| `--bg-canvas` | `#FAF8F5` | `#111318` | Page canvas (warm off-white paper / deep ink slate) |
| `--bg-surface` | `#FFFFFF` | `#181B22` | Study cards, lesson panels, dictionary drawer |
| `--bg-subtle` | `#F2EDE6` | `#21252F` | Secondary wells, inactive tabs, code/romaji strips |
| `--border-hairline` | `#E4DDD3` | `#2C323F` | Crisp `1px` dividers, card frames (no heavy drop shadows) |
| `--ink-primary` | `#1A1D24` | `#F2EFE9` | Japanese dialog text, headings, primary copy |
| `--ink-secondary` | `#525866` | `#A2A8B5` | Translations, romaji, metadata, secondary labels |
| `--ink-muted` | `#7A808E` | `#767D8C` | Footnotes, disabled states, N2/N1 roadmap hints |
| `--accent-indigo` | `#243B6B` | `#7DA2EA` | Primary actions, active nav, Teineigo indicator, links |
| `--accent-indigo-hover` | `#1B2D52` | `#99B6F0` | Primary button hover state |
| `--accent-indigo-soft` | `#EBF0F8` | `#1D273B` | Selected row tint, active step surface |
| `--accent-vermilion` | `#C83E2B` | `#E86654` | Hanko JLPT seal, correction highlight (`FIX`), destructive action |
| `--accent-vermilion-soft` | `#FCEEEB` | `#331B1A` | Subtle error/correction surface |
| `--semantic-sage` | `#2A6B4B` | `#54B987` | Completed step, "Natural phrasing" (`FIX: ok`), SRS "Good" |
| `--semantic-ochre` | `#A86812` | `#E2A23B` | Anime-bridge / Futsuukei caution callout, quota warning (`<=5`) |
| `--semantic-ochre-soft` | `#FBF3E4` | `#2F2516` | Register caution callout surface |

#### Typography & Ruby Headroom Rules
- **Japanese Text (`--font-jp`):** `'Noto Sans JP', 'Hiragino Kaku Gothic ProN', 'Yu Gothic', sans-serif` (subset weights `400`, `500`, `700`).
  - **Mandatory Furigana Rule:** Every Japanese dialog container uses `line-height: 2.05` (mobile `1.95`) and `ruby-position: over` with `<rt>` sized at `0.56em` (`color: var(--ink-secondary)`, `font-weight: 500`, `user-select: none`) so furigana never clips or collides with previous lines.
- **Latin UI & Headings (`--font-ui`):** `'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif` (weights `400`, `500`, `600`, `700`).
- **Monospace & Numeric Precision (`--font-mono`):** `'JetBrains Mono', ui-monospace, monospace` for technical/romaji debug or pipe fallback only.
- **Mandatory `tabular-nums`:** Apply Tailwind `tabular-nums` (`font-variant-numeric: tabular-nums`) on **every** numeric metric: JLPT mastery ratios (`4/6`), SRS due badges (`12`), review interval previews (`3d`), roleplay turn counters (`6/10`), daily quota bars (`14/20`), and TTS speed labels (`0.85x`).
- **Spacing & Radius:** Sharp editorial calm — card radius `10px` (`rounded-[10px]`), button/input radius `8px` (`rounded-lg`), hanko level badge `4px` (`rounded`), crisp `1px solid var(--border-hairline)` instead of muddy shadows.

### 1.3 Anti-Slop UI Craft & Natural Bilingual Copy Rules

| Anti-Slop Rule | Forbidden Slop Pattern | JapsEasy Standard |
|---|---|---|
| **No Redundant Badges** | Showing a `"Belum Mulai"` pill next to `0/4 langkah` or `"Tersedia"` on every unlocked card. | Show state **once** via clean progress bar (`0/4`) or contextual button (`Mulai` / `Lanjutkan`). Reserve badges strictly for structural identity (`N5`, `Teineigo`, `Roadmap v2`). |
| **No Decorative Bloat** | Hero gradients, glowing glass cards, oversized stock icons, fake streak flames, or empty stat grids on first load. | Lead directly with actionable study context: level choice, active lesson card, or due SRS queue. |
| **No Raw Markdown Leaks** | Rendering raw `**bold**`, `JA:...\|EN:...`, or unparsed JSON in chat bubbles. | Strictly parse backend pipe output into typed UI fields (`JA`, `EN`, `FIX`, `TIP`, `NEXT`) with clean typography. |
| **Contextual Actions** | Scattering floating FABs or global toolbars disconnected from content. | Place TTS replay, register switch, and "+ Save Card" inline inside the exact turn or dictionary drawer they act upon. |
| **Natural ID & EN Copy** | Robotic literal translation: *"Selamat datang di perjalanan pembelajaran bahasa Jepang AI revolusioner Anda!"* | Concise, grounded copy: ID *"Latihan bicara dari dialog nyata, bukan cuma hafal subtitel."* / EN *"Speak from real conversations, not just subtitles."* |

#### Reference Bilingual UI Copy Table (`src/i18n/messages.ts`)

| Context | Natural Indonesian (`id`) | Natural English (`en`) |
|---|---|---|
| Primary CTA (New Lesson) | `Mulai Pelajaran` | `Start Lesson` |
| Primary CTA (In Progress) | `Lanjutkan Sesi` | `Resume Session` |
| Step 1 Listening | `1. Dengar Bertingkat` | `1. Tiered Listening` |
| Step 2 Shadowing | `2. Shadowing Dua Ragam` | `2. Dual-Register Shadowing` |
| Step 3 Roleplay | `3. Roleplay AI` | `3. Guided AI Roleplay` |
| Step 4 Cards | `4. Kartu Koreksi & SRS` | `4. Correction Cards & SRS` |
| Register Toggle | `Sopan (Teineigo)` / `Kasual Anime (Futsuukei)` | `Polite (Teineigo)` / `Casual Anime (Futsuukei)` |
| Tier-5 Fallback Notice | `Mode Dialog Terpandu aktif (0 token) — sesi tetap berjalan tanpa kuota AI.` | `Guided Dialogue mode active (0 tokens) — continue practicing without AI quota.` |
| AI Output Disclaimer | `Respons latihan AI — bandingkan dengan dialog kurasi di pelajaran.` | `AI practice output — compare with the curated lesson dialog.` |
| N2/N1 Roadmap Notice | `Tahap Roadmap Pasca-MVP — tuntaskan N3 dulu agar siap saat dirilis.` | `Post-MVP Roadmap — master N3 first to be ready at launch.` |

---

## 2. Complete Website Structure, Sitemap, PWA Shell & `src/` Tree

### 2.1 Sitemap & Exact Route Specification
Built as a Vite + React SPA (`BrowserRouter`) served from Cloudflare Pages (`dist/`) with `public/_redirects` (`/* /index.html 200` for non-`/api/*` paths; `/api/*` handled by Pages Functions `functions/api/[[route]].ts`).

| Route | View Name | Access / Scope | Primary Purpose |
|---|---|---|---|
| `/` | **Study Hub / Onboarding** | MVP (Live) | First visit: compact Onboarding + Level Picker (`N5/N4/N3` + inspect `N2/N1` + Placement CTA). Returning user: Active JLPT Track progress, Resume Next Lesson card, Due SRS count (`tabular-nums`), Daily Quota summary. |
| `/placement` | **Quick Placement Check** | MVP (Live) | Optional 60-second 5-question check (listening + register + grammar nuance) that recommends `N5`, `N4`, or `N3`. Skippable at any step. |
| `/levels` | **JLPT Journey Map (`N5–N1`)** | MVP (Live) | Full visual ladder from `N5 → N4 → N3` (interactive MVP tracks) through `N2 → N1` (Post-MVP Roadmap cards) with mastery thresholds, Can-Do summaries, and unlock criteria. |
| `/levels/:jlpt` | **Level Curriculum View** | MVP (`n5`, `n4`, `n3`) + Roadmap (`n2`, `n1`) | For `n5`/`n4`/`n3`: numbered module cards (6 / 5 / 5 modules), per-module 4-step completion ticks, register tags, and Start/Resume CTA. For `n2`/`n1`: structured Roadmap Preview with 4 planned modules, Can-Do milestones, live N3 prerequisite meter, and local bookmark toggle (zero 404s!). Invalid `:jlpt` gracefully redirects to `/levels`. |
| `/lessons/:lessonId` | **4-Step Lesson Workspace** | MVP (`n5-*`, `n4-*`, `n3-*`) | Focused studio mode synced with `?step=listen\|shadow\|roleplay\|cards`. Houses Tiered Listening + Tap-to-Lookup Drawer, Dual-Register Shadowing, Guided AI Roleplay + Tier-5 Fallback, and Correction Cards save flow. Unknown `lessonId` renders a clean recovery card back to `/levels`. |
| `/srs` | **Phrasebook & Micro-SRS** | MVP (Live) | Tab 1: Due Review Queue (SM-2 flip cards, TTS audio, batch submission to `POST /api/srs/review`). Tab 2: Saved Phrasebook searchable & filterable by JLPT level (`N5`/`N4`/`N3`) and register. |
| `/dictionary` | **Mini Dictionary Explorer** | MVP (Live) | Offline client-side instant search (`<50 ms`, `0` Worker calls) over curated static `dictionary.json` (Kanji, Kana, Romaji, EN, ID), JLPT filters, kanji breakdown, register note, TTS, "+ Save to SRS", and EDRDG attribution link. |
| `/settings` | **Settings & BYOK Keys** | MVP (Live) | Language (`ID`/`EN`), Theme (`Light`/`Dark`/`System`), Active JLPT level, Furigana/Romaji defaults, TTS Japanese voice & speed, **BYOK Key Manager (`localStorage`-only)**, Handle update (`PATCH /api/me/preferences`), Offline cache status, SRS JSON export. |
| `/credits` | **Licenses & Attribution** | MVP (Live) | Mandatory legal compliance page: EDRDG (`JMdict`/`KANJIDIC2` CC BY-SA 4.0), `KanjiVG` (CC BY-SA 3.0), `Tatoeba` (CC BY 2.0 FR / CC0), `Kanjium` (CC BY-SA 4.0), and official outbound links to Japan Foundation IRODORI Indonesia & Global. |
| `*` | **Graceful Fallback** | MVP (Live) | Clean editorial "Page not found" view with direct buttons to `/levels` and `/`. |

### 2.2 Responsive Layout & Navigation Architecture

#### Desktop Shell (`>= 1024px`)
- **Left Editorial Navigation Rail (`232px` fixed, `#FAF8F5` / `#111318`, right `1px` hairline):**
  - Top: **JapsEasy** wordmark + small active JLPT hanko tag (`N5`).
  - Primary links (4): `Study` (`/`), `JLPT Map` (`/levels`), `SRS Deck` (`/srs` + compact `tabular-nums` due badge when `due > 0`), `Dictionary` (`/dictionary`).
  - Bottom utility group: `Settings & BYOK` (`/settings`), `Licenses & IRODORI` (`/credits`).
- **Top Slim Utility Bar (`56px` sticky inside main column):**
  - Left: Page breadcrumb / Active JLPT quick switcher (`N5` · `N4` · `N3` · `Roadmap`).
  - Right: Daily AI Quota pill (`16/20` or `BYOK`), Language switch (`ID | EN`), Theme toggle (Sun/Moon).
- **Content Container:** Centered `max-w-5xl` (`1024px`) with `px-8 py-7` breathing room.

#### Mobile Shell (`< 1024px`, 360px–1023px)
- **Compact Top Bar (`52px` sticky):** JapsEasy mark on left; Quota indicator + `ID/EN` toggle + Theme icon on right.
- **Fixed Bottom Navigation Bar (`64px` + `env(safe-area-inset-bottom)`):** 5 thumb-reachable items with icon + short 1-word label:
  1. `Study` (`/`)
  2. `Levels` (`/levels`)
  3. `SRS` (`/srs` + compact dot/count if due > 0)
  4. `Dict` (`/dictionary`)
  5. `More` (`/settings` — includes prominent link to `/credits`)

#### Immersive Lesson Focus Shell (`/lessons/:lessonId`)
- Hides desktop left rail and mobile bottom nav to maximize vertical reading/chat space on mobile and desktop.
- **Sticky Lesson Header (`56px`):** Back button (`← N5`), Lesson title + JLPT seal (`N5 · L3`), compact horizontal **4-Step Stepper** (`1 Listen` · `2 Shadow` · `3 Roleplay` · `4 Cards`), and quick `Dictionary` + `ID/EN` icon triggers.
- **Canvas:** Centered `max-w-3xl` (`768px`) for optimal Japanese reading line length (28–38 characters per line).

### 2.3 PWA Offline Shell & Caching Strategy
- **Web App Manifest (`public/manifest.webmanifest`):**
  - `name: "JapsEasy — Japanese Conversation Practice"`, `short_name: "JapsEasy"`, `display: "standalone"`, `start_url: "/"`, `theme_color: "#243B6B"`, `background_color: "#FAF8F5"`.
- **Service Worker (`public/sw.js`, versioned cache `japseasy-static-v1`):**
  - **Install Precache (Cache-First):** App shell (`index.html`, hashed Vite JS/CSS chunks), static curriculum bundles (`N5`, `N4`, `N3`, `N2/N1` roadmap metadata), `dictionary.json`, and PWA icons.
  - **API Read Routes (`/api/me`, `/api/progress`, `/api/srs/due`, `/api/quota`):** Network-First with graceful fallback to client-side `localStorage` snapshot (`japseasy_state_cache_v1`) so learners can study lessons, use dictionary, and review SRS offline.
  - **API Mutations Offline Queue:** Offline progress ticks (`POST /api/progress`) and SRS reviews (`POST /api/srs/review`) enqueue in `localStorage` (`japseasy_sync_queue_v1`) and flush automatically on `window` `online` event.
  - **Never Cached:** `/api/chat/*` and any request carrying `X-BYOK-Key` bypass Cache Storage completely. When `navigator.onLine === false`, Step 3 automatically enters **Tier-5 Local Guided Dialogue Fallback (0 tokens)**.
- **Cloudflare Asset-First Routing Security Boundary:**
  - `public/` and `dist/` contain **zero** secrets, zero API keys, zero private user logs, and zero server prompts. All static curriculum/dictionary assets are public and license-compliant.

### 2.4 Component & Repository Hierarchy (`src/` + `functions/`)

```text
japseasy/
├── public/
│   ├── _redirects                      # SPA fallback: /* /index.html 200 (Pages Functions handles /api/*)
│   ├── manifest.webmanifest            # PWA manifest
│   ├── sw.js                           # Offline cache-first shell + static lessons/dict + API bypass
│   └── icons/                          # 192x192, 512x512, maskable PNG/SVG hanko icons
├── migrations/
│   └── 0001_init.sql                   # D1 SQLite schema (7 tables + indexes; owned by Backend spec #3)
├── functions/
│   ├── api/
│   │   └── [[route]].ts                # Hono app mounted on Cloudflare Pages Functions
│   └── lib/
│       ├── db.ts                       # Typed D1 helpers & DB.batch() wrappers
│       ├── session.ts                  # Web Crypto SHA-256 session cookie/token verification (<1ms CPU)
│       ├── schemas.ts                  # Shared Zod request/response validators
│       ├── ai-router.ts                # 5-tier failover (BYOK -> Cerebras/Gemini -> Groq -> Workers AI -> OpenRouter -> Tier-5)
│       ├── prompt-builder.ts           # Compressed EN system prompt + 4-turn rolling window + running summary
│       └── pipe-parser.ts              # Strict + resilient parser for JA|EN|FIX|TIP|NEXT format
├── src/
│   ├── main.tsx                        # React mount + Service Worker registration
│   ├── App.tsx                         # Router + Theme/I18n/Session/Toast providers
│   ├── styles/
│   │   ├── tokens.css                  # Washi/Sumi CSS custom properties + ruby headroom rules
│   │   └── index.css                   # Tailwind CSS v4 entry + tabular-nums utilities
│   ├── types/
│   │   ├── curriculum.ts               # Lesson, DialogTurn, TokenSegment, DualRegisterPair, RoleplayScenario, RoadmapModule
│   │   ├── dictionary.ts               # DictEntry, KanjiComponent, LookupResult
│   │   └── api.ts                      # UserProfile, ProgressSummary, SrsItem, QuotaStatus, ChatTurnResponse, ByokConfig
│   ├── i18n/
│   │   ├── messages.ts                 # Natural ID & EN UI dictionary (strongly typed keys)
│   │   └── useI18n.ts                  # Language context & `t(key, params)` helper
│   ├── data/
│   │   ├── lessons/
│   │   │   ├── index.ts                # Unified catalog & lookup helpers (getLessonById, getLessonsByLevel)
│   │   │   ├── n5.ts                   # 6 original N5 conversational modules (pre-segmented + Tier-5 scripts)
│   │   │   ├── n4.ts                   # 5 original N4 conversational modules (pre-segmented + Tier-5 scripts)
│   │   │   └── n3.ts                   # 5 original N3 conversational modules (pre-segmented + Tier-5 scripts)
│   │   ├── roadmap.ts                  # Structured N2 (4 modules) & N1 (4 modules) Post-MVP metadata & Can-Do lists
│   │   ├── placement.ts                # 5 quick placement questions (N5/N4/N3 calibration)
│   │   └── dictionary.json             # Compact pre-segmented JMdict/KANJIDIC2 subset (<25 MiB; MVP ~300-800KB)
│   ├── lib/
│   │   ├── api.ts                      # Typed fetch client + BYOK header injection + offline sync queue
│   │   ├── byok.ts                     # localStorage-only BYOK read/write/clear (never sent to D1)
│   │   ├── dictionary.ts               # Indexed client-side search & instant surface/reading lookup (<50ms)
│   │   ├── tts.ts                      # Web Speech API ja-JP voice manager, rate control, role-mute timer
│   │   ├── sm2.ts                      # Client interval preview helper (authoritative calculation on D1 backend)
│   │   └── storage.ts                  # Safe localStorage wrappers (preferences, offline cache, roadmap bookmark)
│   ├── state/
│   │   ├── SessionContext.tsx          # Bootstrap guest/named user, preferences, progress map, quota state
│   │   └── ThemeContext.tsx            # Light Washi / Dark Sumi / System theme controller
│   ├── components/
│   │   ├── ui/                         # Consolidated anti-slop primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── JlptSeal.tsx            # Editorial hanko-style level badge (N5..N1)
│   │   │   ├── ProgressBar.tsx         # Hairline progress bar with tabular-nums label
│   │   │   ├── SegmentedControl.tsx    # Register toggle / step tabs / ID-EN switch
│   │   │   ├── Drawer.tsx              # Mobile bottom sheet / Desktop right slide-over
│   │   │   └── Modal.tsx               # Accessible dialog (BYOK key setup, confirmations)
│   │   ├── layout/
│   │   │   ├── AppShell.tsx            # Desktop left rail + top utility bar + mobile bottom nav
│   │   │   ├── LessonShell.tsx         # Distraction-free lesson studio header + 4-step stepper
│   │   │   └── OfflineBanner.tsx       # Calm status strip when offline or syncing queued reviews
│   │   ├── japanese/
│   │   │   ├── RubyToken.tsx           # Interactive Japanese token with toggleable <ruby> furigana
│   │   │   ├── AnnotatedLine.tsx       # Full dialog turn with tokens, romaji, EN/ID layers, TTS trigger
│   │   │   └── DictionaryDrawer.tsx    # Tap-to-Lookup slide-over/sheet + Save-to-SRS + EDRDG credit link
│   │   ├── lesson/
│   │   │   ├── Step1Listening.tsx      # 3-Pass Tiered Listening player + toggles + token lookup
│   │   │   ├── Step2Shadowing.tsx      # Teineigo vs Futsuukei comparator + Anime Warning + Role Mute A/B
│   │   │   ├── Step3Roleplay.tsx       # Guided AI chat + pipe-parsed cards + Quota Bar + Tier-5 Fallback
│   │   │   ├── Step4Cards.tsx          # Max-3 correction/starter phrase selector + D1 batch save
│   │   │   └── QuotaBar.tsx            # Tabular-nums daily turns bar + BYOK status trigger
│   │   ├── byok/
│   │   │   └── ByokModal.tsx           # Local-only API key modal (Gemini/Groq/OpenRouter/Cerebras)
│   │   └── roadmap/
│   │       └── RoadmapPreviewCard.tsx  # Structured N2/N1 syllabus, Can-Do milestones, N3 prereq meter
│   └── pages/
│       ├── HomePage.tsx                # Adaptive: Onboarding/Level Picker -> Returning Study Hub
│       ├── PlacementPage.tsx           # Optional 5-question placement check
│       ├── LevelsPage.tsx              # Full JLPT N5 -> N1 Journey Map
│       ├── LevelDetailPage.tsx         # Active N5/N4/N3 module catalog OR N2/N1 roadmap detail
│       ├── LessonWorkspacePage.tsx     # Unified 4-step workspace (?step=listen|shadow|roleplay|cards)
│       ├── SrsPage.tsx                 # Micro-SRS Review Queue + Saved Phrasebook
│       ├── DictionaryPage.tsx          # Standalone offline Mini Dictionary Explorer
│       ├── SettingsPage.tsx            # Preferences, TTS voice, BYOK panel, session handle, export
│       ├── CreditsPage.tsx             # EDRDG, KanjiVG, Tatoeba, Kanjium, Japan Foundation IRODORI links
│       └── NotFoundPage.tsx            # Clean fallback recovery
├── wrangler.jsonc                      # Cloudflare Pages + D1 (`DB`) + optional Workers AI (`AI`)
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 3. End-to-End User Flow Divided by JLPT Levels (`N5`, `N4`, `N3`, `N2`, `N1`)

### 3.1 Master End-to-End Journey Diagram

```mermaid
flowchart TD
    A["First Visit (/) — Instant Guest Bootstrap (POST /api/session/bootstrap)"] --> B{"Choose Starting Path"}
    B -->|"Pick Level Directly"| C["Select N5 / N4 / N3 (or Inspect N2–N1 Roadmap)"]
    B -->|"Optional Quick Check"| D["/placement — 5 Rapid Listening & Register Prompts"]
    D -->|"Recommended N5, N4, or N3 (User can override)"| E["/levels — JLPT N5 → N1 Journey Map"]
    C --> E

    E -->|"Active MVP Tracks"| F["/levels/n5 (6) · /levels/n4 (5) · /levels/n3 (5)"]
    E -->|"Post-MVP Roadmap"| R["/levels/n2 (4) · /levels/n1 (4) Preview + N3 Mastery Gate"]

    F --> G["/lessons/:lessonId — 4-Step Conversation-First Loop"]
    G --> S1["Step 1: Tiered Listening (No Text → JP/Ruby → EN/ID + Tap-to-Lookup)"]
    S1 --> S2["Step 2: Dual-Register Shadowing (Teineigo vs Futsuukei + Role Mute A/B)"]
    S2 --> S3{"Step 3: Guided AI Roleplay (8–10 turns)"}
    S3 -->|"Quota > 0 or BYOK Active"| AI["5-Tier Failover API -> JA|EN|FIX|TIP|NEXT"]
    S3 -->|"Offline / Quota 0 / Provider Exhausted"| T5["Tier-5 Guided Dialogue Fallback (0 Tokens)"]
    AI --> S4["Step 4: Correction Cards (Pick max 3 phrases -> D1 Batch Save)"]
    T5 --> S4

    S4 --> H["Lesson Mastered -> Update D1 Progress & JLPT Seal"]
    H --> I["/srs — Daily Micro-SRS Review Deck (SM-2 Batch Sync)"]
    H --> E
```

### 3.2 Onboarding & Optional Placement Flow (`/`, `/placement`)
1. **Zero-Friction Session Bootstrap:** On first load, `SessionContext` silently calls `POST /api/session/bootstrap`. The Worker issues an `HttpOnly; SameSite=Lax; Secure` guest session cookie (hashed via Web Crypto SHA-256 in D1 `sessions` + `users` row). Zero forced email/password wall!
2. **First-Visit Onboarding Panel (inline on `/` when `total_completed_lessons === 0` and not dismissed):**
   - **Step A — Companion Language:** Crisp segmented toggle (`Bahasa Indonesia` | `English`), immediately switches copy.
   - **Step B — Pick Your Starting Track:**
     - `N5 · Foundation` — *"Know basic hiragana/katakana or starting fresh from anime."*
     - `N4 · Elementary` — *"Handle basic polite chat; ready for real requests, travel & casual shifts."*
     - `N3 · Intermediate` — *"Bridge daily conversation into natural explanations, keigo & nuance."*
     - Secondary subtle link: *"See N2 & N1 Post-MVP Roadmap →"* (`/levels#roadmap`).
   - **Optional CTA:** *"Not sure? Take 60-second Placement Check"* (`/placement`).
3. **Quick Placement Check (`/placement`):**
   - 5 concise, single-screen cards (no timer stress, skippable anytime):
     - Q1 (N5 Listening): Play short TTS greeting/konbini phrase → pick meaning.
     - Q2 (N5→N4 Register): Identify why `俺 (ore)` fails with a store clerk vs `私 (watashi)`.
     - Q3 (N4 Grammar/Action): Choose natural polite `~te kudasai` / `~te itadakemasu ka` request.
     - Q4 (N3 Nuance): Distinguish `~わけ (wake)` / `~ように (you ni)` in natural conversation.
     - Q5 (N3 Register Bridge): Match casual *izakaya* reaction to its workplace *keigo* equivalent.
   - **Result Screen:** Recommends `N5` (0–1 correct), `N4` (2–3 correct), or `N3` (4–5 correct) with 1-sentence rationale. Clicking *"Start at [Level]"* fires `PATCH /api/me/preferences` (`current_jlpt`) and opens `/levels/:jlpt`. User can override to any active level (`N5`/`N4`/`N3`) with 1 click.

### 3.3 JLPT Journey Map (`N5 → N4 → N3 → N2 → N1`) & Progression Criteria

| JLPT Level | CEFR | Deployment #1 Status | Modules | Mastery Threshold | Unlock / Access State | Default Lesson Scaffolds |
|---|---|---|---|---|---|---|
| **N5** *(Foundation)* | A1 | **Interactive MVP** | 6 modules | **≥ 5 / 6 modules** (`≥ 80%`) | Open immediately | Furigana **ON**, Romaji 1-tap toggle, TTS `0.85x`, 6–8 roleplay turns, starter reply chips ON |
| **N4** *(Elementary)* | A2 | **Interactive MVP** | 5 modules | **≥ 4 / 5 modules** (`≥ 80%`) | Open immediately *(recommended after N5 Mastery or Placement)* | Furigana **ON** (collapsible), Romaji hidden in toggle, TTS `0.95x`, 8 roleplay turns, starter chips optional |
| **N3** *(Intermediate Bridge)* | B1 | **Interactive MVP** | 5 modules | **≥ 4 / 5 modules** (`≥ 80%`) | Open immediately *(recommended after N4 Mastery or Placement)* | Furigana **OFF** (tap-to-reveal per word or toggle ON), Romaji OFF, TTS `1.0x`, 8–10 roleplay turns, nuanced `FIX`/`TIP` |
| **N2** *(Upper-Intermediate)* | B2 | **Roadmap Preview (Post-MVP)** | 4 planned | Tracked post-MVP | **Previewable, Locked for Practice** — shows live N3 Mastery prerequisite meter (`X / 5 N3`) | Syllabus preview, Can-Do milestones, local Roadmap Bookmark |
| **N1** *(Advanced)* | C1 | **Roadmap Preview (Post-MVP)** | 4 planned | Tracked post-MVP | **Previewable, Locked for Practice** — shows N2 prerequisite chain | Syllabus preview, Can-Do milestones, local Roadmap Bookmark |

- **Lesson Completion Rule (D1 `lesson_progress`):**
  - A lesson has 3 core practice checkpoints (`listening_done`, `shadowing_done`, `roleplay_done`) plus optional Step 4 SRS save.
  - A lesson flips to **Completed** (`completed_at` set) once all 3 core checkpoints are done (Tier-5 Guided Dialogue counts fully for `roleplay_done` so offline/quota-limited learners are never blocked from progression!).
- **Soft-Guided Access for N5–N3:** Learners are never locked behind artificial gates inside N5–N3. If a learner jumps directly to N3, the UI calmly respects their choice while still displaying N5/N4 completion rings on `/levels`.

### 3.4 Target Deployment #1 — Full Interactive 4-Step Loop (`N5`, `N4`, `N3`)

Every lesson across **N5 (6 modules)**, **N4 (5 modules)**, and **N3 (5 modules)** opens at `/lessons/:lessonId?step=listen` and walks through the exact 4-step conversation loop from the PRD:

#### Step 1: Tiered Listening (`?step=listen`)
Designed to break anime-subtitle visual dependency without leaving learners stranded.
1. **3-Pass Progressive Reveal Bar (`SegmentedControl`):**
   - **Pass 1 — Ears Only (`Tanpa Teks` / `No Text`):** Dialog script is hidden behind a clean audio card showing active speaker indicator (`Speaker A` / `Speaker B`), line progress (`Line 2 of 6`, `tabular-nums`), and Web Speech API TTS controls (`Play All`, `Pause`, `Replay Line`, Speed `0.75x / 0.85x / 1.0x / 1.15x`). Prompt below asks user to catch the gist before peeking.
   - **Pass 2 — Japanese Script (`Skrip Jepang`):** Reveals full Japanese turns built from pre-segmented `TokenSegment[]`. Independent toggles in the step toolbar control **Furigana (`ふりがな`)** and **Romaji** (instant `<50 ms` CSS/DOM toggle, 0 network calls).
   - **Pass 3 — Bilingual Meaning (`EN & ID`):** Reveals both the **English Pivot** line and **Natural Indonesian** translation beneath each turn.
2. **Instant Tap-to-Lookup Dictionary Drawer:**
   - Every content word in Pass 2 & Pass 3 is a tappable `<RubyToken>` with subtle dotted underline on hover/focus.
   - Tapping any token resolves synchronously from static `dictionary.json` (`<50 ms`, `0` Worker calls) and opens `DictionaryDrawer` (bottom sheet on mobile, right panel on desktop):
     - Surface Kanji + Kana reading + Romaji + JLPT Seal (`N5`/`N4`/`N3`) + Part of speech
     - Curated **English** & **Indonesian** glosses
     - Kanji component breakdown (when kanji present)
     - **Register / Anime Note** (if applicable, e.g., casual contraction or politeness warning)
     - Single-word TTS Play button (`ja-JP`)
     - Contextual **"+ Save to SRS"** button (persists via `POST /api/srs/items`)
     - Compact legal footer: *"Data: JMdict/KANJIDIC2 (EDRDG) · Credits"* linking to `/credits`.
3. **Step Exit:** Clicking **"Mark Listening Complete & Continue →"** calls `POST /api/progress` (`{ lesson_id, jlpt_level, listening_done: true }`) and moves to `?step=shadow`.

#### Step 2: Dual-Register Shadowing (`?step=shadow`)
Turns passive recognition into muscle-memory pronunciation while directly solving anime-register confusion.
1. **Teineigo vs Futsuukei Comparison View:**
   - Desktop: crisp 2-column aligned cards (`Teineigo · Everyday Polite` with indigo top rule vs `Futsuukei · Anime / Casual` with ochre top rule).
   - Mobile: synchronized segmented switch (`Teineigo` | `Futsuukei` | `Compare Pair`) per dialog line so text never squishes into unreadable narrow columns.
   - **Anime-Bridge Caution Callout:** Highlighted ochre-left-border note per pair explaining the structural shift (e.g., `見ています → 見てる` contraction, `うん (yes)` vs `ううん (no)` vowel-length/pitch trap, `俺 (ore)` warning with strangers or *senpai*).
2. **Interactive Role-Mute A/B Shadowing Player:**
   - **Register Playback Target:** Shadow either the `Teineigo` track or the `Futsuukei` track.
   - **Role Selector (`SegmentedControl`):**
     - `Listen Both` — Plays A & B continuously.
     - `I am Speaker A (Mute A)` — Plays B aloud; pauses automatically on A's turns with a live visual speaking-window countdown bar (calculated from character length & speed factor) and highlighted prompt line so the user speaks A's line aloud in tempo!
     - `I am Speaker B (Mute B)` — Mirrors the flow for Speaker B.
   - **Controls:** Speed selector (`0.75x`, `0.9x`, `1.0x`, `1.1x`), Line Loop toggle (`Repeat current line`), and Skip/Previous turn buttons.
3. **Step Exit:** Clicking **"Complete Shadowing & Start Roleplay →"** calls `POST /api/progress` (`shadowing_done: true`) and transitions to `?step=roleplay`.

#### Step 3: Guided AI Roleplay (`?step=roleplay`)
Active spontaneous output bounded to **8–10 turns** to protect free-tier AI budgets and keep sessions crisp (5–10 min).
1. **Top Mission & Quota Header:**
   - **Mission Card:** Partner persona, concrete communicative goal (e.g., N5 Konbini: *"Order bento + coffee, decline bag with daijoubu desu, ask to pay by card"*), active register switch (`Teineigo` vs `Futsuukei`, locked once session starts or restartable cleanly), and turn counter (`3 / 8` or `3 / 10`, `tabular-nums`).
   - **Daily Quota Bar (`QuotaBar`):** Displays remaining free daily turns (`14 / 20 free turns today`) fetched from `GET /api/quota`. When BYOK is configured in `localStorage`, replaces quota bar with calm indigo status: `BYOK Active · [Provider]` + `Manage Key` trigger.
2. **Starting & Conducting Turns (`POST /api/chat/start` → `POST /api/chat/turn`):**
   - Backend uses compressed EN system prompt + last 4 turns + running EN summary, returning pipe-parsed structured fields (`JA`, `EN`, `FIX`, `TIP`, `NEXT`) plus `provider_used` and updated quota count.
   - **Assistant Message Card Layout:**
     - **Japanese Bubble (`JA`):** Pre-tokenized/selectable Japanese text with inline TTS Replay button and 1-tap `Show EN` toggle (or auto-shown on N5).
     - **Correction & Tip Sub-Panel (Anti-Slop):**
       - If `FIX === "ok"`: minimal single-line sage confirmation (`✓ Natural phrasing`) — zero clutter.
       - If `FIX` contains a correction: vermilion-left-bordered strip displaying the improved Japanese phrase + concise EN reason + inline **"+ Save to Cards (1/3)"** button!
       - `TIP`: compact 1-line pragmatic/register hint.
     - **Next-Turn Nudge (`NEXT`):** Rendered subtly right above the user text input (e.g., *"Hint: Ask if you can pay by card"*), with optional collapsible Japanese starter chips on N5/N4.
   - Subtle disclaimer under composer: *"AI practice output — compare with curated lessons."*
3. **BYOK Modal (`ByokModal`):**
   - Triggered from `QuotaBar`, Settings, or automatically offered when free daily turns reach `0`.
   - Fields: Provider select (`gemini`, `groq`, `openrouter`, `cerebras`), API key password input, Show/Hide toggle, **Save Locally**, and **Remove Key**.
   - **Security Guarantee Displayed Clearly:** Key lives strictly in browser `localStorage` (`japseasy_byok_v1`), is transmitted only over HTTPS headers (`X-BYOK-Provider`, `X-BYOK-Key`), and is **never** persisted to Cloudflare D1 or server logs.
4. **Graceful Tier-5 0-Token Guided Dialogue Fallback:**
   - Automatically engages (without crash or red error wall!) whenever: (a) browser is offline, (b) daily free quota hits `0` and no BYOK key is set, or (c) backend failover router exhausts Tiers 1–4 (`429`/`5xx`).
   - Renders an ochre informational strip: *"Guided Dialogue mode (0 tokens) — practice this scenario with branching prompts."*
   - Steps through 3–4 realistic branching turns from the lesson's static `fallbackScript` (user picks or types matching Japanese responses → gets instant curated partner reply + `FIX`/`TIP` coaching note → completes mission!).
5. **Step Exit:** Completing the mission (or finishing turn 8–10 / Guided Fallback) saves `roleplay_done: true` via `POST /api/progress` and presents **"Review Correction Cards →"** (`?step=cards`).

#### Step 4: Correction Cards & Micro-SRS (`?step=cards`)
Consolidates errors and key phrases without overwhelming the learner or D1 write limits.
1. **Candidate Pool:** Combines (a) Corrections (`FIX` items) captured during Step 3 Roleplay, and (b) Curated `StarterSrsPhrase[]` bundled with the lesson.
2. **Strict 3-Card Session Cap:** Checkboxes allow selecting **up to 3 phrases** per session (`Selected: 2 / 3`, `tabular-nums`). Selecting a 4th gently prompts the user to uncheck one first (pedagogical focus + protects D1's 100K writes/day budget).
3. **Card Preview:** Shows Surface JA + Reading + Romaji + EN & ID gloss + Register note.
4. **Single Batch Save:** Clicking **"Save to SRS Deck & Finish Lesson"** sends one `POST /api/srs/items` call (single D1 `DB.batch()` insert), displays the calm **Lesson Complete Summary** (updated JLPT level ring + hanko checkmark), and offers two clear next steps: **"Next Lesson →"** or **"Review Due SRS Deck"** (`/srs`).

### 3.5 JLPT N2 & N1 Tracks (Structured Roadmap Previews — Post-MVP)
Mapped transparently on `/levels`, `/levels/n2`, and `/levels/n1` so learners see the full `N5 → N1` horizon with **zero broken routes** and **zero fake clickable dead-ends**:
- **Visual Identity:** Editorial muted slate framing with crisp hanko seal `N2 · ROADMAP` or `N1 · ROADMAP`.
- **N2 Roadmap (`/levels/n2` — Upper-Intermediate / CEFR B2):**
  - Displays all **4 planned modules**: (1) Business Email & Meeting Etiquette, (2) News & Society Discussion, (3) Subtle Nuance & Conditionals, (4) Media & Anime Theme Criticism.
  - Each card shows Can-Do milestone bullets, register focus (*sonkeigo/kenjougo* & written-to-spoken bridge), and `Post-MVP v2` status label.
  - **Live N3 Prerequisite Readiness Bar:** Reads real progress from `SessionContext` (`N3 Mastery: 2 / 5 modules` — turns sage `"N2-Ready"` once N3 reaches `≥ 4/5`).
- **N1 Roadmap (`/levels/n1` — Advanced / CEFR C1):**
  - Displays all **4 planned modules**: (1) Formal Speeches & Full Keigo Mastery, (2) Academic & Editorial Debate, (3) Literary & Period-Anime Idioms (*yojijukugo* / classical nuance), (4) High-Nuance Persuasion & Rhetoric.
  - Shows prerequisite chain (`Requires N3 → N2 mastery`).
- **Actionable Controls (No Broken Links):**
  - Local toggle button: **"Bookmark Roadmap Updates"** (stored cleanly in `localStorage` without wasting D1 tables).
  - Direct CTA back to the learner's next uncompleted N5–N3 lesson: **"Continue Active N3 Track →"** (or active level).

### 3.6 Supporting Pages Flow
- **Phrasebook & Micro-SRS Review (`/srs`):**
  - **Queue View (`Due Now: N`):** Clean study card (Front: Japanese phrase + TTS button + optional Furigana peek; Flip via button or `Space` key; Back: Reading, Romaji, EN + ID gloss, Register caution note, Source lesson link).
  - **SM-2 Rating Controls (`1` Again · `2` Hard · `3` Good · `4` Easy):** Each displays next review interval preview (`tabular-nums`).
  - **D1 Batch Write Optimization:** Ratings buffer locally during the review session and flush in batches (every 5 cards, on session finish, or on `visibilitychange`/unmount) via a single `POST /api/srs/review` call executed as `DB.batch()` in D1. Offline ratings queue in `localStorage` and replay automatically when back online.
  - **Phrasebook View:** Filter by `All | N5 | N4 | N3`, search locally, play TTS, inspect next due date, or delete card.
- **Mini Dictionary Explorer (`/dictionary`):**
  - Instant search box (80 ms debounce) matching Kanji, Kana, Romaji, English, or Indonesian against static `dictionary.json` (`<50 ms`, `0` Worker calls).
  - Filter chips: `All`, `N5`, `N4`, `N3`, `Anime/Casual`, `Polite/Keigo`.
  - Clean two-pane detail (desktop) / expandable drawer (mobile) with kanji breakdown, example sentence + TTS, "+ Save to SRS", and visible EDRDG CC BY-SA 4.0 credit link to `/credits`.
- **Settings & BYOK Keys (`/settings`):**
  - **Language & Appearance:** `ID / EN` UI toggle, `Light Washi / Dark Sumi / System` theme, Active JLPT track (`N5 / N4 / N3`), Default Furigana & Romaji behavior.
  - **Audio (Web Speech API):** Enumerates available `ja-JP` browser voices (with clean fallback notice if OS lacks Japanese voices), default playback speed slider (`0.75x–1.15x`), and test audio button.
  - **BYOK AI Provider Keys:** Inline management card matching `ByokModal` (provider select, key input, clear button, local-only privacy notice).
  - **Account & Offline Data:** Optional friendly handle (`PATCH /api/me/preferences`), PWA offline cache status indicator, Export SRS cards to JSON, and link to `/credits`.
- **Licenses & Attribution (`/credits`):**
  - Permanent, easily reachable route (linked from Desktop Sidebar footer, Mobile Settings, Dictionary Drawer, and Dictionary Explorer — fulfilling EDRDG's rule that attribution cannot reside only on a launch screen).
  - Lists exact required attributions & links: **EDRDG (JMdict & KANJIDIC2, CC BY-SA 4.0)**, **KanjiVG (CC BY-SA 3.0)**, **Tatoeba (CC BY 2.0 FR / CC0)**, **Kanjium (CC BY-SA 4.0)**, plus official outbound links to **The Japan Foundation IRODORI Indonesia** (`https://sites.google.com/view/jf-irodori/halaman-muka`) and **IRODORI Global** (`https://www.irodori.jpf.go.jp/en/index.html`) with explicit copyright notice that JapsEasy contains 100% original dialogs and hosts zero IRODORI PDFs/audio/illustrations.

---

## 4. Feature-by-Feature Git Branch / PR Merge Sequence (Target Deployment #1 up to N3)

Every feature below is an **atomic, verifiable vertical slice** designed for sequential implementation on **1 dedicated git branch → independent audit (`typecheck`, `lint`, `test`, `build`, runtime smoke) → merge & push 1-by-1** (respecting clean git history with zero AI attribution). Earlier slices never break when later slices land.

### Summary Dependency Order

| Order | Branch Name | Slice Title | Depends On |
|---|---|---|---|
| **1** | `feat/01-foundation-design-system-shell` | Vite + React + Tailwind v4 Washi/Sumi Design System, i18n, App Shell & `/credits` | None |
| **2** | `feat/02-cloudflare-pages-d1-session-api` | Cloudflare Pages + Hono Functions + D1 Migrations + Session/Progress/Quota API | #1 |
| **3** | `feat/03-curriculum-data-jlpt-journey-map` | 16 Original N5–N3 Lessons, N2–N1 Roadmap Data, Onboarding, `/placement`, `/levels` | #1, #2 |
| **4** | `feat/04-lesson-listening-tap-dictionary` | Lesson Studio Shell, Step 1 Tiered Listening, Web Speech TTS, Tap-to-Lookup & `/dictionary` | #3 |
| **5** | `feat/05-dual-register-shadowing-studio` | Step 2 Dual-Register Comparator (Teineigo vs Futsuukei) & Role Mute A/B Player | #4 |
| **6** | `feat/06-ai-roleplay-failover-byok-fallback` | 5-Tier AI Failover Backend, Pipe Parser, Step 3 Roleplay UI, BYOK Modal & Tier-5 Fallback | #2, #4 |
| **7** | `feat/07-correction-cards-micro-srs-deck` | D1 Batch SRS API (SM-2), Step 4 Correction Cards (Max 3) & `/srs` Review Deck | #2, #6 |
| **8** | `feat/08-settings-pwa-offline-qa-polish` | `/settings` Panel, PWA Manifest + Service Worker Offline Shell, Security & Anti-Slop QA | #1–#7 |

---

### Detailed Specification per Feature Slice

#### Feature 1 — `feat/01-foundation-design-system-shell`
- **Commit / Merge Summary:** `feat(ui): scaffold JapsEasy Vite/React/Tailwind app shell, Washi/Sumi tokens, ID/EN i18n, and /credits`
- **Exact Files Touched:**
  - `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `public/_redirects`
  - `src/main.tsx`, `src/App.tsx`, `src/styles/tokens.css`, `src/styles/index.css`
  - `src/i18n/messages.ts`, `src/i18n/useI18n.ts`, `src/state/ThemeContext.tsx`, `src/lib/storage.ts`
  - `src/components/ui/{Button,Card,JlptSeal,ProgressBar,SegmentedControl,Drawer,Modal}.tsx`
  - `src/components/layout/{AppShell,LessonShell,OfflineBanner}.tsx`
  - `src/pages/{CreditsPage,NotFoundPage}.tsx` + minimal route stubs for `/`, `/placement`, `/levels`, `/levels/:jlpt`, `/lessons/:lessonId`, `/srs`, `/dictionary`, `/settings`
- **Acceptance Criteria:**
  - `npm run typecheck && npm run build` exits `0` with zero warnings/errors.
  - Light (`Washi`) and Dark (`Sumi`) modes switch cleanly with `Noto Sans JP` + `Plus Jakarta Sans` loaded and `tabular-nums` applied to numeric badges.
  - `ID | EN` toggle updates navigation, headers, and `/credits` copy naturally with zero robotic text.
  - Desktop sidebar (`>=1024px`) and Mobile bottom navigation (`375px`) render with zero horizontal overflow.
  - `/credits` displays complete EDRDG, KanjiVG, Tatoeba, Kanjium, and Japan Foundation IRODORI outbound links.

#### Feature 2 — `feat/02-cloudflare-pages-d1-session-api`
- **Commit / Merge Summary:** `feat(api): add Cloudflare Pages Hono functions, D1 init migration, guest session bootstrap, progress and quota endpoints`
- **Exact Files Touched:**
  - `wrangler.jsonc`, `migrations/0001_init.sql`
  - `functions/api/[[route]].ts`, `functions/lib/{db,session,schemas}.ts`
  - `src/types/api.ts`, `src/lib/api.ts`, `src/state/SessionContext.tsx`
  - `src/App.tsx` (wrap with `SessionProvider`)
- **Acceptance Criteria:**
  - `wrangler d1 migrations apply japseasy-db --local` applies cleanly with all 7 indexed tables (`users`, `sessions`, `lesson_progress`, `srs_items`, `chat_sessions`, `chat_turns`, `daily_quota`).
  - `GET /api/health` returns `200 { ok: true, db: "ok" }`.
  - `POST /api/session/bootstrap` creates a hashed guest session via Web Crypto SHA-256 (`HttpOnly; SameSite=Lax`) without heavy JWT libraries; subsequent `GET /api/me`, `PATCH /api/me/preferences`, `GET/POST /api/progress`, and `GET /api/quota` pass strict Zod validation.
  - Frontend gracefully falls back to local state if API is unreachable during static preview.

#### Feature 3 — `feat/03-curriculum-data-jlpt-journey-map`
- **Commit / Merge Summary:** `feat(curriculum): seed 16 original N5-N3 lessons, N2-N1 roadmap data, onboarding, placement check, and JLPT map`
- **Exact Files Touched:**
  - `src/types/curriculum.ts`
  - `src/data/lessons/{index,n5,n4,n3}.ts`, `src/data/roadmap.ts`, `src/data/placement.ts`
  - `src/components/roadmap/RoadmapPreviewCard.tsx`
  - `src/pages/{HomePage,PlacementPage,LevelsPage,LevelDetailPage}.tsx`
- **Acceptance Criteria:**
  - All 16 original conversational modules (`6 N5 + 5 N4 + 5 N3`) validate against TypeScript schemas with pre-segmented tokens, furigana, romaji, EN/ID glosses, Dual-Register pairs, and Tier-5 fallback scripts (zero copied IRODORI text).
  - `/` renders Onboarding + Level Picker for new learners and Active Study Hub for returning learners.
  - `/placement` completes 5 questions, recommends `N5`, `N4`, or `N3`, saves preference via `PATCH /api/me/preferences`, and lets user override.
  - `/levels`, `/levels/n5`, `/levels/n4`, `/levels/n3`, `/levels/n2`, `/levels/n1` all render HTTP 200 with zero broken links; N2 & N1 clearly display Post-MVP Roadmap previews + live N3 prerequisite meter + local bookmark toggle.

#### Feature 4 — `feat/04-lesson-listening-tap-dictionary`
- **Commit / Merge Summary:** `feat(lesson): build Step 1 Tiered Listening, Web Speech TTS engine, Tap-to-Lookup drawer, and /dictionary explorer`
- **Exact Files Touched:**
  - `src/types/dictionary.ts`, `src/data/dictionary.json`, `src/lib/{dictionary,tts}.ts`
  - `src/components/japanese/{RubyToken,AnnotatedLine,DictionaryDrawer}.tsx`
  - `src/components/lesson/Step1Listening.tsx`
  - `src/pages/{LessonWorkspacePage,DictionaryPage}.tsx`
- **Acceptance Criteria:**
  - `/lessons/:lessonId?step=listen` cleanly enforces 3-pass tiered listening: Pass 1 hides text, Pass 2 toggles Furigana & Romaji independently (`<50 ms`, zero ruby overlap), Pass 3 shows EN + ID translations.
  - Web Speech API TTS speaks individual turns and full dialog with speed control (`0.75x–1.15x`) and degrades gracefully when browser lacks `ja-JP` voices.
  - Tapping any segmented Japanese token opens `DictionaryDrawer` from static `dictionary.json` in `<50 ms` with **0 Worker network calls** and visible EDRDG credit link.
  - `/dictionary` searches across Kanji, Kana, Romaji, EN, and ID with JLPT filters and instant results; `dictionary.json` stays well below Cloudflare's `25 MiB` static file limit.

#### Feature 5 — `feat/05-dual-register-shadowing-studio`
- **Commit / Merge Summary:** `feat(shadowing): add Step 2 Teineigo vs Futsuukei comparator, anime-bridge cautions, and Role Mute A/B player`
- **Exact Files Touched:**
  - `src/components/lesson/Step2Shadowing.tsx`
  - `src/lib/tts.ts` (add timed role-mute pause loop & speaker turn progress callback)
  - `src/pages/LessonWorkspacePage.tsx` (wire `?step=shadow` + progress persistence)
- **Acceptance Criteria:**
  - `?step=shadow` renders crisp Teineigo vs Futsuukei comparisons (2-column desktop, segmented mobile view) with ochre Anime-Bridge caution callouts.
  - Role Mute (`Listen Both`, `Mute A`, `Mute B`) pauses proportionally on the user's muted turns with a live visual speaking progress bar, then automatically resumes the partner's TTS line.
  - Speed control (`0.75x–1.1x`) and single-line loop work reliably; completing shadowing updates D1 `lesson_progress.shadowing_done = 1` via `POST /api/progress`.

#### Feature 6 — `feat/06-ai-roleplay-failover-byok-fallback`
- **Commit / Merge Summary:** `feat(roleplay): implement 5-tier AI failover router, pipe parser, Step 3 Roleplay chat, BYOK modal, and Tier-5 fallback`
- **Exact Files Touched:**
  - `functions/lib/{ai-router,prompt-builder,pipe-parser}.ts`
  - `functions/api/[[route]].ts` (add `POST /api/chat/start`, `POST /api/chat/turn`)
  - `src/lib/byok.ts`, `src/components/byok/ByokModal.tsx`
  - `src/components/lesson/{Step3Roleplay,QuotaBar}.tsx`
  - `src/pages/LessonWorkspacePage.tsx` (wire `?step=roleplay`)
- **Acceptance Criteria:**
  - Backend router follows exact order: BYOK header (`X-BYOK-Provider`/`X-BYOK-Key`, **never** written to D1 or logged) → Cerebras/Gemini → Groq (`qwen/qwen3.8-27b` → `gpt-oss-120b` → `gpt-oss-20b` respecting `retry-after` / `x-ratelimit-remaining-requests`) → Workers AI (`@cf/meta/llama-3.1-8b-instruct-fp8-fast`) → OpenRouter `:free` → Tier-5 deterministic Guided Dialogue Fallback.
  - Compressed EN prompt + 4-turn rolling window + EN running summary keeps turn payloads compact; pipe parser cleanly parses `JA|EN|FIX|TIP|NEXT` and gracefully recovers malformed LLM responses.
  - With **zero API keys configured** or when offline/quota-exhausted, Step 3 seamlessly runs Tier-5 0-token Guided Dialogue and allows completing the lesson mission (`roleplay_done = 1`).
  - BYOK modal saves/clears keys strictly in `localStorage` and updates `QuotaBar` immediately.

#### Feature 7 — `feat/07-correction-cards-micro-srs-deck`
- **Commit / Merge Summary:** `feat(srs): add D1 batch SM-2 SRS endpoints, Step 4 max-3 Correction Cards selector, and /srs review deck`
- **Exact Files Touched:**
  - `functions/api/[[route]].ts` (add `GET /api/srs/due`, `POST /api/srs/items`, `POST /api/srs/review` using `DB.batch()`)
  - `functions/lib/db.ts` (SM-2 batch update SQL helpers)
  - `src/lib/sm2.ts`, `src/components/lesson/Step4Cards.tsx`, `src/pages/SrsPage.tsx`
  - `src/components/japanese/DictionaryDrawer.tsx` (enable "+ Save to SRS" live action)
  - `src/pages/LessonWorkspacePage.tsx` (wire `?step=cards` + Lesson Complete summary)
- **Acceptance Criteria:**
  - Step 4 displays Step 3 `FIX` corrections + lesson starter phrases and enforces the **≤ 3 cards/session** cap cleanly before submitting one batch `POST /api/srs/items`.
  - `/srs` shows accurate due count (`tabular-nums`), supports flip cards (`Space` / tap), TTS playback, keyboard ratings (`1–4`), and submits reviews in batches to D1 via `DB.batch()`.
  - Saved Phrasebook tab filters cleanly by `N5 / N4 / N3`, searches locally, and lets users remove items.

#### Feature 8 — `feat/08-settings-pwa-offline-qa-polish`
- **Commit / Merge Summary:** `feat(pwa): complete /settings panel, offline service worker shell, asset security audit, and release polish`
- **Exact Files Touched:**
  - `public/manifest.webmanifest`, `public/sw.js`, `public/icons/*`
  - `src/pages/SettingsPage.tsx`, `src/main.tsx` (SW lifecycle + update toast)
  - `src/lib/api.ts` (offline mutation queue replay on reconnect)
  - Unit & integration test suite (`tests/*.test.ts`: pipe parser, SM-2 math, dictionary lookup, offline fallback, API schema validation)
- **Acceptance Criteria:**
  - `/settings` controls ID/EN language, Washi/Sumi theme, active JLPT level, Furigana/Romaji defaults, TTS voice/speed, BYOK key management, handle edit, and SRS JSON export.
  - Service Worker caches app shell + static N5–N3 lessons + `dictionary.json`; going offline keeps lessons, dictionary, and Tier-5 Guided Dialogue 100% usable and replays queued SRS/progress syncs on reconnect.
  - Asset-first security audit confirms **zero** secrets, `.env` values, or private prompts exist inside `dist/`.
  - Full verification passes (`npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, and `wrangler pages dev dist` smoke check across all routes returning HTTP 200).
