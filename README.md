# JapsEasy

**JapsEasy** is a conversation-first Japanese learning Progressive Web App (PWA) designed for Indonesian and English self-learners who want to bridge passive anime-subtitle listening into active, real-world Japanese speaking.

Built for **$0/month** serverless operation on **Cloudflare Pages + Pages Functions (Hono) + Cloudflare D1 (SQLite)**.

---

## Key Features

- **Structured JLPT Progression (`N5 → N4 → N3 → N2 → N1`):**
  - **Deployment #1 (Live MVP):** Full interactive curriculum across **JLPT N5 (6 modules)**, **JLPT N4 (5 modules)**, and **JLPT N3 (5 modules)** — 16 original conversational modules + 6-question Quick Placement Check.
  - **Post-MVP Roadmap:** Structured, previewable **JLPT N2 (4 modules)** and **JLPT N1 (4 modules)** tracks with Can-Do milestones and live N3 mastery readiness indicators.
- **4-Step Conversation-First Learning Loop:**
  1. **Tiered Listening:** Ears-only → Japanese script with toggleable `<ruby>` Furigana & Romaji → English & natural Indonesian translations + `<50 ms` offline **Tap-to-Lookup** dictionary.
  2. **Dual-Register Shadowing:** Side-by-side **Teineigo** (everyday polite `desu/masu`) vs **Futsuukei** (casual / anime speech) with Anime-Bridge warnings and **Role Mute A/B** practice via Web Speech API TTS.
  3. **Guided AI Roleplay (8–10 Turns):** Compressed English backend pivot with 5-Tier AI Failover (`BYOK` → Cerebras/Gemini → Groq → Workers AI → OpenRouter `:free` → **Tier-5 0-Token Guided Dialogue Fallback** so practice works offline or with zero API keys).
  4. **Correction Cards & Micro-SRS:** Save up to 3 phrases/corrections per session into a Cloudflare D1-backed SM-2 spaced repetition deck using batched writes.
- **Privacy & Open-Data Compliance:**
  - Zero-friction Web Crypto session auth (no heavy JWT runtime overhead; keeps Pages Functions CPU P95 `< 7 ms`).
  - Browser-local BYOK keys (never stored in D1 or server logs).
  - 100% original authored dialogs with full open-data attributions (`/credits`) for EDRDG (JMdict/KANJIDIC2), KanjiVG, Tatoeba, Kanjium, and outbound links to official Japan Foundation IRODORI resources.

---

## Architecture & Blueprints

- [Master Contract & 8-Feature Delivery Plan](./docs/00-MASTER-CONTRACT.md)
- [Website Architecture, Anti-Slop UI System & JLPT N5–N1 User Flow](./docs/01-architecture-userflow-n5-n1.md)
- [JLPT N5–N3 Curriculum, Original Dual-Register Dialogs, N2–N1 Roadmap & Legal Compliance](./docs/02-curriculum-dialogs-n5-n3-roadmap-n2-n1.md)
- [Cloudflare Pages, D1 Database & REST API Contract](./docs/03-cloudflare-pages-d1-api-contract.md)

---

## Local Development & Deployment

```bash
# Install dependencies
npm install

# Apply local D1 database migrations
npm run db:migrate:local

# Build & preview locally with Cloudflare Pages Functions + D1
npm run build
npm run pages:dev

# Deploy to Cloudflare Pages + Remote D1
npx wrangler login
npx wrangler d1 create japseasy-db
npm run db:migrate:remote
npm run pages:deploy
```

See [`docs/03-cloudflare-pages-d1-api-contract.md`](./docs/03-cloudflare-pages-d1-api-contract.md) for full environment variable and secret provisioning details.
