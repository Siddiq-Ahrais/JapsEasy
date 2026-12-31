# JapsEasy — Curriculum, Original Annotated Dialogs (N5–N3), Roadmap (N2–N1), Static Dictionary Schema & Legal Compliance Blueprint

> **Document ID:** `02-curriculum-dialogs-n5-n3-roadmap-n2-n1.md`  
> **Product:** **JapsEasy** *(rebranded from working title KotobaKai)*  
> **Scope:** Complete JLPT N5→N1 Curriculum Architecture, 100% Original Annotated Dual-Register Dialog Seed Content (N5–N3 MVP + N2–N1 Roadmap), Static Pre-Segmented `dictionary.json` Schema & Starter Seed, and `/credits` Legal & Attribution Compliance Spec.  
> **Alignment:** Strictly aligned with `PRD Aplikasi Belajar Bahasa Jepang.md`, UI/UX Architecture (`01-architecture-userflow-n5-n1.md`), and Cloudflare Pages + D1 API Contract (`03-cloudflare-pages-d1-api-contract.md`).  
> **Content Integrity Guarantee:** **100% original authored Japanese dialogs, English pivot translations, Indonesian glosses, and roleplay scripts.** Zero text, audio, PDFs, or illustrations copied or re-hosted from The Japan Foundation's IRODORI.

---

## Executive Summary & Pedagogical Foundation

**JapsEasy** bridges the gap between Indonesian anime viewers who possess passive listening familiarity (intonation, sentence-final particles *ne/yo/ka*, high-frequency casual words) and active real-world Japanese conversation. Every MVP module (JLPT **N5**, **N4**, and **N3** — **16 active modules total**) executes the PRD's **4-Step Conversation-First Loop**:

1. **Step 1 — Tiered Listening (`listening_done`):** Play audio (Web Speech API default, 0 MB download) with progressive reveal: (a) No text → (b) Japanese script with optional `<ruby>` furigana & romaji → (c) EN pivot & natural ID translation + instant `<50 ms` client-side **Tap-to-Lookup** from static `dictionary.json` (0 Worker calls, 0 AI tokens).
2. **Step 2 — Dual-Register Shadowing (`shadowing_done`):** Side-by-side **Teineigo (polite real-world `desu/masu`)** vs **Futsuukei (casual / anime-adjacent plain form)** with explicit **Anime-Bridge Warnings** explaining *when casual anime phrasing sounds unnatural or rude* to strangers, store staff, or *senpai*.
3. **Step 3 — Guided AI Roleplay (`roleplay_done`):** 8–10 turn mission-driven roleplay using compressed English backend system prompts (`≤ 610` input tokens / `≤ 140` output tokens, pipe format `JA:...|EN:...|FIX:...|TIP:...|NEXT:...`), plus a **Tier-5 0-Token Guided Dialogue Fallback Tree** (3–4 branching turns) embedded in every lesson JSON so learning never stops when free AI quotas exhaust or offline.
4. **Step 4 — Correction Cards & Micro-SRS:** Save up to 3 lesson phrases or AI corrections into Cloudflare D1 (`srs_items`) via batch writes, seeded with curated `StarterSrsPhrase[]` per module.

### Cross-Blueprint Schema Alignment

| Contract Field | Canonical Format Across Blueprints (`01`, `02`, `03`) |
| :-- | :-- |
| `jlpt_level` | `'N5' \| 'N4' \| 'N3' \| 'N2' \| 'N1'` |
| `lesson_id` | `n5-01`..`n5-06`, `n4-01`..`n4-05`, `n3-01`..`n3-05`, `n2-01`..`n2-04`, `n1-01`..`n1-04` |
| `register` | `'teineigo' \| 'futsuukei'` |
| `lang_ui` | `'id' \| 'en'` (EN pivot for AI backend; natural ID static glosses in frontend) |
| `srs_items` fields | `surface_ja`, `reading`, `romaji`, `gloss_en`, `gloss_id`, `register_note`, `lesson_id`, `jlpt_level` |
| AI Pipe Output | `JA: <jp>\|EN: <en>\|FIX: <ok or short fix>\|TIP: <short tip>\|NEXT: <next nudge>` |

---

## 1. Complete JLPT Curriculum Map (N5 → N4 → N3 → N2 → N1)

### 1.1 Track Overview, Progression Rules & Unlock Thresholds

| JLPT Track | CEFR Band | Status in Target Deploy #1 | Modules | Est. Vocab Target | Target Register Mastery | Unlock / Progression Rule |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| **N5** | **A1** (Foundation) | **Active (MVP)** | 6 modules (`n5-01`..`n5-06`) | ~800 words / ~100 kanji | Core `desu/masu` + recognizing casual `futsuukei` anime equivalents | Open by default for all new users |
| **N4** | **A2** (Elementary) | **Active (MVP)** | 5 modules (`n4-01`..`n4-05`) | ~1,500 words / ~300 kanji | Polite requests (`~te itadakemasu ka`), giving reasons, switching `keigo` ↔ `tameguchi` | Unlocked immediately via Level Picker/Placement OR after completing ≥4/6 N5 modules (`listening + roleplay`) |
| **N3** | **B1** (Intermediate Bridge) | **Active (MVP)** | 5 modules (`n3-01`..`n3-05`) | ~3,700 words / ~650 kanji | Workplace `sonkeigo/kenjougo` vs `izakaya` casual, polite negotiation, nuanced storytelling & debate | Unlocked immediately via Level Picker/Placement OR after completing ≥4/5 N4 modules |
| **N2** | **B2** (Upper-Intermediate) | **Roadmap Spec (Post-MVP)** | 4 planned modules (`n2-01`..`n2-04`) | ~6,000 words / ~1,000 kanji | Business email/meetings, society & news discourse, complex conditionals & hedging | **Locked behind N3 Mastery Gate:** ≥4/5 N3 modules completed (all 3 steps done) + N3 Bridge Readiness Check (previewable in read-only Roadmap UI) |
| **N1** | **C1** (Advanced) | **Roadmap Spec (Post-MVP)** | 4 planned modules (`n1-01`..`n1-04`) | ~10,000+ words / ~2,136 Joyo kanji | Executive keigo, editorial debate, literary/period-anime idioms, implicit persuasion | **Locked behind N2 Mastery Gate:** ≥3/4 N2 modules completed (previewable in read-only Roadmap UI) |

> **Pedagogical Note on Non-Linear Access (N5–N3):** Experienced anime learners or self-studiers should never be trapped behind mandatory N5 drills. In Target Deployment #1, learners can freely select N5, N4, or N3 during onboarding (or via a 6-question Quick Placement Check), while progress rings and mastery gates formally track completion toward unlocking **N2** when Post-MVP launches.

---

### 1.2 JLPT N5 — Foundation / CEFR A1 (6 Active MVP Modules)

Conceptually maps all 18 everyday Can-Do domains of JF Standard A1 / IRODORI Starter (L1–L18) into 6 tightly scoped, high-replayability modules — **authored 100% originally** for Indonesian anime learners.

| ID | Module Title (EN / ID) | Conceptual A1 Can-Do Scope | Core Grammar & Expressions | Anime-Bridge Dual-Register Focus | Guided Roleplay Mission | Seed Depth in This Doc |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `n5-01` | **Greetings, Classroom & Self-Intro** / *Salam, Kelas & Perkenalan Diri* | First meeting, origin, residence, asking to repeat/slow down (A1 L1–L4) | `A wa B desu`, `~kara kimashita`, `~ni sunde imasu`, `mou ichido`, `yukkuri` | `Watashi desu` vs anime `Ore/Boku da yo`; why `yoroshiku` alone sounds abrupt with new acquaintances | Introduce yourself to a Japanese language-exchange peer in Tokyo; share origin, city, and ask them to speak slowly | Structured Blueprint + 4-turn Sample Dialog (§4.1) |
| `n5-02` | **Daily Routines, Time & Schedules** / *Rutinitas Harian, Jam & Jadwal* | Telling time, daily habits, borrowing items politely (A1 L9–L10) | `~ji ~fun`, `~kara ~made`, verb `~masu / ~masen`, `~o kashite kudasai` | Polite `nanji ni okimasu ka` vs casual `nanji ni okiru no?`; dropping particles (`gohan taberu?`) | Coordinate a study meetup time with a classmate and politely borrow a charger/pen | Structured Blueprint + 4-turn Sample Dialog (§4.2) |
| `n5-03` | **Food, Konbini & Ordering** / *Makanan, Konbini & Memesan* | Ordering bento/drinks, answering clerk keigo, polite refusal, yen prices (A1 L5–L6, L15–L16) | `~o onegai shimasu`, `~wa arimasu ka`, `daijoubu desu` (polite no), `~de haraemasu ka`, hundreds/rendaku (`650円`) | Understanding fast store keigo (`kashikomarimashita`, `goriyou desu ka`) vs casual friend ordering (`kore kudasai` vs `kore ni shiyou`) | Complete a fast Tokyo konbini checkout: order bento + hot coffee, request heating, decline a bag, pay by IC card | **FULL RICH SEED MODULE (§3.1)** |
| `n5-04` | **Anime & Hobbies — Dual-Register Bridge** / *Hobi & Anime: Sopan vs Kasual* | Talking about favorite anime/manga genres, listening practice without subtitles (A1 L11) | `donna ~ ga suki`, `~te imasu` → `~teru`, `~nashi de`, `~toka`, `~nda` | **Flagship Anime Bridge:** `watashi` vs `ore`, `~te imasu` → `~teru`, `un` (yes) vs `uun` (no), `yo ne` shared-enthusiasm nuance | Chat with a Japanese anime fan in casual or polite mode: swap genres, recommend a show, explain your subtitle-free practice | **FULL RICH SEED MODULE (§3.2)** |
| `n5-05` | **Getting Around Town & Directions** / *Keliling Kota, Stasiun & Arah* | Asking routes, station exits, trains, existence verbs, commenting on places (A1 L7–L8, L13–L14) | `~wa doko desu ka`, `~ni ikimasu ka`, `arimasu / imasu`, `~desu ne`, `migi / hidari / massugu` | Polite stranger inquiry (`sumimasen, ~wa doko desu ka`) vs anime buddy directions (`kocchi da yo`, `acchu`) | Ask a commuter at Shinjuku Station which exit leads to a bookstore and confirm the transfer line | Structured Blueprint + 4-turn Sample Dialog (§4.3) |
| `n5-06` | **Weekend Plans & Invitations** / *Rencana Akhir Pekan & Ajakan* | Sharing past weekend events, expressing desires, inviting & politely declining (A1 L12, L17–L18) | `~mashita`, `~tai desu`, `issho ni ~masen ka`, `chotto...` (soft refusal) | Reading Japanese soft refusals (`chotto youji ga atte...`) vs direct anime bluntness (`iya, muri!`) | Share what you did last weekend, invite a friend to Akihabara/ramen, and handle a schedule conflict politely | Structured Blueprint + 4-turn Sample Dialog (§4.4) |

---

### 1.3 JLPT N4 — Elementary / CEFR A2 (5 Active MVP Modules)

Transitions learners from single-sentence survival phrases to connected clauses, polite favors, nuanced opinions, and intentional register control.

| ID | Module Title (EN / ID) | Core A2 Can-Do Goal | Core Grammar & Expressions | Anime-Bridge Dual-Register Focus | Guided Roleplay Mission | Seed Depth in This Doc |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `n4-01` | **Work & Campus Requests & Te-Form Favors** / *Permintaan & Bantuan di Kampus/Kerja* | Asking favors, requesting permission, offering help smoothly at university or part-time work | `~te kudasaimasen ka`, `~te itadakemasu ka`, `~te mo ii desu ka`, `~te kureru?`, `~te ageru` | Why anime `~te kure!` / `~te yo` sounds bossy to coworkers or professors; scaling request politeness by relationship | Ask a senior teammate to review your presentation slides before 5 PM and ask permission to share a draft file | **FULL RICH SEED MODULE (§3.3)** |
| `n4-02` | **Expressing Opinions & Comparing Anime/Media** / *Menyampaikan Opini & Membandingkan Anime* | Stating opinions, comparing stories/animation/music, giving reasons naturally | `~to omoimasu`, `A yori B no hou ga`, `~shi ~shi`, `~n desu` (explanatory) | Expressing critical opinion without sounding harsh (`chotto ~kamo shirenai`, `~to iu ki ga suru`) vs dramatic anime declarations | Debate two anime adaptations with a Japanese friend: compare pacing, animation (`sakuga`), and soundtrack | Structured Blueprint + 4-turn Sample Dialog (§4.5) |
| `n4-03` | **Health, Clinic & Minor Emergencies** / *Kesehatan, Klinik & Kondisi Darurat* | Describing symptoms at a clinic/pharmacy, understanding dosage & advice | `~nakereba narimasen`, `~hou ga ii`, `~te kara`, `~sugiru`, body/symptom vocab (`netsu`, `nodo`, `zushuu/zutsuu`) | Explaining symptoms clearly to a doctor (`teineigo`) vs complaining casually to a friend (`atama itai yo`, `kaze hiichatta`) | Visit a neighborhood pharmacy/clinic in Japan: explain a sore throat + mild fever, confirm allergies, and check dosage | Structured Blueprint + 4-turn Sample Dialog (§4.6) |
| `n4-04` | **Travel, Hotel & Booking Problems** / *Perjalanan, Hotel & Masalah Reservasi* | Reporting lost items, fixing hotel check-in errors, handling train delays | `~te shimaimashita` (regret/completion), potential form (`~rareru`), `~koto ni narimashita`, `~you ni` | Expressing accidental mistakes politely (`wasurete shimaimashita`) vs casual anime panic (`yabai, wasurechatta!`) | Resolve a hotel reservation mix-up (smoking vs non-smoking room) and ask about luggage storage before check-in | Structured Blueprint + 4-turn Sample Dialog (§4.7) |
| `n4-05` | **Casual vs Polite Transitions with Senpai & Friends** / *Transisi Sopan ke Kasual dengan Senpai* | Negotiating when to drop `keigo`, mixing soft casualness respectfully with a friendly *senpai* | `tameguchi`, `~kedo`, `~tte`, `~janai desu ka`, `~n da`, `enryo shinai de` | **Key Social Skill:** Anime characters jump into `tameguchi` instantly; in Japan you wait for the *senpai*'s green light and soften casual speech | Talk with a friendly club *senpai* at a cafe who invites you to drop stiff `keigo`; transition naturally without sounding disrespectful | **FULL RICH SEED MODULE (§3.4)** |

---

### 1.4 JLPT N3 — Intermediate Bridge / CEFR B1 (5 Active MVP Modules)

Builds real conversational fluency: multi-turn reasoning, real-time workplace vs social register switching, polite conflict resolution, storytelling with *aizuchi*, and structured debate.

| ID | Module Title (EN / ID) | Core B1 Can-Do Goal | Core Grammar & Expressions | Anime-Bridge Dual-Register Focus | Guided Roleplay Mission | Seed Depth in This Doc |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `n3-01` | **Workplace Keigo vs Izakaya Casual** / *Keigo Kantor vs Santai di Izakaya* | Using business *sonkeigo/kenjougo* during office wrap-up, then switching register cleanly at an *izakaya* after-work gathering | `otsukaresama desu`, `go-kakunin itadakemasu deshou ka`, `~te orimasu`, `shouchi itashimashita` ↔ `~jan`, `~n da kedo`, `honne` | Contrast anime office clichés (`shachou!`) with realistic everyday Japanese workplace phrasing and *nomikai* relaxation | Wrap up a deliverable with your team lead in crisp office keigo, then pivot to relaxed polite-casual conversation over drinks at an *izakaya* | **FULL RICH SEED MODULE (§3.5)** |
| `n3-02` | **Explaining Reasons, News & Culture** / *Menjelaskan Alasan, Berita & Budaya* | Explaining causes, goals, cultural practices (Indonesia ↔ Japan), and recent news logically | `~wake da`, `~you ni`, `~tame ni`, `~koto ni yotte`, `~ni kurabete` | Moving beyond `~kara` spam; sounding articulate when explaining Indonesian food/customs or tech trends to Japanese peers | Explain an Indonesian cultural habit or tech trend to a curious Japanese colleague and compare it with Japanese customs | Structured Blueprint + 4-turn Sample Dialog (§4.8) |
| `n3-03` | **Resolving Misunderstandings & Negotiating Politely** / *Meluruskan Salah Paham & Negosiasi Sopan* | Clarifying schedule errors without blaming others, negotiating compromises with cushion phrases | `~to iu wake de wa nai`, `~ba yokatta`, `osoreirimasu ga`, `~ka dou ka`, `~te itadakeru to tasukarimasu` | Japanese indirectness (`kushon kotoba`) vs blunt anime confrontation (`chigau tte ba!`); preserving harmony while staying firm | Clarify a misunderstood deadline with a project partner, accept partial responsibility gracefully, and negotiate a realistic revised date | **FULL RICH SEED MODULE (§3.6)** |
| `n3-04` | **Storytelling Past Experiences & Nuances** / *Bercerita Pengalaman & Nuansa Percakapan* | Telling engaging stories with timing nuance, unintended results, and natural listener reactions (*aizuchi*) | `~ta tokoro`, `~tsumori datta`, `~ppanashi`, `~kake`, `~rashii`, `naruhodo / sore wa taihen deshita ne` | Sounding natural as both storyteller and active listener (using authentic *aizuchi* instead of silent stares or exaggerated anime gasps) | Tell a funny travel mishap story (missed last train / wrong platform) while keeping your listener engaged with nuanced timing phrases | Structured Blueprint + 4-turn Sample Dialog (§4.9) |
| `n3-05` | **Debating Ideas & Anime/Manga Themes Naturally** / *Diskusi & Debat Tema Anime/Manga* | Weighing pros/cons, acknowledging opposing views, analyzing story themes naturally | `~ni taishite`, `~ippou de`, `~to wa kagiranai`, `~to iu ten de`, `tashika ni ~ga` | Debating anime/manga ethics or remake faithfulness like an adult Japanese speaker rather than repeating shonen catchphrases | Discuss whether faithful manga adaptations are always better than original anime endings; acknowledge the other view and build your argument | Structured Blueprint + 4-turn Sample Dialog (§4.10) |

---

### 1.5 JLPT N2 — Upper-Intermediate / CEFR B2 (Structured Roadmap Spec — Post-MVP)

> **UI Visibility Rule (MVP Target Deployment #1):** Displayed on `/tracks/n2` and Journey Map as rich **Roadmap Preview Cards** with `status: "roadmap"`, showing syllabus themes, Can-Do milestones, grammar previews, and live prerequisite progress bar against N3 completion. **Zero dead links or 404 routes.**

| ID | Planned Module Title (EN / ID) | Can-Do Milestones (CEFR B2) | Core Grammar & Discourse Focus | Est. Study Time | Prerequisite Lock |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `n2-01` | **Business Email, Meetings & Agenda Alignment** / *Email Bisnis, Rapat & Penyelarasan Agenda* | Draft concise Japanese business emails (`osewa ni natte orimasu`), summarize meeting action items, politely interrupt/redirect in meetings | `~ni tsuki`, `~ni oite`, `~o fumaete`, `~koto to zonjimasu`, formal email opening/closing formulas | 4–5 hrs | **N3 Mastery Gate:** ≥4/5 N3 modules completed (all 3 core steps) + ≥70% on N3 Bridge Readiness Check |
| `n2-02` | **News, Economy & Contemporary Society** / *Diskusi Berita, Ekonomi & Isu Sosial* | Summarize NHK-style news briefs, discuss aging demographics, remote work, tourism, and AI impact with balanced register | `~ni tomonai`, `~o megutte`, `~zaru o enai`, `~koto kara`, formal passive & nominalization | 4–5 hrs | Same N3 Mastery Gate + `n2-01` recommended |
| `n2-03` | **Subtle Nuance, Conditionals & Hedging** / *Nuansa Halus, Pengandaian & Penghalusan* | Express reluctant refusals, hypothetical trade-offs, and diplomatic disagreement without breaking *wa* (harmony) | `~to sureba`, `~mono no`, `~ni shite mo`, `~wake ni wa ikanai`, `~kane nai` | 4–5 hrs | Same N3 Mastery Gate |
| `n2-04` | **Media, Film & Anime Criticism** / *Kritik Media, Film & Anime Mendalam* | Critique direction, symbolism, voice acting, and social commentary in Japanese media using authentic critic vocabulary | `~o tou shite`, `~ni hoka naranai`, `~dake atte`, `~te hajimete`, register contrast between casual review vs written critique | 4–5 hrs | Same N3 Mastery Gate |

---

### 1.6 JLPT N1 — Advanced / CEFR C1 (Structured Roadmap Spec — Post-MVP)

> **UI Visibility Rule (MVP Target Deployment #1):** Displayed on `/tracks/n1` and Journey Map as structured **Roadmap Preview Cards** with `status: "roadmap"`, showing Can-Do outcomes, thematic scope, and prerequisite lock from N2.

| ID | Planned Module Title (EN / ID) | Can-Do Milestones (CEFR C1) | Core Grammar & Discourse Focus | Est. Study Time | Prerequisite Lock |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `n1-01` | **Formal Speeches, Executive Keigo & Protocol** / *Pidato Formal & Penguasaan Keigo Eksekutif* | Deliver structured speeches, host ceremonies/webinars, handle double-keigo pitfalls, and command highest-register humility/honorifics | `~ni atari`, `~o motte`, `~ni kae sasete itadakimasu`, avoiding *nijuukeigo* errors | 5–6 hrs | **N2 Mastery Gate:** ≥3/4 N2 modules completed (Post-MVP) |
| `n1-02` | **Academic, Policy & Editorial Debate** / *Debat Akademik, Kebijakan & Editorial* | Synthesize multi-perspective op-eds, challenge premises diplomatically, cite evidence precisely in spoken symposium register | `~to aimatte`, `~ni itatte wa`, `~naradewa`, `~o yoginaku sareru`, `~to iu mono no` | 5–6 hrs | Same N2 Mastery Gate |
| `n1-03` | **Literary, Classical Anime & Period Idioms** / *Idiom Sastra, Anime Klasik & Jidaigeki* | Decode classical grammar (*bungo*), samurai/fantasy speech (`~de gozaru`, `~nari`, `~beshi`), and *yojijukugo* in historical/fantasy anime — and map them to modern equivalents | `~beshi`, `~zu ni wa okanai`, `~ga gotoku`, *yojijukugo* (`ichigo-ichie`, `inga-ouhou`), anime *yakuwarigo* vs modern formal speech | 5–6 hrs | Same N2 Mastery Gate |
| `n1-04` | **High-Nuance Persuasion & Implicit Refusal** / *Persuasi Tingkat Tinggi & Penolakan Implisit* | Read between the lines of Kyoto/Tokyo indirect refusals (`kangaete okimasu`), construct persuasive counterproposals under high stakes | `~ni mo hodo ga aru`, `~to wa ie`, `~o kawa kiri ni`, pragmatic implicature & strategic silence | 5–6 hrs | Same N2 Mastery Gate |

---

### 1.7 Optional Quick Placement Check (6 Questions — Zero AI Tokens)

During onboarding, learners can either pick **N5 / N4 / N3** directly or take a 60-second static client-side check (0 API calls):

| Q# | Target Band | Prompt (Shown to Learner) | Correct Option | Placement Logic |
| :-- | :-- | :-- | :-- | :-- |
| 1 | N5 | Konbini clerk asks: 「レジ袋はご利用ですか。」 You don't need a bag. Most natural polite reply? | 「大丈夫です。」 (Polite "No thanks, I'm fine.") | Score 0–2 → Recommend **N5 (`n5-01`)** |
| 2 | N5 | Which casual anime phrase means 「新作のアニメを見ています」? | 「新作のアニメ、見てるんだ。」 | Score 3–4 → Recommend **N4 (`n4-01`)** |
| 3 | N4 | Politely ask a *senpai* to check your slides: 「スライドを＿＿＿。」 | 「確認していただけますか。」 | Score 5–6 → Recommend **N3 (`n3-01`)** |
| 4 | N4 | Your friendly *senpai* says: 「敬語じゃなくていいよ、タメ口で話そう。」 What are they inviting you to do? | Speak in casual plain form (*futsuukei*) instead of stiff *keigo*. | (Always allow user override to N5, N4, or N3!) |
| 5 | N3 | Clarify a schedule misunderstanding without blaming: 「私が反対している＿＿＿。」 | 「というわけではないんですが…」 | — |
| 6 | N3 | In an office wrap-up before going to an *izakaya*, which is natural to your team lead? | 「先ほどの資料、ご確認いただけますでしょうか。」 | — |

---

## 2. Original Annotated Dialog Specification & Canonical Data Schemas

### 2.1 Linguistic & Engineering Conventions

1. **Zero Runtime Morphology Engine:** Never ship Kuromoji dictionaries into the browser bundle or Cloudflare Pages Functions (protects the 10 ms Worker CPU limit and 25 MiB asset limit). All dialog turns are **pre-segmented at build time** into `TokenSegment[]` arrays pointing directly to `dictionary.json` entries via `dictId`.
2. **Furigana Ruby Markup:** Every non-kana span carries explicit `ruby: RubySegment[]` (e.g., `[{ base: "弁", rt: "べん" }, { base: "当", rt: "とう" }]` or `{ base: "弁当", rt: "べんとう" }` for jukujikun/compound words) so React renders native semantic `<ruby>弁当<rp>(</rp><rt>べんとう</rt><rp>)</rp></ruby>` in `< 1 ms` with instant toggle.
3. **Romaji Standard (Modified Hepburn, Search-Friendly ASCII):** Matches the PRD convention (`Satou`, `Toukyou`, `obentou`, `koohii`, `daijoubu`, `roppyaku gojuu en`, `benkyouchuu`). Use an apostrophe `'` to disambiguate syllabic `ん` before vowels or `y` (e.g., `fun'iki`, `shin'you`, `kan'i`). Particles `は`, `へ`, `を` are always romanized as `wa`, `e`, `o`.
4. **Natural Bilingual Companion Copy:**
   - `en`: Concise natural English pivot (reused by the compressed AI backend context).
   - `id`: Natural, idiomatic Indonesian — never robotic literal translations (e.g., *"Tidak usah, makasih"* for `大丈夫です` at a konbini, NOT *"Itu aman"*).
5. **Dual-Register Safety Levels:** Every `DualRegisterPair` tags casual/anime usage with an explicit pragmatic safety badge (`safe-everywhere`, `friends-only`, `anime-caution`, `rude-to-strangers`) so learners immediately grasp social boundaries.

### 2.2 Complete TypeScript Schemas (`src/types/curriculum.ts`)

```ts
export type JlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
export type ActiveJlptLevel = 'N5' | 'N4' | 'N3';
export type RegisterMode = 'teineigo' | 'futsuukei';
export type RegisterSafetyLevel =
  | 'safe-everywhere'
  | 'friends-only'
  | 'anime-caution'
  | 'rude-to-strangers';

export interface RubySegment {
  /** Surface kanji/kana text shown as base */
  base: string;
  /** Furigana reading in hiragana; omitted for pure kana/punctuation */
  rt?: string;
}

export interface TokenSegment {
  /** Exact surface substring as it appears in the utterance */
  surface: string;
  /** Hiragana reading of this token (same as surface if pure kana) */
  reading: string;
  /** Modified Hepburn ASCII romaji */
  romaji: string;
  /** Stable key into static dictionary.json; null for punctuation/particles omitted from lookup */
  dictId: string | null;
  /** True for 。、！？「」 etc. — non-clickable in Tap-to-Lookup */
  isPunctuation?: boolean;
  /** Optional fine-grained ruby breakdown for <ruby> rendering */
  ruby?: RubySegment[];
}

export interface UtteranceVariant {
  /** Full Japanese text (kanji + kana) */
  text_ja: string;
  /** Pure hiragana/katakana reading (for accessibility & TTS fallback) */
  reading_kana: string;
  /** Pre-rendered HTML-safe ruby string or structured segments */
  ruby_segments: RubySegment[];
  /** Modified Hepburn ASCII romaji */
  romaji: string;
  /** Pre-segmented clickable tokens for instant <50ms Tap-to-Lookup */
  tokens: TokenSegment[];
}

export interface DualRegisterPair {
  /** Polite real-world Japanese (desu/masu or office keigo where appropriate) */
  teineigo: UtteranceVariant;
  /** Natural casual / anime-adjacent plain form */
  futsuukei: UtteranceVariant;
  /** Pragmatic safety level of using the futsuukei line in real life */
  safetyLevel: RegisterSafetyLevel;
  /** Concise key grammatical shifts shown as chips (e.g., "~te imasu -> ~teru") */
  keyTransformations: string[];
  /** Anime-bridge cultural & register warning (EN) */
  animeBridgeNote_en: string;
  /** Anime-bridge cultural & register warning (natural ID) */
  animeBridgeNote_id: string;
}

export interface DialogSpeaker {
  id: 'A' | 'B';
  name_ja: string;
  name_romaji: string;
  role_en: string;
  role_id: string;
  /** Suggested Web Speech API pitch/rate tweak for distinct two-person audio */
  ttsHint: {
    voiceGenderPref: 'male' | 'female' | 'neutral';
    rate: number; // e.g., 0.92 for N5, 1.0 for N4, 1.05 for N3
    pitch: number; // e.g., 0.95 - 1.1
  };
}

export interface DialogTurn {
  turnNo: number; // 1-indexed
  speakerId: 'A' | 'B';
  /** Concise EN pivot translation (shared meaning across registers) */
  en: string;
  /** Natural Indonesian translation */
  id: string;
  /** Side-by-side Teineigo & Futsuukei annotated versions */
  dualRegister: DualRegisterPair;
  /** Optional pronunciation/intonation callout (e.g., un vs uun, rendaku 650 yen) */
  pronunciationTip?: {
    en: string;
    id: string;
  };
}

export interface FallbackParsedReply {
  /** Mirrors live AI pipe format: JA|EN|FIX|TIP|NEXT */
  ja: string;
  reading_kana: string;
  romaji: string;
  en: string;
  id: string;
  fix: string; // "ok" or concise grammar/register correction
  tip: string; // concise pragmatic/grammar note
  next: string; // short guidance for learner's next move (or "COMPLETE")
}

export interface FallbackBranchOption {
  id: string;
  /** Choice label shown to learner in Tier-5 Guided Fallback */
  userPrompt_ja: string;
  userPrompt_romaji: string;
  userPrompt_en: string;
  userPrompt_id: string;
  /** Register/style tag so learner sees how choices change feedback */
  styleTag: 'polite' | 'casual' | 'clarify' | 'recovery';
  /** Deterministic assistant reply formatted identically to live AI output */
  assistantReply: FallbackParsedReply;
  /** Next node ID in tree, or null when mission completes */
  nextNodeId: string | null;
}

export interface FallbackTurnNode {
  nodeId: string;
  turnIndex: number; // 1..4
  /** Contextual cue shown above choice buttons */
  promptCue_en: string;
  promptCue_id: string;
  options: FallbackBranchOption[];
}

export interface RoleplayScenario {
  scenarioId: string;
  recommendedRegister: RegisterMode;
  allowRegisterToggle: boolean;
  maxTurns: 8 | 10;
  /** Mission briefing displayed to learner */
  mission_en: string;
  mission_id: string;
  /** Concrete 3-item checklist learner aims to achieve during roleplay */
  checklist_en: string[];
  checklist_id: string[];
  /**
   * Compressed EN system starter prompt (< 90 tokens) appended after the static cached
   * JapsEasy global system prefix to maximize Groq/Cerebras prompt-cache hits.
   */
  compressedSystemPrompt_en: string;
  /** Opening assistant turn to kick off the chat without burning a turn */
  openingTurn: {
    teineigo: FallbackParsedReply;
    futsuukei: FallbackParsedReply;
  };
  /**
   * Tier-5 0-Token Guided Dialogue Fallback Tree (3-4 branching turns).
   * Guarantees 100% playable roleplay offline or when all AI providers return 429/quota-exhausted.
   */
  fallbackTree: {
    startNodeId: string;
    nodes: Record<string, FallbackTurnNode>;
    completionMessage_en: string;
    completionMessage_id: string;
  };
}

export interface StarterSrsPhrase {
  id: string; // e.g., "srs-n5-03-01"
  lesson_id: string; // matches D1 srs_items.lesson_id
  jlpt_level: ActiveJlptLevel; // matches D1 srs_items.jlpt_level
  surface_ja: string; // matches D1 srs_items.surface_ja
  reading: string; // matches D1 srs_items.reading
  romaji: string; // matches D1 srs_items.romaji
  gloss_en: string; // matches D1 srs_items.gloss_en
  gloss_id: string; // matches D1 srs_items.gloss_id
  register_note: string; // matches D1 srs_items.register_note
  example_ja: string;
  example_id: string;
}

export interface LessonModule {
  id: string; // e.g., "n5-03"
  jlpt_level: ActiveJlptLevel;
  cefr: 'A1' | 'A2' | 'B1';
  order: number;
  status: 'active';
  title_en: string;
  title_id: string;
  subtitle_en: string;
  subtitle_id: string;
  estimatedMinutes: number;
  canDo_en: string[];
  canDo_id: string[];
  grammarFocus: string[];
  animeBridgeHighlight_en: string;
  animeBridgeHighlight_id: string;
  speakers: [DialogSpeaker, DialogSpeaker];
  turns: DialogTurn[];
  roleplay: RoleplayScenario;
  starterSrsPhrases: StarterSrsPhrase[];
}

export interface RoadmapModule {
  id: string; // e.g., "n2-01"
  jlpt_level: 'N2' | 'N1';
  cefr: 'B2' | 'C1';
  order: number;
  status: 'roadmap';
  title_en: string;
  title_id: string;
  summary_en: string;
  summary_id: string;
  canDoMilestones_en: string[];
  canDoMilestones_id: string[];
  grammarPreview: string[];
  estimatedHours: number;
  prerequisiteRule: {
    requiredLevel: 'N3' | 'N2';
    minModulesCompleted: number;
    totalModulesInRequiredLevel: number;
    description_en: string;
    description_id: string;
  };
}
```

### 2.3 Build-Time Pre-Segmentation & Referential Integrity Rules

When Codex authors or expands static JSON lesson files (`src/data/lessons/n5/*.json`, `n4/*.json`, `n3/*.json`), enforce this zero-runtime build check (`scripts/validate-curriculum.ts` run during `npm run build` / CI):
1. **Concatenation Invariant:** For every `UtteranceVariant`, joining `tokens.map(t => t.surface).join('')` MUST equal `text_ja` verbatim (ensuring no missing characters or broken ruby spacing).
2. **Dictionary Referential Integrity:** Every non-null `token.dictId` MUST exist as a key in `public/data/dictionary.json`.
3. **Compressed Prompt Budget:** Every `roleplay.compressedSystemPrompt_en` MUST stay `≤ 420 characters` (~95 tokens) so combined with the static cached global EN prefix (~220 tokens) + 4-turn rolling window (~220 tokens) + summary (~80 tokens), input stays safely under the PRD's **610-token/turn** target.
4. **Tier-5 Fallback Completeness:** Every `fallbackTree` MUST have `startNodeId` present in `nodes`, at least 3 sequential turns, no orphan `nextNodeId`, and every `assistantReply` populated with non-empty `ja`, `en`, `fix`, `tip`, `next`.
5. **Anti-Copy Check:** No file in `src/` or `public/` may include Irodori PDFs, MP3s, illustrations, or copied Irodori exercise text.

---

## 3. Complete Ready-to-Seed Original Dialog Modules (6 Full Rich Modules: 2× N5, 2× N4, 2× N3)

Every module below is **100% original JapsEasy content** ready to seed directly into `src/data/lessons/<level>/<id>.json`. Each includes:
- Full module metadata & Can-Do goals
- 6-turn original annotated dialog with accurate kanji/kana, `<ruby>` furigana markup, Modified Hepburn romaji, EN pivot, natural Indonesian, and Dual-Register **Teineigo vs Futsuukei** comparisons + Anime-Bridge warnings
- Exact pre-segmented `TokenSegment[]` JSON payloads referencing `dictionary.json`
- Compressed EN AI Roleplay prompt (`< 95 tokens`) + complete **4-turn branching Tier-5 Guided Fallback Tree** JSON
- Curated `StarterSrsPhrase[]` ready for D1 `srs_items`

---

### 3.1 N5 Full Module A — `n5-03`: Food, Konbini & Ordering (*Makanan, Konbini & Memesan*)

- **Lesson ID:** `n5-03` | **JLPT:** `N5` (`A1`) | **Est. Time:** 8 min
- **Speakers:** `A`: **ラカ (Raka)** — Indonesian learner in Tokyo | `B`: **店員 (Ten'in)** — Friendly Tokyo konbini clerk
- **Can-Do (EN):** Order food & drinks politely; understand rapid clerk *keigo* prompts (heating, bags, payment); politely decline an offer using `daijoubu desu`; catch yen totals with sound changes (`650円`).
- **Can-Do (ID):** Memesan makanan & minuman secara sopan; menangkap pertanyaan cepat kasir konbini; menolak kantong plastik secara halus dengan `daijoubu desu`; memahami harga ratusan yen (`650円`).
- **Anime-Bridge Highlight:** Anime characters order casually (`~choudai`, `iranai yo`), which sounds childish or rude at a Japanese store counter. Meanwhile, clerks speak fast polite service *keigo* (`kashikomarimashita`, `goriyou desu ka`, `~ni narimasu`).

#### Annotated 6-Turn Dual-Register Dialog (`n5-03`)

| Turn | Spk | Teineigo / Real-World Polite (with Furigana & Romaji) | Futsuukei / Casual Anime Equivalent | EN Pivot & Natural ID | Anime-Bridge & Register Note |
| :-- | :-- | :-- | :-- | :-- | :-- |
| **1** | A | すみません、このお<ruby>弁当<rt>べんとう</rt></ruby>とホットコーヒーを<ruby>一<rt>ひと</rt></ruby>つお<ruby>願<rt>ねが</rt></ruby>いします。<br>*Sumimasen, kono obentou to hotto koohii o hitotsu onegai shimasu.* | このお<ruby>弁当<rt>べんとう</rt></ruby>とホットコーヒー<ruby>一<rt>ひと</rt></ruby>つちょうだい。<br>*Kono obentou to hotto koohii hitotsu choudai.* | **EN:** Excuse me, this bento box and one hot coffee, please.<br>**ID:** Permisi, saya pesan bento ini sama kopi panas satu ya. | `[rude-to-strangers]` `ちょうだい` sering muncul di anime antar teman/keluarga, tapi terdengar manja/kurang sopan ke kasir. Selalu pakai `〜をお願いします`. |
| **2** | B | かしこまりました。お<ruby>弁当<rt>べんとう</rt></ruby>は<ruby>温<rt>あたた</rt></ruby>めますか。<br>*Kashikomarimashita. Obentou wa atatamemasu ka.* | わかった。お<ruby>弁当<rt>べんとう</rt></ruby>、<ruby>温<rt>あたた</rt></ruby>める？<br>*Wakatta. Obentou, atatameru?* | **EN:** Certainly. Would you like the bento heated up?<br>**ID:** Baik. Bentonya mau dihangatkan? | `[safe-everywhere]` Kamu tidak perlu mengucapkan `かしこまりました` (bahasa staf), cukup kenali artinya ("Baik, segera diproses"). |
| **3** | A | はい、お<ruby>願<rt>ねが</rt></ruby>いします。あと、お<ruby>箸<rt>はし</rt></ruby>もいただけますか。<br>*Hai, onegai shimasu. Ato, ohashi mo itadakemasu ka.* | うん、よろしく。あと、<ruby>箸<rt>はし</rt></ruby>もちょうだい。<br>*Un, yoroshiku. Ato, hashi mo choudai.* | **EN:** Yes, please. Also, could I get chopsticks too?<br>**ID:** Ya, tolong. Sama boleh minta sumpit juga? | `[friends-only]` Tambahan prefiks `お` pada `お箸` + `いただけますか` terdengar jauh lebih sopan daripada `箸ちょうだい`. |
| **4** | B | はい、お<ruby>箸<rt>はし</rt></ruby>ですね。レジ<ruby>袋<rt>ぶくろ</rt></ruby>はご<ruby>利用<rt>りよう</rt></ruby>ですか。<br>*Hai, ohashi desu ne. Rejibukuro wa goriyou desu ka.* | いいよ、<ruby>箸<rt>はし</rt></ruby>ね。レジ<ruby>袋<rt>ぶくろ</rt></ruby>はいる？<br>*Ii yo, hashi ne. Rejibukuro wa iru?* | **EN:** Sure, chopsticks. Do you need a shopping bag?<br>**ID:** Baik, sumpit ya. Perlu kantong plastik? | `[safe-everywhere]` Kasir memakai bentuk sopan `ご利用ですか` (apakah menggunakan); di percakapan santai cukup `いる？`. |
| **5** | A | <ruby>大丈夫<rt>だいじょうぶ</rt></ruby>です。ICカードで<ruby>払<rt>はら</rt></ruby>えますか。<br>*Daijoubu desu. Aishii kaado de haraemasu ka.* | いらないよ。カードで<ruby>払<rt>はら</rt></ruby>える？<br>*Iranai yo. Kaado de haraeru?* | **EN:** No thanks, I'm fine. Can I pay by IC card?<br>**ID:** Tidak usah, makasih. Bisa bayar pakai kartu IC? | `[anime-caution]` **Jebakan klasik:** `大丈夫です` di sini berarti *"tidak usah"* secara halus. `いらないよ` terlalu ketus untuk staf toko! |
| **6** | B | はい、<ruby>全部<rt>ぜんぶ</rt></ruby>で650<ruby>円<rt>えん</rt></ruby>になります。こちらにタッチをお<ruby>願<rt>ねが</rt></ruby>いします。<br>*Hai, zenbu de roppyaku gojuu en ni narimasu. Kochira ni tacchi o onegai shimasu.* | うん、<ruby>全部<rt>ぜんぶ</rt></ruby>で650<ruby>円<rt>えん</rt></ruby>だよ。ここにタッチしてね。<br>*Un, zenbu de roppyaku gojuu en da yo. Koko ni tacchi shite ne.* | **EN:** Yes, that comes to 650 yen in total. Please tap here.<br>**ID:** Ya, totalnya 650 yen. Silakan tempel kartunya di sini ya. | `[safe-everywhere]` **Pelafalan:** `600` dibaca `ろっぴゃく` (*roppyaku*, bukan *rokuhyaku*). `〜になります` adalah pola standar total belanja. |

#### Pre-Segmented `TokenSegment[]` JSON Seed Sample (`n5-03`, Turns 1 & 5 Teineigo)

```json
{
  "turn1_teineigo_tokens": [
    { "surface": "すみません", "reading": "すみません", "romaji": "sumimasen", "dictId": "w_sumimasen" },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "この", "reading": "この", "romaji": "kono", "dictId": "w_kono" },
    { "surface": "お弁当", "reading": "おべんとう", "romaji": "obentou", "dictId": "w_obentou", "ruby": [{ "base": "お" }, { "base": "弁当", "rt": "べんとう" }] },
    { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
    { "surface": "ホットコーヒー", "reading": "ほっとこーひー", "romaji": "hotto koohii", "dictId": "w_koohii" },
    { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
    { "surface": "一つ", "reading": "ひとつ", "romaji": "hitotsu", "dictId": "w_hitotsu", "ruby": [{ "base": "一", "rt": "ひと" }, { "base": "つ" }] },
    { "surface": "お願いします", "reading": "おねがいします", "romaji": "onegai shimasu", "dictId": "w_onegai_shimasu", "ruby": [{ "base": "お" }, { "base": "願", "rt": "ねが" }, { "base": "いします" }] },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ],
  "turn5_teineigo_tokens": [
    { "surface": "大丈夫", "reading": "だいじょうぶ", "romaji": "daijoubu", "dictId": "w_daijoubu", "ruby": [{ "base": "大丈夫", "rt": "だいじょうぶ" }] },
    { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
    { "surface": "ICカード", "reading": "あいしーかーど", "romaji": "aishii kaado", "dictId": "w_ic_card" },
    { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
    { "surface": "払えます", "reading": "はらえます", "romaji": "haraemasu", "dictId": "w_harau", "ruby": [{ "base": "払", "rt": "はら" }, { "base": "えます" }] },
    { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ]
}
```

#### Roleplay Scenario & Tier-5 0-Token Guided Fallback Tree (`n5-03`)

```json
{
  "scenarioId": "rp-n5-03",
  "recommendedRegister": "teineigo",
  "allowRegisterToggle": false,
  "maxTurns": 8,
  "mission_en": "Buy a bento and hot coffee at a Tokyo konbini: ask to heat the bento, politely decline a bag, and pay by card.",
  "mission_id": "Beli bento dan kopi panas di konbini Tokyo: minta hangatkan bento, tolak kantong plastik dengan sopan, lalu bayar pakai kartu.",
  "checklist_en": ["Order bento + drink politely", "Answer heat-up & bag prompts", "Confirm card payment"],
  "checklist_id": ["Pesan bento + minuman secara sopan", "Jawab tawaran hangatkan & kantong plastik", "Konfirmasi bayar pakai kartu"],
  "compressedSystemPrompt_en": "Role: Tokyo konbini clerk (fast polite store keigo). Level: JLPT N5. Flow: (1) greet & take item order, (2) ask if bento should be heated, (3) ask about plastic bag, (4) state total in JPY and ask for payment tap. Keep JA concise (1-2 short sentences). Put corrections only in FIX/TIP. Output strict pipe format.",
  "openingTurn": {
    "teineigo": {
      "ja": "いらっしゃいませ！ご注文はお決まりですか。",
      "reading_kana": "いらっしゃいませ！ごちゅうもんはおきまりですか。",
      "romaji": "Irasshaimase! Gochuumon wa okimari desu ka.",
      "en": "Welcome! Ready to order?",
      "id": "Selamat datang! Sudah memilih pesanannya?",
      "fix": "ok",
      "tip": "Use 〜をお願いします to order politely.",
      "next": "Order a bento and a hot coffee."
    },
    "futsuukei": {
      "ja": "いらっしゃいませ！何にしますか。",
      "reading_kana": "いらっしゃいませ！なににしますか。",
      "romaji": "Irasshaimase! Nani ni shimasu ka.",
      "en": "Welcome! What would you like?",
      "id": "Selamat datang! Mau pesan apa?",
      "fix": "ok",
      "tip": "Clerks always use polite form even in casual practice.",
      "next": "Order a bento and a drink."
    }
  },
  "fallbackTree": {
    "startNodeId": "n5_03_t1",
    "completionMessage_en": "Checkout complete! You navigated store keigo, polite refusal (daijoubu desu), and card payment cleanly.",
    "completionMessage_id": "Transaksi beres! Kamu berhasil menghadapi keigo kasir, menolak kantong secara halus, dan membayar pakai kartu.",
    "nodes": {
      "n5_03_t1": {
        "nodeId": "n5_03_t1",
        "turnIndex": 1,
        "promptCue_en": "Order your bento and hot coffee at the counter:",
        "promptCue_id": "Pesan bento dan kopi panas di kasir:",
        "options": [
          {
            "id": "t1_polite",
            "userPrompt_ja": "すみません、このお弁当とホットコーヒーをお願いします。",
            "userPrompt_romaji": "Sumimasen, kono obentou to hotto koohii o onegai shimasu.",
            "userPrompt_en": "Excuse me, this bento and hot coffee, please.",
            "userPrompt_id": "Permisi, bento ini sama kopi panas ya.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "かしこまりました。お弁当は温めますか。",
              "reading_kana": "かしこまりました。おべんとうはあたためますか。",
              "romaji": "Kashikomarimashita. Obentou wa atatamemasu ka.",
              "en": "Certainly. Shall I heat up the bento?",
              "id": "Baik. Bentonya mau dihangatkan?",
              "fix": "ok",
              "tip": "Natural polite order! 'Atatameru' = to heat up.",
              "next": "Say yes to heating and optionally ask for chopsticks."
            },
            "nextNodeId": "n5_03_t2"
          },
          {
            "id": "t1_casual",
            "userPrompt_ja": "この弁当とコーヒーちょうだい。",
            "userPrompt_romaji": "Kono bentou to koohii choudai.",
            "userPrompt_en": "Give me this bento and coffee.",
            "userPrompt_id": "Minta bento ini sama kopi dong.",
            "styleTag": "casual",
            "assistantReply": {
              "ja": "はい、かしこまりました。お弁当は温めますか。",
              "reading_kana": "はい、かしこまりました。おべんとうはあたためますか。",
              "romaji": "Hai, kashikomarimashita. Obentou wa atatamemasu ka.",
              "en": "Yes, certainly. Would you like the bento heated?",
              "id": "Baik. Bentonya mau dihangatkan?",
              "fix": "Use '〜をお願いします' instead of 'ちょうだい' to store staff.",
              "tip": "Anime 'choudai' sounds childish to clerks; switch to onegai shimasu.",
              "next": "Reply politely to the heating question."
            },
            "nextNodeId": "n5_03_t2"
          }
        ]
      },
      "n5_03_t2": {
        "nodeId": "n5_03_t2",
        "turnIndex": 2,
        "promptCue_en": "The clerk asks if you want the bento heated:",
        "promptCue_id": "Kasir bertanya apakah bento mau dihangatkan:",
        "options": [
          {
            "id": "t2_yes_chopsticks",
            "userPrompt_ja": "はい、お願いします。お箸もいただけますか。",
            "userPrompt_romaji": "Hai, onegai shimasu. Ohashi mo itadakemasu ka.",
            "userPrompt_en": "Yes, please. Could I get chopsticks too?",
            "userPrompt_id": "Ya, tolong. Boleh sekalian minta sumpit?",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "はい、お箸ですね。レジ袋はご利用ですか。",
              "reading_kana": "はい、おはしですね。れじぶくろはごりようですか。",
              "romaji": "Hai, ohashi desu ne. Rejibukuro wa goriyou desu ka.",
              "en": "Sure, chopsticks. Would you like a shopping bag?",
              "id": "Baik, sumpit ya. Perlu kantong plastik?",
              "fix": "ok",
              "tip": "Great job using 'itadakemasu ka' for polite requests!",
              "next": "Politely decline the bag."
            },
            "nextNodeId": "n5_03_t3"
          },
          {
            "id": "t2_clarify",
            "userPrompt_ja": "すみません、もう一度ゆっくりお願いします。",
            "userPrompt_romaji": "Sumimasen, mou ichido yukkuri onegai shimasu.",
            "userPrompt_en": "Excuse me, one more time slowly please.",
            "userPrompt_id": "Maaf, boleh diulang pelan-pelan?",
            "styleTag": "clarify",
            "assistantReply": {
              "ja": "失礼しました。お弁当、温めますか？",
              "reading_kana": "しつれいしました。おべんとう、あたためますか？",
              "romaji": "Shitsurei shimashita. Obentou, atatamemasu ka?",
              "en": "Excuse me. Heat up the bento?",
              "id": "Maaf. Bentonya dihangatkan?",
              "fix": "ok",
              "tip": "Smart survival move! Now accept heating: はい、お願いします.",
              "next": "Confirm heating and continue."
            },
            "nextNodeId": "n5_03_t2"
          }
        ]
      },
      "n5_03_t3": {
        "nodeId": "n5_03_t3",
        "turnIndex": 3,
        "promptCue_en": "Decline the shopping bag and ask to pay by IC card:",
        "promptCue_id": "Tolak kantong plastik secara halus dan tanyakan bayar pakai kartu IC:",
        "options": [
          {
            "id": "t3_polite_decline",
            "userPrompt_ja": "大丈夫です。ICカードで払えますか。",
            "userPrompt_romaji": "Daijoubu desu. Aishii kaado de haraemasu ka.",
            "userPrompt_en": "No thanks, I'm fine. Can I pay by IC card?",
            "userPrompt_id": "Tidak usah, makasih. Bisa bayar pakai kartu IC?",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "はい、全部で650円になります。こちらにタッチをお願いします。",
              "reading_kana": "はい、ぜんぶでろっぴゃくごじゅうえんになります。こちらにたっちをおねがいします。",
              "romaji": "Hai, zenbu de roppyaku gojuu en ni narimasu. Kochira ni tacchi o onegai shimasu.",
              "en": "Yes, 650 yen in total. Please tap here.",
              "id": "Ya, totalnya 650 yen. Silakan tempel di sini.",
              "fix": "ok",
              "tip": "'Daijoubu desu' is the gold-standard polite 'no thanks' in Japan.",
              "next": "Thank the clerk and finish checkout."
            },
            "nextNodeId": "n5_03_t4"
          },
          {
            "id": "t3_blunt_decline",
            "userPrompt_ja": "いらない。カードでいい？",
            "userPrompt_romaji": "Iranai. Kaado de ii?",
            "userPrompt_en": "Don't need it. Card okay?",
            "userPrompt_id": "Nggak usah. Pakai kartu boleh?",
            "styleTag": "casual",
            "assistantReply": {
              "ja": "はい、650円になります。こちらにタッチしてください。",
              "reading_kana": "はい、ろっぴゃくごじゅうえんになります。こちらにたっちしてください。",
              "romaji": "Hai, roppyaku gojuu en ni narimasu. Kochira ni tacchi shite kudasai.",
              "en": "Yes, 650 yen. Please tap here.",
              "id": "Ya, 650 yen. Silakan tempel di sini.",
              "fix": "Replace 'いらない' with '大丈夫です' and 'いい？' with '払えますか'.",
              "tip": "'Iranai' sounds curt to strangers; 'daijoubu desu' keeps it smooth.",
              "next": "Wrap up politely with arigatou gozaimasu."
            },
            "nextNodeId": "n5_03_t4"
          }
        ]
      },
      "n5_03_t4": {
        "nodeId": "n5_03_t4",
        "turnIndex": 4,
        "promptCue_en": "Tap your card and close the checkout politely:",
        "promptCue_id": "Tempel kartu lalu akhiri transaksi dengan sopan:",
        "options": [
          {
            "id": "t4_finish",
            "userPrompt_ja": "はい、ありがとうございます！",
            "userPrompt_romaji": "Hai, arigatou gozaimasu!",
            "userPrompt_en": "Yes, thank you very much!",
            "userPrompt_id": "Baik, terima kasih banyak!",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "ありがとうございました！またお越しくださいませ。",
              "reading_kana": "ありがとうございました！またおこしくださいませ。",
              "romaji": "Arigatou gozaimashita! Mata okoshi kudasaimase.",
              "en": "Thank you! Please come again.",
              "id": "Terima kasih! Silakan datang kembali.",
              "fix": "ok",
              "tip": "Mission complete! Notice past tense 'gozaimashita' once service finishes.",
              "next": "COMPLETE"
            },
            "nextNodeId": null
          }
        ]
      }
    }
  }
}
```

#### Starter SRS Phrases (`n5-03`)

```json
[
  {
    "id": "srs-n5-03-01",
    "lesson_id": "n5-03",
    "jlpt_level": "N5",
    "surface_ja": "大丈夫です",
    "reading": "だいじょうぶです",
    "romaji": "daijoubu desu",
    "gloss_en": "No thanks, I'm fine (polite refusal)",
    "gloss_id": "Tidak usah, terima kasih (penolakan halus)",
    "register_note": "Teineigo safe everywhere; preferred over blunt 'iranai' at stores.",
    "example_ja": "レジ袋は大丈夫です。",
    "example_id": "Kantong plastiknya tidak usah, terima kasih."
  },
  {
    "id": "srs-n5-03-02",
    "lesson_id": "n5-03",
    "jlpt_level": "N5",
    "surface_ja": "温めますか",
    "reading": "あたためますか",
    "romaji": "atatamemasu ka",
    "gloss_en": "Would you like it heated up?",
    "gloss_id": "Apakah mau dihangatkan?",
    "register_note": "Common konbini clerk question; casual equivalent is 'atatameru?'.",
    "example_ja": "お弁当は温めますか。",
    "example_id": "Apakah bentonya mau dihangatkan?"
  },
  {
    "id": "srs-n5-03-03",
    "lesson_id": "n5-03",
    "jlpt_level": "N5",
    "surface_ja": "〜で払えますか",
    "reading": "〜ではらえますか",
    "romaji": "~de haraemasu ka",
    "gloss_en": "Can I pay with ~?",
    "gloss_id": "Bisa bayar pakai ~?",
    "register_note": "Polite potential form of 払う (harau); safe at all shops/cafes.",
    "example_ja": "ICカードで払えますか。",
    "example_id": "Bisa bayar pakai kartu IC?"
  },
  {
    "id": "srs-n5-03-04",
    "lesson_id": "n5-03",
    "jlpt_level": "N5",
    "surface_ja": "全部で〜円になります",
    "reading": "ぜんぶで〜えんになります",
    "romaji": "zenbu de ~en ni narimasu",
    "gloss_en": "That comes to ~ yen in total",
    "gloss_id": "Total semuanya menjadi ~ yen",
    "register_note": "Standard Japanese shop register phrase; watch rendaku like 600 = roppyaku.",
    "example_ja": "全部で650円になります。",
    "example_id": "Total semuanya 650 yen."
  }
]
```

---

### 3.2 N5 Full Module B — `n5-04`: Anime & Hobbies — Dual-Register Bridge (*Hobi & Anime: Sopan vs Kasual*)

- **Lesson ID:** `n5-04` | **JLPT:** `N5` (`A1`) | **Est. Time:** 8 min
- **Speakers:** `A`: **ケンジ (Kenji)** — Japanese university student & anime fan | `B`: **ラカ (Raka)** — Indonesian anime fan practicing active Japanese
- **Can-Do (EN):** Ask & share favorite anime genres; talk about ongoing habits (`~te imasu` ↔ `~teru`); ask for recommendations; switch deliberately between polite *teineigo* and casual *futsuukei*.
- **Can-Do (ID):** Bertanya & bercerita genre anime favorit; menjelaskan kebiasaan belajar (`~te imasu` ↔ `~teru`); saling bertukar rekomendasi; sadar membedakan *teineigo* vs *futsuukei*.
- **Anime-Bridge Highlight:** JapsEasy's signature bridge module! Shows why dropping `desu/masu`, contracting `~te imasu` → `~teru`, replacing `watashi` with `ore`, and distinguishing `un` (ya) vs `uun` (tidak) transforms textbook Japanese into natural peer conversation—while warning when NOT to use `ore`.

#### Annotated 6-Turn Dual-Register Dialog (`n5-04`)

| Turn | Spk | Teineigo / Polite Real-World | Futsuukei / Natural Casual (Anime Bridge) | EN Pivot & Natural ID | Anime-Bridge & Register Note |
| :-- | :-- | :-- | :-- | :-- | :-- |
| **1** | A | ラカさんはどんなアニメが<ruby>好<rt>す</rt></ruby>きですか。<br>*Raka-san wa donna anime ga suki desu ka.* | ラカはどんなアニメが<ruby>好<rt>す</rt></ruby>き？<br>*Raka wa donna anime ga suki?* | **EN:** What kind of anime do you like, Raka?<br>**ID:** Raka suka anime genre apa? | `[friends-only]` Di ragam kasual, `ですか` hilang dan nada akhir naik. Hanya panggil tanpa `さん` setelah sudah akrab! |
| **2** | B | <ruby>私<rt>わたし</rt></ruby>はファンタジーと<ruby>日常系<rt>にちじょうけい</rt></ruby>が<ruby>好<rt>す</rt></ruby>きです。<ruby>最近<rt>さいきん</rt></ruby>は<ruby>新作<rt>しんさく</rt></ruby>のファンタジーを<ruby>見<rt>み</rt></ruby>ています。<br>*Watashi wa fantajii to nichijoukei ga suki desu. Saikin wa shinsaku no fantajii o mite imasu.* | <ruby>俺<rt>おれ</rt></ruby>はファンタジーとか<ruby>日常系<rt>にちじょうけい</rt></ruby>が<ruby>好<rt>す</rt></ruby>きだよ。<ruby>最近<rt>さいきん</rt></ruby>は<ruby>新作<rt>しんさく</rt></ruby>のファンタジー、<ruby>見<rt>み</rt></ruby>てるんだ。<br>*Ore wa fantajii toka nichijoukei ga suki da yo. Saikin wa shinsaku no fantajii, miteru nda.* | **EN:** I like fantasy and slice-of-life. Lately I've been watching a new fantasy show.<br>**ID:** Aku suka fantasi dan *slice-of-life*. Belakangan ini lagi nonton fantasi yang baru rilis. | `[anime-caution]` **Hati-hati `俺` (*ore*):** Dipakai laki-laki ke teman dekat; hindari ke orang baru/lebih tua (pakai `私`/`僕`). Perhatikan peluruhan `見ています` → `見てるんだ` dan partikel `を` yang luluh. |
| **3** | A | へえ、<ruby>面白<rt>おもしろ</rt></ruby>いですね！<ruby>字幕<rt>じまく</rt></ruby>なしで<ruby>分<rt>わ</rt></ruby>かりますか。<br>*Hee, omoshiroi desu ne! Jimaku nashi de wakarimasu ka.* | へえ、<ruby>面白<rt>おもしろ</rt></ruby>いよね！<ruby>字幕<rt>じまく</rt></ruby>なしで<ruby>分<rt>わ</rt></ruby>かる？<br>*Hee, omoshiroi yo ne! Jimaku nashi de wakaru?* | **EN:** Oh, nice! Can you understand it without subtitles?<br>**ID:** Wah seru tuh! Paham tanpa subtitel? | `[friends-only]` `よね` membangun kesan sepakat akrab ("seru kan ya!"). `〜なしで` = tanpa ~. |
| **4** | B | いいえ、まだ<ruby>少<rt>すこ</rt></ruby>し<ruby>難<rt>むずか</rt></ruby>しいです。でも、<ruby>毎日<rt>まいにち</rt></ruby><ruby>聞<rt>き</rt></ruby>く<ruby>練習<rt>れんしゅう</rt></ruby>をしています。<br>*Iie, mada sukoshi muzukashii desu. Demo, mainichi kiku renshuu o shite imasu.* | ううん、まだちょっと<ruby>難<rt>むずか</rt></ruby>しいかな。でも、<ruby>毎日<rt>まいにち</rt></ruby><ruby>聞<rt>き</rt></ruby>く<ruby>練習<rt>れんしゅう</rt></ruby>してるんだ。<br>*Uun, mada chotto muzukashii kana. Demo, mainichi kiku renshuu shiteru nda.* | **EN:** No, it's still a bit hard. But I practice listening every day.<br>**ID:** Belum sih, masih agak susah. Tapi aku latihan dengar tiap hari. | `[anime-caution]` **Pelafalan kritis:** `うん` (pendek, turun) = YA; `ううん` (panjang 2 ketukan, turun-naik) = TIDAK. Banyak penonton anime tertukar! |
| **5** | A | すごいですね！<ruby>今度<rt>こんど</rt></ruby>おすすめのアニメを<ruby>教<rt>おし</rt></ruby>えてください。<br>*Sugoi desu ne! Kondo osusume no anime o oshiete kudasai.* | すごいじゃん！<ruby>今度<rt>こんど</rt></ruby>おすすめのアニメ、<ruby>教<rt>おし</rt></ruby>えてよ。<br>*Sugoi jan! Kondo osusume no anime, oshiete yo.* | **EN:** That's awesome! Please tell me your anime recommendations next time.<br>**ID:** Keren banget! Kapan-kapan kasih tahu rekomendasi animemu ya. | `[friends-only]` `じゃん` (*jan*) adalah kontraksi kasual Tokyo dari `じゃないか`; hangat ke teman sebaya, hindari ke dosen/atasan. |
| **6** | B | もちろんです！ケンジさんのおすすめも<ruby>聞<rt>き</rt></ruby>きたいです。<br>*Mochiron desu! Kenji-san no osusume mo kikitai desu.* | もちろん！ケンジのおすすめも<ruby>聞<rt>き</rt></ruby>きたいな。<br>*Mochiron! Kenji no osusume mo kikitai na.* | **EN:** Of course! I'd love to hear your recommendations too, Kenji.<br>**ID:** Pasti dong! Aku juga mau dengar rekomendasi dari Kenji. | `[friends-only]` Partikel akhir `な` pada `聞きたいな` memberi nuansa antusias yang lembut dan akrab. |

#### Pre-Segmented `TokenSegment[]` JSON Seed Sample (`n5-04`, Turn 2 Futsuukei & Turn 4 Teineigo)

```json
{
  "turn2_futsuukei_tokens": [
    { "surface": "俺", "reading": "おれ", "romaji": "ore", "dictId": "w_ore", "ruby": [{ "base": "俺", "rt": "おれ" }] },
    { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
    { "surface": "ファンタジー", "reading": "ふぁんたじー", "romaji": "fantajii", "dictId": "w_fantajii" },
    { "surface": "とか", "reading": "とか", "romaji": "toka", "dictId": "w_toka" },
    { "surface": "日常系", "reading": "にちじょうけい", "romaji": "nichijoukei", "dictId": "w_nichijoukei", "ruby": [{ "base": "日常系", "rt": "にちじょうけい" }] },
    { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
    { "surface": "好き", "reading": "すき", "romaji": "suki", "dictId": "w_suki", "ruby": [{ "base": "好", "rt": "す" }, { "base": "き" }] },
    { "surface": "だよ", "reading": "だよ", "romaji": "da yo", "dictId": null },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
    { "surface": "最近", "reading": "さいきん", "romaji": "saikin", "dictId": "w_saikin", "ruby": [{ "base": "最近", "rt": "さいきん" }] },
    { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
    { "surface": "新作", "reading": "しんさく", "romaji": "shinsaku", "dictId": "w_shinsaku", "ruby": [{ "base": "新作", "rt": "しんさく" }] },
    { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
    { "surface": "ファンタジー", "reading": "ふぁんたじー", "romaji": "fantajii", "dictId": "w_fantajii" },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "見てる", "reading": "みてる", "romaji": "miteru", "dictId": "w_miru", "ruby": [{ "base": "見", "rt": "み" }, { "base": "てる" }] },
    { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ],
  "turn4_teineigo_tokens": [
    { "surface": "いいえ", "reading": "いいえ", "romaji": "iie", "dictId": "w_iie" },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "まだ", "reading": "まだ", "romaji": "mada", "dictId": "w_mada" },
    { "surface": "少し", "reading": "すこし", "romaji": "sukoshi", "dictId": "w_sukoshi", "ruby": [{ "base": "少", "rt": "すこ" }, { "base": "し" }] },
    { "surface": "難しい", "reading": "むずかしい", "romaji": "muzukashii", "dictId": "w_muzukashii", "ruby": [{ "base": "難", "rt": "むずか" }, { "base": "しい" }] },
    { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
    { "surface": "でも", "reading": "でも", "romaji": "demo", "dictId": null },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "毎日", "reading": "まいにち", "romaji": "mainichi", "dictId": "w_mainichi", "ruby": [{ "base": "毎日", "rt": "まいにち" }] },
    { "surface": "聞く", "reading": "きく", "romaji": "kiku", "dictId": "w_kiku", "ruby": [{ "base": "聞", "rt": "き" }, { "base": "く" }] },
    { "surface": "練習", "reading": "れんしゅう", "romaji": "renshuu", "dictId": "w_renshuu", "ruby": [{ "base": "練習", "rt": "れんしゅう" }] },
    { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
    { "surface": "しています", "reading": "しています", "romaji": "shite imasu", "dictId": null },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ]
}
```

#### Roleplay Scenario & Tier-5 0-Token Guided Fallback Tree (`n5-04`)

```json
{
  "scenarioId": "rp-n5-04",
  "recommendedRegister": "futsuukei",
  "allowRegisterToggle": true,
  "maxTurns": 8,
  "mission_en": "Chat with Kenji (Japanese anime fan): share your favorite genre, talk about watching with/without subtitles, and exchange one recommendation.",
  "mission_id": "Ngobrol dengan Kenji (sesama penggemar anime): ceritakan genre favorit, kebiasaan nonton pakai/tanpa subtitel, dan tukar rekomendasi.",
  "checklist_en": ["Name your favorite genre", "Answer about subtitles", "Ask for or share a recommendation"],
  "checklist_id": ["Sebutkan genre anime favorit", "Jawab soal subtitel", "Minta atau beri rekomendasi anime"],
  "compressedSystemPrompt_en": "Role: Kenji (friendly Japanese peer & anime fan). Level: JLPT N5. Match selected register (FUTSUUKEI casual or TEINEIGO polite). Goal: trade anime genres, ask if learner watches without subtitles, swap 1 recommendation. Max 2 short JA sentences. Correct register mismatches in FIX/TIP. Output strict pipe format.",
  "openingTurn": {
    "teineigo": {
      "ja": "アニメが好きなんですね！どんなジャンルが好きですか。",
      "reading_kana": "あにめがすきなんですね！どんなじゃんるがすきですか。",
      "romaji": "Anime ga suki nan desu ne! Donna janru ga suki desu ka.",
      "en": "So you like anime! What genres do you like?",
      "id": "Ternyata suka anime ya! Suka genre apa?",
      "fix": "ok",
      "tip": "Answer with 〜が好きです.",
      "next": "Share 1–2 anime genres you enjoy."
    },
    "futsuukei": {
      "ja": "アニメ好きなんだ！どんなジャンルが好き？",
      "reading_kana": "あにめすきなんだ！どんなじゃんるがすき？",
      "romaji": "Anime suki nanda! Donna janru ga suki?",
      "en": "Oh, you like anime! What genres are you into?",
      "id": "Eh, suka anime juga! Suka genre apa?",
      "fix": "ok",
      "tip": "Casual mode active! Try 〜が好きだよ or 〜とか好き.",
      "next": "Share your favorite anime genre casually."
    }
  },
  "fallbackTree": {
    "startNodeId": "n5_04_t1",
    "completionMessage_en": "Awesome chat! You switched between casual contractions (~teru, uun) and polite register smoothly.",
    "completionMessage_id": "Obrolan seru! Kamu sudah lancar membedakan gaya kasual (~teru, uun) dan ragam sopan.",
    "nodes": {
      "n5_04_t1": {
        "nodeId": "n5_04_t1",
        "turnIndex": 1,
        "promptCue_en": "Tell Kenji which anime genre you like:",
        "promptCue_id": "Ceritakan genre anime favoritmu ke Kenji:",
        "options": [
          {
            "id": "t1_casual",
            "userPrompt_ja": "ファンタジーとか日常系が好きだよ。新作を見てるんだ。",
            "userPrompt_romaji": "Fantajii toka nichijoukei ga suki da yo. Shinsaku o miteru nda.",
            "userPrompt_en": "I like fantasy and slice-of-life. I'm watching a new one.",
            "userPrompt_id": "Aku suka fantasi sama slice-of-life. Lagi nonton yang baru nih.",
            "styleTag": "casual",
            "assistantReply": {
              "ja": "へえ、面白いよね！字幕なしで分かる？",
              "reading_kana": "へえ、おもしろいよね！じまくなしでわかる？",
              "romaji": "Hee, omoshiroi yo ne! Jimaku nashi de wakaru?",
              "en": "Oh nice, fun stuff! Can you understand without subtitles?",
              "id": "Wah seru tuh! Paham tanpa subtitel?",
              "fix": "ok",
              "tip": "Natural contraction: 'mite imasu' -> 'miteru nda'!",
              "next": "Answer whether you can watch without subtitles."
            },
            "nextNodeId": "n5_04_t2"
          },
          {
            "id": "t1_polite",
            "userPrompt_ja": "私はファンタジーが好きです。最近は新作を見ています。",
            "userPrompt_romaji": "Watashi wa fantajii ga suki desu. Saikin wa shinsaku o mite imasu.",
            "userPrompt_en": "I like fantasy. Lately I'm watching a new series.",
            "userPrompt_id": "Saya suka fantasi. Belakangan ini sedang menonton seri baru.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "いいですね！日本語の字幕なしで分かりますか。",
              "reading_kana": "いいですね！にほんごのじまくなしでわかりますか。",
              "romaji": "Ii desu ne! Nihongo no jimaku nashi de wakarimasu ka.",
              "en": "Nice! Can you understand without Japanese subtitles?",
              "id": "Asyik! Sudah paham tanpa subtitel bahasa Jepang?",
              "fix": "ok",
              "tip": "Clean teineigo! Safe when you first meet someone.",
              "next": "Tell Kenji how listening practice is going."
            },
            "nextNodeId": "n5_04_t2"
          }
        ]
      },
      "n5_04_t2": {
        "nodeId": "n5_04_t2",
        "turnIndex": 2,
        "promptCue_en": "Answer about watching without subtitles:",
        "promptCue_id": "Jawab pertanyaan Kenji soal nonton tanpa subtitel:",
        "options": [
          {
            "id": "t2_casual",
            "userPrompt_ja": "ううん、まだちょっと難しいかな。でも聞く練習してるんだ。",
            "userPrompt_romaji": "Uun, mada chotto muzukashii kana. Demo kiku renshuu shiteru nda.",
            "userPrompt_en": "Nah, still a bit tough. But I'm practicing listening.",
            "userPrompt_id": "Belum sih, masih agak susah. Tapi lagi latihan dengar.",
            "styleTag": "casual",
            "assistantReply": {
              "ja": "すごいじゃん！今度おすすめのアニメ、教えてよ。",
              "reading_kana": "すごいじゃん！こんどおすすめのあにめ、おしえてよ。",
              "romaji": "Sugoi jan! Kondo osusume no anime, oshiete yo.",
              "en": "That's awesome! Tell me a recommendation next time.",
              "id": "Keren banget! Kapan-kapan kasih tahu rekomendasi anime ya.",
              "fix": "ok",
              "tip": "Remember: ううん (long, dip-rise) = no; うん (short) = yes.",
              "next": "Agree and ask for Kenji's recommendation too."
            },
            "nextNodeId": "n5_04_t3"
          },
          {
            "id": "t2_polite",
            "userPrompt_ja": "いいえ、まだ少し難しいです。毎日聞く練習をしています。",
            "userPrompt_romaji": "Iie, mada sukoshi muzukashii desu. Mainichi kiku renshuu o shite imasu.",
            "userPrompt_en": "No, still a bit difficult. I practice listening every day.",
            "userPrompt_id": "Belum, masih agak sulit. Saya latihan dengar tiap hari.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "すごいですね！今度おすすめのアニメを教えてください。",
              "reading_kana": "すごいですね！こんどおすすめのあにめをおしえてください。",
              "romaji": "Sugoi desu ne! Kondo osusume no anime o oshiete kudasai.",
              "en": "Impressive! Please share an anime recommendation next time.",
              "id": "Hebat sekali! Kapan-kapan kasih tahu rekomendasi animenya ya.",
              "fix": "ok",
              "tip": "Great consistency with teineigo!",
              "next": "Agree and ask for Kenji's recommendation."
            },
            "nextNodeId": "n5_04_t3"
          }
        ]
      },
      "n5_04_t3": {
        "nodeId": "n5_04_t3",
        "turnIndex": 3,
        "promptCue_en": "Swap recommendations to wrap up the chat:",
        "promptCue_id": "Tukar rekomendasi untuk menutup obrolan:",
        "options": [
          {
            "id": "t3_swap_casual",
            "userPrompt_ja": "もちろん！ケンジのおすすめも聞きたいな。",
            "userPrompt_romaji": "Mochiron! Kenji no osusume mo kikitai na.",
            "userPrompt_en": "Of course! I wanna hear your picks too, Kenji.",
            "userPrompt_id": "Pasti! Aku juga mau dengar rekomendasi Kenji.",
            "styleTag": "casual",
            "assistantReply": {
              "ja": "よし、じゃあリスト送るね！また語ろう！",
              "reading_kana": "よし、じゃあ りすとおくるね！またかたろう！",
              "romaji": "Yoshi, jaa risuto okuru ne! Mata katarou!",
              "en": "Alright, I'll send you my list! Let's nerd out again soon!",
              "id": "Sip, nanti kukirim daftarnya ya! Kapan-kapan ngobrol lagi!",
              "fix": "ok",
              "tip": "Mission complete! 'Katarou' = let's talk passionately about a topic.",
              "next": "COMPLETE"
            },
            "nextNodeId": null
          },
          {
            "id": "t3_swap_polite",
            "userPrompt_ja": "もちろんです！ケンジさんのおすすめも聞きたいです。",
            "userPrompt_romaji": "Mochiron desu! Kenji-san no osusume mo kikitai desu.",
            "userPrompt_en": "Of course! I would love to hear your recommendations too.",
            "userPrompt_id": "Tentu! Saya juga ingin dengar rekomendasi Kenji-san.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "ありがとうございます！後でメッセージを送りますね。",
              "reading_kana": "ありがとうございます！あとでめっせーじをおくりますね。",
              "romaji": "Arigatou gozaimasu! Ato de messeeji o okurimasu ne.",
              "en": "Thank you! I'll message you my list later.",
              "id": "Terima kasih! Nanti saya kirim lewat pesan ya.",
              "fix": "ok",
              "tip": "Mission complete! Smooth polite close.",
              "next": "COMPLETE"
            },
            "nextNodeId": null
          }
        ]
      }
    }
  }
}
```

#### Starter SRS Phrases (`n5-04`)

```json
[
  {
    "id": "srs-n5-04-01",
    "lesson_id": "n5-04",
    "jlpt_level": "N5",
    "surface_ja": "見てるんだ",
    "reading": "みてるんだ",
    "romaji": "miteru nda",
    "gloss_en": "I've been watching (casual contraction of 見ています)",
    "gloss_id": "Lagi nonton nih (bentuk kasual dari 見ています)",
    "register_note": "Futsuukei/friends-only; drops 'i' in ~te iru and adds explanatory 'nda'.",
    "example_ja": "最近は新作のファンタジー、見てるんだ。",
    "example_id": "Belakangan ini aku lagi nonton fantasi baru."
  },
  {
    "id": "srs-n5-04-02",
    "lesson_id": "n5-04",
    "jlpt_level": "N5",
    "surface_ja": "字幕なしで",
    "reading": "じまくなしで",
    "romaji": "jimaku nashi de",
    "gloss_en": "Without subtitles",
    "gloss_id": "Tanpa subtitel",
    "register_note": "Neutral; usable in both Teineigo and Futsuukei.",
    "example_ja": "字幕なしで分かりますか。",
    "example_id": "Apakah paham tanpa subtitel?"
  },
  {
    "id": "srs-n5-04-03",
    "lesson_id": "n5-04",
    "jlpt_level": "N5",
    "surface_ja": "ううん",
    "reading": "ううん",
    "romaji": "uun",
    "gloss_en": "No / nah (casual)",
    "gloss_id": "Enggak / belum (kasual)",
    "register_note": "Friends-only! Pronounce long with down-up pitch; do not confuse with short うん (yes).",
    "example_ja": "ううん、まだちょっと難しいかな。",
    "example_id": "Belum sih, masih agak susah."
  },
  {
    "id": "srs-n5-04-04",
    "lesson_id": "n5-04",
    "jlpt_level": "N5",
    "surface_ja": "おすすめ",
    "reading": "おすすめ",
    "romaji": "osusume",
    "gloss_en": "Recommendation / favorite pick",
    "gloss_id": "Rekomendasi / pilihan terbaik",
    "register_note": "Safe everywhere (polite & casual).",
    "example_ja": "おすすめのアニメを教えてください。",
    "example_id": "Tolong kasih tahu rekomendasi animenya ya."
  }
]
```

---

### 3.3 N4 Full Module A — `n4-01`: Work & Campus Requests & Te-Form Favors (*Permintaan & Bantuan di Kampus/Kerja*)

- **Lesson ID:** `n4-01` | **JLPT:** `N4` (`A2`) | **Est. Time:** 10 min
- **Speakers:** `A`: **ナディア (Nadia)** — Indonesian exchange student / project intern | `B`: **高橋先輩 (Takahashi-senpai)** — Senior teammate
- **Can-Do (EN):** Open a polite interruption (`ima sukoshi yoroshii deshou ka`); request a review using `~te itadakemasu ka`; negotiate deadlines softly (`dekireba ~made ni`); ask permission (`~te mo ii desu ka`); recognize `~te oku` → `~toku` in casual speech.
- **Can-Do (ID):** Membuka permintaan izin bicara dengan sopan; meminta tolong cek dokumen (`~te itadakemasu ka`); menyampaikan tenggat tanpa memaksa (`dekireba`); meminta izin mengirim file; mengenali peluruhan `~te oku` → `~toku`.
- **Anime-Bridge Highlight:** In anime, characters shout `見ろ!` or `見てくれ!` to teammates. In real Japanese universities and offices, scaling your request (`~te kureru?` for close peers vs `~te itadakemasu ka` for seniors) plus apologizing briefly for short notice (`kyuu de sumimasen`) is essential.

#### Annotated 6-Turn Dual-Register Dialog (`n4-01`)

| Turn | Spk | Teineigo / Polite Campus & Work | Futsuukei / Close Classmate Equivalent | EN Pivot & Natural ID | Anime-Bridge & Register Note |
| :-- | :-- | :-- | :-- | :-- | :-- |
| **1** | A | <ruby>高橋<rt>たかはし</rt></ruby><ruby>先輩<rt>せんぱい</rt></ruby>、<ruby>今<rt>いま</rt></ruby><ruby>少<rt>すこ</rt></ruby>しよろしいでしょうか。<ruby>発表<rt>はっぴょう</rt></ruby>の<ruby>資料<rt>しりょう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>していただけますか。<br>*Takahashi-senpai, ima sukoshi yoroshii deshou ka. Happyou no shiryou o kakunin shite itadakemasu ka.* | ねえ、<ruby>今<rt>いま</rt></ruby>ちょっと<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>？<ruby>発表<rt>はっぴょう</rt></ruby>の<ruby>資料<rt>しりょう</rt></ruby>、<ruby>見<rt>み</rt></ruby>てくれる？<br>*Nee, ima chotto daijoubu? Happyou no shiryou, mite kureru?* | **EN:** Takahashi-senpai, do you have a moment? Could you check my presentation slides?<br>**ID:** Kak Takahashi, boleh ganggu sebentar? Bisa tolong cek bahan presentasi saya? | `[friends-only]` Jangan gunakan `見てくれ!` ala anime ke senior/dosen. Pakai `〜ていただけますか` untuk atasan/senior, dan `〜てくれる？` untuk teman sebaya. |
| **2** | B | いいですよ。いつまでに<ruby>必要<rt>ひつよう</rt></ruby>ですか。<br>*Ii desu yo. Itsu made ni hitsuyou desu ka.* | いいよ。いつまでにいるの？<br>*Ii yo. Itsu made ni iru no?* | **EN:** Sure thing. By when do you need it?<br>**ID:** Boleh kok. Butuh paling lambat kapan? | `[safe-everywhere]` Bedakan `まで` (terus berlangsung sampai) dan `までに` (tenggat / *deadline* paling lambat). |
| **3** | A | できれば<ruby>今日<rt>きょう</rt></ruby>の<ruby>夕方<rt>ゆうがた</rt></ruby>5<ruby>時<rt>じ</rt></ruby>までにお<ruby>願<rt>ねが</rt></ruby>いしたいのですが、<ruby>急<rt>きゅう</rt></ruby>ですみません。<br>*Dekireba kyou no yuugata goji made ni onegai shitai no desu ga, kyuu de sumimasen.* | できれば<ruby>今日<rt>きょう</rt></ruby>の5<ruby>時<rt>じ</rt></ruby>までに<ruby>見<rt>み</rt></ruby>てほしいんだけど、<ruby>急<rt>きゅう</rt></ruby>でごめんね。<br>*Dekireba kyou no goji made ni mite hoshii nda kedo, kyuu de gomen ne.* | **EN:** If possible I'd like it by 5 PM today—sorry for the short notice.<br>**ID:** Kalau memungkinkan sebelum jam 5 sore hari ini, maaf banget mendadak. | `[safe-everywhere]` Menambah `できれば` (kalau memungkinkan) + `急ですみません` (maaf mendadak) membuat permintaan mendadak terasa sangat sopan di Jepang. |
| **4** | B | <ruby>大丈夫<rt>だいじょうぶ</rt></ruby>ですよ。3<ruby>時<rt>じ</rt></ruby>から<ruby>時間<rt>じかん</rt></ruby>があるので、その<ruby>時<rt>とき</rt></ruby>に<ruby>見<rt>み</rt></ruby>ておきますね。<br>*Daijoubu desu yo. Sanji kara jikan ga aru node, sono toki ni mite okimasu ne.* | <ruby>全然<rt>ぜんぜん</rt></ruby><ruby>大丈夫<rt>だいじょうぶ</rt></ruby>！3<ruby>時<rt>じ</rt></ruby>から<ruby>空<rt>あ</rt></ruby>いてるから、その<ruby>時<rt>とき</rt></ruby>に<ruby>見<rt>み</rt></ruby>とくね。<br>*Zenzen daijoubu! Sanji kara aiteru kara, sono toki ni mitoku ne.* | **EN:** No problem. I'm free from 3 o'clock, so I'll look through it then.<br>**ID:** Aman kok. Jam 3 aku luang, nanti kucek pas jam segitu ya. | `[friends-only]` **Kontraksi wajib tahu N4:** `見ておく` (cek dulu sebagai persiapan) → luluh jadi `見とく` (*mitoku*) dalam percakapan natural & anime! |
| **5** | A | ありがとうございます！チャットでファイルを<ruby>送<rt>おく</rt></ruby>ってもいいですか。<br>*Arigatou gozaimasu! Chatto de fairu o okutte mo ii desu ka.* | ありがとう！チャットでファイル<ruby>送<rt>おく</rt></ruby>ってもいい？<br>*Arigatou! Chatto de fairu okutte mo ii?* | **EN:** Thank you! May I send the file over chat?<br>**ID:** Terima kasih! Boleh saya kirim filenya lewat chat? | `[safe-everywhere]` Pola izin `〜てもいいですか` bisa disingkat menjadi `〜てもいい？` ke teman akrab. |
| **6** | B | はい、<ruby>送<rt>おく</rt></ruby>ってください。<ruby>気<rt>き</rt></ruby>になる<ruby>点<rt>てん</rt></ruby>があればコメントを<ruby>入<rt>い</rt></ruby>れておきますね。<br>*Hai, okutte kudasai. Ki ni naru ten ga areba komento o irete okimasu ne.* | うん、<ruby>送<rt>おく</rt></ruby>って！<ruby>気<rt>き</rt></ruby>になるところがあったらコメント<ruby>入<rt>い</rt></ruby>れとくね。<br>*Un, okutte! Ki ni naru tokoro ga attara komento iretoku ne.* | **EN:** Yes, go ahead. If anything catches my eye, I'll leave comments.<br>**ID:** Ya, kirim saja. Kalau ada bagian yang perlu catatan, nanti kutambahkan komentarnya ya. | `[friends-only]` Perhatikan `入れておきます` → `入れとく` dan `〜があれば` (sedikit lebih rapi) → `〜があったら` (kasual). |

#### Pre-Segmented `TokenSegment[]` JSON Seed Sample (`n4-01`, Turn 1 & Turn 3 Teineigo)

```json
{
  "turn1_teineigo_tokens": [
    { "surface": "高橋", "reading": "たかはし", "romaji": "Takahashi", "dictId": null, "ruby": [{ "base": "高橋", "rt": "たかはし" }] },
    { "surface": "先輩", "reading": "せんぱい", "romaji": "senpai", "dictId": "w_senpai", "ruby": [{ "base": "先輩", "rt": "せんぱい" }] },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "今", "reading": "いま", "romaji": "ima", "dictId": "w_ima", "ruby": [{ "base": "今", "rt": "いま" }] },
    { "surface": "少し", "reading": "すこし", "romaji": "sukoshi", "dictId": "w_sukoshi", "ruby": [{ "base": "少", "rt": "すこ" }, { "base": "し" }] },
    { "surface": "よろしいでしょうか", "reading": "よろしいでしょうか", "romaji": "yoroshii deshou ka", "dictId": "w_yoroshii" },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
    { "surface": "発表", "reading": "はっぴょう", "romaji": "happyou", "dictId": "w_happyou", "ruby": [{ "base": "発表", "rt": "はっぴょう" }] },
    { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
    { "surface": "資料", "reading": "しりょう", "romaji": "shiryou", "dictId": "w_shiryou", "ruby": [{ "base": "資料", "rt": "しりょう" }] },
    { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
    { "surface": "確認", "reading": "かくにん", "romaji": "kakunin", "dictId": "w_kakunin", "ruby": [{ "base": "確認", "rt": "かくにん" }] },
    { "surface": "していただけますか", "reading": "していただけますか", "romaji": "shite itadakemasu ka", "dictId": "w_te_itadakemasu_ka" },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ],
  "turn3_teineigo_tokens": [
    { "surface": "できれば", "reading": "できれば", "romaji": "dekireba", "dictId": "w_dekireba" },
    { "surface": "今日", "reading": "きょう", "romaji": "kyou", "dictId": "w_kyou", "ruby": [{ "base": "今日", "rt": "きょう" }] },
    { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
    { "surface": "夕方", "reading": "ゆうがた", "romaji": "yuugata", "dictId": "w_yuugata", "ruby": [{ "base": "夕方", "rt": "ゆうがた" }] },
    { "surface": "5時", "reading": "ごじ", "romaji": "goji", "dictId": null, "ruby": [{ "base": "5" }, { "base": "時", "rt": "じ" }] },
    { "surface": "までに", "reading": "までに", "romaji": "made ni", "dictId": "w_made_ni" },
    { "surface": "お願いしたい", "reading": "おねがいしたい", "romaji": "onegai shitai", "dictId": "w_onegai_shimasu", "ruby": [{ "base": "お" }, { "base": "願", "rt": "ねが" }, { "base": "いしたい" }] },
    { "surface": "のですが", "reading": "のですが", "romaji": "no desu ga", "dictId": null },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "急", "reading": "きゅう", "romaji": "kyuu", "dictId": "w_kyuu", "ruby": [{ "base": "急", "rt": "きゅう" }] },
    { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
    { "surface": "すみません", "reading": "すみません", "romaji": "sumimasen", "dictId": "w_sumimasen" },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ]
}
```

#### Roleplay Scenario & Tier-5 0-Token Guided Fallback Tree (`n4-01`)

```json
{
  "scenarioId": "rp-n4-01",
  "recommendedRegister": "teineigo",
  "allowRegisterToggle": true,
  "maxTurns": 10,
  "mission_en": "Ask Takahashi-senpai to check your presentation slides before 5 PM today, apologize for short notice, and ask permission to send the file via chat.",
  "mission_id": "Minta tolong Kak Takahashi mengecek bahan presentasi sebelum jam 5 sore hari ini, minta maaf karena mendadak, lalu izin kirim file lewat chat.",
  "checklist_en": ["Open politely & ask for review", "State the 5 PM deadline softly", "Ask permission to send the file"],
  "checklist_id": ["Buka sopan & minta cek dokumen", "Sebutkan tenggat jam 5 dengan halus", "Minta izin mengirim file"],
  "compressedSystemPrompt_en": "Role: Takahashi-senpai (kind senior teammate at JP university/office). Level: JLPT N4. Learner asks you to review presentation slides. Ask for deadline, confirm you are free at 3 PM, accept chat file. Correct blunt requests (~te kure) gently in FIX/TIP. Keep JA <= 2 sentences. Strict pipe format.",
  "openingTurn": {
    "teineigo": {
      "ja": "お疲れ様です！何かありましたか。",
      "reading_kana": "おつかれさまです！なにかありましたか。",
      "romaji": "Otsukaresama desu! Nanika arimashita ka.",
      "en": "Good work today! Did you need something?",
      "id": "Halo, semangat kerja/kuliahnya! Ada yang bisa dibantu?",
      "fix": "ok",
      "tip": "Start with 今少しよろしいでしょうか + 〜ていただけますか.",
      "next": "Politely ask Takahashi-senpai to check your slides."
    },
    "futsuukei": {
      "ja": "おつかれ！どうしたの？",
      "reading_kana": "おつかれ！どうしたの？",
      "romaji": "Otsukare! Doushita no?",
      "en": "Hey! What's up?",
      "id": "Halo! Ada apa?",
      "fix": "ok",
      "tip": "Even if senpai uses casual speech, keeping polite ~te itadakemasu ka is safest.",
      "next": "Ask if they can check your slides."
    }
  },
  "fallbackTree": {
    "startNodeId": "n4_01_t1",
    "completionMessage_en": "Great polite request! You used ~te itadakemasu ka, softened a tight deadline with dekireba, and asked permission cleanly.",
    "completionMessage_id": "Permintaan yang sangat sopan! Kamu berhasil memakai ~te itadakemasu ka, memperhalus tenggat dengan dekireba, dan minta izin dengan rapi.",
    "nodes": {
      "n4_01_t1": {
        "nodeId": "n4_01_t1",
        "turnIndex": 1,
        "promptCue_en": "Ask Takahashi-senpai to review your slides:",
        "promptCue_id": "Minta tolong Kak Takahashi mengecek bahan presentasi:",
        "options": [
          {
            "id": "t1_polite",
            "userPrompt_ja": "今少しよろしいでしょうか。発表の資料を確認していただけますか。",
            "userPrompt_romaji": "Ima sukoshi yoroshii deshou ka. Happyou no shiryou o kakunin shite itadakemasu ka.",
            "userPrompt_en": "Do you have a moment? Could you check my presentation slides?",
            "userPrompt_id": "Boleh ganggu sebentar? Bisa tolong cek bahan presentasi saya?",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "いいですよ！いつまでに必要ですか。",
              "reading_kana": "いいですよ！いつまでにひつようですか。",
              "romaji": "Ii desu yo! Itsu made ni hitsuyou desu ka.",
              "en": "Sure thing! By when do you need it?",
              "id": "Boleh! Butuh paling lambat kapan?",
              "fix": "ok",
              "tip": "Textbook-perfect polite opening + ~te itadakemasu ka.",
              "next": "Give the 5 PM deadline politely with dekireba."
            },
            "nextNodeId": "n4_01_t2"
          },
          {
            "id": "t1_too_casual",
            "userPrompt_ja": "ねえ、発表の資料を見てくれない？",
            "userPrompt_romaji": "Nee, happyou no shiryou o mite kurenai?",
            "userPrompt_en": "Hey, won't you look at my slides?",
            "userPrompt_id": "Eh, tolong lihatin slide presentasiku dong.",
            "styleTag": "casual",
            "assistantReply": {
              "ja": "あ、いいよ。いつまでに必要？",
              "reading_kana": "あ、いいよ。いつまでにひつよう？",
              "romaji": "A, ii yo. Itsu made ni hitsuyou?",
              "en": "Oh, sure. When do you need it by?",
              "id": "Oh, boleh. Butuh kapan?",
              "fix": "To a senpai, prefer '確認していただけますか' over '見てくれない？'.",
              "tip": "'Nee' + casual request works with close peers, not senior colleagues.",
              "next": "State your 5 PM deadline politely and apologize for short notice."
            },
            "nextNodeId": "n4_01_t2"
          }
        ]
      },
      "n4_01_t2": {
        "nodeId": "n4_01_t2",
        "turnIndex": 2,
        "promptCue_en": "Give the 5 PM deadline without sounding pushy:",
        "promptCue_id": "Sampaikan tenggat jam 5 sore secara halus:",
        "options": [
          {
            "id": "t2_soft",
            "userPrompt_ja": "できれば今日の5時までにお願いしたいのですが、急ですみません。",
            "userPrompt_romaji": "Dekireba kyou no goji made ni onegai shitai no desu ga, kyuu de sumimasen.",
            "userPrompt_en": "If possible by 5 PM today—sorry for the short notice.",
            "userPrompt_id": "Kalau bisa sebelum jam 5 hari ini, maaf mendadak.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "大丈夫ですよ。3時から時間があるので、見ておきますね。",
              "reading_kana": "だいじょうぶですよ。さんじからじかんがあるので、みておきますね。",
              "romaji": "Daijoubu desu yo. Sanji kara jikan ga aru node, mite okimasu ne.",
              "en": "No problem! I'm free from 3, so I'll check it then.",
              "id": "Aman kok. Jam 3 aku luang, nanti kucek ya.",
              "fix": "ok",
              "tip": "Ending with '〜のですが' + '急ですみません' softens tight deadlines nicely.",
              "next": "Thank them and ask permission to send the file via chat."
            },
            "nextNodeId": "n4_01_t3"
          },
          {
            "id": "t2_direct",
            "userPrompt_ja": "今日の5時までにお願いします。",
            "userPrompt_romaji": "Kyou no goji made ni onegai shimasu.",
            "userPrompt_en": "By 5 PM today, please.",
            "userPrompt_id": "Tolong sebelum jam 5 hari ini.",
            "styleTag": "recovery",
            "assistantReply": {
              "ja": "分かりました。3時ごろに確認しておきますね。",
              "reading_kana": "わかりました。さんじごろにかくにんしておきますね。",
              "romaji": "Wakarimashita. Sanji goro ni kakunin shite okimasu ne.",
              "en": "Understood. I'll check it around 3 PM.",
              "id": "Baik. Nanti sekitar jam 3 saya cek ya.",
              "fix": "Add 'できれば' or '急ですみません' to cushion same-day requests.",
              "tip": "Grammatically correct, just slightly abrupt for a senior.",
              "next": "Thank them and ask permission to send the file."
            },
            "nextNodeId": "n4_01_t3"
          }
        ]
      },
      "n4_01_t3": {
        "nodeId": "n4_01_t3",
        "turnIndex": 3,
        "promptCue_en": "Thank Takahashi-senpai and ask permission to send the file:",
        "promptCue_id": "Ucapkan terima kasih dan minta izin mengirim file lewat chat:",
        "options": [
          {
            "id": "t3_permission",
            "userPrompt_ja": "ありがとうございます！チャットでファイルを送ってもいいですか。",
            "userPrompt_romaji": "Arigatou gozaimasu! Chatto de fairu o okutte mo ii desu ka.",
            "userPrompt_en": "Thank you! May I send the file on chat?",
            "userPrompt_id": "Terima kasih! Boleh saya kirim filenya lewat chat?",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "はい、送ってください！気になる点があればコメントを入れておきますね。",
              "reading_kana": "はい、おくってください！きになるてんがあればこめんとをいれておきますね。",
              "romaji": "Hai, okutte kudasai! Ki ni naru ten ga areba komento o irete okimasu ne.",
              "en": "Yes, please send it! I'll leave comments if anything stands out.",
              "id": "Ya, kirim saja! Kalau ada catatan nanti saya beri komentar ya.",
              "fix": "ok",
              "tip": "Mission complete! Notice '~te okimasu' = do in advance for your convenience.",
              "next": "COMPLETE"
            },
            "nextNodeId": null
          }
        ]
      }
    }
  }
}
```

#### Starter SRS Phrases (`n4-01`)

```json
[
  {
    "id": "srs-n4-01-01",
    "lesson_id": "n4-01",
    "jlpt_level": "N4",
    "surface_ja": "確認していただけますか",
    "reading": "かくにんしていただけますか",
    "romaji": "kakunin shite itadakemasu ka",
    "gloss_en": "Could you please check/confirm ~?",
    "gloss_id": "Bisa tolong dicek/dikonfirmasi?",
    "register_note": "Polite work/campus request; casual peer form is 'kakunin shite kureru?'.",
    "example_ja": "発表の資料を確認していただけますか。",
    "example_id": "Bisa tolong cek bahan presentasi saya?"
  },
  {
    "id": "srs-n4-01-02",
    "lesson_id": "n4-01",
    "jlpt_level": "N4",
    "surface_ja": "急ですみません",
    "reading": "きゅうですみません",
    "romaji": "kyuu de sumimasen",
    "gloss_en": "Sorry for the sudden/short notice",
    "gloss_id": "Maaf mendadak",
    "register_note": "Teineigo cushion phrase; casual friend version is 'kyuu de gomen ne'.",
    "example_ja": "今日までにお願いしたいのですが、急ですみません。",
    "example_id": "Maaf mendadak, kalau bisa sebelum hari ini ya."
  },
  {
    "id": "srs-n4-01-03",
    "lesson_id": "n4-01",
    "jlpt_level": "N4",
    "surface_ja": "見ておく / 見とく",
    "reading": "みておく / みとく",
    "romaji": "mite oku / mitoku",
    "gloss_en": "To look over in advance",
    "gloss_id": "Mengecek/melihat dulu sebelumnya",
    "register_note": "~te oku contracts to ~toku in natural spoken Japanese & anime.",
    "example_ja": "3時に見とくね。",
    "example_id": "Jam 3 nanti kulihat dulu ya."
  }
]
```

---

### 3.4 N4 Full Module B — `n4-05`: Casual vs Polite Transitions with Senpai & Friends (*Transisi Sopan ke Kasual dengan Senpai*)

- **Lesson ID:** `n4-05` | **JLPT:** `N4` (`A2`) | **Est. Time:** 10 min
- **Speakers:** `A`: **美咲先輩 (Misaki-senpai)** — Warm club senior at a cafe | `B`: **ラカ (Raka)** — Junior member navigating the shift from `keigo` to `tameguchi`
- **Can-Do (EN):** Recognize when a senior invites you to drop stiff *keigo* (`tameguchi`); ask for confirmation before switching; blend respectful titles (`Misaki-senpai`) with softer casual grammar without sounding disrespectful.
- **Can-Do (ID):** Menangkap sinyal *senpai* yang mempersilakan lepas *keigo* (`tameguchi`); meminta izin dulu sebelum beralih; memadukan panggilan hormat (`Misaki-senpai`) dengan gaya santai tanpa terkesan kurang ajar.
- **Anime-Bridge Highlight:** Anime skips straight to `tameguchi` within seconds. In real Japan, jumping into casual speech with an older peer without invitation creates awkwardness—and even AFTER they invite you, keeping `〜先輩` + soft endings (`〜かな`, `〜けど`) shows cultural maturity.

#### Annotated 6-Turn Dual-Register Dialog (`n4-05`)

| Turn | Spk | Teineigo / Polite Baseline | Futsuukei / Natural Cafe Shift (Senpai–Kouhai) | EN Pivot & Natural ID | Anime-Bridge & Register Note |
| :-- | :-- | :-- | :-- | :-- | :-- |
| **1** | A | ラカさん、<ruby>今日<rt>きょう</rt></ruby>はお<ruby>手伝<rt>てつだ</rt></ruby>いありがとうございました。いつも<ruby>敬語<rt>けいご</rt></ruby>だと<ruby>疲<rt>つか</rt></ruby>れませんか。<br>*Raka-san, kyou wa otetsudai arigatou gozaimashita. Itsumo keigo da to tsukaremasen ka.* | ラカ、<ruby>今日<rt>きょう</rt></ruby>は<ruby>手伝<rt>てつだ</rt></ruby>ってくれてありがとう！ねえ、いつも<ruby>敬語<rt>けいご</rt></ruby>だと<ruby>疲<rt>つか</rt></ruby>れない？<br>*Raka, kyou wa tetsudatte kurete arigatou! Nee, itsumo keigo da to tsukarenai?* | **EN:** Thanks for helping today, Raka! Doesn't using polite speech all the time get tiring?<br>**ID:** Makasih ya Raka sudah bantu hari ini! Ngomong-ngomong, pakai *keigo* terus nggak capek? | `[safe-everywhere]` Senior sering berbicara kasual ke junior lebih dulu; itu tanda keakraban, bukan ketidaksopanan. |
| **2** | B | いいえ、<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>です！でも、<ruby>先輩<rt>せんぱい</rt></ruby>なので<ruby>敬語<rt>けいご</rt></ruby>を<ruby>使<rt>つか</rt></ruby>ったほうがいいかなと<ruby>思<rt>おも</rt></ruby>って。<br>*Iie, daijoubu desu! Demo, senpai na node keigo o tsukatta hou ga ii kana to omotte.* | ううん、<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だよ！でも、<ruby>先輩<rt>せんぱい</rt></ruby>だから<ruby>敬語<rt>けいご</rt></ruby>のほうがいいかなって<ruby>思<rt>おも</rt></ruby>って。<br>*Uun, daijoubu da yo! Demo, senpai dakara keigo no hou ga ii kana tte omotte.* | **EN:** No, I'm fine! I just figured I should use polite speech since you're my senior.<br>**ID:** Enggak kok, aman! Cuma kepikiran aja, karena kakak kan *senpai*, jadi mending pakai *keigo*. | `[friends-only]` Mengakhiri kalimat dengan `〜と思って` (menggantung halus) sangat alami dalam bahasa Jepang lisan dibanding menutup keras dengan `思いました`. |
| **3** | A | そんなことないですよ。カフェにいる<ruby>時<rt>とき</rt></ruby>くらいは、<ruby>遠慮<rt>えんりょ</rt></ruby>しないでタメ<ruby>口<rt>ぐち</rt></ruby>で<ruby>話<rt>はな</rt></ruby>してくださいね。<br>*Sonna koto nai desu yo. Kafe ni iru toki kurai wa, enryo shinai de tameguchi de hanashite kudasai ne.* | そんなことないよ！カフェにいる<ruby>時<rt>とき</rt></ruby>くらい、<ruby>遠慮<rt>えんりょ</rt></ruby>しないでタメ<ruby>口<rt>ぐち</rt></ruby>で<ruby>話<rt>はな</rt></ruby>そうよ。<br>*Sonna koto nai yo! Kafe ni iru toki kurai, enryo shinai de tameguchi de hanasou yo.* | **EN:** Not at all! At least when we're at a cafe, don't hold back—let's speak casually.<br>**ID:** Nggak usah gitu! Minimal pas lagi di kafe begini, nggak usah sungkan, ngobrol santai (*tameguchi*) aja yuk. | `[safe-everywhere]` Ini "lampu hijau" sosial di Jepang (`タメ口で話そう` / `敬語なしでいいよ`). Tunggu sinyal seperti ini sebelum melepas `desu/masu`. |
| **4** | B | <ruby>本当<rt>ほんとう</rt></ruby>ですか。じゃあ、<ruby>少<rt>すこ</rt></ruby>しずつタメ<ruby>口<rt>ぐち</rt></ruby>にしてみてもいいですか。<br>*Hontou desu ka. Jaa, sukoshi zutsu tameguchi ni shite mite mo ii desu ka.* | <ruby>本当<rt>ほんとう</rt></ruby>？じゃあ、<ruby>少<rt>すこ</rt></ruby>しずつタメ<ruby>口<rt>ぐち</rt></ruby>にしてみてもいい？まだちょっと<ruby>慣<rt>な</rt></ruby>れないけど。<br>*Hontou? Jaa, sukoshi zutsu tameguchi ni shite mite mo ii? Mada chotto narenai kedo.* | **EN:** Really? Then could I gradually switch to casual speech? I'm still not quite used to it though.<br>**ID:** Beneran? Kalau gitu aku coba pelan-pelan pakai gaya santai boleh ya? Walau masih agak kaku sih. | `[friends-only]` Tambahan `少しずつ` (pelan-pelan) dan `まだ慣れないけど` menjaga rasa hormat saat baru beralih dari *keigo*. |
| **5** | A | もちろんです！<ruby>最初<rt>さいしょ</rt></ruby>は<ruby>敬語<rt>けいご</rt></ruby>と<ruby>混<rt>ま</rt></ruby>ざっても<ruby>全然<rt>ぜんぜん</rt></ruby><ruby>気<rt>き</rt></ruby>にしないでくださいね。<br>*Mochiron desu! Saisho wa keigo to mazatte mo zenzen ki ni shinai de kudasai ne.* | もちろん！<ruby>最初<rt>さいしょ</rt></ruby>は<ruby>敬語<rt>けいご</rt></ruby>と<ruby>混<rt>ま</rt></ruby>ざっても<ruby>全然<rt>ぜんぜん</rt></ruby><ruby>気<rt>き</rt></ruby>にしないで。<br>*Mochiron! Saisho wa keigo to mazatte mo zenzen ki ni shinai de.* | **EN:** Of course! Don't worry at all if it mixes with polite speech at first.<br>**ID:** Tentu! Awalnya kecampur sama *keigo* pun nggak masalah sama sekali kok. | `[safe-everywhere]` Di Jepang nyata, *"敬語とタメ口が混ざる"* (*keigo* campur santai, sering disebut *keigo-kuzushi*) justru sangat wajar ke *senpai* yang akrab! |
| **6** | B | ありがとうございます、<ruby>美咲<rt>みさき</rt></ruby><ruby>先輩<rt>せんぱい</rt></ruby>！そう<ruby>言<rt>い</rt></ruby>ってもらえると<ruby>話<rt>はな</rt></ruby>しやすいです。<br>*Arigatou gozaimasu, Misaki-senpai! Sou itte moraeru to hanashiyasui desu.* | ありがとう、<ruby>美咲<rt>みさき</rt></ruby><ruby>先輩<rt>せんぱい</rt></ruby>！そう<ruby>言<rt>い</rt></ruby>ってもらえるとすごく<ruby>話<rt>はな</rt></ruby>しやすいよ。<br>*Arigatou, Misaki-senpai! Sou itte moraeru to sugoku hanashiyasui yo.* | **EN:** Thanks, Misaki-senpai! Hearing you say that makes it so much easier to talk.<br>**ID:** Makasih, Kak Misaki! Dibilang begitu jadi jauh lebih enak ngobrolnya. | `[anime-caution]` **Detail sosial penting:** Walau sudah pakai *tameguchi*, Raka tetap memanggil `美咲先輩` (bukan langsung memanggil nama polos `美咲` seperti di anime!). |

#### Pre-Segmented `TokenSegment[]` JSON Seed Sample (`n4-05`, Turn 3 & Turn 4 Futsuukei)

```json
{
  "turn3_futsuukei_tokens": [
    { "surface": "そんなことないよ", "reading": "そんなことないよ", "romaji": "sonna koto nai yo", "dictId": "w_sonna_koto_nai" },
    { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
    { "surface": "カフェ", "reading": "かふぇ", "romaji": "kafe", "dictId": "w_kafe" },
    { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
    { "surface": "いる", "reading": "いる", "romaji": "iru", "dictId": null },
    { "surface": "時", "reading": "とき", "romaji": "toki", "dictId": "w_toki", "ruby": [{ "base": "時", "rt": "とき" }] },
    { "surface": "くらい", "reading": "くらい", "romaji": "kurai", "dictId": null },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "遠慮", "reading": "えんりょ", "romaji": "enryo", "dictId": "w_enryo", "ruby": [{ "base": "遠慮", "rt": "えんりょ" }] },
    { "surface": "しないで", "reading": "しないで", "romaji": "shinai de", "dictId": null },
    { "surface": "タメ口", "reading": "ためぐち", "romaji": "tameguchi", "dictId": "w_tameguchi", "ruby": [{ "base": "タメ" }, { "base": "口", "rt": "ぐち" }] },
    { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
    { "surface": "話そう", "reading": "はなそう", "romaji": "hanasou", "dictId": "w_hanasu", "ruby": [{ "base": "話", "rt": "はな" }, { "base": "そう" }] },
    { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ],
  "turn4_futsuukei_tokens": [
    { "surface": "本当", "reading": "ほんとう", "romaji": "hontou", "dictId": "w_hontou", "ruby": [{ "base": "本当", "rt": "ほんとう" }] },
    { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true },
    { "surface": "じゃあ", "reading": "じゃあ", "romaji": "jaa", "dictId": null },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "少しずつ", "reading": "すこしずつ", "romaji": "sukoshi zutsu", "dictId": "w_sukoshi_zutsu", "ruby": [{ "base": "少", "rt": "すこ" }, { "base": "しずつ" }] },
    { "surface": "タメ口", "reading": "ためぐち", "romaji": "tameguchi", "dictId": "w_tameguchi", "ruby": [{ "base": "タメ" }, { "base": "口", "rt": "ぐち" }] },
    { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
    { "surface": "してみてもいい", "reading": "してみてもいい", "romaji": "shite mite mo ii", "dictId": null },
    { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true },
    { "surface": "まだ", "reading": "まだ", "romaji": "mada", "dictId": "w_mada" },
    { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
    { "surface": "慣れない", "reading": "なれない", "romaji": "narenai", "dictId": "w_nareru", "ruby": [{ "base": "慣", "rt": "な" }, { "base": "れない" }] },
    { "surface": "けど", "reading": "けど", "romaji": "kedo", "dictId": null },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ]
}
```

#### Roleplay Scenario & Tier-5 0-Token Guided Fallback Tree (`n4-05`)

```json
{
  "scenarioId": "rp-n4-05",
  "recommendedRegister": "futsuukei",
  "allowRegisterToggle": true,
  "maxTurns": 10,
  "mission_en": "Chat with Misaki-senpai at a cafe after a club event. Wait for her green light to drop keigo, transition gradually into respectful casual speech, and keep her title.",
  "mission_id": "Ngobrol dengan Kak Misaki di kafe setelah acara klub. Tunggu sinyal lampu hijau untuk lepas keigo, beralih pelan ke gaya santai, tapi tetap jaga panggilan hormat.",
  "checklist_en": ["Explain politely why you used keigo", "Accept tameguchi gently after invitation", "Practice 1 relaxed line while keeping Misaki-senpai"],
  "checklist_id": ["Jelaskan alasan pakai keigo dengan sopan", "Terima ajakan tameguchi setelah dipersilakan", "Coba 1 kalimat santai sambil tetap memanggil Misaki-senpai"],
  "compressedSystemPrompt_en": "Role: Misaki-senpai (warm Japanese university club senior at cafe). Level: JLPT N4. Start casual & invite learner to drop stiff keigo (tameguchi). Reward gradual respectful casual speech; gently flag if learner drops 'senpai' too abruptly or stays stiffly formal after invitation. Keep JA <= 2 sentences. Strict pipe format.",
  "openingTurn": {
    "teineigo": {
      "ja": "今日は手伝ってくれてありがとう！いつも敬語だと疲れませんか？",
      "reading_kana": "きょうはてつだってくれてありがとう！いつもけいごだとつかれませんか？",
      "romaji": "Kyou wa tetsudatte kurete arigatou! Itsumo keigo da to tsukaremasen ka?",
      "en": "Thanks for helping today! Doesn't using keigo all the time get tiring?",
      "id": "Makasih sudah bantu hari ini! Pakai keigo terus nggak capek?",
      "fix": "ok",
      "tip": "Explain politely why you kept keigo first.",
      "next": "Tell Misaki-senpai you used keigo out of respect."
    },
    "futsuukei": {
      "ja": "今日は手伝ってくれてありがとう！ねえ、いつも敬語だと疲れない？",
      "reading_kana": "きょうはてつだってくれてありがとう！ねえ、いつもけいごだとつかれない？",
      "romaji": "Kyou wa tetsudatte kurete arigatou! Nee, itsumo keigo da to tsukarenai?",
      "en": "Thanks for helping today! Hey, doesn't speaking keigo all the time get tiring?",
      "id": "Makasih ya sudah bantu hari ini! Eh, pakai keigo terus nggak capek?",
      "fix": "ok",
      "tip": "Start politely before she explicitly invites tameguchi!",
      "next": "Answer politely why you used keigo."
    }
  },
  "fallbackTree": {
    "startNodeId": "n4_05_t1",
    "completionMessage_en": "Smooth register shift! You waited for the senpai's invitation and transitioned into warm, respectful casual Japanese.",
    "completionMessage_id": "Transisi ragam bahasa yang mulus! Kamu menunggu lampu hijau dari senpai lalu beralih ke gaya santai yang tetap sopan.",
    "nodes": {
      "n4_05_t1": {
        "nodeId": "n4_05_t1",
        "turnIndex": 1,
        "promptCue_en": "Respond to Misaki-senpai asking if keigo is tiring:",
        "promptCue_id": "Jawab pertanyaan Kak Misaki soal pakai keigo terus:",
        "options": [
          {
            "id": "t1_polite_explain",
            "userPrompt_ja": "いいえ、大丈夫です！先輩なので敬語のほうがいいかなと思って。",
            "userPrompt_romaji": "Iie, daijoubu desu! Senpai na node keigo no hou ga ii kana to omotte.",
            "userPrompt_en": "No, I'm fine! I thought polite speech was better since you're my senpai.",
            "userPrompt_id": "Enggak kok, aman! Soalnya kakak kan senpai, jadi kupikir lebih baik pakai keigo.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "そんなことないよ！カフェにいる時くらい、遠慮しないでタメ口で話そうよ。",
              "reading_kana": "そんなことないよ！かふぇにいるときくらい、えんりょしないでためぐちではなそうよ。",
              "romaji": "Sonna koto nai yo! Kafe ni iru toki kurai, enryo shinai de tameguchi de hanasou yo.",
              "en": "Not at all! At least at a cafe, don't hold back—let's talk casually.",
              "id": "Nggak gitu kok! Minimal pas di kafe gini, nggak usah sungkan, pakai tameguchi aja yuk.",
              "fix": "ok",
              "tip": "Green light received! 'Tameguchi de hanasou' invites casual speech.",
              "next": "Accept gently and ask to transition gradually."
            },
            "nextNodeId": "n4_05_t2"
          },
          {
            "id": "t1_abrupt_casual",
            "userPrompt_ja": "うん、正直ちょっと疲れる！じゃあタメ口にするわ。",
            "userPrompt_romaji": "Un, shoujiki chotto tsukareru! Jaa tameguchi ni suru wa.",
            "userPrompt_en": "Yeah honestly it's tiring! I'll switch to casual then.",
            "userPrompt_id": "Iya jujur agak capek! Yaudah aku pakai santai ya.",
            "styleTag": "casual",
            "assistantReply": {
              "ja": "あはは、正直だね！まあ、カフェにいる時はタメ口でいいよ。",
              "reading_kana": "あはは、しょうじきだね！まあ、かふぇにいるときはためぐちでいいよ。",
              "romaji": "Ahaha, shoujiki da ne! Maa, kafe ni iru toki wa tameguchi de ii yo.",
              "en": "Haha, honest! Well, casual is totally fine at the cafe.",
              "id": "Haha, jujur banget! Yaudah kalau di kafe santai aja gapapa.",
              "fix": "Wait for the senior's explicit OK before switching to '〜するわ'.",
              "tip": "Soften the transition with '少しずつ〜してもいい？'.",
              "next": "Thank Misaki-senpai softly and practice respectful casualness."
            },
            "nextNodeId": "n4_05_t3"
          }
        ]
      },
      "n4_05_t2": {
        "nodeId": "n4_05_t2",
        "turnIndex": 2,
        "promptCue_en": "Accept her invitation gently without suddenly becoming overly blunt:",
        "promptCue_id": "Terima tawaran tameguchi secara halus tanpa terkesan mendadak lancang:",
        "options": [
          {
            "id": "t2_gradual",
            "userPrompt_ja": "本当？じゃあ少しずつタメ口にしてみてもいい？まだ慣れないけど。",
            "userPrompt_romaji": "Hontou? Jaa sukoshi zutsu tameguchi ni shite mite mo ii? Mada narenai kedo.",
            "userPrompt_en": "Really? Then can I try casual little by little? Still getting used to it.",
            "userPrompt_id": "Beneran? Kalau gitu aku coba santai pelan-pelan ya? Masih belum terbiasa sih.",
            "styleTag": "casual",
            "assistantReply": {
              "ja": "もちろん！最初は敬語と混ざっても全然気にしないで。",
              "reading_kana": "もちろん！さいしょはけいごとまざってもぜんぜんきにしないで。",
              "romaji": "Mochiron! Saisho wa keigo to mazatte mo zenzen ki ni shinai de.",
              "en": "Of course! Don't mind at all if keigo mixes in at first.",
              "id": "Pasti! Awalnya kecampur keigo juga santai aja, nggak usah dipikirin.",
              "fix": "ok",
              "tip": "Spot-on social balance! 'Mada narenai kedo' shows thoughtful humility.",
              "next": "Thank Misaki-senpai warmly using natural casual Japanese."
            },
            "nextNodeId": "n4_05_t3"
          }
        ]
      },
      "n4_05_t3": {
        "nodeId": "n4_05_t3",
        "turnIndex": 3,
        "promptCue_en": "Close warmly while keeping respectful address (Misaki-senpai):",
        "promptCue_id": "Tutup obrolan dengan hangat sambil tetap menjaga panggilan Misaki-senpai:",
        "options": [
          {
            "id": "t3_respectful_casual",
            "userPrompt_ja": "ありがとう、美咲先輩！そう言ってもらえるとすごく話しやすいよ。",
            "userPrompt_romaji": "Arigatou, Misaki-senpai! Sou itte moraeru to sugoku hanashiyasui yo.",
            "userPrompt_en": "Thanks, Misaki-senpai! Hearing that makes it super easy to talk.",
            "userPrompt_id": "Makasih, Kak Misaki! Dibilang begitu jadi enak banget ngobrolnya.",
            "styleTag": "casual",
            "assistantReply": {
              "ja": "よかった！じゃあ好きなドリンク頼もう、今日はおごるよ！",
              "reading_kana": "よかった！じゃあすきなどりんくたのもう、きょうはおごるよ！",
              "romaji": "Yokatta! Jaa suki na dorinku tanomou, kyou wa ogoru yo!",
              "en": "Glad to hear it! Let's order whatever drink you like—my treat today!",
              "id": "Syukurlah! Yuk pesan minuman yang kamu suka, hari ini aku traktir!",
              "fix": "ok",
              "tip": "Mission complete! Keeping 'Misaki-senpai' with casual grammar is authentic Japan.",
              "next": "COMPLETE"
            },
            "nextNodeId": null
          }
        ]
      }
    }
  }
}
```

#### Starter SRS Phrases (`n4-05`)

```json
[
  {
    "id": "srs-n4-05-01",
    "lesson_id": "n4-05",
    "jlpt_level": "N4",
    "surface_ja": "タメ口",
    "reading": "ためぐち",
    "romaji": "tameguchi",
    "gloss_en": "Casual peer-level speech (dropping keigo)",
    "gloss_id": "Bahasa santai sebaya (tanpa keigo)",
    "register_note": "Wait for a senior's invitation before switching to tameguchi.",
    "example_ja": "遠慮しないでタメ口で話そうよ。",
    "example_id": "Nggak usah sungkan, pakai bahasa santai aja yuk."
  },
  {
    "id": "srs-n4-05-02",
    "lesson_id": "n4-05",
    "jlpt_level": "N4",
    "surface_ja": "遠慮しないで",
    "reading": "えんりょしないで",
    "romaji": "enryo shinai de",
    "gloss_en": "Don't hold back / feel free",
    "gloss_id": "Jangan sungkan / santai saja",
    "register_note": "Polite form: 遠慮しないでください. Very common in Japanese hospitality.",
    "example_ja": "遠慮しないでたくさん食べてね。",
    "example_id": "Jangan sungkan, makan yang banyak ya."
  },
  {
    "id": "srs-n4-05-03",
    "lesson_id": "n4-05",
    "jlpt_level": "N4",
    "surface_ja": "〜しやすい",
    "reading": "〜しやすい",
    "romaji": "~shiyasui",
    "gloss_en": "Easy to do ~",
    "gloss_id": "Mudah / enak untuk ~",
    "register_note": "Attach to masu-stem (hanashi-yasui = easy to talk to). Neutral register.",
    "example_ja": "そう言ってもらえるとすごく話しやすいよ。",
    "example_id": "Dibilang begitu jadi enak banget diajak ngobrol."
  }
]
```

---

### 3.5 N3 Full Module A — `n3-01`: Workplace Keigo vs Izakaya Casual (*Keigo Kantor vs Santai di Izakaya*)

- **Lesson ID:** `n3-01` | **JLPT:** `N3` (`B1`) | **Est. Time:** 12 min
- **Speakers:** `A`: **ディマス (Dimas)** — Indonesian software engineer in Tokyo | `B`: **鈴木さん (Suzuki-san)** — Japanese team lead
- **Can-Do (EN):** Deliver crisp workplace *keigo* (`gokakunin itadakemasu deshou ka`, `shouchi itashimashita`, `~te orimasu`) during office wrap-up, then pivot smoothly to relaxed *izakaya* (*nomikai*) conversation without sounding stiff or crossing social boundaries.
- **Can-Do (ID):** Memakai *keigo* kantor yang rapi saat merampungkan pekerjaan, lalu beralih mulus ke obrolan santai di *izakaya* sepulang kerja tanpa terdengar kaku maupun kelewat batas.
- **Anime-Bridge Highlight:** Anime exaggerates office speech into stiff caricatures or instant buddy-talk. Real Japanese workplaces run on **"Bureikou with boundaries"**: formal *kenjougo/sonkeigo* at the desk (Turns 1–3), followed by warm relaxed polite or casual speech over drinks (Turns 4–6).

#### Annotated 6-Turn Dual-Register Dialog (`n3-01`)

| Turn | Spk | Teineigo / Real Office Keigo → Relaxed Polite | Futsuukei / Izakaya Casual Equivalent | EN Pivot & Natural ID | Anime-Bridge & Register Note |
| :-- | :-- | :-- | :-- | :-- | :-- |
| **1** | A | お<ruby>疲<rt>つか</rt></ruby>れ<ruby>様<rt>さま</rt></ruby>です。<ruby>先<rt>さき</rt></ruby>ほどの<ruby>仕様書<rt>しようしょ</rt></ruby>、ご<ruby>確認<rt>かくにん</rt></ruby>いただけますでしょうか。<br>*Otsukaresama desu. Sakihodo no shiyousho, gokakunin itadakemasu deshou ka.* | おつかれ！さっきの<ruby>仕様書<rt>しようしょ</rt></ruby>、もう<ruby>見<rt>み</rt></ruby>てくれた？<br>*Otsukare! Sakki no shiyousho, mou mite kureta?* | **EN:** Good work today. Could you kindly check the spec sheet from earlier?<br>**ID:** Permisi, boleh tolong cek dokumen spesifikasi yang tadi? | `[rude-to-strangers]` Di kantor, `先ほど` + `ご確認いただけますでしょうか` jauh lebih profesional daripada `さっき` + `見てくれた？`. |
| **2** | B | はい、ただいま<ruby>確認<rt>かくにん</rt></ruby>しております。<ruby>大<rt>おお</rt></ruby>きな<ruby>問題<rt>もんだい</rt></ruby>はなさそうですね。<br>*Hai, tadaima kakunin shite orimasu. Ooki na mondai wa nasasou desu ne.* | うん、<ruby>今<rt>いま</rt></ruby>ちょうど<ruby>見<rt>み</rt></ruby>てるところ。でかい<ruby>問題<rt>もんだい</rt></ruby>はなさそうだよ。<br>*Un, ima choudo miteru tokoro. Dekai mondai wa nasasou da yo.* | **EN:** Yes, I'm reviewing it right now. Looks like there aren't any major issues.<br>**ID:** Ya, sedang saya cek sekarang. Sepertinya tidak ada masalah besar. | `[safe-everywhere]` Perhatikan bentuk *kenjougo* `〜ております` (padanan formal dari `〜ています`). Hindari kata slang `でかい` di laporan kantor. |
| **3** | A | <ruby>承知<rt>しょうち</rt></ruby>いたしました。<ruby>修正点<rt>しゅうせいてん</rt></ruby>がございましたら、いつでもお<ruby>知<rt>し</rt></ruby>らせください。<br>*Shouchi itashimashita. Shuuseiten ga gozaimashitara, itsu demo oshirase kudasai.* | わかった！<ruby>直<rt>なお</rt></ruby>すところがあったら、いつでも<ruby>言<rt>い</rt></ruby>ってね。<br>*Wakatta! Naosu tokoro ga attara, itsu demo itte ne.* | **EN:** Understood. If there are any revisions needed, please let me know anytime.<br>**ID:** Baik, dimengerti. Kalau ada bagian yang perlu direvisi, kabari saya kapan saja ya. | `[safe-everywhere]` Di kantor Jepang, pakai `承知いたしました` atau `かしこまりました` ke atasan/klien—hindari `了解しました` (terlalu setara/kasual) ke pimpinan tinggi. |
| **4** | B | いやあ、<ruby>今週<rt>こんしゅう</rt></ruby>も<ruby>本当<rt>ほんとう</rt></ruby>にお<ruby>疲<rt>つか</rt></ruby>れ<ruby>様<rt>さま</rt></ruby>でした！では、<ruby>乾杯<rt>かんぱい</rt></ruby>しましょう。<br>*Iyaa, konshuu mo hontou ni otsukaresama deshita! Dewa, kanpai shimashou.* | *(Di Izakaya)* いやあ、<ruby>今週<rt>こんしゅう</rt></ruby>も<ruby>本当<rt>ほんとう</rt></ruby>におつかれ！よし、<ruby>乾杯<rt>かんぱい</rt></ruby>しようぜ！<br>*Iyaa, konshuu mo hontou ni otsukare! Yoshi, kanpai shiyou ze!* | **EN:** Whew, great work this week too! Alright, let's toast!<br>**ID:** Wah, kerja keras banget minggu ini! Ayo, bersulang! | `[anime-caution]` Di *izakaya*, atasan sering melepas *keigo* (`乾杯しようぜ！`), tapi bawahan tetap aman memakai *teineigo* santai (`乾杯！〜んです`). |
| **5** | A | <ruby>乾杯<rt>かんぱい</rt></ruby>！<ruby>実<rt>じつ</rt></ruby>は<ruby>今日<rt>きょう</rt></ruby>の<ruby>発表<rt>はっぴょう</rt></ruby>、かなり<ruby>緊張<rt>きんちょう</rt></ruby>していたんです。<br>*Kanpai! Jitsu wa kyou no happyou, kanari kinchou shite ita ndesu.* | <ruby>乾杯<rt>かんぱい</rt></ruby>！<ruby>実<rt>じつ</rt></ruby>は<ruby>今日<rt>きょう</rt></ruby>の<ruby>発表<rt>はっぴょう</rt></ruby>、めちゃくちゃ<ruby>緊張<rt>きんちょう</rt></ruby>してたんだよね。<br>*Kanpai! Jitsu wa kyou no happyou, mechakucha kinchou shiteta nda yo ne.* | **EN:** Cheers! Honestly, I was really nervous about today's presentation.<br>**ID:** *Kanpai*! Jujur, presentasi hari ini bikin saya tegang banget tadi. | `[friends-only]` `実は〜んです` (teineigo santai) adalah jembatan emas di *izakaya* untuk berbagi *honne* (perasaan asli) secara sopan tapi hangat. |
| **6** | B | そうだったんですか。<ruby>全<rt>まった</rt></ruby>くそうは<ruby>見<rt>み</rt></ruby>えませんでしたよ。すごく<ruby>分<rt>わ</rt></ruby>かりやすかったです。<br>*Sou datta ndesu ka. Mattaku sou wa miemasen deshita yo. Sugoku wakariyasukatta desu.* | うそ、マジで？<ruby>全然<rt>ぜんぜん</rt></ruby>そう<ruby>見<rt>み</rt></ruby>えなかったじゃん！めっちゃ<ruby>分<rt>わ</rt></ruby>かりやすかったよ。<br>*Uso, maji de? Zenzen sou mienakatta jan! Meccha wakariyasukatta yo.* | **EN:** Really? You didn't look nervous at all! It was super clear.<br>**ID:** Serius? Nggak kelihatan tegang sama sekali lho! Penjelasannya jelas banget. | `[friends-only]` Bandingkan `全く〜ませんでした` (rapi) vs `全然〜なかったじゃん！` + `めっちゃ` (sangat kasual khas percakapan santai). |

#### Pre-Segmented `TokenSegment[]` JSON Seed Sample (`n3-01`, Turn 1 Office & Turn 5 Izakaya)

```json
{
  "turn1_teineigo_tokens": [
    { "surface": "お疲れ様です", "reading": "おつかれさまです", "romaji": "otsukaresama desu", "dictId": "w_otsukaresama", "ruby": [{ "base": "お" }, { "base": "疲", "rt": "つか" }, { "base": "れ" }, { "base": "様", "rt": "さま" }, { "base": "です" }] },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
    { "surface": "先ほど", "reading": "さきほど", "romaji": "sakihodo", "dictId": "w_sakihodo", "ruby": [{ "base": "先", "rt": "さき" }, { "base": "ほど" }] },
    { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
    { "surface": "仕様書", "reading": "しようしょ", "romaji": "shiyousho", "dictId": "w_shiyousho", "ruby": [{ "base": "仕様書", "rt": "しようしょ" }] },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "ご確認", "reading": "ごかくにん", "romaji": "gokakunin", "dictId": "w_kakunin", "ruby": [{ "base": "ご" }, { "base": "確認", "rt": "かくにん" }] },
    { "surface": "いただけますでしょうか", "reading": "いただけますでしょうか", "romaji": "itadakemasu deshou ka", "dictId": "w_te_itadakemasu_ka" },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ],
  "turn5_futsuukei_tokens": [
    { "surface": "乾杯", "reading": "かんぱい", "romaji": "kanpai", "dictId": "w_kanpai", "ruby": [{ "base": "乾杯", "rt": "かんぱい" }] },
    { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
    { "surface": "実は", "reading": "じつは", "romaji": "jitsu wa", "dictId": "w_jitsu_wa", "ruby": [{ "base": "実", "rt": "じつ" }, { "base": "は" }] },
    { "surface": "今日", "reading": "きょう", "romaji": "kyou", "dictId": "w_kyou", "ruby": [{ "base": "今日", "rt": "きょう" }] },
    { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
    { "surface": "発表", "reading": "はっぴょう", "romaji": "happyou", "dictId": "w_happyou", "ruby": [{ "base": "発表", "rt": "はっぴょう" }] },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "めちゃくちゃ", "reading": "めちゃくちゃ", "romaji": "mechakucha", "dictId": "w_mechakucha" },
    { "surface": "緊張", "reading": "きんちょう", "romaji": "kinchou", "dictId": "w_kinchou", "ruby": [{ "base": "緊張", "rt": "きんちょう" }] },
    { "surface": "してた", "reading": "してた", "romaji": "shiteta", "dictId": null },
    { "surface": "んだよね", "reading": "んだよね", "romaji": "nda yo ne", "dictId": null },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ]
}
```

#### Roleplay Scenario & Tier-5 0-Token Guided Fallback Tree (`n3-01`)

```json
{
  "scenarioId": "rp-n3-01",
  "recommendedRegister": "teineigo",
  "allowRegisterToggle": true,
  "maxTurns": 10,
  "mission_en": "Act 1 (Office): Ask team lead Suzuki-san to confirm your spec document in clean keigo. Act 2 (Izakaya): Shift smoothly to relaxed conversation over kanpai and share how nervous you felt.",
  "mission_id": "Babak 1 (Kantor): Minta team lead Suzuki-san mengecek dokumen spesifikasi dengan keigo rapi. Babak 2 (Izakaya): Beralih santai saat kanpai dan ceritakan perasaanmu.",
  "checklist_en": ["Use office keigo to ask for document check", "Acknowledge feedback with shouchi itashimashita", "Relax tone smoothly at the izakaya"],
  "checklist_id": ["Gunakan keigo kantor untuk minta cek dokumen", "Tanggapi dengan shouchi itashimashita", "Beralih ke gaya santai-sopan saat di izakaya"],
  "compressedSystemPrompt_en": "Role: Suzuki-san (Japanese engineering team lead). Level: JLPT N3. Two-act scene: Turns 1-2 in office (expect business keigo for spec review), then transition to izakaya nomikai for Turns 3-6 (relax tone, invite kanpai, chat warmly). Flag keigo errors in office and over-stiff keigo at izakaya in FIX/TIP. Keep JA <= 2 sentences. Strict pipe format.",
  "openingTurn": {
    "teineigo": {
      "ja": "お疲れ様です。例の仕様書、送ってくれましたか。",
      "reading_kana": "おつかれさまです。れいのしようしょ、おくってくれましたか。",
      "romaji": "Otsukaresama desu. Rei no shiyousho, okutte kuremashita ka.",
      "en": "Good work today. Did you send over that spec sheet?",
      "id": "Semangat kerjanya. Dokumen spesifikasi yang kemarin sudah dikirim?",
      "fix": "ok",
      "tip": "Office scene: use ご確認いただけますでしょうか / 承知いたしました.",
      "next": "Confirm you sent it and politely ask Suzuki-san to review it."
    },
    "futsuukei": {
      "ja": "おつかれ！仕様書もう上がってる？",
      "reading_kana": "おつかれ！しようしょもうあがってる？",
      "romaji": "Otsukare! Shiyousho mou agatteru?",
      "en": "Hey! Is the spec sheet up yet?",
      "id": "Halo! Dokumen spesifikasinya sudah diunggah?",
      "fix": "ok",
      "tip": "Even if your lead sounds casual, reply with crisp office teineigo/keigo first.",
      "next": "Politely ask Suzuki-san to check the spec sheet."
    }
  },
  "fallbackTree": {
    "startNodeId": "n3_01_t1",
    "completionMessage_en": "Excellent code-switching! You nailed crisp office keigo and relaxed authentically at the izakaya.",
    "completionMessage_id": "Alih ragam yang mantap! Kamu rapi memakai keigo di kantor lalu mencair dengan natural saat di izakaya.",
    "nodes": {
      "n3_01_t1": {
        "nodeId": "n3_01_t1",
        "turnIndex": 1,
        "promptCue_en": "[Act 1: Office] Ask Suzuki-san to confirm your spec document:",
        "promptCue_id": "[Babak 1: Kantor] Minta Suzuki-san mengecek dokumen spesifikasi:",
        "options": [
          {
            "id": "t1_keigo",
            "userPrompt_ja": "お疲れ様です。先ほどお送りした仕様書、ご確認いただけますでしょうか。",
            "userPrompt_romaji": "Otsukaresama desu. Sakihodo ookuri shita shiyousho, gokakunin itadakemasu deshou ka.",
            "userPrompt_en": "Good work today. Could you kindly check the spec sheet I sent earlier?",
            "userPrompt_id": "Permisi. Boleh tolong cek dokumen spesifikasi yang baru saja saya kirim?",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "はい、ただいま確認しております。大きな問題はなさそうですね。",
              "reading_kana": "はい、ただいまかくにんしております。おおきなもんだいはなさそうですね。",
              "romaji": "Hai, tadaima kakunin shite orimasu. Ooki na mondai wa nasasou desu ne.",
              "en": "Yes, I'm checking it right now. Looks free of major issues.",
              "id": "Ya, sedang saya cek sekarang. Sepertinya tidak ada masalah besar.",
              "fix": "ok",
              "tip": "Impressive office keigo: 'ookuri shita' + 'gokakunin itadakemasu deshou ka'!",
              "next": "Acknowledge with shouchi itashimashita before heading out."
            },
            "nextNodeId": "n3_01_t2"
          },
          {
            "id": "t1_casual_slip",
            "userPrompt_ja": "おつかれ！さっき送った仕様書、見てくれた？",
            "userPrompt_romaji": "Otsukare! Sakki okutta shiyousho, mite kureta?",
            "userPrompt_en": "Hey! Did you look at the spec I sent earlier?",
            "userPrompt_id": "Halo! Dokumen yang tadi udah dilihat belum?",
            "styleTag": "casual",
            "assistantReply": {
              "ja": "はい、今確認しております。大きな問題はなさそうですよ。",
              "reading_kana": "はい、いまかくにんしております。おおきなもんだいはなさそうですよ。",
              "romaji": "Hai, ima kakunin shite orimasu. Ooki na mondai wa nasasou desu yo.",
              "en": "Yes, I'm checking it now. No major issues.",
              "id": "Ya, sedang saya cek. Sepertinya tidak ada masalah besar.",
              "fix": "In office hours, use '先ほど' + 'ご確認いただけますでしょうか' to your lead.",
              "tip": "Save casual 'sakki / mite kureta?' for close same-level peers or after-hours.",
              "next": "Recover with proper office acknowledgment (承知いたしました)."
            },
            "nextNodeId": "n3_01_t2"
          }
        ]
      },
      "n3_01_t2": {
        "nodeId": "n3_01_t2",
        "turnIndex": 2,
        "promptCue_en": "[Act 1: Office] Acknowledge cleanly so you can wrap up work:",
        "promptCue_id": "[Babak 1: Kantor] Tutup konfirmasi pekerjaan dengan sopan:",
        "options": [
          {
            "id": "t2_shouchi",
            "userPrompt_ja": "承知いたしました。修正点がございましたら、いつでもお知らせください。",
            "userPrompt_romaji": "Shouchi itashimashita. Shuuseiten ga gozaimashitara, itsu demo oshirase kudasai.",
            "userPrompt_en": "Understood. Please let me know anytime if revisions are needed.",
            "userPrompt_id": "Baik, dimengerti. Jika ada revisi, silakan kabari saya kapan saja.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "ありがとう！さて、仕事はここまで。居酒屋で乾杯しようか！",
              "reading_kana": "ありがとう！さて、しごとはここまで。いざかやでかんぱいしようか！",
              "romaji": "Arigatou! Sate, shigoto wa koko made. Izakaya de kanpai shiyou ka!",
              "en": "Thanks! Alright, work's done for today. Let's grab drinks at the izakaya!",
              "id": "Makasih! Nah, kerjaan beres sampai sini. Ayo bersulang di izakaya!",
              "fix": "ok",
              "tip": "Scene shift -> Izakaya! You can soften from stiff keigo to warm polite/casual.",
              "next": "Toast kanpai and share how nervous you felt about today's presentation."
            },
            "nextNodeId": "n3_01_t3"
          }
        ]
      },
      "n3_01_t3": {
        "nodeId": "n3_01_t3",
        "turnIndex": 3,
        "promptCue_en": "[Act 2: Izakaya] Relax your tone over drinks and share your honest feeling:",
        "promptCue_id": "[Babak 2: Izakaya] Cairkan suasana saat kanpai dan ceritakan perasaan aslimu:",
        "options": [
          {
            "id": "t3_relaxed_polite",
            "userPrompt_ja": "乾杯！実は今日の発表、かなり緊張していたんです。",
            "userPrompt_romaji": "Kanpai! Jitsu wa kyou no happyou, kanari kinchou shite ita ndesu.",
            "userPrompt_en": "Cheers! Honestly, I was really nervous about today's presentation.",
            "userPrompt_id": "Kanpai! Jujur, presentasi hari ini bikin saya tegang banget.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "うそ、マジで？全然そう見えなかったよ！めっちゃ分かりやすかったじゃん。",
              "reading_kana": "うそ、まじで？ぜんぜんそうみえなかったよ！めっちゃわかりやすかったじゃん。",
              "romaji": "Uso, maji de? Zenzen sou mienakatta yo! Meccha wakariyasukatta jan.",
              "en": "No way, really? You didn't look it at all! It was super clear.",
              "id": "Serius? Nggak kelihatan tegang sama sekali! Jelas banget kok tadi.",
              "fix": "ok",
              "tip": "Warm 'desu/masu + ndesu' is the sweet spot with bosses at an izakaya.",
              "next": "React warmly to Suzuki-san's compliment to finish."
            },
            "nextNodeId": "n3_01_t4"
          },
          {
            "id": "t3_stiff_keigo",
            "userPrompt_ja": "乾杯いたします。本日の発表につきましては大変緊張しておりました。",
            "userPrompt_romaji": "Kanpai itashimasu. Honjitsu no happyou ni tsukimashite wa taihen kinchou shite orimashita.",
            "userPrompt_en": "I humbly toast. Regarding today's presentation I was greatly nervous.",
            "userPrompt_id": "Dengan hormat saya bersulang. Mengenai presentasi hari ini saya sangat gugup.",
            "styleTag": "recovery",
            "assistantReply": {
              "ja": "あはは、硬いって！ここは居酒屋だから肩の力抜いていいよ！",
              "reading_kana": "あはは、かたいって！ここはいざかやだからかたのちからぬいていいよ！",
              "romaji": "Ahaha, katai tte! Koko wa izakaya dakara kata no chikara nuite ii yo!",
              "en": "Haha, way too stiff! We're at an izakaya—relax your shoulders!",
              "id": "Haha, kaku amat! Ini di izakaya, santai aja kali!",
              "fix": "Drop '〜につきましては / おりました' at an izakaya; use '実は〜緊張してたんです'.",
              "tip": "Over-formal keigo at nomikai creates distance; soften to friendly teineigo.",
              "next": "Laugh it off and respond warmly."
            },
            "nextNodeId": "n3_01_t4"
          }
        ]
      },
      "n3_01_t4": {
        "nodeId": "n3_01_t4",
        "turnIndex": 4,
        "promptCue_en": "Wrap up the izakaya chat warmly:",
        "promptCue_id": "Tutup obrolan izakaya dengan hangat:",
        "options": [
          {
            "id": "t4_close",
            "userPrompt_ja": "そう言ってもらえてホッとしました！来週も頑張りますね。",
            "userPrompt_romaji": "Sou itte moraete hotto shimashita! Raishuu mo ganbarimasu ne.",
            "userPrompt_en": "Hearing you say that is a huge relief! I'll give it my best next week too.",
            "userPrompt_id": "Dengar itu jadi lega banget! Minggu depan saya semangat lagi ya.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "よし、来週も頼りにしてるよ！まずは焼き鳥食べよう！",
              "reading_kana": "よし、らいしゅうもたよりにしてるよ！まずはやきとりたべよう！",
              "romaji": "Yoshi, raishuu mo tayori ni shiteru yo! Mazu wa yakitori tabeyou!",
              "en": "Awesome, counting on you next week too! First, let's eat yakitori!",
              "id": "Sip, minggu depan kuandalkan lagi ya! Sekarang makan yakitori dulu!",
              "fix": "ok",
              "tip": "Mission complete! 'Hotto shimashita' = felt relieved (very natural N3!).",
              "next": "COMPLETE"
            },
            "nextNodeId": null
          }
        ]
      }
    }
  }
}
```

#### Starter SRS Phrases (`n3-01`)

```json
[
  {
    "id": "srs-n3-01-01",
    "lesson_id": "n3-01",
    "jlpt_level": "N3",
    "surface_ja": "ご確認いただけますでしょうか",
    "reading": "ごかくにんいただけますでしょうか",
    "romaji": "gokakunin itadakemasu deshou ka",
    "gloss_en": "Could you kindly check/confirm ~?",
    "gloss_id": "Apakah Bapak/Ibu berkenan mengecek ~?",
    "register_note": "High-politeness workplace keigo; casual peer equivalent is 'kakunin shite kureru?'.",
    "example_ja": "先ほどの仕様書、ご確認いただけますでしょうか。",
    "example_id": "Bolehkah tolong cek dokumen spesifikasi yang tadi?"
  },
  {
    "id": "srs-n3-01-02",
    "lesson_id": "n3-01",
    "jlpt_level": "N3",
    "surface_ja": "承知いたしました",
    "reading": "しょうちいたしました",
    "romaji": "shouchi itashimashita",
    "gloss_en": "Understood / certainly (humble business keigo)",
    "gloss_id": "Baik, dimengerti (keigo kantor sopan)",
    "register_note": "Preferred over 'ryoukai shimashita' when replying to superiors or clients.",
    "example_ja": "承知いたしました。すぐに対応いたします。",
    "example_id": "Baik, dimengerti. Akan segera saya tangani."
  },
  {
    "id": "srs-n3-01-03",
    "lesson_id": "n3-01",
    "jlpt_level": "N3",
    "surface_ja": "〜ております",
    "reading": "〜ております",
    "romaji": "~te orimasu",
    "gloss_en": "Currently doing ~ (humble form of 〜ています)",
    "gloss_id": "Sedang melakukan ~ (ragam merendah dari 〜ています)",
    "register_note": "Use for your own or your team's ongoing actions in formal/work settings.",
    "example_ja": "ただいま確認しております。",
    "example_id": "Saat ini sedang kami periksa."
  },
  {
    "id": "srs-n3-01-04",
    "lesson_id": "n3-01",
    "jlpt_level": "N3",
    "surface_ja": "ホッとする",
    "reading": "ほっとする",
    "romaji": "hotto suru",
    "gloss_en": "To feel relieved / breathe a sigh of relief",
    "gloss_id": "Merasa lega",
    "register_note": "Natural in both relaxed polite (ホッとしました) and casual (ホッとした).",
    "example_ja": "そう言ってもらえてホッとしました。",
    "example_id": "Dengar itu saya jadi lega banget."
  }
]
```

---

### 3.6 N3 Full Module B — `n3-03`: Resolving Misunderstandings & Negotiating Politely (*Meluruskan Salah Paham & Negosiasi Sopan*)

- **Lesson ID:** `n3-03` | **JLPT:** `N3` (`B1`) | **Est. Time:** 12 min
- **Speakers:** `A`: **ナディア (Nadia)** — Project coordinator | `B`: **佐藤さん (Satou-san)** — Partner from another team
- **Can-Do (EN):** Take partial ownership smoothly to de-escalate a schedule mix-up (`~sei de gokai sasete shimatta`); clarify intent without sounding defensive (`~to iu wake de wa nai`); express mild regret (`~ba yokatta`); negotiate a practical compromise with cushion phrases (`osoreirimasu ga`, `~te itadakeru to tasukarimasu`).
- **Can-Do (ID):** Meredakan salah paham jadwal tanpa saling menyalahkan; meluruskan maksud dengan `~to iu wake de wa nai`; menyatakan penyesalan ringan (`~ba yokatta`); menegosiasikan kompromi secara sopan dengan kalimat bantalan (*kushon kotoba*).
- **Anime-Bridge Highlight:** Anime arguments resolve through blunt shouting (`違うってば！` / `お前の勘違いだろ！`). In real Japanese collaboration, both sides cushion friction (`私の伝え方が悪かったせいで…`, `こちらも早めに確認すればよかったです`) so nobody loses face and work moves forward fast.

#### Annotated 6-Turn Dual-Register Dialog (`n3-03`)

| Turn | Spk | Teineigo / Polite Negotiation | Futsuukei / Close Team-Peer Casual | EN Pivot & Natural ID | Anime-Bridge & Register Note |
| :-- | :-- | :-- | :-- | :-- | :-- |
| **1** | B | ナディアさん、<ruby>来週<rt>らいしゅう</rt></ruby>の<ruby>月曜日<rt>げつようび</rt></ruby>が<ruby>締<rt>し</rt></ruby>め<ruby>切<rt>き</rt></ruby>りだと<ruby>思<rt>おも</rt></ruby>っていたのですが、<ruby>違<rt>ちが</rt></ruby>いましたか。<br>*Nadia-san, raishuu no getsuyoubi ga shimekiri da to omotte ita no desu ga, chigaimashita ka.* | ナディア、<ruby>来週<rt>らいしゅう</rt></ruby>の<ruby>月曜<rt>げつよう</rt></ruby>が<ruby>締<rt>し</rt></ruby>め<ruby>切<rt>き</rt></ruby>りだと<ruby>思<rt>おも</rt></ruby>ってたんだけど、<ruby>違<rt>ちが</rt></ruby>った？<br>*Nadia, raishuu no getsuyou ga shimekiri da to omotteta nda kedo, chigatta?* | **EN:** Nadia, I thought next Monday was the deadline—was I mistaken?<br>**ID:** Nadia, kirain tenggatnya hari Senin depan, salah ya? | `[safe-everywhere]` Mengakhiri kalimat dengan `〜と思っていたのですが` memberi ruang halus bagi lawan bicara untuk meluruskan tanpa merasa dituduh. |
| **2** | A | <ruby>申<rt>もう</rt></ruby>し<ruby>訳<rt>わけ</rt></ruby>ありません。<ruby>私<rt>わたし</rt></ruby>の<ruby>伝<rt>つた</rt></ruby>え<ruby>方<rt>かた</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>かったせいで、<ruby>誤解<rt>ごかい</rt></ruby>させてしまったようです。<br>*Moushiwake arimasen. Watashi no tsutaekata ga warukatta sei de, gokai sasete shimatta you desu.* | ごめん！<ruby>私<rt>わたし</rt></ruby>の<ruby>伝<rt>つた</rt></ruby>え<ruby>方<rt>かた</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>くて、<ruby>誤解<rt>ごかい</rt></ruby>させちゃったみたい。<br>*Gomen! Watashi no tsutaekata ga warukute, gokai sasechatta mitai.* | **EN:** I'm really sorry. It looks like my unclear wording caused a misunderstanding.<br>**ID:** Maaf banget. Sepertinya cara penyampaian saya kurang jelas sampai bikin salah paham. | `[anime-caution]` **Etika kerja Jepang:** Jangan bilang `佐藤さんの勘違いですよ` ("Anda salah paham!"). Ambil sebagian tanggung jawab (`私の伝え方が悪かったせいで`) supaya konflik langsung cair. |
| **3** | B | いえいえ、こちらも<ruby>早<rt>はや</rt></ruby>めに<ruby>確認<rt>かくにん</rt></ruby>すればよかったです。<ruby>最終<rt>さいしゅう</rt></ruby><ruby>締<rt>し</rt></ruby>め<ruby>切<rt>き</rt></ruby>りはいつですか。<br>*Ieie, kochira mo hayame ni kakunin sureba yokatta desu. Saishuu shimekiri wa itsu desu ka.* | いやいや、こっちも<ruby>早<rt>はや</rt></ruby>めに<ruby>確認<rt>かくにん</rt></ruby>すればよかったよ。<ruby>本当<rt>ほんとう</rt></ruby>の<ruby>締<rt>し</rt></ruby>め<ruby>切<rt>き</rt></ruby>りっていつ？<br>*Iyaiya, kocchi mo hayame ni kakunin sureba yokatta yo. Hontou no shimekiri tte itsu?* | **EN:** Not at all, I should have confirmed earlier too. When is the actual final deadline?<br>**ID:** Nggak apa-apa, saya juga harusnya cek lebih awal. Tenggat akhirnya kapan ya? | `[safe-everywhere]` Pola N3 `〜ばよかった` ("seharusnya dulu ~") menunjukkan sikap kooperatif dan dewasa. |
| **4** | A | <ruby>今週<rt>こんしゅう</rt></ruby>の<ruby>金曜日<rt>きんようび</rt></ruby>なのですが、すぐに<ruby>全部<rt>ぜんぶ</rt></ruby><ruby>終<rt>お</rt></ruby>わらせてほしいというわけではないんです。<br>*Konshuu no kin'youbi na no desu ga, sugu ni zenbu owarasete hoshii to iu wake de wa nai ndesu.* | <ruby>今週<rt>こんしゅう</rt></ruby>の<ruby>金曜<rt>きんよう</rt></ruby>なんだけど、いきなり<ruby>全部<rt>ぜんぶ</rt></ruby><ruby>終<rt>お</rt></ruby>わらせてほしいってわけじゃないんだ。<br>*Konshuu no kin'you nanda kedo, ikinari zenbu owarasete hoshii tte wake janai nda.* | **EN:** It's this Friday, though it's not that I expect you to finish everything immediately.<br>**ID:** Hari Jumat minggu ini sih, tapi bukan berarti harus langsung beres semua sekarang kok. | `[friends-only]` Pola N3 kunci: `〜というわけではない` ("bukan berarti ~") menjadi `〜ってわけじゃない` dalam obrolan kasual. |
| **5** | A | <ruby>恐<rt>おそ</rt></ruby>れ<ruby>入<rt>い</rt></ruby>りますが、<ruby>金曜日<rt>きんようび</rt></ruby>までに<ruby>下書<rt>したが</rt></ruby>きだけでも<ruby>共有<rt>きょうゆう</rt></ruby>していただけると<ruby>助<rt>たす</rt></ruby>かります。<br>*Osoreirimasu ga, kin'youbi made ni shitagaki dake demo kyouyuu shite itadakeru to tasukarimasu.* | <ruby>悪<rt>わる</rt></ruby>いんだけど、<ruby>金曜<rt>きんよう</rt></ruby>までに<ruby>下書<rt>したが</rt></ruby>きだけでも<ruby>見<rt>み</rt></ruby>せてくれると<ruby>助<rt>たす</rt></ruby>かるな。<br>*Warui nda kedo, kin'you made ni shitagaki dake demo misete kureru to tasukaru na.* | **EN:** I hate to trouble you, but if you could share even just a rough draft by Friday, it would really help.<br>**ID:** Maaf merepotkan, tapi kalau sebelum Jumat bisa kirim draf kasarnya dulu saja, itu sudah sangat membantu. | `[safe-everywhere]` `恐れ入りますが` (*kushon kotoba* formal) + `〜ていただけると助かります` adalah formula negosiasi paling ampuh di Jepang. |
| **6** | B | それなら<ruby>調整<rt>ちょうせい</rt></ruby>できます。<ruby>金曜日<rt>きんようび</rt></ruby>の<ruby>午前中<rt>ごぜんちゅう</rt></ruby>にお<ruby>送<rt>おく</rt></ruby>りして、<ruby>月曜日<rt>げつようび</rt></ruby>に<ruby>完成版<rt>かんせいばん</rt></ruby>を<ruby>出<rt>だ</rt></ruby>しますね。<br>*Sore nara chousei dekimasu. Kin'youbi no gozenchuu ni ookuri shite, getsuyoubi ni kanseiban o dashimasu ne.* | それなら<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>うよ！<ruby>金曜<rt>きんよう</rt></ruby>の<ruby>午前中<rt>ごぜんちゅう</rt></ruby>に<ruby>送<rt>おく</rt></ruby>って、<ruby>月曜<rt>げつよう</rt></ruby>に<ruby>完成版<rt>かんせいばん</rt></ruby><ruby>出<rt>だ</rt></ruby>すね。<br>*Sore nara ma ni au yo! Kin'you no gozenchuu ni okutte, getsuyou ni kanseiban dasu ne.* | **EN:** I can make that work! I'll send the draft Friday morning and turn in the final version on Monday.<br>**ID:** Kalau begitu bisa diatur! Jumat pagi saya kirim drafnya, lalu Senin saya serahkan versi finalnya ya. | `[safe-everywhere]` Perhatikan `調整できます` (bisa diatur/disesuaikan — profesional) vs `間に合うよ` (keburu kok — akrab). |

#### Pre-Segmented `TokenSegment[]` JSON Seed Sample (`n3-03`, Turn 2 & Turn 5 Teineigo)

```json
{
  "turn2_teineigo_tokens": [
    { "surface": "申し訳ありません", "reading": "もうしわけありません", "romaji": "moushiwake arimasen", "dictId": "w_moushiwake", "ruby": [{ "base": "申", "rt": "もう" }, { "base": "し" }, { "base": "訳", "rt": "わけ" }, { "base": "ありません" }] },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
    { "surface": "私", "reading": "わたし", "romaji": "watashi", "dictId": "w_watashi", "ruby": [{ "base": "私", "rt": "わたし" }] },
    { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
    { "surface": "伝え方", "reading": "つたえかた", "romaji": "tsutaekata", "dictId": "w_tsutaekata", "ruby": [{ "base": "伝", "rt": "つた" }, { "base": "え" }, { "base": "方", "rt": "かた" }] },
    { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
    { "surface": "悪かった", "reading": "わるかった", "romaji": "warukatta", "dictId": null, "ruby": [{ "base": "悪", "rt": "わる" }, { "base": "かった" }] },
    { "surface": "せいで", "reading": "せいで", "romaji": "sei de", "dictId": "w_sei_de" },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "誤解", "reading": "ごかい", "romaji": "gokai", "dictId": "w_gokai", "ruby": [{ "base": "誤解", "rt": "ごかい" }] },
    { "surface": "させてしまった", "reading": "させてしまった", "romaji": "sasete shimatta", "dictId": null },
    { "surface": "ようです", "reading": "ようです", "romaji": "you desu", "dictId": null },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ],
  "turn5_teineigo_tokens": [
    { "surface": "恐れ入りますが", "reading": "おそれいりますが", "romaji": "osoreirimasu ga", "dictId": "w_osoreirimasu", "ruby": [{ "base": "恐", "rt": "おそ" }, { "base": "れ" }, { "base": "入", "rt": "い" }, { "base": "りますが" }] },
    { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
    { "surface": "金曜日", "reading": "きんようび", "romaji": "kin'youbi", "dictId": null, "ruby": [{ "base": "金曜日", "rt": "きんようび" }] },
    { "surface": "までに", "reading": "までに", "romaji": "made ni", "dictId": "w_made_ni" },
    { "surface": "下書き", "reading": "したがき", "romaji": "shitagaki", "dictId": "w_shitagaki", "ruby": [{ "base": "下書", "rt": "したが" }, { "base": "き" }] },
    { "surface": "だけでも", "reading": "だけでも", "romaji": "dake demo", "dictId": null },
    { "surface": "共有", "reading": "きょうゆう", "romaji": "kyouyuu", "dictId": "w_kyouyuu", "ruby": [{ "base": "共有", "rt": "きょうゆう" }] },
    { "surface": "していただけると", "reading": "していただけると", "romaji": "shite itadakeru to", "dictId": null },
    { "surface": "助かります", "reading": "たすかります", "romaji": "tasukarimasu", "dictId": "w_tasukaru", "ruby": [{ "base": "助", "rt": "たす" }, { "base": "かります" }] },
    { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
  ]
}
```

#### Roleplay Scenario & Tier-5 0-Token Guided Fallback Tree (`n3-03`)

```json
{
  "scenarioId": "rp-n3-03",
  "recommendedRegister": "teineigo",
  "allowRegisterToggle": true,
  "maxTurns": 10,
  "mission_en": "Satou-san thought the deadline was next Monday, but it is this Friday. De-escalate without blaming, clarify using ~to iu wake de wa nai, and negotiate getting a rough draft by Friday.",
  "mission_id": "Satou-san mengira tenggatnya Senin depan, padahal Jumat minggu ini. Redakan salah paham tanpa menyalahkan, luruskan dengan ~to iu wake de wa nai, lalu negosiasikan pengiriman draf pada hari Jumat.",
  "checklist_en": ["Acknowledge miscommunication politely without blaming", "Clarify with ~to iu wake de wa nai", "Negotiate a Friday draft compromise using kushon kotoba"],
  "checklist_id": ["Minta maaf atas miskomunikasi tanpa menyalahkan", "Luruskan maksud dengan ~to iu wake de wa nai", "Negosiasikan kompromi draf Jumat dengan kalimat bantalan"],
  "compressedSystemPrompt_en": "Role: Satou-san (collaborative Japanese partner from another team). Level: JLPT N3. You mistakenly believed the deadline was next Monday (actually this Friday). React positively to polite de-escalation and ~to iu wake de wa nai; push back slightly if learner blames you bluntly. Agree to send a draft Friday morning and final Monday. Keep JA <= 2 sentences. Strict pipe format.",
  "openingTurn": {
    "teineigo": {
      "ja": "あの、来週の月曜日が締め切りだと思っていたのですが、違いましたか。",
      "reading_kana": "あの、らいしゅうのげつようびがしめきりだとおもっていたのですが、ちがいましたか。",
      "romaji": "Ano, raishuu no getsuyoubi ga shimekiri da to omotte ita no desu ga, chigaimashita ka.",
      "en": "Um, I thought next Monday was the deadline—was I wrong?",
      "id": "Anu, saya kira tenggatnya hari Senin depan, apakah salah ya?",
      "fix": "ok",
      "tip": "Avoid blaming ('あなたの間違いです'). Softly take partial ownership first.",
      "next": "Apologize for unclear communication and clarify gently."
    },
    "futsuukei": {
      "ja": "あれ、来週の月曜が締め切りだと思ってたんだけど、違った？",
      "reading_kana": "あれ、らいしゅうのげつようがしめきりだとおもってたんだけど、ちがった？",
      "romaji": "Are, raishuu no getsuyou ga shimekiri da to omotteta nda kedo, chigatta?",
      "en": "Wait, I thought next Monday was the deadline—was that wrong?",
      "id": "Lho, kirain Senin depan tenggatnya, salah ya?",
      "fix": "ok",
      "tip": "Soften the correction with '伝え方が悪くてごめん'.",
      "next": "Clarify the deadline smoothly without blaming."
    }
  },
  "fallbackTree": {
    "startNodeId": "n3_03_t1",
    "completionMessage_en": "Masterful Japanese negotiation! You protected harmony, clarified expectations with ~to iu wake de wa nai, and landed a win-win schedule.",
    "completionMessage_id": "Negosiasi Jepang yang sangat luwes! Kamu menjaga hubungan baik, meluruskan ekspektasi, dan mencapai kompromi jadwal yang saling menguntungkan.",
    "nodes": {
      "n3_03_t1": {
        "nodeId": "n3_03_t1",
        "turnIndex": 1,
        "promptCue_en": "De-escalate the deadline mix-up without making Satou-san lose face:",
        "promptCue_id": "Redakan salah paham tenggat tanpa memojokkan Satou-san:",
        "options": [
          {
            "id": "t1_diplomatic",
            "userPrompt_ja": "申し訳ありません。私の伝え方が悪かったせいで、誤解させてしまったようです。",
            "userPrompt_romaji": "Moushiwake arimasen. Watashi no tsutaekata ga warukatta sei de, gokai sasete shimatta you desu.",
            "userPrompt_en": "I'm sorry. It seems my unclear explanation caused a misunderstanding.",
            "userPrompt_id": "Mohon maaf. Sepertinya cara penyampaian saya kurang jelas sehingga menimbulkan salah paham.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "いえいえ、こちらも早めに確認すればよかったです。最終締め切りはいつですか。",
              "reading_kana": "いえいえ、こちらもはやめにかくにんすればよかったです。さいしゅうしめきりはいつですか。",
              "romaji": "Ieie, kochira mo hayame ni kakunin sureba yokatta desu. Saishuu shimekiri wa itsu desu ka.",
              "en": "Not at all, I should've checked earlier too. When is the final deadline?",
              "id": "Tidak apa-apa, saya juga harusnya cek lebih awal. Tenggat akhirnya kapan ya?",
              "fix": "ok",
              "tip": "Taking partial ownership instantly triggered Satou-san's cooperative '~ba yokatta'!",
              "next": "State Friday and soften using 〜というわけではない."
            },
            "nextNodeId": "n3_03_t2"
          },
          {
            "id": "t1_blunt_blame",
            "userPrompt_ja": "違いますよ、メールに今週の金曜日と書きました。",
            "userPrompt_romaji": "Chigaimasu yo, meeru ni konshuu no kin'youbi to kakimashita.",
            "userPrompt_en": "That's wrong, I wrote this Friday in the email.",
            "userPrompt_id": "Salah, di email sudah saya tulis Jumat minggu ini.",
            "styleTag": "recovery",
            "assistantReply": {
              "ja": "あ、そうですか…見落としていました。今週の金曜日までに全部必要ですか。",
              "reading_kana": "あ、そうですか…みおとしていました。こんしゅうのきんようびまでにぜんぶひつようですか。",
              "romaji": "A, sou desu ka... miotoshite imashita. Konshuu no kin'youbi made ni zenbu hitsuyou desu ka.",
              "en": "Oh, I see... I missed it. Do you need everything by this Friday?",
              "id": "Oh, begitu... saya terlewat membacanya. Apakah harus selesai semua hari Jumat?",
              "fix": "Avoid blunt '違いますよ'; cushion with '私の伝え方が悪かったのですが…'.",
              "tip": "Direct contradiction creates tension in JP teams. Now soften with ~to iu wake de wa nai!",
              "next": "Reassure Satou-san that a full final version isn't required Friday."
            },
            "nextNodeId": "n3_03_t2"
          }
        ]
      },
      "n3_03_t2": {
        "nodeId": "n3_03_t2",
        "turnIndex": 2,
        "promptCue_en": "Clarify that it's Friday, but not everything needs to be finalized right away:",
        "promptCue_id": "Jelaskan tenggat Jumat tapi tenangkan bahwa belum harus beres 100%:",
        "options": [
          {
            "id": "t2_wake_de_wa_nai",
            "userPrompt_ja": "今週の金曜日なのですが、すぐに全部終わらせてほしいというわけではないんです。",
            "userPrompt_romaji": "Konshuu no kin'youbi na no desu ga, sugu ni zenbu owarasete hoshii to iu wake de wa nai ndesu.",
            "userPrompt_en": "It's this Friday, though it's not that I need everything finished right away.",
            "userPrompt_id": "Hari Jumat minggu ini sih, tapi bukan berarti harus langsung rampung semua sekarang kok.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "なるほど、少し安心しました。具体的にはどこまで進めればいいでしょうか。",
              "reading_kana": "なるほど、すこしあんしんしました。ぐたいてきにはどこまですすめればいいでしょうか。",
              "romaji": "Naruhodo, sukoshi anshin shimashita. Gutaiteki ni wa doko made susumereba ii deshou ka.",
              "en": "I see, that's a relief. Specifically, how far should I get?",
              "id": "Oh begitu, agak lega dengarnya. Secara spesifik perlu sampai tahap mana ya?",
              "fix": "ok",
              "tip": "Spot-on N3 grammar: '〜というわけではない' clarifies scope gracefully.",
              "next": "Propose a Friday rough draft using 恐れ入りますが + 〜と助かります."
            },
            "nextNodeId": "n3_03_t3"
          }
        ]
      },
      "n3_03_t3": {
        "nodeId": "n3_03_t3",
        "turnIndex": 3,
        "promptCue_en": "Propose a realistic compromise (rough draft by Friday):",
        "promptCue_id": "Ajukan kompromi yang masuk akal (draf kasar sebelum Jumat):",
        "options": [
          {
            "id": "t3_negotiate",
            "userPrompt_ja": "恐れ入りますが、金曜日までに下書きだけでも共有していただけると助かります。",
            "userPrompt_romaji": "Osoreirimasu ga, kin'youbi made ni shitagaki dake demo kyouyuu shite itadakeru to tasukarimasu.",
            "userPrompt_en": "Sorry for the trouble, but sharing even a rough draft by Friday would really help.",
            "userPrompt_id": "Maaf merepotkan, tapi kalau bisa bagikan draf kasarnya saja sebelum Jumat, itu sudah sangat membantu.",
            "styleTag": "polite",
            "assistantReply": {
              "ja": "それなら調整できます！金曜日の午前中にお送りして、月曜日に完成版を出しますね。",
              "reading_kana": "それならちょうせいできます！きんようびのごぜんちゅうにおおくりして、げつようびにかんせいばんをだしますね。",
              "romaji": "Sore nara chousei dekimasu! Kin'youbi no gozenchuu ni ookuri shite, getsuyoubi ni kanseiban o dashimasu ne.",
              "en": "I can arrange that! I'll send the draft Friday morning and the final version Monday.",
              "id": "Kalau begitu bisa diatur! Jumat pagi saya kirim drafnya, Senin saya serahkan versi final.",
              "fix": "ok",
              "tip": "Mission complete! Cushion + '〜ていただけると助かります' seals deals smoothly.",
              "next": "COMPLETE"
            },
            "nextNodeId": null
          }
        ]
      }
    }
  }
}
```

#### Starter SRS Phrases (`n3-03`)

```json
[
  {
    "id": "srs-n3-03-01",
    "lesson_id": "n3-03",
    "jlpt_level": "N3",
    "surface_ja": "〜というわけではない",
    "reading": "〜というわけではない",
    "romaji": "~to iu wake de wa nai",
    "gloss_en": "It does not mean that ~ / not necessarily ~",
    "gloss_id": "Bukan berarti ~ / tidak lantas ~",
    "register_note": "Essential N3 clarification pattern; casual form is '〜ってわけじゃない'.",
    "example_ja": "全部終わらせてほしいというわけではないんです。",
    "example_id": "Bukan berarti saya minta semuanya langsung selesai kok."
  },
  {
    "id": "srs-n3-03-02",
    "lesson_id": "n3-03",
    "jlpt_level": "N3",
    "surface_ja": "恐れ入りますが",
    "reading": "おそれいりますが",
    "romaji": "osoreirimasu ga",
    "gloss_en": "I am sorry to trouble you, but ~ (polite cushion phrase)",
    "gloss_id": "Mohon maaf merepotkan, tetapi ~ (kalimat bantalan sopan)",
    "register_note": "Formal business cushion (kushon kotoba); casual peer version is 'warui nda kedo'.",
    "example_ja": "恐れ入りますが、下書きだけでも共有していただけますか。",
    "example_id": "Maaf merepotkan, bolehkah bagikan draf kasarnya saja dulu?"
  },
  {
    "id": "srs-n3-03-03",
    "lesson_id": "n3-03",
    "jlpt_level": "N3",
    "surface_ja": "〜ていただけると助かります",
    "reading": "〜ていただけるとたすかります",
    "romaji": "~te itadakeru to tasukarimasu",
    "gloss_en": "It would really help if you could ~",
    "gloss_id": "Akan sangat membantu jika Anda bisa ~",
    "register_note": "Indirect polite request; casual version is '〜てくれると助かる'.",
    "example_ja": "金曜日までに送っていただけると助かります。",
    "example_id": "Akan sangat terbantu kalau bisa dikirim sebelum Jumat."
  },
  {
    "id": "srs-n3-03-04",
    "lesson_id": "n3-03",
    "jlpt_level": "N3",
    "surface_ja": "誤解",
    "reading": "ごかい",
    "romaji": "gokai",
    "gloss_en": "Misunderstanding",
    "gloss_id": "Salah paham / kesalahpahaman",
    "register_note": "Noun / suru-verb (誤解する, 誤解させる). Neutral across polite & casual.",
    "example_ja": "誤解させてしまって申し訳ありません。",
    "example_id": "Mohon maaf telah membuat Anda salah paham."
  }
]
```

---

## 4. Structured Blueprints & Original Sample Dialogs for All Remaining 10 MVP Modules (N5–N3)

Every module below supplies Codex with verified, **100% original Japanese dialogs** (with `<ruby>` furigana, Modified Hepburn romaji, EN pivot, natural Indonesian, Teineigo vs Futsuukei side-by-side, Anime-Bridge notes, compressed EN roleplay prompts, Tier-5 fallback turn outlines, and 3 Starter SRS items) so zero unverified or broken Japanese ever enters the codebase.

---

### 4.1 `n5-01` — Greetings, Classroom & Self-Intro (*Salam, Kelas & Perkenalan Diri*)

- **Can-Do:** Self-introduce naturally (`~kara kimashita`, `~ni sunde imasu`); ask a Japanese speaker to repeat slowly (`mou ichido yukkuri`).
- **Speakers:** `A`: アンディ (Andi — Indonesian learner) | `B`: 佐藤 (Satou — friendly Japanese peer)

| Turn | Spk | Teineigo (Polite Standard) | Futsuukei (Casual Peer) | EN Pivot & Natural ID |
| :-- | :-- | :-- | :-- | :-- |
| **1** | A | はじめまして。アンディです。インドネシアから<ruby>来<rt>き</rt></ruby>ました。よろしくお<ruby>願<rt>ねが</rt></ruby>いします。<br>*Hajimemashite. Andi desu. Indoneshia kara kimashita. Yoroshiku onegai shimasu.* | はじめまして、アンディだよ。インドネシアから<ruby>来<rt>き</rt></ruby>たんだ。よろしくね！<br>*Hajimemashite, Andi da yo. Indoneshia kara kita nda. Yoroshiku ne!* | **EN:** Nice to meet you. I'm Andi, from Indonesia. Pleased to meet you.<br>**ID:** Salam kenal. Saya Andi, asal Indonesia. Mohon bimbingannya. |
| **2** | B | はじめまして、<ruby>佐藤<rt>さとう</rt></ruby>です。<ruby>今<rt>いま</rt></ruby>、<ruby>東京<rt>とうきょう</rt></ruby>に<ruby>住<rt>す</rt></ruby>んでいますか。<br>*Hajimemashite, Satou desu. Ima, Toukyou ni sunde imasu ka.* | はじめまして、<ruby>佐藤<rt>さとう</rt></ruby>だよ。<ruby>今<rt>いま</rt></ruby>、<ruby>東京<rt>とうきょう</rt></ruby>に<ruby>住<rt>す</rt></ruby>んでるの？<br>*Hajimemashite, Satou da yo. Ima, Toukyou ni sunderu no?* | **EN:** Nice to meet you, I'm Satou. Do you live in Tokyo now?<br>**ID:** Salam kenal, saya Satou. Sekarang tinggal di Tokyo? |
| **3** | A | すみません、もう<ruby>一度<rt>いちど</rt></ruby>ゆっくりお<ruby>願<rt>ねが</rt></ruby>いします。<ruby>日本語<rt>にほんご</rt></ruby>はまだ<ruby>勉強中<rt>べんきょうちゅう</rt></ruby>です。<br>*Sumimasen, mou ichido yukkuri onegai shimasu. Nihongo wa mada benkyouchuu desu.* | ごめん、もう<ruby>一回<rt>いっかい</rt></ruby>ゆっくり<ruby>言<rt>い</rt></ruby>ってくれる？<ruby>日本語<rt>にほんご</rt></ruby>まだ<ruby>勉強中<rt>べんきょうちゅう</rt></ruby>なんだ。<br>*Gomen, mou ikkai yukkuri itte kureru? Nihongo mada benkyouchuu nanda.* | **EN:** Excuse me, one more time slowly please. I'm still studying Japanese.<br>**ID:** Maaf, boleh diulang pelan-pelan? Bahasa Jepang saya masih belajar. |
| **4** | B | もちろんです！<ruby>今<rt>いま</rt></ruby>、<ruby>東京<rt>とうきょう</rt></ruby>に<ruby>住<rt>す</rt></ruby>んでいますか。ゆっくり<ruby>話<rt>はな</rt></ruby>しましょう。<br>*Mochiron desu! Ima, Toukyou ni sunde imasu ka. Yukkuri hanashimashou.* | もちろん！<ruby>今<rt>いま</rt></ruby>、<ruby>東京<rt>とうきょう</rt></ruby>に<ruby>住<rt>す</rt></ruby>んでる？ゆっくり<ruby>話<rt>はな</rt></ruby>そうね。<br>*Mochiron! Ima, Toukyou ni sunderu? Yukkuri hanasou ne.* | **EN:** Of course! Do you live in Tokyo now? Let's speak slowly.<br>**ID:** Tentu! Sekarang tinggal di Tokyo? Kita ngobrol pelan-pelan saja ya. |

- **Anime-Bridge Warning:** `[rude-to-strangers]` Di anime, perkenalan sering memakai `俺は〜だ！よろしくな！`. Di pertemuan nyata pertama kali, wajib pakai `〜です` + `よろしくお願いします`. Perhatikan partikel `に` (bukan `で`) pada `東京に住んでいます`.
- **Compressed EN Roleplay Prompt:** `Role: Satou (friendly JP language-exchange peer). Level: JLPT N5 teineigo. Ask learner's name, country, where they live, and study time. Speak slightly fast on Turn 2 so learner can practice asking 'yukkuri onegai shimasu'. Max 2 short JA sentences. Strict pipe format.`
- **Tier-5 Fallback 3-Turn Flow:** T1 Self-intro (`はじめまして、〜です` vs abrupt `俺は〜`) → T2 Ask to repeat slowly (`もう一度ゆっくりお願いします`) → T3 Answer residence & close (`東京に住んでいます。よろしくお願いします`).
- **Starter SRS (3):** `はじめまして` (*hajimemashite*), `〜に住んでいます` (*~ni sunde imasu*), `もう一度ゆっくりお願いします` (*mou ichido yukkuri onegai shimasu*).

---

### 4.2 `n5-02` — Daily Routines, Time & Schedules (*Rutinitas Harian, Jam & Jadwal*)

- **Can-Do:** Discuss daily schedules (`~ji ~fun`, `~kara ~made`), coordinate a study time, and politely borrow an item (`~o kashite kudasai`).
- **Speakers:** `A`: ナディア (Nadia) | `B`: ユイ (Yui — Japanese classmate)

| Turn | Spk | Teineigo (Polite Standard) | Futsuukei (Casual Classmate) | EN Pivot & Natural ID |
| :-- | :-- | :-- | :-- | :-- |
| **1** | B | ナディアさんは<ruby>毎日<rt>まいにち</rt></ruby><ruby>何時<rt>なんじ</rt></ruby>ごろ<ruby>起<rt>お</rt></ruby>きますか。<br>*Nadia-san wa mainichi nanji goro okimasu ka.* | ナディアって<ruby>毎日<rt>まいにち</rt></ruby><ruby>何時<rt>なんじ</rt></ruby>ごろ<ruby>起<rt>お</rt></ruby>きるの？<br>*Nadia tte mainichi nanji goro okiru no?* | **EN:** Around what time do you wake up every day, Nadia?<br>**ID:** Nadia biasanya bangun sekitar jam berapa tiap hari? |
| **2** | A | 6<ruby>時半<rt>じはん</rt></ruby>に<ruby>起<rt>お</rt></ruby>きます。<ruby>授業<rt>じゅぎょう</rt></ruby>は9<ruby>時<rt>じ</rt></ruby>から12<ruby>時<rt>じ</rt></ruby>までです。<br>*Rokuji han ni okimasu. Jugyou wa kuji kara juuniji made desu.* | 6<ruby>時半<rt>じはん</rt></ruby>に<ruby>起<rt>お</rt></ruby>きるよ。<ruby>授業<rt>じゅぎょう</rt></ruby>は9<ruby>時<rt>じ</rt></ruby>から12<ruby>時<rt>じ</rt></ruby>まで。<br>*Rokuji han ni okiru yo. Jugyou wa kuji kara juuniji made.* | **EN:** I wake up at 6:30. Class is from 9 to 12.<br>**ID:** Bangun jam 6.30. Kelasnya dari jam 9 sampai jam 12. |
| **3** | B | じゃあ、<ruby>昼休<rt>ひるやす</rt></ruby>みに<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>勉強<rt>べんきょう</rt></ruby>しましょうか。12<ruby>時半<rt>じはん</rt></ruby>はどうですか。<br>*Jaa, hiruyasumi ni issho ni benkyou shimashou ka. Juuniji han wa dou desu ka.* | じゃあ、<ruby>昼休<rt>ひるやす</rt></ruby>みに<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>勉強<rt>べんきょう</rt></ruby>しない？12<ruby>時半<rt>じはん</rt></ruby>はどう？<br>*Jaa, hiruyasumi ni issho ni benkyou shinai? Juuniji han wa dou?* | **EN:** Then shall we study together during lunch break? How about 12:30?<br>**ID:** Kalau begitu, belajar bareng pas istirahat siang yuk? Jam 12.30 gimana? |
| **4** | A | いいですね！あ、すみません、ちょっと<ruby>充電器<rt>じゅうでんき</rt></ruby>を<ruby>貸<rt>か</rt></ruby>してください。<br>*Ii desu ne! A, sumimasen, chotto juudenki o kashite kudasai.* | いいね！あ、ごめん、ちょっと<ruby>充電器<rt>じゅうでんき</rt></ruby><ruby>貸<rt>か</rt></ruby>してくれる？<br>*Ii ne! A, gomen, chotto juudenki kashite kureru?* | **EN:** Sounds great! Oh, excuse me, could you lend me your charger for a bit?<br>**ID:** Boleh banget! Eh maaf, boleh pinjam *charger* sebentar? |

- **Anime-Bridge Warning:** `[friends-only]` Jangan bingung membedakan `貸す` (*kasu* = meminjamkan) dan `借りる` (*kariru* = meminjam): saat meminta pinjam barang orang, ucapkan `貸してください` ("tolong pinjamkan") atau `借りてもいいですか` ("boleh saya pinjam?").
- **Compressed EN Roleplay Prompt:** `Role: Yui (Japanese classmate). Level: JLPT N5. Ask learner's morning schedule, propose a study meetup time (12:30 or 14:00), and react warmly if learner asks to borrow a pen/charger. Keep JA <= 2 sentences. Strict pipe format.`
- **Tier-5 Fallback 3-Turn Flow:** T1 Share wake-up & class hours (`〜時から〜時まで`) → T2 Agree or counter-propose time (`12時半はどうですか`) → T3 Borrow charger politely (`充電器を貸してください`).
- **Starter SRS (3):** `〜時から〜時まで` (*~ji kara ~ji made*), `昼休み` (*hiruyasumi*), `貸してください` (*kashite kudasai*).

---

### 4.3 `n5-05` — Getting Around Town & Directions (*Keliling Kota, Stasiun & Arah*)

- **Can-Do:** Ask for directions to a station exit or landmark (`~wa doko desu ka`); understand transfer and turn instructions (`massugu`, `migi`, `norikae`); express simple impressions (`~desu ne`).
- **Speakers:** `A`: ラカ (Raka) | `B`: 駅員 / 通行人 (Station staff / Commuter)

| Turn | Spk | Teineigo (Polite Stranger Inquiry) | Futsuukei (Friend Guiding You) | EN Pivot & Natural ID |
| :-- | :-- | :-- | :-- | :-- |
| **1** | A | すみません、<ruby>東口<rt>ひがしぐち</rt></ruby>の<ruby>改札<rt>かいさつ</rt></ruby>はどちらですか。<br>*Sumimasen, higashiguchi no kaisatsu wa dochira desu ka.* | ねえ、<ruby>東口<rt>ひがしぐち</rt></ruby>の<ruby>改札<rt>かいさつ</rt></ruby>ってどっち？<br>*Nee, higashiguchi no kaisatsu tte docchi?* | **EN:** Excuse me, which way is the East Exit ticket gate?<br>**ID:** Permisi, gerbang tiket Pintu Timur sebelah mana ya? |
| **2** | B | この<ruby>道<rt>みち</rt></ruby>を<ruby>真<rt>ま</rt></ruby>っすぐ<ruby>行<rt>い</rt></ruby>って、<ruby>右側<rt>みぎがわ</rt></ruby>にありますよ。<br>*Kono michi o massugu itte, migigawa ni arimasu yo.* | この<ruby>道<rt>みち</rt></ruby>を<ruby>真<rt>ま</rt></ruby>っすぐ<ruby>行<rt>い</rt></ruby>くと、<ruby>右側<rt>みぎがわ</rt></ruby>にあるよ。<br>*Kono michi o massugu iku to, migigawa ni aru yo.* | **EN:** Go straight down this path and it's on your right.<br>**ID:** Jalan lurus saja lewat sini, nanti ada di sebelah kanan. |
| **3** | A | ありがとうございます。この<ruby>電車<rt>でんしゃ</rt></ruby>は<ruby>渋谷<rt>しぶや</rt></ruby>に<ruby>行<rt>い</rt></ruby>きますか。<br>*Arigatou gozaimasu. Kono densha wa Shibuya ni ikimasu ka.* | ありがとう！この<ruby>電車<rt>でんしゃ</rt></ruby>、<ruby>渋谷<rt>しぶや</rt></ruby>に<ruby>行<rt>い</rt></ruby>く？<br>*Arigatou! Kono densha, Shibuya ni iku?* | **EN:** Thank you. Does this train go to Shibuya?<br>**ID:** Terima kasih. Kereta ini menuju Shibuya? |
| **4** | B | はい、<ruby>行<rt>い</rt></ruby>きますよ。<ruby>乗<rt>の</rt></ruby>り<ruby>換<rt>か</rt></ruby>えなしで10<ruby>分<rt>ぷん</rt></ruby>ぐらいです。<br>*Hai, ikimasu yo. Norikae nashi de juppun gurai desu.* | うん、<ruby>行<rt>い</rt></ruby>くよ！<ruby>乗<rt>の</rt></ruby>り<ruby>換<rt>か</rt></ruby>えなしで10<ruby>分<rt>ぷん</rt></ruby>くらい。<br>*Un, iku yo! Norikae nashi de juppun kurai.* | **EN:** Yes, it does. About 10 minutes with no transfers.<br>**ID:** Ya, lewat kok. Sekitar 10 menit tanpa transit. |

- **Anime-Bridge Warning:** `[rude-to-strangers]` Untuk bertanya arah ke orang asing di stasiun Jepang, selalu buka dengan `すみません` dan pakai `どちらですか` (lebih halus dari `どこですか`) atau `〜に行きますか`. Hindari `おい、どっち？` ala anime!
- **Compressed EN Roleplay Prompt:** `Role: Helpful Shinjuku station commuter. Level: JLPT N5 teineigo. Give clear directions (straight -> right for East Exit), confirm train goes to Shibuya without transfers (10 min). Keep JA <= 2 sentences. Strict pipe format.`
- **Tier-5 Fallback 3-Turn Flow:** T1 Ask ticket gate (`東口の改札はどちらですか`) → T2 Confirm destination train (`この電車は渋谷に行きますか`) → T3 Confirm duration & thank (`何分ぐらいですか / ありがとうございます`).
- **Starter SRS (3):** `改札` (*kaisatsu*), `真っすぐ行って` (*massugu itte*), `乗り換えなし` (*norikae nashi*).

---

### 4.4 `n5-06` — Weekend Plans & Invitations (*Rencana Akhir Pekan & Ajakan*)

- **Can-Do:** Share past weekend activities (`~mashita`); invite someone (`issho ni ~masen ka`); politely soften a refusal (`chotto youji ga atte...`) and reschedule.
- **Speakers:** `A`: ケンジ (Kenji) | `B`: アンディ (Andi)

| Turn | Spk | Teineigo (Polite Standard) | Futsuukei (Casual Friends) | EN Pivot & Natural ID |
| :-- | :-- | :-- | :-- | :-- |
| **1** | A | <ruby>先週末<rt>せんしゅうまつ</rt></ruby>は<ruby>何<rt>なに</rt></ruby>をしましたか。<br>*Senshuumatsu wa nani o shimashita ka.* | <ruby>先週末<rt>せんしゅうまつ</rt></ruby>、<ruby>何<rt>なに</rt></ruby>してたの？<br>*Senshuumatsu, nani shiteta no?* | **EN:** What did you do last weekend?<br>**ID:** Akhir pekan kemarin ngapain aja? |
| **2** | B | <ruby>友達<rt>ともだち</rt></ruby>とアニメの<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>に<ruby>行<rt>い</rt></ruby>きました。すごく<ruby>良<rt>よ</rt></ruby>かったです！<br>*Tomodachi to anime no eiga o mi ni ikimashita. Sugoku yokatta desu!* | <ruby>友達<rt>ともだち</rt></ruby>とアニメ<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>に<ruby>行<rt>い</rt></ruby>ったよ。めっちゃ<ruby>良<rt>よ</rt></ruby>かった！<br>*Tomodachi to anime eiga o mi ni itta yo. Meccha yokatta!* | **EN:** I went to see an anime movie with a friend. It was so good!<br>**ID:** Pergi nonton film anime bareng teman. Bagus banget! |
| **3** | A | いいですね！<ruby>今週<rt>こんしゅう</rt></ruby>の<ruby>土曜日<rt>どようび</rt></ruby>、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>秋葉原<rt>あきはばら</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きませんか。<br>*Ii desu ne! Konshuu no doyoubi, issho ni Akihabara e ikimasen ka.* | いいな！<ruby>今週<rt>こんしゅう</rt></ruby>の<ruby>土曜<rt>どよう</rt></ruby>、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>秋葉原<rt>あきはばら</rt></ruby><ruby>行<rt>い</rt></ruby>かない？<br>*Ii na! Konshuu no doyou, issho ni Akihabara ikanai?* | **EN:** Nice! Would you like to go to Akihabara together this Saturday?<br>**ID:** Seru tuh! Sabtu minggu ini mau main ke Akihabara bareng? |
| **4** | B | すみません、<ruby>土曜日<rt>どようび</rt></ruby>はちょっと<ruby>用事<rt>ようじ</rt></ruby>があって…。<ruby>日曜日<rt>にちようび</rt></ruby>なら<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>です！<br>*Sumimasen, doyoubi wa chotto youji ga atte... Nichiyoubi nara daijoubu desu!* | ごめん、<ruby>土曜<rt>どよう</rt></ruby>はちょっと<ruby>用事<rt>ようじ</rt></ruby>があって…。<ruby>日曜<rt>にちよう</rt></ruby>なら<ruby>空<rt>あ</rt></ruby>いてるよ！<br>*Gomen, doyou wa chotto youji ga atte... Nichiyou nara aiteru yo!* | **EN:** Sorry, I have something come up on Saturday... Sunday works for me!<br>**ID:** Maaf, Sabtu agak ada urusan nih... Kalau Minggu aku bisa! |

- **Anime-Bridge Warning:** `[anime-caution]` Di Jepang, menolak ajakan dengan `いいえ、行けません` terdengar terlalu dingin. Gunakan `〜はちょっと用事があって…` (menggantung) lalu langsung tawarkan hari alternatif (`日曜日なら大丈夫です`)!
- **Compressed EN Roleplay Prompt:** `Role: Kenji (Japanese friend). Level: JLPT N5. Ask what learner did last weekend, then invite them to Akihabara or ramen on Saturday. If learner softly declines Saturday, gladly accept Sunday instead. Keep JA <= 2 sentences. Strict pipe format.`
- **Tier-5 Fallback 3-Turn Flow:** T1 Share past weekend (`映画を見に行きました`) → T2 Softly decline Saturday (`土曜日はちょっと用事があって…`) → T3 Propose Sunday (`日曜日なら大丈夫です`).
- **Starter SRS (3):** `〜を見に行きました` (*~o mi ni ikimashita*), `一緒に〜ませんか` (*issho ni ~masen ka*), `ちょっと用事があって…` (*chotto youji ga atte...*).

---

### 4.5 `n4-02` — Expressing Opinions & Comparing Anime/Media (*Opini & Membandingkan Anime/Media*)

- **Can-Do:** Express nuanced opinions (`~to omoimasu`, `~kamo shirenai`), compare adaptations (`A yori B no hou ga`), stack multiple reasons (`~shi ~shi`).
- **Speakers:** `A`: ケンジ (Kenji) | `B`: ラカ (Raka)

| Turn | Spk | Teineigo (Polite Discussion) | Futsuukei (Casual Fan Chat) | EN Pivot & Natural ID |
| :-- | :-- | :-- | :-- | :-- |
| **1** | A | <ruby>今期<rt>こんき</rt></ruby>のアニメ、テレビ<ruby>版<rt>ばん</rt></ruby>と<ruby>原作<rt>げんさく</rt></ruby>のマンガはどちらが<ruby>好<rt>す</rt></ruby>きですか。<br>*Konki no anime, terebiban to gensaku no manga wa dochira ga suki desu ka.* | <ruby>今期<rt>こんき</rt></ruby>のアニメ、テレビ<ruby>版<rt>ばん</rt></ruby>と<ruby>原作<rt>げんさく</rt></ruby>マンガどっちが<ruby>好<rt>す</rt></ruby>き？<br>*Konki no anime, terebiban to gensaku manga docchi ga suki?* | **EN:** For this season's show, do you prefer the TV anime or the original manga?<br>**ID:** Untuk seri musim ini, lebih suka versi anime TV atau manga aslinya? |
| **2** | B | <ruby>原作<rt>げんさく</rt></ruby>よりアニメのほうが<ruby>迫力<rt>はくりょく</rt></ruby>があると<ruby>思<rt>おも</rt></ruby>います。<ruby>作画<rt>さくが</rt></ruby>もきれいだし、<ruby>音楽<rt>おんがく</rt></ruby>も<ruby>最高<rt>さいこう</rt></ruby>なんです。<br>*Gensaku yori anime no hou ga hakuryoku ga aru to omoimasu. Sakuga mo kirei da shi, ongaku mo saikou nandesu.* | <ruby>原作<rt>げんさく</rt></ruby>よりアニメのほうが<ruby>迫力<rt>はくりょく</rt></ruby>あると<ruby>思<rt>おも</rt></ruby>うよ。<ruby>作画<rt>さくが</rt></ruby>もきれいだし、<ruby>音楽<rt>おんがく</rt></ruby>も<ruby>最高<rt>さいこう</rt></ruby>なんだよね。<br>*Gensaku yori anime no hou ga hakuryoku aru to omou yo. Sakuga mo kirei da shi, ongaku mo saikou nanda yo ne.* | **EN:** I think the anime has more impact than the manga. The animation is gorgeous and the soundtrack is awesome too.<br>**ID:** Menurutku animenya lebih nendang dibanding manganya. Animasi (*sakuga*)-nya bagus, musiknya juga juara banget. |
| **3** | A | たしかに！でも、<ruby>話<rt>はなし</rt></ruby>の<ruby>展開<rt>てんかい</rt></ruby>は<ruby>少<rt>すこ</rt></ruby>し<ruby>早<rt>はや</rt></ruby>いかもしれませんね。<br>*Tashika ni! Demo, hanashi no tenkai wa sukoshi hayai kamo shiremasen ne.* | たしかに！でも、<ruby>話<rt>はなし</rt></ruby>の<ruby>展開<rt>てんかい</rt></ruby>はちょっと<ruby>早<rt>はや</rt></ruby>いかもね。<br>*Tashika ni! Demo, hanashi no tenkai wa chotto hayai kamo ne.* | **EN:** True! Though the story pacing might be a little fast.<br>**ID:** Bener juga sih! Cuma alur ceritanya mungkin agak terlalu cepat ya. |
| **4** | B | そうですね。<ruby>細<rt>こま</rt></ruby>かい<ruby>伏線<rt>ふくせん</rt></ruby>を<ruby>知<rt>し</rt></ruby>りたいなら、<ruby>原作<rt>げんさく</rt></ruby>も<ruby>読<rt>よ</rt></ruby>んだほうがいいと<ruby>思<rt>おも</rt></ruby>います。<br>*Sou desu ne. Komakai fukusen o shiritai nara, gensaku mo yonda hou ga ii to omoimasu.* | そうだね。<ruby>細<rt>こま</rt></ruby>かい<ruby>伏線<rt>ふくせん</rt></ruby>を<ruby>知<rt>し</rt></ruby>りたいなら、<ruby>原作<rt>げんさく</rt></ruby>も<ruby>読<rt>よ</rt></ruby>んだほうがいいかも。<br>*Sou da ne. Komakai fukusen o shiritai nara, gensaku mo yonda hou ga ii kamo.* | **EN:** Agreed. If you want to catch the subtle foreshadowing, reading the manga too is worth it.<br>**ID:** Iya sih. Kalau mau nangkep petunjuk cerita (*foreshadowing*) detailnya, memang lebih enak baca manganya juga. |

- **Anime-Bridge Warning:** `[safe-everywhere]` Menggunakan `〜かもしれない` (`〜かも`) saat mengkritik karya membuat pendapatmu terdengar objektif dan santun, bukan menyerang selera orang lain.
- **Compressed EN Roleplay Prompt:** `Role: Kenji (anime/manga enthusiast). Level: JLPT N4. Ask learner to compare an anime vs its manga/novel (using ~yori ~no hou ga and ~shi ~shi). Gently introduce one counterpoint about fast pacing. Keep JA <= 2 sentences. Strict pipe format.`
- **Tier-5 Fallback 3-Turn Flow:** T1 Compare anime vs manga (`原作よりアニメのほうが〜`) → T2 Stack 2 strengths (`作画もきれいだし、音楽も最高`) → T3 Acknowledge pacing & recommend (`展開は早いかも、原作も読んだほうがいい`).
- **Starter SRS (3):** `原作` (*gensaku*), `作画` (*sakuga*), `〜し、〜し` (*~shi, ~shi*).

---

### 4.6 `n4-03` — Health, Clinic & Minor Emergencies (*Kesehatan, Klinik & Kondisi Darurat*)

- **Can-Do:** Explain symptoms clearly at a pharmacy/clinic; understand dosage obligation (`~nakereba narimasen`) and recovery advice (`~hou ga ii`).
- **Speakers:** `A`: ナディア (Nadia) | `B`: 薬剤師 (Yakuzaishi — Pharmacist)

| Turn | Spk | Teineigo (Pharmacy / Clinic Real-World) | Futsuukei (Telling a Close Friend) | EN Pivot & Natural ID |
| :-- | :-- | :-- | :-- | :-- |
| **1** | A | すみません、<ruby>昨日<rt>きのう</rt></ruby>から<ruby>喉<rt>のど</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>くて、<ruby>少<rt>すこ</rt></ruby>し<ruby>熱<rt>ねつ</rt></ruby>もあるんです。<br>*Sumimasen, kinou kara nodo ga itakute, sukoshi netsu mo aru ndesu.* | <ruby>昨日<rt>きのう</rt></ruby>から<ruby>喉<rt>のど</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>くて、ちょっと<ruby>熱<rt>ねつ</rt></ruby>もあるんだよね…。<br>*Kinou kara nodo ga itakute, chotto netsu mo aru nda yo ne...* | **EN:** Excuse me, my throat has hurt since yesterday and I also have a slight fever.<br>**ID:** Permisi, sejak kemarin tenggorokan saya sakit dan agak demam juga. |
| **2** | B | それはお<ruby>辛<rt>つら</rt></ruby>いですね。お<ruby>薬<rt>くすり</rt></ruby>のアレルギーはありますか。<br>*Sore wa otsurai desu ne. Okusuri no arerugii wa arimasu ka.* | それはつらいね。<ruby>薬<rt>くすり</rt></ruby>のアレルギーってある？<br>*Sore wa tsurai ne. Kusuri no arerugii tte aru?* | **EN:** That sounds rough. Do you have any medication allergies?<br>**ID:** Kasihan ya, pasti tidak nyaman. Apakah ada alergi obat? |
| **3** | A | いいえ、ありません。この<ruby>薬<rt>くすり</rt></ruby>はいつ<ruby>飲<rt>の</rt></ruby>めばいいですか。<br>*Iie, arimasen. Kono kusuri wa itsu nomeba ii desu ka.* | ううん、ないよ。この<ruby>薬<rt>くすり</rt></ruby>っていつ<ruby>飲<rt>の</rt></ruby>めばいい？<br>*Uun, nai yo. Kono kusuri tte itsu nomeba ii?* | **EN:** No, I don't. When should I take this medicine?<br>**ID:** Tidak ada. Obat ini sebaiknya diminum kapan ya? |
| **4** | B | <ruby>食後<rt>しょくご</rt></ruby>に1<ruby>日<rt>にち</rt></ruby>3<ruby>回<rt>かい</rt></ruby><ruby>飲<rt>の</rt></ruby>まなければなりません。<ruby>今日<rt>きょう</rt></ruby>は<ruby>早<rt>はや</rt></ruby>めに<ruby>休<rt>やす</rt></ruby>んだほうがいいですよ。<br>*Shokugo ni ichinichi sankai nomanakereba narimasen. Kyou wa hayame ni yasunda hou ga ii desu yo.* | ごはんのあとに1<ruby>日<rt>にち</rt></ruby>3<ruby>回<rt>かい</rt></ruby><ruby>飲<rt>の</rt></ruby>まなきゃダメだよ。<ruby>今日<rt>きょう</rt></ruby>は<ruby>早<rt>はや</rt></ruby>く<ruby>休<rt>やす</rt></ruby>んだほうがいいよ。<br>*Gohan no ato ni ichinichi sankai nomanakya dame da yo. Kyou wa hayaku yasunda hou ga ii yo.* | **EN:** You must take it three times a day after meals. You'd better get some rest early today.<br>**ID:** Harus diminum 3 kali sehari setelah makan. Hari ini sebaiknya istirahat lebih awal ya. |

- **Anime-Bridge Warning:** `[safe-everywhere]` Di Jepang, minum obat memakai kata kerja `飲む` (*nomu* = minum, bukan *taberu*). Kenali kontraksi kasual `〜なければならない` → `〜なきゃ` yang super sering muncul di anime!
- **Compressed EN Roleplay Prompt:** `Role: Neighborhood Japanese pharmacist (polite, caring). Level: JLPT N4 teineigo. Ask symptoms, check allergies, explain 3x/day after-meal dosage (~nakereba narimasen) and give rest advice (~hou ga ii). Keep JA <= 2 sentences. Strict pipe format.`
- **Tier-5 Fallback 3-Turn Flow:** T1 Describe symptoms (`喉が痛くて熱があります`) → T2 Confirm allergies (`アレルギーはありません`) → T3 Confirm dosage & thank (`食後に飲みます。ありがとうございます`).
- **Starter SRS (3):** `喉が痛い` (*nodo ga itai*), `〜なければなりません` (*~nakereba narimasen*), `〜たほうがいい` (*~ta hou ga ii*).

---

### 4.7 `n4-04` — Travel, Hotel & Booking Problems (*Perjalanan, Hotel & Masalah Reservasi*)

- **Can-Do:** Express an accidental mistake politely (`~te shimaimashita`); request a room change or luggage storage (`~rareru` potential / `azukete mo ii desu ka`).
- **Speakers:** `A`: ディマス (Dimas) | `B`: フロントスタッフ (Hotel Front Desk)

| Turn | Spk | Teineigo (Hotel Counter Standard) | Futsuukei (Telling Your Travel Buddy) | EN Pivot & Natural ID |
| :-- | :-- | :-- | :-- | :-- |
| **1** | A | すみません、<ruby>禁煙<rt>きんえん</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>を<ruby>頼<rt>たの</rt></ruby>んだつもりが、<ruby>喫煙<rt>きつえん</rt></ruby>で<ruby>予約<rt>よやく</rt></ruby>してしまいました。<br>*Sumimasen, kin'en no heya o tanonda tsumori ga, kitsuen de yoyaku shite shimaimashita.* | やばい、<ruby>禁煙<rt>きんえん</rt></ruby>のつもりが<ruby>喫煙<rt>きつえん</rt></ruby><ruby>部屋<rt>べや</rt></ruby>を<ruby>予約<rt>よやく</rt></ruby>しちゃった！<br>*Yabai, kin'en no tsumori ga kitsuen beya o yoyaku shichatta!* | **EN:** Excuse me, I meant to book a non-smoking room, but accidentally booked a smoking room.<br>**ID:** Permisi, niatnya pesan kamar bebas rokok, tapi malah terpesan kamar merokok. |
| **2** | B | お<ruby>調<rt>しら</rt></ruby>べいたします。<ruby>空<rt>あ</rt></ruby>きがあれば<ruby>変更<rt>へんこう</rt></ruby>できますので、<ruby>少々<rt>しょうしょう</rt></ruby>お<ruby>待<rt>ま</rt></ruby>ちください。<br>*Oshirabe itashimasu. Aki ga areba henkou dekimasu node, shoushou omachi kudasai.* | <ruby>調<rt>しら</rt></ruby>べてみるね。<ruby>空<rt>あ</rt></ruby>いてたら<ruby>変<rt>か</rt></ruby>えられるから、ちょっと<ruby>待<rt>ま</rt></ruby>ってね。<br>*Shirabete miru ne. Aitetara kaerareru kara, chotto matte ne.* | **EN:** Let me check for you. If we have availability we can change it, so please wait a moment.<br>**ID:** Saya cek dulu ya. Kalau ada yang kosong bisa diganti, mohon tunggu sebentar. |
| **3** | B | お<ruby>待<rt>ま</rt></ruby>たせしました。<ruby>禁煙<rt>きんえん</rt></ruby>ルームに<ruby>変更<rt>へんこう</rt></ruby>できました。<br>*Omatase shimashita. Kin'en ruumu ni henkou dekimashita.* | <ruby>待<rt>ま</rt></ruby>たせたね！<ruby>禁煙<rt>きんえん</rt></ruby>ルームに<ruby>変<rt>か</rt></ruby>えられたよ。<br>*Mataseta ne! Kin'en ruumu ni kaerareta yo.* | **EN:** Thank you for waiting. We were able to switch you to a non-smoking room.<br>**ID:** Terima kasih sudah menunggu. Sudah berhasil diganti ke kamar bebas rokok. |
| **4** | A | <ruby>本当<rt>ほんとう</rt></ruby>にありがとうございます！チェックインまで<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>預<rt>あず</rt></ruby>けてもいいですか。<br>*Hontou ni arigatou gozaimasu! Chekkuin made nimotsu o azukete mo ii desu ka.* | ありがとう！チェックインまで<ruby>荷物<rt>にもつ</rt></ruby><ruby>預<rt>あず</rt></ruby>けていい？<br>*Arigatou! Chekkuin made nimotsu azukete ii?* | **EN:** Thank you so much! May I leave my luggage here until check-in?<br>**ID:** Terima kasih banyak! Boleh saya titipkan koper dulu sampai jam *check-in*? |

- **Anime-Bridge Warning:** `[rude-to-strangers]` `〜てしまいました` (menyesal/tak sengaja) di percakapan santai & anime selalu luluh jadi `〜ちゃった` (`予約しちゃった`). Di resepsionis hotel, wajib pakai `〜てしまいました` penuh!
- **Compressed EN Roleplay Prompt:** `Role: Kyoto hotel front-desk clerk (polite keigo). Level: JLPT N4. Learner accidentally booked a smoking room instead of non-smoking. Confirm availability, switch room, and gladly accept pre-check-in luggage storage. Keep JA <= 2 sentences. Strict pipe format.`
- **Tier-5 Fallback 3-Turn Flow:** T1 Report booking error (`間違えて予約してしまいました`) → T2 Ask if change is possible (`禁煙に変更できますか`) → T3 Ask luggage storage (`荷物を預けてもいいですか`).
- **Starter SRS (3):** `〜てしまいました` (*~te shimaimashita*), `禁煙` (*kin'en*), `荷物を預ける` (*nimotsu o azukeru*).

---

### 4.8 `n3-02` — Explaining Reasons, News & Culture (*Menjelaskan Alasan, Berita & Budaya*)

- **Can-Do:** Contrast intentional goal (`~tame ni`) vs potential/state purpose (`~you ni`); draw logical conclusions (`~wake da`); explain Indonesian–Japanese cultural differences clearly.
- **Speakers:** `A`: ユイ (Yui — curious Japanese colleague) | `B`: ラカ (Raka)

| Turn | Spk | Teineigo (Natural Adult Polite) | Futsuukei (Casual Colleague Chat) | EN Pivot & Natural ID |
| :-- | :-- | :-- | :-- | :-- |
| **1** | A | <ruby>最近<rt>さいきん</rt></ruby>、インドネシアのカフェで<ruby>仕事<rt>しごと</rt></ruby>をする<ruby>人<rt>ひと</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えていると<ruby>聞<rt>き</rt></ruby>きましたが、<ruby>本当<rt>ほんとう</rt></ruby>ですか。<br>*Saikin, Indoneshia no kafe de shigoto o suru hito ga fuete iru to kikimashita ga, hontou desu ka.* | <ruby>最近<rt>さいきん</rt></ruby>、インドネシアのカフェで<ruby>仕事<rt>しごと</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えてるって<ruby>聞<rt>き</rt></ruby>いたけど、<ruby>本当<rt>ほんとう</rt></ruby>？<br>*Saikin, Indoneshia no kafe de shigoto suru hito ga fueteru tte kiita kedo, hontou?* | **EN:** I heard more people in Indonesia are working from cafes lately—is that true?<br>**ID:** Dengar-dengar belakangan makin banyak orang kerja dari kafe di Indonesia, beneran? |
| **2** | B | はい、リモートワークが<ruby>広<rt>ひろ</rt></ruby>まった<ruby>結果<rt>けっか</rt></ruby>、<ruby>集中<rt>しゅうちゅう</rt></ruby>するためにカフェを<ruby>使<rt>つか</rt></ruby>う<ruby>人<rt>ひと</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いんです。<br>*Hai, rimooto waaku ga hiromatta kekka, shuuchuu suru tame ni kafe o tsukau hito ga ooi ndesu.* | うん、リモートワークが<ruby>広<rt>ひろ</rt></ruby>まったせいか、<ruby>集中<rt>しゅうちゅう</rt></ruby>するためにカフェを<ruby>使<rt>つか</rt></ruby>う<ruby>人<rt>ひと</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いんだよね。<br>*Un, rimooto waaku ga hiromatta sei ka, shuuchuu suru tame ni kafe o tsukau hito ga ooi nda yo ne.* | **EN:** Yes—as a result of remote work spreading, lots of people use cafes in order to focus.<br>**ID:** Iya, karena *remote work* makin meluas, banyak yang pakai kafe biar bisa fokus kerja. |
| **3** | A | なるほど！だからWi-Fiや<ruby>電源<rt>でんげん</rt></ruby>が<ruby>充実<rt>じゅうじつ</rt></ruby>しているお<ruby>店<rt>みせ</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いわけですね。<br>*Naruhodo! Dakara waifai ya dengen ga juujitsu shite iru omise ga ooi wake desu ne.* | なるほど！だからWi-Fiとか<ruby>電源<rt>でんげん</rt></ruby>が<ruby>充実<rt>じゅうじつ</rt></ruby>してるお<ruby>店<rt>みせ</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いわけだね。<br>*Naruhodo! Dakara waifai toka dengen ga juujitsu shiteru omise ga ooi wake da ne.* | **EN:** Ah, I see! So that explains why so many cafes have great Wi-Fi and power outlets.<br>**ID:** Oh pantas! Itu sebabnya banyak kafe yang fasilitas Wi-Fi dan colokannya lengkap ya. |
| **4** | B | そうなんです。<ruby>長<rt>なが</rt></ruby>くいても<ruby>快適<rt>かいてき</rt></ruby>に<ruby>過<rt>す</rt></ruby>ごせるように、<ruby>席<rt>せき</rt></ruby>も<ruby>広<rt>ひろ</rt></ruby>めに<ruby>作<rt>つく</rt></ruby>られています。<br>*Sou nandesu. Nagaku ite mo kaiteki ni sugoseru you ni, seki mo hirome ni tsukurarete imasu.* | そうなんだ。<ruby>長<rt>なが</rt></ruby>くいても<ruby>快適<rt>かいてき</rt></ruby>に<ruby>過<rt>す</rt></ruby>ごせるように、<ruby>席<rt>せき</rt></ruby>も<ruby>広<rt>ひろ</rt></ruby>めに<ruby>作<rt>つく</rt></ruby>られてるよ。<br>*Sou nanda. Nagaku ite mo kaiteki ni sugoseru you ni, seki mo hirome ni tsukurareteru yo.* | **EN:** Exactly. Seats are even made roomier so that people can stay comfortably for hours.<br>**ID:** Betul. Supaya tetap nyaman meski duduk lama, kursinya juga dibuat lebih lega. |

- **Anime-Bridge Warning:** `[safe-everywhere]` Kunci tata bahasa N3: `〜ために` menempel pada kata kerja kehendak/tujuan sadar (*shuuchuu suru tame ni* = demi fokus), sedangkan `〜ように` menempel pada bentuk potensial/keadaan (*sugoseru you ni* = agar bisa nyaman).
- **Compressed EN Roleplay Prompt:** `Role: Yui (curious Japanese coworker interested in Indonesia). Level: JLPT N3. Ask learner to explain an Indonesian daily habit, food, or work-from-cafe trend using ~tame ni, ~you ni, and respond with 'dakara ~wake desu ne'. Keep JA <= 2 sentences. Strict pipe format.`
- **Tier-5 Fallback 3-Turn Flow:** T1 Explain cause with `〜ために` → T2 Elaborate facility design with `〜ように` → T3 Compare Indonesia vs Japan with `〜に比べて`.
- **Starter SRS (3):** `〜ために` (*~tame ni*), `〜ように` (*~you ni*), `〜わけですね` (*~wake desu ne*).

---

### 4.9 `n3-04` — Storytelling Past Experiences & Nuances (*Bercerita Pengalaman & Nuansa Percakapan*)

- **Can-Do:** Narrate a personal mishap with timing nuances (`~tsumori datta no ni`, `~ta tokoro`, `~ppanashi`) and respond actively with natural *aizuchi*.
- **Speakers:** `A`: アンディ (Andi) | `B`: ケンジ (Kenji)

| Turn | Spk | Teineigo (Polite Story Sharing) | Futsuukei (Animated Friend Story) | EN Pivot & Natural ID |
| :-- | :-- | :-- | :-- | :-- |
| **1** | A | <ruby>昨日<rt>きのう</rt></ruby>、<ruby>急行<rt>きゅうこう</rt></ruby>に<ruby>乗<rt>の</rt></ruby>ったつもりだったのに、<ruby>気<rt>き</rt></ruby>がついたら<ruby>逆方向<rt>ぎゃくほうこう</rt></ruby>の<ruby>電車<rt>でんしゃ</rt></ruby>だったんです。<br>*Kinou, kyuukou ni notta tsumori datta no ni, ki ga tsuitara gyaku houkou no densha datta ndesu.* | <ruby>昨日<rt>きのう</rt></ruby>、<ruby>急行<rt>きゅうこう</rt></ruby>に<ruby>乗<rt>の</rt></ruby>ったつもりだったのに、<ruby>気<rt>き</rt></ruby>がついたら<ruby>逆方向<rt>ぎゃくほうこう</rt></ruby>の<ruby>電車<rt>でんしゃ</rt></ruby>だったんだよ。<br>*Kinou, kyuukou ni notta tsumori datta no ni, ki ga tsuitara gyaku houkou no densha datta nda yo.* | **EN:** Yesterday I thought I'd boarded the express train, only to realize I was heading the wrong way!<br>**ID:** Kemarin kukira sudah naik kereta ekspres, eh pas sadar ternyata arahnya kebalik! |
| **2** | B | うわあ、それは<ruby>大変<rt>たいへん</rt></ruby>でしたね！しかも<ruby>急<rt>いそ</rt></ruby>いでいたんですよね。<br>*Uwaa, sore wa taihen deshita ne! Shikamo isoide ita ndesu yo ne.* | うわあ、それは<ruby>大変<rt>たいへん</rt></ruby>だったね！しかも<ruby>急<rt>いそ</rt></ruby>いでたんでしょ？<br>*Uwaa, sore wa taihen datta ne! Shikamo isoideta ndesho?* | **EN:** Oh no, that must have been stressful! And you were in a hurry too, right?<br>**ID:** Waduh, repot banget dong! Mana lagi buru-buru kan? |
| **3** | A | そうなんです。<ruby>駅員<rt>えきいん</rt></ruby>さんに<ruby>聞<rt>き</rt></ruby>いたところ、<ruby>次<rt>つぎ</rt></ruby>の<ruby>駅<rt>えき</rt></ruby>で<ruby>乗<rt>の</rt></ruby>り<ruby>換<rt>か</rt></ruby>えれば<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>うと<ruby>分<rt>わ</rt></ruby>かりました。<br>*Sou nandesu. Ekiin-san ni kiita tokoro, tsugi no eki de norikaereba ma ni au to wakarimashita.* | そうなんだよ。<ruby>駅員<rt>えきいん</rt></ruby>さんに<ruby>聞<rt>き</rt></ruby>いてみたら、<ruby>次<rt>つぎ</rt></ruby>の<ruby>駅<rt>えき</rt></ruby>で<ruby>乗<rt>の</rt></ruby>り<ruby>換<rt>か</rt></ruby>えれば<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>うって<ruby>分<rt>わ</rt></ruby>かったんだ。<br>*Sou nanda yo. Ekiin-san ni kiite mitara, tsugi no eki de norikaereba ma ni au tte wakatta nda.* | **EN:** Right! When I asked the station staff, I learned I could still make it if I transferred at the next stop.<br>**ID:** Iya bener. Pas kutanya petugas stasiun, ternyata masih keburu kalau pindah di stasiun berikutnya. |
| **4** | B | よかったですね！あ、<ruby>私<rt>わたし</rt></ruby>もよくイヤホンをつけっぱなしで<ruby>乗<rt>の</rt></ruby>り<ruby>過<rt>す</rt></ruby>ごすんですよ。<br>*Yokatta desu ne! A, watashi mo yoku iyahon o tsukeppanashi de norisugosu ndesu yo.* | よかったじゃん！あ、<ruby>俺<rt>おれ</rt></ruby>もよくイヤホンつけっぱなしで<ruby>乗<rt>の</rt></ruby>り<ruby>過<rt>す</rt></ruby>ごすんだよね。<br>*Yokatta jan! A, ore mo yoku iyahon tsukeppanashi de norisugosu nda yo ne.* | **EN:** What a relief! Actually, I often miss my stop too from leaving my earphones plugged in.<br>**ID:** Syukurlah! Eh, aku juga sering kebablasan stasiun gara-gara kelamaan pasang *earphone* lho. |

- **Anime-Bridge Warning:** `[safe-everywhere]` `〜たところ` (ketika dicoba/ditanyakan, hasilnya ternyata ~) terdengar rapi untuk cerita sopan, sementara `〜てみたら` lebih santai. `〜っぱなし` (dibiarkan terus dalam keadaan itu) sangat sering dipakai di percakapan harian & anime!
- **Compressed EN Roleplay Prompt:** `Role: Kenji (engaged Japanese listener giving natural aizuchi). Level: JLPT N3. Ask learner to tell a small travel/daily mishap story. Prompt them to use ~tsumori datta no ni, ~ta tokoro, or ~ppanashi. React warmly with aizuchi. Keep JA <= 2 sentences. Strict pipe format.`
- **Tier-5 Fallback 3-Turn Flow:** T1 Set up mishap (`〜つもりだったのに`) → T2 Explain resolution (`〜たところ、間に合いました`) → T3 Share funny habit (`〜っぱなしで乗り過ごした`).
- **Starter SRS (3):** `〜つもりだったのに` (*~tsumori datta no ni*), `〜たところ` (*~ta tokoro*), `〜っぱなし` (*~ppanashi*).

---

### 4.10 `n3-05` — Debating Ideas & Anime/Manga Themes Naturally (*Diskusi & Debat Tema Anime/Manga*)

- **Can-Do:** Acknowledge an opposing perspective (`tashika ni ~ga`), avoid overgeneralizing (`~to wa kagiranai`), and contrast two dimensions cleanly (`~ni taishite`, `~ippou de`).
- **Speakers:** `A`: 美咲 (Misaki) | `B`: ディマス (Dimas)

| Turn | Spk | Teineigo (Thoughtful Adult Discussion) | Futsuukei (Late-Night Fan Debate) | EN Pivot & Natural ID |
| :-- | :-- | :-- | :-- | :-- |
| **1** | A | <ruby>原作<rt>げんさく</rt></ruby>に<ruby>忠実<rt>ちゅうじつ</rt></ruby>なアニメ<ruby>化<rt>か</rt></ruby>のほうが<ruby>良<rt>よ</rt></ruby>いと<ruby>言<rt>い</rt></ruby>われますが、ディマスさんはどう<ruby>思<rt>おも</rt></ruby>いますか。<br>*Gensaku ni chuujitsu na animeka no hou ga yoi to iwaremasu ga, Dimasu-san wa dou omoimasu ka.* | <ruby>原作<rt>げんさく</rt></ruby>に<ruby>忠実<rt>ちゅうじつ</rt></ruby>なアニメ<ruby>化<rt>か</rt></ruby>のほうが<ruby>良<rt>よ</rt></ruby>いって<ruby>言<rt>い</rt></ruby>うけど、ディマスはどう<ruby>思<rt>おも</rt></ruby>う？<br>*Gensaku ni chuujitsu na animeka no hou ga ii tte iu kedo, Dimasu wa dou omou?* | **EN:** People say anime adaptations faithful to the source material are better—what do you think, Dimas?<br>**ID:** Orang sering bilang adaptasi anime yang setia sama karya asli lebih bagus, menurut Dimas gimana? |
| **2** | B | たしかに<ruby>原作<rt>げんさく</rt></ruby>の<ruby>良<rt>よ</rt></ruby>さを<ruby>守<rt>まも</rt></ruby>るのは<ruby>大切<rt>たいせつ</rt></ruby>ですが、<ruby>忠実<rt>ちゅうじつ</rt></ruby>であれば<ruby>必<rt>かなら</rt></ruby>ず<ruby>面白<rt>おもしろ</rt></ruby>いとは<ruby>限<rt>かぎ</rt></ruby>らないと<ruby>思<rt>おも</rt></ruby>います。<br>*Tashika ni gensaku no yosa o mamoru no wa taisetsu desu ga, chuujitsu de areba kanarazu omoshiroi to wa kagiranai to omoimasu.* | たしかに<ruby>原作<rt>げんさく</rt></ruby>の<ruby>良<rt>よ</rt></ruby>さを<ruby>守<rt>まも</rt></ruby>るのは<ruby>大事<rt>だいじ</rt></ruby>だけど、<ruby>忠実<rt>ちゅうじつ</rt></ruby>なら<ruby>絶対<rt>ぜったい</rt></ruby><ruby>面白<rt>おもしろ</rt></ruby>いとは<ruby>限<rt>かぎ</rt></ruby>らないと<ruby>思<rt>おも</rt></ruby>うんだよね。<br>*Tashika ni gensaku no yosa o mamoru no wa daiji da kedo, chuujitsu nara zettai omoshiroi to wa kagiranai to omou nda yo ne.* | **EN:** Preserving what makes the source great definitely matters, but being faithful doesn't necessarily guarantee a good show.<br>**ID:** Memang penting sih menjaga keunggulan karya aslinya, tapi setia banget pun belum tentu otomatis seru menurutku. |
| **3** | A | なるほど。マンガは<ruby>自分<rt>じぶん</rt></ruby>のペースで<ruby>読<rt>よ</rt></ruby>めるのに<ruby>対<rt>たい</rt></ruby>して、アニメは<ruby>音<rt>おと</rt></ruby>や<ruby>間<rt>ま</rt></ruby>で<ruby>表現<rt>ひょうげん</rt></ruby>しますからね。<br>*Naruhodo. Manga wa jibun no peesu de yomeru no ni taishite, anime wa oto ya ma de hyougen shimasu kara ne.* | なるほどね。マンガは<ruby>自分<rt>じぶん</rt></ruby>のペースで<ruby>読<rt>よ</rt></ruby>めるのに<ruby>対<rt>たい</rt></ruby>して、アニメは<ruby>音<rt>おと</rt></ruby>とか<ruby>間<rt>ま</rt></ruby>で<ruby>見<rt>み</rt></ruby>せるもんね。<br>*Naruhodo ne. Manga wa jibun no peesu de yomeru no ni taishite, anime wa oto toka ma de miseru mon ne.* | **EN:** Good point. Whereas manga lets you read at your own pace, anime tells stories through sound and timing.<br>**ID:** Masuk akal. Kalau manga bisa dibaca sesuai ritme sendiri, sebaliknya anime bercerita lewat suara dan jeda adegan (*ma*). |
| **4** | B | その<ruby>通<rt>とお</rt></ruby>りです。<ruby>大胆<rt>だいたん</rt></ruby>なアレンジが<ruby>評価<rt>ひょうか</rt></ruby>される<ruby>一方<rt>いっぽう</rt></ruby>で、ファンの<ruby>期待<rt>きたい</rt></ruby>を<ruby>裏切<rt>うらぎ</rt></ruby>るリスクもありますね。<br>*Sono toori desu. Daitan na arenji ga hyouka sareru ippou de, fan no kitai o uragiru risuku mo arimasu ne.* | ほんとそれ！<ruby>大胆<rt>だいたん</rt></ruby>なアレンジが<ruby>評価<rt>ひょうか</rt></ruby>される<ruby>一方<rt>いっぽう</rt></ruby>で、ファンの<ruby>期待<rt>きたい</rt></ruby>を<ruby>裏切<rt>うらぎ</rt></ruby>るリスクもあるよね。<br>*Honto sore! Daitan na arenji ga hyouka sareru ippou de, fan no kitai o uragiru risuku mo aru yo ne.* | **EN:** Exactly. While bold rewrites can earn praise, they also carry the risk of letting fans down.<br>**ID:** Persis! Di satu sisi perubahan berani bisa dipuji, tapi di sisi lain ada risiko mengecewakan ekspektasi penggemar. |

- **Anime-Bridge Warning:** `[safe-everywhere]` Pola debat dewasa Jepang selalu mulai dengan mengakui poin lawan (`たしかに〜ですが`) sebelum menyanggah (`〜とは限らない`). Di ragam kasual, `その通りです` berubah sangat natural jadi `ほんとそれ！` ("bener banget tuh!").
- **Compressed EN Roleplay Prompt:** `Role: Misaki (thoughtful Japanese anime/manga critic peer). Level: JLPT N3. Debate faithful adaptations vs original anime endings. Encourage learner to use tashika ni ~ga, ~to wa kagiranai, ~ni taishite, or ~ippou de. Keep JA <= 2 sentences. Strict pipe format.`
- **Tier-5 Fallback 3-Turn Flow:** T1 Nuance the claim (`たしかに〜ですが、〜とは限らない`) → T2 Contrast media (`マンガに対して、アニメは〜`) → T3 Balance pros/cons (`〜一方で、〜リスクもある`).
- **Starter SRS (3):** `〜とは限らない` (*~to wa kagiranai*), `〜に対して` (*~ni taishite*), `〜一方で` (*~ippou de*).

---

## 5. Static Pre-Segmented Dictionary Seed Schema (`dictionary.json`)

### 5.1 TypeScript Schema (`src/types/dictionary.ts`)

```ts
export type DictJlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1' | null;

export interface KanjiBreakdownItem {
  /** Single Joyo/common kanji character */
  char: string;
  /** Katakana on'yomi readings (curated common subset from KANJIDIC2) */
  readings_on: string[];
  /** Hiragana kun'yomi readings */
  readings_kun: string[];
  meaning_en: string;
  meaning_id: string;
  /** Japanese shinjitai stroke count (matches KANJIDIC2 / KanjiVG) */
  strokes: number;
  jlpt: DictJlptLevel;
}

export interface DictionaryRegisterNote {
  tag: 'neutral' | 'polite' | 'keigo' | 'casual' | 'anime-caution';
  en: string;
  id: string;
}

export interface DictionaryExample {
  ja: string;
  reading: string;
  romaji: string;
  en: string;
  id: string;
}

export interface DictionaryEntry {
  /** Stable lookup key referenced by TokenSegment.dictId (e.g., "w_obentou") */
  id: string;
  /** Canonical written surface form */
  surface: string;
  /** Hiragana/katakana reading */
  reading: string;
  /** Modified Hepburn ASCII romaji */
  romaji: string;
  jlpt: DictJlptLevel;
  /** Compact POS tags (e.g., "noun", "v5u", "v1", "adj-i", "adj-na", "expr", "adv", "prt") */
  pos: string[];
  /** Concise English gloss (curated from JMdict CC BY-SA 4.0) */
  gloss_en: string;
  /** Original JapsEasy natural Indonesian gloss (never copied from third-party copyrighted ID packs) */
  gloss_id: string;
  /** Kanji decomposition (empty array for kana-only words) */
  kanji_breakdown: KanjiBreakdownItem[];
  register_note: DictionaryRegisterNote;
  /** Original JapsEasy example sentence */
  example: DictionaryExample;
  /** Optional Tokyo pitch accent downstep integer for P2 Kanjium integration (null in MVP) */
  pitch_accent?: number | null;
}

export interface DictionaryBundle {
  schemaVersion: '1.0.0';
  generatedAt: string;
  totalEntries: number;
  licenseRef: '/credits';
  /** Keyed map for O(1) instant Tap-to-Lookup by dictId */
  entries: Record<string, DictionaryEntry>;
}
```

### 5.2 Size Budget, Cloudflare 25 MiB Margin & `< 50 ms` Client Lookup Architecture

| Scale Stage | Entry Count | Uncompressed JSON | Brotli / Gzip Over Edge | Cloudflare 25 MiB Limit Margin | Client-Side Lookup Latency | Worker Calls |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| **MVP Seed (N5–N3 Curated)** | 300–600 core lesson terms | ~180–360 KB | **~35–70 KB** | **< 1.5%** of 25 MiB | **< 1 ms** (`Map.get(dictId)`) | **0** |
| **MVP Full N5–N3 Explorer** | ~3,500 JLPT N5–N3 terms | ~2.1 MB | **~380 KB** | **< 8.5%** of 25 MiB | **< 5 ms** (O(1) key + prefix index) | **0** |
| **P1 Full JMdict Common Subset** | 23,119 common words (PRD §2) | ~13.8 MB *(shard into `n5-n3.json` + `common-ext.json` ≤ 6 MB each)* | **~2.4 MB total** | **< 24%** per file (well under 25 MiB) | **< 15 ms** (lazy-loaded Web Worker / cached IndexedDB) | **0** |

**Client Lookup Execution Flow (Zero Worker Invocations):**
1. App loads `/data/dictionary.json` once from Cloudflare Pages static edge (unlimited free requests) and caches it offline via PWA Service Worker (`Cache-First` strategy with content-hash busting).
2. On lesson tap (`TokenSegment.dictId`), UI resolves `dictionaryMap.get(token.dictId)` in **O(1) (< 1 ms)** and opens the Tap-to-Lookup drawer with `surface`, `reading`, `romaji`, `jlpt` badge, `gloss_en`, `gloss_id`, `kanji_breakdown`, `register_note`, and original example + "Save to Micro-SRS" button.
3. On `/dictionary` Explorer search, client filters an in-memory normalized index (`surface`, `reading`, `romaji`, `gloss_en`, `gloss_id`, `jlpt`) in **< 12 ms** for 3,500 entries without touching `/api/*`.

### 5.3 Ready-to-Seed Starter `public/data/dictionary.json` (All 61 Referenced `dictId` Keys from §3)

Every `dictId` referenced across the 6 full seed modules in Section 3 is defined below with 100% referential integrity so Codex can validate and launch Tap-to-Lookup immediately.

```json
{
  "schemaVersion": "1.0.0",
  "generatedAt": "2026-12-31T00:00:00Z",
  "totalEntries": 61,
  "licenseRef": "/credits",
  "entries": {
    "w_sumimasen": {
      "id": "w_sumimasen",
      "surface": "すみません",
      "reading": "すみません",
      "romaji": "sumimasen",
      "jlpt": "N5",
      "pos": ["expr"],
      "gloss_en": "excuse me; pardon me; sorry; thank you (for a favor)",
      "gloss_id": "permisi; maaf; terima kasih (karena merepotkan)",
      "kanji_breakdown": [],
      "register_note": { "tag": "polite", "en": "Essential polite opener to strangers/staff. Casual: gomen / warui.", "id": "Pembuka sopan wajib ke orang asing/kasir. Kasual: gomen / warui." },
      "example": { "ja": "すみません、このお弁当をお願いします。", "reading": "すみません、このおべんとうをおねがいします。", "romaji": "Sumimasen, kono obentou o onegai shimasu.", "en": "Excuse me, this bento please.", "id": "Permisi, saya pesan bento ini ya." }
    },
    "w_kono": {
      "id": "w_kono",
      "surface": "この",
      "reading": "この",
      "romaji": "kono",
      "jlpt": "N5",
      "pos": ["adj-pn"],
      "gloss_en": "this (before a noun)",
      "gloss_id": "ini (di depan kata benda)",
      "kanji_breakdown": [],
      "register_note": { "tag": "neutral", "en": "Used across all registers before a noun.", "id": "Netral untuk semua ragam sebelum kata benda." },
      "example": { "ja": "このコーヒーは美味しいです。", "reading": "このこーひーはおいしいです。", "romaji": "Kono koohii wa oishii desu.", "en": "This coffee is delicious.", "id": "Kopi ini enak." }
    },
    "w_obentou": {
      "id": "w_obentou",
      "surface": "お弁当",
      "reading": "おべんとう",
      "romaji": "obentou",
      "jlpt": "N5",
      "pos": ["noun"],
      "gloss_en": "boxed lunch; bento",
      "gloss_id": "bekal / nasi kotak (bento)",
      "kanji_breakdown": [
        { "char": "弁", "readings_on": ["ベン"], "readings_kun": [], "meaning_en": "speech; bento", "meaning_id": "bicara; bekal", "strokes": 5, "jlpt": "N3" },
        { "char": "当", "readings_on": ["トウ"], "readings_kun": ["あ.たる"], "meaning_en": "hit; right; appropriate", "meaning_id": "tepat; kena", "strokes": 6, "jlpt": "N4" }
      ],
      "register_note": { "tag": "polite", "en": "Honorific prefix お makes 弁当 natural in daily speech.", "id": "Prefiks お membuat お弁当 terdengar natural sehari-hari." },
      "example": { "ja": "お弁当は温めますか。", "reading": "おべんとうはあたためますか。", "romaji": "Obentou wa atatamemasu ka.", "en": "Would you like the bento heated?", "id": "Apakah bentonya mau dihangatkan?" }
    },
    "w_koohii": {
      "id": "w_koohii",
      "surface": "コーヒー",
      "reading": "こーひー",
      "romaji": "koohii",
      "jlpt": "N5",
      "pos": ["noun"],
      "gloss_en": "coffee",
      "gloss_id": "kopi",
      "kanji_breakdown": [],
      "register_note": { "tag": "neutral", "en": "Loanword; ホットコーヒー (hot) / アイスコーヒー (iced).", "id": "Kata serapan; ホット (panas) / アイス (dingin)." },
      "example": { "ja": "ホットコーヒーを一つください。", "reading": "ほっとこーひーをひとつください。", "romaji": "Hotto koohii o hitotsu kudasai.", "en": "One hot coffee, please.", "id": "Minta kopi panas satu ya." }
    },
    "w_hitotsu": {
      "id": "w_hitotsu",
      "surface": "一つ",
      "reading": "ひとつ",
      "romaji": "hitotsu",
      "jlpt": "N5",
      "pos": ["noun"],
      "gloss_en": "one (general native counter)",
      "gloss_id": "satu buah (satuan umum)",
      "kanji_breakdown": [
        { "char": "一", "readings_on": ["イチ"], "readings_kun": ["ひと.つ"], "meaning_en": "one", "meaning_id": "satu", "strokes": 1, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Handy all-purpose counter for ordering food/items.", "id": "Satuan serbaguna yang aman saat memesan makanan." },
      "example": { "ja": "これを一つお願いします。", "reading": "これをひとつおねがいします。", "romaji": "Kore o hitotsu onegai shimasu.", "en": "One of these, please.", "id": "Saya pesan ini satu ya." }
    },
    "w_onegai_shimasu": {
      "id": "w_onegai_shimasu",
      "surface": "お願いします",
      "reading": "おねがいします",
      "romaji": "onegai shimasu",
      "jlpt": "N5",
      "pos": ["expr"],
      "gloss_en": "please (when requesting or ordering)",
      "gloss_id": "tolong; saya pesan ~ (permintaan sopan)",
      "kanji_breakdown": [
        { "char": "願", "readings_on": ["ガン"], "readings_kun": ["ねが.う"], "meaning_en": "wish; request", "meaning_id": "harapan; mohon", "strokes": 19, "jlpt": "N3" }
      ],
      "register_note": { "tag": "polite", "en": "Gold-standard polite request. Avoid anime 'choudai' with staff.", "id": "Standar sopan paling aman. Hindari 'choudai' ke kasir." },
      "example": { "ja": "温めをお願いします。", "reading": "あたためをおねがいします。", "romaji": "Atatame o onegai shimasu.", "en": "Please heat it up.", "id": "Tolong dihangatkan ya." }
    },
    "w_daijoubu": {
      "id": "w_daijoubu",
      "surface": "大丈夫",
      "reading": "だいじょうぶ",
      "romaji": "daijoubu",
      "jlpt": "N5",
      "pos": ["adj-na"],
      "gloss_en": "all right; fine; no thank you (polite refusal)",
      "gloss_id": "tidak apa-apa; aman; tidak usah (penolakan halus)",
      "kanji_breakdown": [
        { "char": "大", "readings_on": ["ダイ", "タイ"], "readings_kun": ["おお.きい"], "meaning_en": "big", "meaning_id": "besar", "strokes": 3, "jlpt": "N5" },
        { "char": "丈", "readings_on": ["ジョウ"], "readings_kun": ["たけ"], "meaning_en": "length; sturdy", "meaning_id": "ukuran; kuat", "strokes": 3, "jlpt": "N2" },
        { "char": "夫", "readings_on": ["フ", "フウ"], "readings_kun": ["おっと"], "meaning_en": "husband; man", "meaning_id": "suami; pria", "strokes": 4, "jlpt": "N4" }
      ],
      "register_note": { "tag": "polite", "en": "Context tip: As a reply to offers (bag, receipt), 大丈夫です means 'No thanks'.", "id": "Catatan konteks: Sebagai jawaban tawaran kantong/struk, artinya 'Tidak usah, makasih'." },
      "example": { "ja": "レジ袋は大丈夫です。", "reading": "れじぶくろはだいじょうぶです。", "romaji": "Rejibukuro wa daijoubu desu.", "en": "No bag needed, thanks.", "id": "Kantong plastiknya tidak usah." }
    },
    "w_ic_card": {
      "id": "w_ic_card",
      "surface": "ICカード",
      "reading": "あいしーかーど",
      "romaji": "aishii kaado",
      "jlpt": "N5",
      "pos": ["noun"],
      "gloss_en": "transit IC smart card (Suica, PASMO, ICOCA)",
      "gloss_id": "kartu uang elektronik transportasi (Suica, PASMO, ICOCA)",
      "kanji_breakdown": [],
      "register_note": { "tag": "neutral", "en": "Accepted at almost all Japanese konbini and trains.", "id": "Diterima di hampir semua konbini dan stasiun Jepang." },
      "example": { "ja": "ICカードで払えますか。", "reading": "あいしーかーどではらえますか。", "romaji": "Aishii kaado de haraemasu ka.", "en": "Can I pay by IC card?", "id": "Bisa bayar pakai kartu IC?" }
    },
    "w_harau": {
      "id": "w_harau",
      "surface": "払う",
      "reading": "はらう",
      "romaji": "harau",
      "jlpt": "N4",
      "pos": ["v5u"],
      "gloss_en": "to pay (potential: 払える / 払えます)",
      "gloss_id": "membayar (potensial: bisa membayar)",
      "kanji_breakdown": [
        { "char": "払", "readings_on": ["フツ"], "readings_kun": ["はら.う"], "meaning_en": "pay; clear out", "meaning_id": "bayar; menyapu", "strokes": 5, "jlpt": "N3" }
      ],
      "register_note": { "tag": "neutral", "en": "Use 〜で払えますか to check accepted payment methods.", "id": "Gunakan 〜で払えますか untuk menanyakan metode bayar." },
      "example": { "ja": "カードで払えますか。", "reading": "かーどではらえますか。", "romaji": "Kaado de haraemasu ka.", "en": "Can I pay by card?", "id": "Bisa bayar pakai kartu?" }
    },
    "w_ore": {
      "id": "w_ore",
      "surface": "俺",
      "reading": "おれ",
      "romaji": "ore",
      "jlpt": "N4",
      "pos": ["pn"],
      "gloss_en": "I; me (masculine casual pronoun)",
      "gloss_id": "gue / aku (laki-laki kasual)",
      "kanji_breakdown": [
        { "char": "俺", "readings_on": ["エン"], "readings_kun": ["おれ"], "meaning_en": "I (male casual)", "meaning_id": "aku (pria kasual)", "strokes": 10, "jlpt": "N2" }
      ],
      "register_note": { "tag": "anime-caution", "en": "Anime staple, but ONLY use with close friends. Never use with strangers, bosses, or clerks.", "id": "Sering muncul di anime, tapi HANYA untuk teman dekat. Jangan pakai ke orang baru/atasan." },
      "example": { "ja": "俺はファンタジーが好きだよ。", "reading": "おれはふぁんたじーがすきだよ。", "romaji": "Ore wa fantajii ga suki da yo.", "en": "I like fantasy.", "id": "Aku suka genre fantasi." }
    },
    "w_fantajii": {
      "id": "w_fantajii",
      "surface": "ファンタジー",
      "reading": "ふぁんたじー",
      "romaji": "fantajii",
      "jlpt": "N5",
      "pos": ["noun"],
      "gloss_en": "fantasy (genre)",
      "gloss_id": "fantasi (genre)",
      "kanji_breakdown": [],
      "register_note": { "tag": "neutral", "en": "Common genre loanword in anime/manga talks.", "id": "Kata serapan genre umum dalam obrolan anime/manga." },
      "example": { "ja": "新作のファンタジーを見ています。", "reading": "しんさくのふぁんたじーをみています。", "romaji": "Shinsaku no fantajii o mite imasu.", "en": "I'm watching a new fantasy show.", "id": "Saya sedang menonton anime fantasi baru." }
    },
    "w_toka": {
      "id": "w_toka",
      "surface": "とか",
      "reading": "とか",
      "romaji": "toka",
      "jlpt": "N4",
      "pos": ["prt"],
      "gloss_en": "things like ~; ~ and such (casual listing)",
      "gloss_id": "seperti ~; ~ dan semacamnya (santai)",
      "kanji_breakdown": [],
      "register_note": { "tag": "casual", "en": "Softer, more conversational than や or と when listing hobbies.", "id": "Lebih santai dan natural saat menyebut contoh hobi dibanding と." },
      "example": { "ja": "ファンタジーとか日常系が好き。", "reading": "ふぁんたじーとかにちじょうけいがすき。", "romaji": "Fantajii toka nichijoukei ga suki.", "en": "I like stuff like fantasy and slice-of-life.", "id": "Aku suka yang kayak fantasi atau slice-of-life." }
    },
    "w_nichijoukei": {
      "id": "w_nichijoukei",
      "surface": "日常系",
      "reading": "にちじょうけい",
      "romaji": "nichijoukei",
      "jlpt": "N3",
      "pos": ["noun"],
      "gloss_en": "slice-of-life genre",
      "gloss_id": "genre slice-of-life (keseharian)",
      "kanji_breakdown": [
        { "char": "日", "readings_on": ["ニチ", "ジツ"], "readings_kun": ["ひ"], "meaning_en": "day; sun", "meaning_id": "hari; matahari", "strokes": 4, "jlpt": "N5" },
        { "char": "常", "readings_on": ["ジョウ"], "readings_kun": ["つね"], "meaning_en": "usual; ordinary", "meaning_id": "biasa; sehari-hari", "strokes": 11, "jlpt": "N3" },
        { "char": "系", "readings_on": ["ケイ"], "readings_kun": [], "meaning_en": "system; genre/type", "meaning_id": "aliran; tipe", "strokes": 7, "jlpt": "N2" }
      ],
      "register_note": { "tag": "neutral", "en": "Authentic Japanese anime/manga fandom term for cozy everyday stories.", "id": "Istilah otentik Jepang untuk genre cerita keseharian yang santai." },
      "example": { "ja": "疲れた日は日常系を見ます。", "reading": "つかれたひはにちじょうけいをみます。", "romaji": "Tsukareta hi wa nichijoukei o mimasu.", "en": "On tiring days I watch slice-of-life.", "id": "Kalau lagi capek aku nonton anime slice-of-life." }
    },
    "w_suki": {
      "id": "w_suki",
      "surface": "好き",
      "reading": "すき",
      "romaji": "suki",
      "jlpt": "N5",
      "pos": ["adj-na"],
      "gloss_en": "liked; favorite; fond of",
      "gloss_id": "suka; favorit",
      "kanji_breakdown": [
        { "char": "好", "readings_on": ["コウ"], "readings_kun": ["す.き", "この.む"], "meaning_en": "fond; like", "meaning_id": "suka", "strokes": 6, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Takes particle が (not を): アニメが好きです.", "id": "Memakai partikel が (bukan を): アニメが好きです." },
      "example": { "ja": "どんなアニメが好きですか。", "reading": "どんなあにめがすきですか。", "romaji": "Donna anime ga suki desu ka.", "en": "What kind of anime do you like?", "id": "Suka anime jenis apa?" }
    },
    "w_saikin": {
      "id": "w_saikin",
      "surface": "最近",
      "reading": "さいきん",
      "romaji": "saikin",
      "jlpt": "N4",
      "pos": ["noun", "adv"],
      "gloss_en": "recently; lately",
      "gloss_id": "akhir-akhir ini; belakangan ini",
      "kanji_breakdown": [
        { "char": "最", "readings_on": ["サイ"], "readings_kun": ["もっと.も"], "meaning_en": "most", "meaning_id": "paling", "strokes": 12, "jlpt": "N3" },
        { "char": "近", "readings_on": ["キン"], "readings_kun": ["ちか.い"], "meaning_en": "near", "meaning_id": "dekat", "strokes": 7, "jlpt": "N4" }
      ],
      "register_note": { "tag": "neutral", "en": "Great conversation starter across all levels.", "id": "Kata pembuka obrolan yang sangat alami di semua level." },
      "example": { "ja": "最近は毎日練習しています。", "reading": "さいきんはまいにちれんしゅうしています。", "romaji": "Saikin wa mainichi renshuu shite imasu.", "en": "Lately I practice every day.", "id": "Belakangan ini saya latihan setiap hari." }
    },
    "w_shinsaku": {
      "id": "w_shinsaku",
      "surface": "新作",
      "reading": "しんさく",
      "romaji": "shinsaku",
      "jlpt": "N3",
      "pos": ["noun"],
      "gloss_en": "new work; new release (anime, game, film)",
      "gloss_id": "karya baru; rilis terbaru",
      "kanji_breakdown": [
        { "char": "新", "readings_on": ["シン"], "readings_kun": ["あたら.しい"], "meaning_en": "new", "meaning_id": "baru", "strokes": 13, "jlpt": "N5" },
        { "char": "作", "readings_on": ["サク"], "readings_kun": ["つく.る"], "meaning_en": "make; work", "meaning_id": "buat; karya", "strokes": 7, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Commonly used for seasonal anime, movies, and games.", "id": "Lazim dipakai untuk anime musiman, film, dan game baru." },
      "example": { "ja": "新作のアニメを見ましたか。", "reading": "しんさくのあにめをみましたか。", "romaji": "Shinsaku no anime o mimashita ka.", "en": "Did you watch the new anime?", "id": "Sudah nonton anime yang baru rilis?" }
    },
    "w_miru": {
      "id": "w_miru",
      "surface": "見る",
      "reading": "みる",
      "romaji": "miru",
      "jlpt": "N5",
      "pos": ["v1"],
      "gloss_en": "to watch; to see; to look over",
      "gloss_id": "menonton; melihat; mengecek",
      "kanji_breakdown": [
        { "char": "見", "readings_on": ["ケン"], "readings_kun": ["み.る"], "meaning_en": "see; watch", "meaning_id": "lihat", "strokes": 7, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Progressive 見ています contracts to 見てる in casual speech.", "id": "Bentuk sedang 見ています memendek jadi 見てる saat kasual." },
      "example": { "ja": "新作のファンタジーを見てるんだ。", "reading": "しんさくのふぁんたじーをみてるんだ。", "romaji": "Shinsaku no fantajii o miteru nda.", "en": "I'm watching a new fantasy show.", "id": "Aku lagi nonton anime fantasi baru nih." }
    },
    "w_iie": {
      "id": "w_iie",
      "surface": "いいえ",
      "reading": "いいえ",
      "romaji": "iie",
      "jlpt": "N5",
      "pos": ["int"],
      "gloss_en": "no; not at all",
      "gloss_id": "tidak; belum; bukan",
      "kanji_breakdown": [],
      "register_note": { "tag": "polite", "en": "Polite 'no'. Casual equivalent is ううん (uun, long dip-rise pitch).", "id": "Bentuk sopan 'tidak'. Padanan kasualnya ううん (panjang)." },
      "example": { "ja": "いいえ、まだ少し難しいです。", "reading": "いいえ、まだすこしむずかしいです。", "romaji": "Iie, mada sukoshi muzukashii desu.", "en": "No, it's still a bit hard.", "id": "Belum, masih agak susah." }
    },
    "w_mada": {
      "id": "w_mada",
      "surface": "まだ",
      "reading": "まだ",
      "romaji": "mada",
      "jlpt": "N5",
      "pos": ["adv"],
      "gloss_en": "still; not yet",
      "gloss_id": "masih; belum",
      "kanji_breakdown": [],
      "register_note": { "tag": "neutral", "en": "With positive verb/adj = 'still'; with negative = 'not yet'.", "id": "Dengan bentuk positif = 'masih'; dengan negatif = 'belum'." },
      "example": { "ja": "日本語はまだ勉強中です。", "reading": "にほんごはまだべんきょうちゅうです。", "romaji": "Nihongo wa mada benkyouchuu desu.", "en": "I'm still studying Japanese.", "id": "Bahasa Jepang saya masih belajar." }
    },
    "w_sukoshi": {
      "id": "w_sukoshi",
      "surface": "少し",
      "reading": "すこし",
      "romaji": "sukoshi",
      "jlpt": "N5",
      "pos": ["adv"],
      "gloss_en": "a little; slightly; a moment",
      "gloss_id": "sedikit; agak; sebentar",
      "kanji_breakdown": [
        { "char": "少", "readings_on": ["ショウ"], "readings_kun": ["すく.ない", "すこ.し"], "meaning_en": "few; little", "meaning_id": "sedikit", "strokes": 4, "jlpt": "N5" }
      ],
      "register_note": { "tag": "polite", "en": "Slightly neater than casual ちょっと in formal/polite sentences.", "id": "Sedikit lebih rapi daripada ちょっと pada kalimat sopan." },
      "example": { "ja": "今少しよろしいでしょうか。", "reading": "いますこしよろしいでしょうか。", "romaji": "Ima sukoshi yoroshii deshou ka.", "en": "Do you have a quick moment?", "id": "Boleh ganggu sebentar?" }
    },
    "w_muzukashii": {
      "id": "w_muzukashii",
      "surface": "難しい",
      "reading": "むずかしい",
      "romaji": "muzukashii",
      "jlpt": "N5",
      "pos": ["adj-i"],
      "gloss_en": "difficult; hard; tricky",
      "gloss_id": "sulit; susah",
      "kanji_breakdown": [
        { "char": "難", "readings_on": ["ナン"], "readings_kun": ["むずか.しい", "かた.い"], "meaning_en": "difficult", "meaning_id": "sulit", "strokes": 18, "jlpt": "N3" }
      ],
      "register_note": { "tag": "neutral", "en": "Also used politely to decline impossible schedules (ちょっと難しいです).", "id": "Juga sering dipakai sebagai penolakan halus jadwal ('agak susah nih')." },
      "example": { "ja": "字幕なしはまだ少し難しいです。", "reading": "じまくなしはまだすこしむずかしいです。", "romaji": "Jimaku nashi wa mada sukoshi muzukashii desu.", "en": "Without subtitles is still a bit hard.", "id": "Tanpa subtitel masih agak susah." }
    },
    "w_mainichi": {
      "id": "w_mainichi",
      "surface": "毎日",
      "reading": "まいにち",
      "romaji": "mainichi",
      "jlpt": "N5",
      "pos": ["noun", "adv"],
      "gloss_en": "every day",
      "gloss_id": "setiap hari",
      "kanji_breakdown": [
        { "char": "毎", "readings_on": ["マイ"], "readings_kun": [], "meaning_en": "every", "meaning_id": "setiap", "strokes": 6, "jlpt": "N5" },
        { "char": "日", "readings_on": ["ニチ"], "readings_kun": ["ひ"], "meaning_en": "day", "meaning_id": "hari", "strokes": 4, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "No particle に needed after 毎日.", "id": "Tidak perlu menambahkan partikel に setelah 毎日." },
      "example": { "ja": "毎日聞く練習をしています。", "reading": "まいにちきくれんしゅうをしています。", "romaji": "Mainichi kiku renshuu o shite imasu.", "en": "I practice listening every day.", "id": "Saya latihan mendengar setiap hari." }
    },
    "w_kiku": {
      "id": "w_kiku",
      "surface": "聞く",
      "reading": "きく",
      "romaji": "kiku",
      "jlpt": "N5",
      "pos": ["v5k"],
      "gloss_en": "to listen; to hear; to ask",
      "gloss_id": "mendengarkan; bertanya",
      "kanji_breakdown": [
        { "char": "聞", "readings_on": ["ブン", "モン"], "readings_kun": ["き.く"], "meaning_en": "hear; ask", "meaning_id": "dengar; tanya", "strokes": 14, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Can mean both 'listen' and 'ask someone (~に聞く)'.", "id": "Bisa berarti 'mendengarkan' sekaligus 'bertanya ke (~に聞く)'." },
      "example": { "ja": "おすすめを聞きたいです。", "reading": "おすすめをききたいです。", "romaji": "Osusume o kikitai desu.", "en": "I want to hear your recommendations.", "id": "Saya ingin dengar rekomendasimu." }
    },
    "w_renshuu": {
      "id": "w_renshuu",
      "surface": "練習",
      "reading": "れんしゅう",
      "romaji": "renshuu",
      "jlpt": "N5",
      "pos": ["noun", "vs"],
      "gloss_en": "practice; training",
      "gloss_id": "latihan",
      "kanji_breakdown": [
        { "char": "練", "readings_on": ["レン"], "readings_kun": ["ね.る"], "meaning_en": "practice; refine", "meaning_id": "latih; olah", "strokes": 14, "jlpt": "N3" },
        { "char": "習", "readings_on": ["シュウ"], "readings_kun": ["なら.う"], "meaning_en": "learn", "meaning_id": "belajar", "strokes": 11, "jlpt": "N4" }
      ],
      "register_note": { "tag": "neutral", "en": "Pairs naturally with する (練習する = to practice).", "id": "Dipakai bersama する (練習する = berlatih)." },
      "example": { "ja": "話す練習をしています。", "reading": "はなすれんしゅうをしています。", "romaji": "Hanasu renshuu o shite imasu.", "en": "I'm practicing speaking.", "id": "Saya sedang latihan berbicara." }
    },
    "w_senpai": {
      "id": "w_senpai",
      "surface": "先輩",
      "reading": "せんぱい",
      "romaji": "senpai",
      "jlpt": "N4",
      "pos": ["noun"],
      "gloss_en": "senior (at school, club, or workplace)",
      "gloss_id": "senior; kakak tingkat / rekan senior",
      "kanji_breakdown": [
        { "char": "先", "readings_on": ["セン"], "readings_kun": ["さき"], "meaning_en": "ahead; previous", "meaning_id": "duluan; depan", "strokes": 6, "jlpt": "N5" },
        { "char": "輩", "readings_on": ["ハイ"], "readings_kun": [], "meaning_en": "comrade; peer", "meaning_id": "rekan; sejawat", "strokes": 15, "jlpt": "N2" }
      ],
      "register_note": { "tag": "polite", "en": "Keep calling older club/work seniors 〜先輩 even after switching to casual grammar.", "id": "Tetap jaga panggilan 〜先輩 walau sudah dipersilakan berbicara santai." },
      "example": { "ja": "高橋先輩、少しよろしいでしょうか。", "reading": "たかはしせんぱい、すこしよろしいでしょうか。", "romaji": "Takahashi-senpai, sukoshi yoroshii deshou ka.", "en": "Takahashi-senpai, do you have a moment?", "id": "Kak Takahashi, boleh ganggu sebentar?" }
    },
    "w_ima": {
      "id": "w_ima",
      "surface": "今",
      "reading": "いま",
      "romaji": "ima",
      "jlpt": "N5",
      "pos": ["noun", "adv"],
      "gloss_en": "now; right now",
      "gloss_id": "sekarang",
      "kanji_breakdown": [
        { "char": "今", "readings_on": ["コン", "キン"], "readings_kun": ["いま"], "meaning_en": "now", "meaning_id": "sekarang", "strokes": 4, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Formal business equivalent for 'right now': ただいま.", "id": "Padanan formal kantor untuk 'saat ini': ただいま." },
      "example": { "ja": "今ちょっと大丈夫？", "reading": "いまちょっとだいじょうぶ？", "romaji": "Ima chotto daijoubu?", "en": "Are you free right now?", "id": "Sekarang lagi sempat nggak?" }
    },
    "w_yoroshii": {
      "id": "w_yoroshii",
      "surface": "よろしいでしょうか",
      "reading": "よろしいでしょうか",
      "romaji": "yoroshii deshou ka",
      "jlpt": "N4",
      "pos": ["expr"],
      "gloss_en": "would it be alright?; may I? (polite form of いいですか)",
      "gloss_id": "apakah berkenan?; bolehkah? (bentuk sopan dari いいですか)",
      "kanji_breakdown": [],
      "register_note": { "tag": "keigo", "en": "Polite upgrade of いいですか for seniors, professors, and office staff.", "id": "Bentuk lebih sopan dari いいですか untuk senior, dosen, dan kantor." },
      "example": { "ja": "今少しよろしいでしょうか。", "reading": "いますこしよろしいでしょうか。", "romaji": "Ima sukoshi yoroshii deshou ka.", "en": "Could I have a moment right now?", "id": "Boleh minta waktunya sebentar?" }
    },
    "w_happyou": {
      "id": "w_happyou",
      "surface": "発表",
      "reading": "はっぴょう",
      "romaji": "happyou",
      "jlpt": "N4",
      "pos": ["noun", "vs"],
      "gloss_en": "presentation; announcement",
      "gloss_id": "presentasi; pengumuman",
      "kanji_breakdown": [
        { "char": "発", "readings_on": ["ハツ", "ホツ"], "readings_kun": [], "meaning_en": "emit; start", "meaning_id": "muncul; mulai", "strokes": 9, "jlpt": "N4" },
        { "char": "表", "readings_on": ["ヒョウ"], "readings_kun": ["おもて", "あらわ.す"], "meaning_en": "surface; express", "meaning_id": "permukaan; nyatakan", "strokes": 8, "jlpt": "N3" }
      ],
      "register_note": { "tag": "neutral", "en": "Used for university class talks and work demos (プレゼン also common).", "id": "Dipakai untuk presentasi kampus maupun demo kerja." },
      "example": { "ja": "今日の発表、緊張していました。", "reading": "きょうのはっぴょう、きんちょうしていました。", "romaji": "Kyou no happyou, kinchou shite imashita.", "en": "I was nervous about today's presentation.", "id": "Saya tegang soal presentasi hari ini." }
    },
    "w_shiryou": {
      "id": "w_shiryou",
      "surface": "資料",
      "reading": "しりょう",
      "romaji": "shiryou",
      "jlpt": "N4",
      "pos": ["noun"],
      "gloss_en": "materials; slides; reference documents",
      "gloss_id": "bahan; materi; dokumen presentasi",
      "kanji_breakdown": [
        { "char": "資", "readings_on": ["シ"], "readings_kun": [], "meaning_en": "resources; data", "meaning_id": "sumber; bahan", "strokes": 13, "jlpt": "N3" },
        { "char": "料", "readings_on": ["リョウ"], "readings_kun": [], "meaning_en": "fee; material", "meaning_id": "biaya; materi", "strokes": 10, "jlpt": "N4" }
      ],
      "register_note": { "tag": "neutral", "en": "Standard campus & workplace word for slides/handouts.", "id": "Kosakata standar kampus & kantor untuk slide atau dokumen." },
      "example": { "ja": "発表の資料を確認していただけますか。", "reading": "はっぴょうのしりょうをかくにんしていただけますか。", "romaji": "Happyou no shiryou o kakunin shite itadakemasu ka.", "en": "Could you check the presentation materials?", "id": "Bisa tolong cek bahan presentasi saya?" }
    },
    "w_kakunin": {
      "id": "w_kakunin",
      "surface": "確認",
      "reading": "かくにん",
      "romaji": "kakunin",
      "jlpt": "N3",
      "pos": ["noun", "vs"],
      "gloss_en": "confirmation; checking; verification",
      "gloss_id": "konfirmasi; pengecekan",
      "kanji_breakdown": [
        { "char": "確", "readings_on": ["カク"], "readings_kun": ["たし.か"], "meaning_en": "certain", "meaning_id": "pasti", "strokes": 15, "jlpt": "N3" },
        { "char": "認", "readings_on": ["ニン"], "readings_kun": ["みと.める"], "meaning_en": "recognize; verify", "meaning_id": "akui; pastikan", "strokes": 14, "jlpt": "N3" }
      ],
      "register_note": { "tag": "polite", "en": "Takes ご prefix in keigo: ご確認いただけますでしょうか.", "id": "Memakai prefiks ご dalam keigo: ご確認いただけますでしょうか." },
      "example": { "ja": "ただいま確認しております。", "reading": "ただいまかくにんしております。", "romaji": "Tadaima kakunin shite orimasu.", "en": "I am checking it right now.", "id": "Saat ini sedang saya periksa." }
    },
    "w_te_itadakemasu_ka": {
      "id": "w_te_itadakemasu_ka",
      "surface": "〜ていただけますか",
      "reading": "〜ていただけますか",
      "romaji": "~te itadakemasu ka",
      "jlpt": "N4",
      "pos": ["expr"],
      "gloss_en": "could you please ~? (polite favor request)",
      "gloss_id": "bisakah tolong ~? (permintaan sopan)",
      "kanji_breakdown": [],
      "register_note": { "tag": "keigo", "en": "Politer than 〜てください. Upgrade to 〜ていただけますでしょうか for clients/bosses.", "id": "Lebih halus dari 〜てください. Tingkatkan ke 〜でしょうか untuk atasan/klien." },
      "example": { "ja": "資料を確認していただけますか。", "reading": "しりょうをかくにんしていただけますか。", "romaji": "Shiryou o kakunin shite itadakemasu ka.", "en": "Could you please check the slides?", "id": "Bisa tolong cek materinya?" }
    },
    "w_dekireba": {
      "id": "w_dekireba",
      "surface": "できれば",
      "reading": "できれば",
      "romaji": "dekireba",
      "jlpt": "N4",
      "pos": ["adv"],
      "gloss_en": "if possible; ideally",
      "gloss_id": "kalau memungkinkan; sebisa mungkin",
      "kanji_breakdown": [],
      "register_note": { "tag": "polite", "en": "Softens requests so deadlines feel collaborative rather than demanding.", "id": "Memperhalus permintaan tenggat agar tidak terkesan memaksa." },
      "example": { "ja": "できれば今日中にお願いします。", "reading": "できればきょうじゅうにおねがいします。", "romaji": "Dekireba kyoujuu ni onegai shimasu.", "en": "If possible, by the end of today please.", "id": "Kalau memungkinkan, sebelum hari ini berakhir ya." }
    },
    "w_kyou": {
      "id": "w_kyou",
      "surface": "今日",
      "reading": "きょう",
      "romaji": "kyou",
      "jlpt": "N5",
      "pos": ["noun"],
      "gloss_en": "today",
      "gloss_id": "hari ini",
      "kanji_breakdown": [
        { "char": "今", "readings_on": ["コン"], "readings_kun": ["いま"], "meaning_en": "now", "meaning_id": "sekarang", "strokes": 4, "jlpt": "N5" },
        { "char": "日", "readings_on": ["ニチ"], "readings_kun": ["ひ"], "meaning_en": "day", "meaning_id": "hari", "strokes": 4, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Irregular jukujikun reading きょう. Formal business word: 本日 (ほんじつ).", "id": "Bacaan khusus きょう. Versi formal kantor: 本日 (honjitsu)." },
      "example": { "ja": "今日はありがとうございました。", "reading": "きょうはありがとうございました。", "romaji": "Kyou wa arigatou gozaimashita.", "en": "Thank you for today.", "id": "Terima kasih untuk hari ini." }
    },
    "w_yuugata": {
      "id": "w_yuugata",
      "surface": "夕方",
      "reading": "ゆうがた",
      "romaji": "yuugata",
      "jlpt": "N5",
      "pos": ["noun"],
      "gloss_en": "late afternoon; early evening (~4–6 PM)",
      "gloss_id": "sore hari (sekitar jam 4–6 sore)",
      "kanji_breakdown": [
        { "char": "夕", "readings_on": ["セキ"], "readings_kun": ["ゆう"], "meaning_en": "evening", "meaning_id": "sore; petang", "strokes": 3, "jlpt": "N5" },
        { "char": "方", "readings_on": ["ホウ"], "readings_kun": ["かた"], "meaning_en": "direction; time of", "meaning_id": "arah; menjelang", "strokes": 4, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Pairs cleanly with clock times: 今日の夕方5時まで.", "id": "Lazim digabung dengan jam: 今日の夕方5時まで." },
      "example": { "ja": "夕方5時までにお願いしたいです。", "reading": "ゆうがたごじまでにおねがいしたいです。", "romaji": "Yuugata goji made ni onegai shitai desu.", "en": "I'd like it by 5 PM.", "id": "Kalau bisa sebelum jam 5 sore." }
    },
    "w_made_ni": {
      "id": "w_made_ni",
      "surface": "までに",
      "reading": "までに",
      "romaji": "made ni",
      "jlpt": "N4",
      "pos": ["prt"],
      "gloss_en": "by (a deadline); no later than",
      "gloss_id": "paling lambat sebelum (tenggat waktu)",
      "kanji_breakdown": [],
      "register_note": { "tag": "neutral", "en": "Don't confuse with まで (continuous until). Use までに for deadlines!", "id": "Bedakan dengan まで (berlangsung hingga). Pakai までに untuk tenggat!" },
      "example": { "ja": "金曜日までに共有していただけますか。", "reading": "きんようびまでにきょうゆうしていただけますか。", "romaji": "Kin'youbi made ni kyouyuu shite itadakemasu ka.", "en": "Could you share it by Friday?", "id": "Bisa dibagikan paling lambat Jumat?" }
    },
    "w_kyuu": {
      "id": "w_kyuu",
      "surface": "急",
      "reading": "きゅう",
      "romaji": "kyuu",
      "jlpt": "N4",
      "pos": ["adj-na", "noun"],
      "gloss_en": "sudden; urgent; short notice",
      "gloss_id": "mendadak; mendesak",
      "kanji_breakdown": [
        { "char": "急", "readings_on": ["キュウ"], "readings_kun": ["いそ.ぐ"], "meaning_en": "hurry; sudden", "meaning_id": "cepat; mendadak", "strokes": 9, "jlpt": "N4" }
      ],
      "register_note": { "tag": "neutral", "en": "急ですみません (polite) / 急でごめんね (casual) = sorry for short notice.", "id": "急ですみません (sopan) / 急でごめんね (kasual) = maaf mendadak." },
      "example": { "ja": "急ですみませんが、確認をお願いします。", "reading": "きゅうですみませんが、かくにんをおねがいします。", "romaji": "Kyuu de sumimasen ga, kakunin o onegai shimasu.", "en": "Sorry for the short notice, please check this.", "id": "Maaf mendadak, tolong dicek ya." }
    },
    "w_sonna_koto_nai": {
      "id": "w_sonna_koto_nai",
      "surface": "そんなことない",
      "reading": "そんなことない",
      "romaji": "sonna koto nai",
      "jlpt": "N4",
      "pos": ["expr"],
      "gloss_en": "not at all; that's not true (warm reassurance)",
      "gloss_id": "nggak gitu kok; sama sekali tidak",
      "kanji_breakdown": [],
      "register_note": { "tag": "neutral", "en": "Add ですよ for polite speech; よ for casual warmth.", "id": "Tambah ですよ untuk sopan; よ untuk akrab hangat." },
      "example": { "ja": "そんなことないよ、遠慮しないで。", "reading": "そんなことないよ、えんりょしないで。", "romaji": "Sonna koto nai yo, enryo shinai de.", "en": "Not at all, don't hold back.", "id": "Nggak gitu kok, jangan sungkan." }
    },
    "w_kafe": {
      "id": "w_kafe",
      "surface": "カフェ",
      "reading": "かふぇ",
      "romaji": "kafe",
      "jlpt": "N5",
      "pos": ["noun"],
      "gloss_en": "cafe; coffee shop",
      "gloss_id": "kafe; kedai kopi",
      "kanji_breakdown": [],
      "register_note": { "tag": "neutral", "en": "Modern word for cafe (traditional retro cafe = 喫茶店 kissaten).", "id": "Istilah modern kafe (kedai kopi klasik = 喫茶店)." },
      "example": { "ja": "カフェで話そうよ。", "reading": "かふぇではなそうよ。", "romaji": "Kafe de hanasou yo.", "en": "Let's chat at a cafe.", "id": "Yuk ngobrol di kafe." }
    },
    "w_toki": {
      "id": "w_toki",
      "surface": "時",
      "reading": "とき",
      "romaji": "toki",
      "jlpt": "N5",
      "pos": ["noun"],
      "gloss_en": "time; when ~",
      "gloss_id": "waktu; ketika ~",
      "kanji_breakdown": [
        { "char": "時", "readings_on": ["ジ"], "readings_kun": ["とき"], "meaning_en": "time; hour", "meaning_id": "waktu; jam", "strokes": 10, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Read とき for 'when'; じ after numbers (5時 = goji).", "id": "Dibaca とき untuk 'saat'; じ setelah angka jam (5時 = goji)." },
      "example": { "ja": "カフェにいる時くらい、タメ口で話そう。", "reading": "かふぇにいるときくらい、ためぐちではなそう。", "romaji": "Kafe ni iru toki kurai, tameguchi de hanasou.", "en": "At least when we're at a cafe, let's speak casually.", "id": "Minimal pas lagi di kafe, ngobrol santai aja yuk." }
    },
    "w_enryo": {
      "id": "w_enryo",
      "surface": "遠慮",
      "reading": "えんりょ",
      "romaji": "enryo",
      "jlpt": "N4",
      "pos": ["noun", "vs"],
      "gloss_en": "restraint; holding back; hesitation",
      "gloss_id": "sungkan; segan; menahan diri",
      "kanji_breakdown": [
        { "char": "遠", "readings_on": ["エン"], "readings_kun": ["とお.い"], "meaning_en": "distant", "meaning_id": "jauh", "strokes": 13, "jlpt": "N4" },
        { "char": "慮", "readings_on": ["リョ"], "readings_kun": [], "meaning_en": "consider; thought", "meaning_id": "pertimbangan", "strokes": 15, "jlpt": "N2" }
      ],
      "register_note": { "tag": "neutral", "en": "遠慮しないで (don't be shy/hold back) is a core Japanese social phrase.", "id": "遠慮しないで (jangan sungkan) adalah ungkapan sosial inti di Jepang." },
      "example": { "ja": "遠慮しないで食べてくださいね。", "reading": "えんりょしないでたべてくださいね。", "romaji": "Enryo shinai de tabete kudasai ne.", "en": "Please don't hold back, go ahead and eat.", "id": "Jangan sungkan, silakan dimakan ya." }
    },
    "w_tameguchi": {
      "id": "w_tameguchi",
      "surface": "タメ口",
      "reading": "ためぐち",
      "romaji": "tameguchi",
      "jlpt": "N3",
      "pos": ["noun"],
      "gloss_en": "casual peer-level speech (without keigo)",
      "gloss_id": "bahasa santai sebaya (tanpa keigo)",
      "kanji_breakdown": [
        { "char": "口", "readings_on": ["コウ"], "readings_kun": ["くち"], "meaning_en": "mouth; speech", "meaning_id": "mulut; tutur", "strokes": 3, "jlpt": "N5" }
      ],
      "register_note": { "tag": "anime-caution", "en": "Never start tameguchi with an older person or senpai unless they explicitly invite you!", "id": "Jangan mulai pakai tameguchi ke orang lebih tua/senpai sebelum mereka mempersilakan!" },
      "example": { "ja": "少しずつタメ口にしてみてもいい？", "reading": "すこしずつためぐちにしてみてもいい？", "romaji": "Sukoshi zutsu tameguchi ni shite mite mo ii?", "en": "Can I switch to casual speech little by little?", "id": "Boleh aku coba pakai bahasa santai pelan-pelan?" }
    },
    "w_hanasu": {
      "id": "w_hanasu",
      "surface": "話す",
      "reading": "はなす",
      "romaji": "hanasu",
      "jlpt": "N5",
      "pos": ["v5s"],
      "gloss_en": "to speak; to talk; to chat",
      "gloss_id": "berbicara; mengobrol",
      "kanji_breakdown": [
        { "char": "話", "readings_on": ["ワ"], "readings_kun": ["はな.す", "はなし"], "meaning_en": "talk; story", "meaning_id": "bicara; cerita", "strokes": 13, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Volitional: 話しましょう (polite) / 話そう (casual).", "id": "Bentuk ajakan: 話しましょう (sopan) / 話そう (kasual)." },
      "example": { "ja": "ゆっくり話しましょう。", "reading": "ゆっくりはなしましょう。", "romaji": "Yukkuri hanashimashou.", "en": "Let's talk slowly.", "id": "Mari kita bicara pelan-pelan." }
    },
    "w_hontou": {
      "id": "w_hontou",
      "surface": "本当",
      "reading": "ほんとう",
      "romaji": "hontou",
      "jlpt": "N5",
      "pos": ["noun", "adj-na"],
      "gloss_en": "truth; really",
      "gloss_id": "sungguh; beneran; sebenarnya",
      "kanji_breakdown": [
        { "char": "本", "readings_on": ["ホン"], "readings_kun": ["もと"], "meaning_en": "origin; true", "meaning_id": "asal; asli", "strokes": 5, "jlpt": "N5" },
        { "char": "当", "readings_on": ["トウ"], "readings_kun": ["あ.たる"], "meaning_en": "right; true", "meaning_id": "tepat; benar", "strokes": 6, "jlpt": "N4" }
      ],
      "register_note": { "tag": "neutral", "en": "Often shortened to ほんと？ in casual speech.", "id": "Sering disingkat jadi ほんと？ di obrolan santai." },
      "example": { "ja": "本当ですか。嬉しいです！", "reading": "ほんとうですか。うれしいです！", "romaji": "Hontou desu ka. Ureshii desu!", "en": "Really? I'm so glad!", "id": "Beneran? Senang sekali!" }
    },
    "w_sukoshi_zutsu": {
      "id": "w_sukoshi_zutsu",
      "surface": "少しずつ",
      "reading": "すこしずつ",
      "romaji": "sukoshi zutsu",
      "jlpt": "N4",
      "pos": ["adv"],
      "gloss_en": "little by little; gradually",
      "gloss_id": "sedikit demi sedikit; pelan-pelan",
      "kanji_breakdown": [
        { "char": "少", "readings_on": ["ショウ"], "readings_kun": ["すこ.し"], "meaning_en": "little", "meaning_id": "sedikit", "strokes": 4, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Useful for describing learning progress or gradual register shifts.", "id": "Pas untuk menjelaskan progres belajar atau transisi bertahap." },
      "example": { "ja": "日本語が少しずつ分かるようになりました。", "reading": "にほんごがすこしずつわかるようになりました。", "romaji": "Nihongo ga sukoshi zutsu wakaru you ni narimashita.", "en": "I've gradually come to understand Japanese.", "id": "Bahasa Jepangku pelan-pelan mulai paham." }
    },
    "w_nareru": {
      "id": "w_nareru",
      "surface": "慣れる",
      "reading": "なれる",
      "romaji": "nareru",
      "jlpt": "N4",
      "pos": ["v1"],
      "gloss_en": "to get used to; to become accustomed",
      "gloss_id": "terbiasa",
      "kanji_breakdown": [
        { "char": "慣", "readings_on": ["カン"], "readings_kun": ["な.れる"], "meaning_en": "accustomed", "meaning_id": "terbiasa", "strokes": 14, "jlpt": "N3" }
      ],
      "register_note": { "tag": "neutral", "en": "Takes particle に: 日本の生活に慣れる.", "id": "Memakai partikel に: 日本の生活に慣れる (terbiasa dengan hidup di Jepang)." },
      "example": { "ja": "まだタメ口に慣れないけど頑張るよ。", "reading": "まだためぐちになれないけどがんばるよ。", "romaji": "Mada tameguchi ni narenai kedo ganbaru yo.", "en": "I'm not used to casual speech yet, but I'll try.", "id": "Aku belum terbiasa tameguchi sih, tapi kucoba ya." }
    },
    "w_otsukaresama": {
      "id": "w_otsukaresama",
      "surface": "お疲れ様です",
      "reading": "おつかれさまです",
      "romaji": "otsukaresama desu",
      "jlpt": "N4",
      "pos": ["expr"],
      "gloss_en": "good work today; hello/thanks among coworkers",
      "gloss_id": "terima kasih atas kerja kerasnya (sapaan standar rekan kerja/kampus)",
      "kanji_breakdown": [
        { "char": "疲", "readings_on": ["ヒ"], "readings_kun": ["つか.れる"], "meaning_en": "tired", "meaning_id": "lelah", "strokes": 10, "jlpt": "N3" },
        { "char": "様", "readings_on": ["ヨウ"], "readings_kun": ["さま"], "meaning_en": "appearance; honorific", "meaning_id": "keadaan; gelar hormat", "strokes": 14, "jlpt": "N3" }
      ],
      "register_note": { "tag": "keigo", "en": "Universal workplace greeting. Casual: おつかれ！ (peers/after-hours only).", "id": "Sapaan wajib di kantor/klub Jepang. Kasual: おつかれ！ (hanya sebaya/luar kerja)." },
      "example": { "ja": "今週もお疲れ様でした！", "reading": "こんしゅうもおつかれさまでした！", "romaji": "Konshuu mo otsukaresama deshita!", "en": "Great work this week too!", "id": "Terima kasih atas kerja keras minggu ini!" }
    },
    "w_sakihodo": {
      "id": "w_sakihodo",
      "surface": "先ほど",
      "reading": "さきほど",
      "romaji": "sakihodo",
      "jlpt": "N3",
      "pos": ["noun", "adv"],
      "gloss_en": "a short while ago; earlier (polite/business)",
      "gloss_id": "tadi; beberapa saat yang lalu (sopan/kantor)",
      "kanji_breakdown": [
        { "char": "先", "readings_on": ["セン"], "readings_kun": ["さき"], "meaning_en": "earlier", "meaning_id": "tadi; duluan", "strokes": 6, "jlpt": "N5" }
      ],
      "register_note": { "tag": "keigo", "en": "Business upgrade of casual さっき.", "id": "Bentuk profesional dari kata kasual さっき." },
      "example": { "ja": "先ほどお送りした資料をご確認ください。", "reading": "さきほどおおくりしたしりょうをごかくにんください。", "romaji": "Sakihodo ookuri shita shiryou o gokakunin kudasai.", "en": "Please check the document I sent earlier.", "id": "Mohon periksa dokumen yang saya kirim tadi." }
    },
    "w_shiyousho": {
      "id": "w_shiyousho",
      "surface": "仕様書",
      "reading": "しようしょ",
      "romaji": "shiyousho",
      "jlpt": "N3",
      "pos": ["noun"],
      "gloss_en": "specification document; spec sheet",
      "gloss_id": "dokumen spesifikasi",
      "kanji_breakdown": [
        { "char": "仕", "readings_on": ["シ"], "readings_kun": ["つか.える"], "meaning_en": "serve; do", "meaning_id": "kerjakan", "strokes": 5, "jlpt": "N4" },
        { "char": "様", "readings_on": ["ヨウ"], "readings_kun": ["さま"], "meaning_en": "mode; style", "meaning_id": "bentuk; cara", "strokes": 14, "jlpt": "N3" },
        { "char": "書", "readings_on": ["ショ"], "readings_kun": ["か.く"], "meaning_en": "document; write", "meaning_id": "dokumen; tulis", "strokes": 10, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "High-frequency IT/engineering workplace term in Japan.", "id": "Istilah sangat umum di dunia kerja IT & teknik Jepang." },
      "example": { "ja": "仕様書の修正点を教えてください。", "reading": "しようしょのしゅうせいてんをおしえてください。", "romaji": "Shiyousho no shuuseiten o oshiete kudasai.", "en": "Please let me know what needs revising in the spec.", "id": "Tolong beri tahu bagian revisi dokumen spesifikasinya." }
    },
    "w_kanpai": {
      "id": "w_kanpai",
      "surface": "乾杯",
      "reading": "かんぱい",
      "romaji": "kanpai",
      "jlpt": "N3",
      "pos": ["noun", "vs"],
      "gloss_en": "cheers!; toast",
      "gloss_id": "bersulang!; tos minuman",
      "kanji_breakdown": [
        { "char": "乾", "readings_on": ["カン"], "readings_kun": ["かわ.く"], "meaning_en": "dry", "meaning_id": "kering", "strokes": 11, "jlpt": "N3" },
        { "char": "杯", "readings_on": ["ハイ"], "readings_kun": ["さかずき"], "meaning_en": "cup; glass", "meaning_id": "gelas; cawan", "strokes": 8, "jlpt": "N3" }
      ],
      "register_note": { "tag": "neutral", "en": "Works equally for non-alcoholic drinks (oolong tea / ginger ale) at izakaya!", "id": "Berlaku juga untuk minuman non-alkohol (teh oolong / jus) saat kumpul di izakaya!" },
      "example": { "ja": "お疲れ様でした、乾杯！", "reading": "おつかれさまでした、かんぱい！", "romaji": "Otsukaresama deshita, kanpai!", "en": "Great work everyone, cheers!", "id": "Kerja bagus semuanya, kanpai!" }
    },
    "w_jitsu_wa": {
      "id": "w_jitsu_wa",
      "surface": "実は",
      "reading": "じつは",
      "romaji": "jitsu wa",
      "jlpt": "N3",
      "pos": ["adv"],
      "gloss_en": "actually; to be honest",
      "gloss_id": "sebenarnya; jujur saja",
      "kanji_breakdown": [
        { "char": "実", "readings_on": ["ジツ"], "readings_kun": ["み", "みの.る"], "meaning_en": "truth; reality", "meaning_id": "nyata; kebenaran", "strokes": 8, "jlpt": "N3" }
      ],
      "register_note": { "tag": "neutral", "en": "Often paired with 〜んです to share personal feelings or context smoothly.", "id": "Sering dipasangkan dengan 〜んです untuk membuka curhat atau penjelasan." },
      "example": { "ja": "実はかなり緊張していたんです。", "reading": "じつはかなりきんちょうしていたんです。", "romaji": "Jitsu wa kanari kinchou shite ita ndesu.", "en": "Honestly, I was really nervous.", "id": "Jujur, tadi saya tegang banget." }
    },
    "w_mechakucha": {
      "id": "w_mechakucha",
      "surface": "めちゃくちゃ",
      "reading": "めちゃくちゃ",
      "romaji": "mechakucha",
      "jlpt": "N3",
      "pos": ["adv", "adj-na"],
      "gloss_en": "super; insanely; really (emphatic casual)",
      "gloss_id": "banget; parah (penekanan kasual)",
      "kanji_breakdown": [],
      "register_note": { "tag": "casual", "en": "Great at izakaya/with friends; replace with とても or かなり in formal meetings.", "id": "Cocok di izakaya/antar teman; ganti dengan とても atau かなり saat rapat formal." },
      "example": { "ja": "めちゃくちゃ分かりやすかったよ！", "reading": "めちゃくちゃわかりやすかったよ！", "romaji": "Mechakucha wakariyasukatta yo!", "en": "It was super easy to understand!", "id": "Jelas banget penjelasannya!" }
    },
    "w_kinchou": {
      "id": "w_kinchou",
      "surface": "緊張",
      "reading": "きんちょう",
      "romaji": "kinchou",
      "jlpt": "N3",
      "pos": ["noun", "vs"],
      "gloss_en": "nervousness; tension",
      "gloss_id": "gugup; tegang",
      "kanji_breakdown": [
        { "char": "緊", "readings_on": ["キン"], "readings_kun": [], "meaning_en": "tense; tight", "meaning_id": "tegang; erat", "strokes": 15, "jlpt": "N2" },
        { "char": "張", "readings_on": ["チョウ"], "readings_kun": ["は.る"], "meaning_en": "stretch", "meaning_id": "bentang; tegang", "strokes": 11, "jlpt": "N3" }
      ],
      "register_note": { "tag": "neutral", "en": "Pairs with する: 緊張している (feeling nervous).", "id": "Dipakai bersama する: 緊張している (sedang gugup)." },
      "example": { "ja": "発表の前はいつも緊張します。", "reading": "はっぴょうのまえはいつもきんちょうします。", "romaji": "Happyou no mae wa itsumo kinchou shimasu.", "en": "I always get nervous before presenting.", "id": "Sebelum presentasi saya selalu gugup." }
    },
    "w_moushiwake": {
      "id": "w_moushiwake",
      "surface": "申し訳ありません",
      "reading": "もうしわけありません",
      "romaji": "moushiwake arimasen",
      "jlpt": "N3",
      "pos": ["expr"],
      "gloss_en": "I sincerely apologize; I am truly sorry",
      "gloss_id": "mohon maaf sebesar-besarnya",
      "kanji_breakdown": [
        { "char": "申", "readings_on": ["シン"], "readings_kun": ["もう.す"], "meaning_en": "say humbly", "meaning_id": "berkata (merendah)", "strokes": 5, "jlpt": "N3" },
        { "char": "訳", "readings_on": ["ヤク"], "readings_kun": ["わけ"], "meaning_en": "reason; excuse", "meaning_id": "alasan", "strokes": 11, "jlpt": "N3" }
      ],
      "register_note": { "tag": "keigo", "en": "Standard workplace apology (stronger than すみません). Even more formal: 申し訳ございません.", "id": "Permintaan maaf profesional (lebih kuat dari すみません)." },
      "example": { "ja": "誤解させてしまい、申し訳ありません。", "reading": "ごかいさせてしまい、もうしわけありません。", "romaji": "Gokai sasete shimai, moushiwake arimasen.", "en": "I sincerely apologize for causing a misunderstanding.", "id": "Mohon maaf karena telah menimbulkan salah paham." }
    },
    "w_watashi": {
      "id": "w_watashi",
      "surface": "私",
      "reading": "わたし",
      "romaji": "watashi",
      "jlpt": "N5",
      "pos": ["pn"],
      "gloss_en": "I; me (gender-neutral polite/standard)",
      "gloss_id": "saya (netral & sopan)",
      "kanji_breakdown": [
        { "char": "私", "readings_on": ["シ"], "readings_kun": ["わたし", "わたくし"], "meaning_en": "I; private", "meaning_id": "saya; pribadi", "strokes": 7, "jlpt": "N5" }
      ],
      "register_note": { "tag": "polite", "en": "Safest pronoun for all genders in polite Japanese; very formal reading is わたくし.", "id": "Kata ganti paling aman untuk semua gender; bacaan sangat formal: わたくし." },
      "example": { "ja": "私の伝え方が悪かったです。", "reading": "わたしのつたえかたがわるかったです。", "romaji": "Watashi no tsutaekata ga warukatta desu.", "en": "My wording was unclear.", "id": "Cara penyampaian saya kurang jelas." }
    },
    "w_tsutaekata": {
      "id": "w_tsutaekata",
      "surface": "伝え方",
      "reading": "つたえかた",
      "romaji": "tsutaekata",
      "jlpt": "N3",
      "pos": ["noun"],
      "gloss_en": "way of communicating / phrasing",
      "gloss_id": "cara menyampaikan / menjelaskan",
      "kanji_breakdown": [
        { "char": "伝", "readings_on": ["デン"], "readings_kun": ["つた.える"], "meaning_en": "convey; transmit", "meaning_id": "sampaikan", "strokes": 6, "jlpt": "N3" },
        { "char": "方", "readings_on": ["ホウ"], "readings_kun": ["かた"], "meaning_en": "way of doing", "meaning_id": "cara", "strokes": 4, "jlpt": "N5" }
      ],
      "register_note": { "tag": "polite", "en": "Stem + 方 means 'way of doing'. Great phrase to soften blame during misunderstandings.", "id": "Akar kata kerja + 方 = 'cara melakukan'. Ampuh meredakan konflik tanpa menyalahkan." },
      "example": { "ja": "私の伝え方が悪かったようです。", "reading": "わたしのつたえかたがわるかったようです。", "romaji": "Watashi no tsutaekata ga warukatta you desu.", "en": "It seems I phrased it poorly.", "id": "Sepertinya cara saya menyampaikannya kurang pas." }
    },
    "w_sei_de": {
      "id": "w_sei_de",
      "surface": "せいで",
      "reading": "せいで",
      "romaji": "sei de",
      "jlpt": "N3",
      "pos": ["expr"],
      "gloss_en": "because of ~ (negative/undesired result)",
      "gloss_id": "gara-gara ~; karena ~ (dampak negatif)",
      "kanji_breakdown": [],
      "register_note": { "tag": "neutral", "en": "Contrast with おかげで (thanks to, positive outcome).", "id": "Lawan katanya adalah おかげで (berkat ~, hasil positif)." },
      "example": { "ja": "雨のせいで電車が遅れました。", "reading": "あめのせいででんしゃがおくれました。", "romaji": "Ame no sei de densha ga okuremashita.", "en": "The train was delayed because of the rain.", "id": "Gara-gara hujan, keretanya terlambat." }
    },
    "w_gokai": {
      "id": "w_gokai",
      "surface": "誤解",
      "reading": "ごかい",
      "romaji": "gokai",
      "jlpt": "N3",
      "pos": ["noun", "vs"],
      "gloss_en": "misunderstanding",
      "gloss_id": "salah paham; kesalahpahaman",
      "kanji_breakdown": [
        { "char": "誤", "readings_on": ["ゴ"], "readings_kun": ["あやま.る"], "meaning_en": "mistake; error", "meaning_id": "keliru; salah", "strokes": 14, "jlpt": "N3" },
        { "char": "解", "readings_on": ["カイ"], "readings_kun": ["と.く"], "meaning_en": "untangle; understand", "meaning_id": "urai; paham", "strokes": 13, "jlpt": "N3" }
      ],
      "register_note": { "tag": "neutral", "en": "誤解させてしまった (caused someone to misunderstand) is softer than accusing.", "id": "誤解させてしまった (membuat salah paham) jauh lebih diplomatis daripada menuduh." },
      "example": { "ja": "誤解が解けてよかったです。", "reading": "ごかいがとけてよかったです。", "romaji": "Gokai ga tokete yokatta desu.", "en": "I'm glad the misunderstanding cleared up.", "id": "Syukurlah salah pahamnya sudah beres." }
    },
    "w_osoreirimasu": {
      "id": "w_osoreirimasu",
      "surface": "恐れ入りますが",
      "reading": "おそれいりますが",
      "romaji": "osoreirimasu ga",
      "jlpt": "N3",
      "pos": ["expr"],
      "gloss_en": "I'm sorry to trouble you, but ~ (formal cushion)",
      "gloss_id": "mohon maaf merepotkan, tetapi ~ (kalimat bantalan sopan)",
      "kanji_breakdown": [
        { "char": "恐", "readings_on": ["キョウ"], "readings_kun": ["おそ.れる"], "meaning_en": "awe; fear", "meaning_id": "segan; takut", "strokes": 10, "jlpt": "N3" },
        { "char": "入", "readings_on": ["ニュウ"], "readings_kun": ["い.る", "はい.る"], "meaning_en": "enter", "meaning_id": "masuk", "strokes": 2, "jlpt": "N5" }
      ],
      "register_note": { "tag": "keigo", "en": "Classic Japanese kushon kotoba before asking a favor or negotiating.", "id": "Kushon kotoba (kalimat bantalan) klasik sebelum bernegosiasi." },
      "example": { "ja": "恐れ入りますが、もう一度ご確認いただけますか。", "reading": "おそれいりますが、もういちどごかくにんいただけますか。", "romaji": "Osoreirimasu ga, mou ichido gokakunin itadakemasu ka.", "en": "Sorry to trouble you, could you check once more?", "id": "Maaf merepotkan, bolehkah dicek sekali lagi?" }
    },
    "w_shitagaki": {
      "id": "w_shitagaki",
      "surface": "下書き",
      "reading": "したがき",
      "romaji": "shitagaki",
      "jlpt": "N3",
      "pos": ["noun", "vs"],
      "gloss_en": "rough draft",
      "gloss_id": "draf kasar; konsep awal",
      "kanji_breakdown": [
        { "char": "下", "readings_on": ["カ", "ゲ"], "readings_kun": ["した"], "meaning_en": "under; preliminary", "meaning_id": "bawah; awal", "strokes": 3, "jlpt": "N5" },
        { "char": "書", "readings_on": ["ショ"], "readings_kun": ["か.く"], "meaning_en": "write", "meaning_id": "tulis", "strokes": 10, "jlpt": "N5" }
      ],
      "register_note": { "tag": "neutral", "en": "Used for docs, emails, and illustrations (sketch).", "id": "Dipakai untuk draf dokumen, email, maupun sketsa gambar." },
      "example": { "ja": "下書きだけでも共有していただけますか。", "reading": "したがきだけでもきょうゆうしていただけますか。", "romaji": "Shitagaki dake demo kyouyuu shite itadakemasu ka.", "en": "Could you share even just a rough draft?", "id": "Bisakah bagikan draf kasarnya dulu saja?" }
    },
    "w_kyouyuu": {
      "id": "w_kyouyuu",
      "surface": "共有",
      "reading": "きょうゆう",
      "romaji": "kyouyuu",
      "jlpt": "N3",
      "pos": ["noun", "vs"],
      "gloss_en": "sharing (files, info, schedule)",
      "gloss_id": "berbagi / membagikan (file, informasi)",
      "kanji_breakdown": [
        { "char": "共", "readings_on": ["キョウ"], "readings_kun": ["とも"], "meaning_en": "together", "meaning_id": "bersama", "strokes": 6, "jlpt": "N3" },
        { "char": "有", "readings_on": ["ユウ"], "readings_kun": ["あ.る"], "meaning_en": "possess; have", "meaning_id": "miliki; ada", "strokes": 6, "jlpt": "N3" }
      ],
      "register_note": { "tag": "polite", "en": "Everyday team/office word for sharing links/slides (also シェア).", "id": "Kata sehari-hari di tim/kantor Jepang untuk membagikan file/tautan." },
      "example": { "ja": "会議のメモをチャットで共有しました。", "reading": "かいぎのめもをちゃっとできょうゆうしました。", "romaji": "Kaigi no memo o chatto de kyouyuu shimashita.", "en": "I shared the meeting notes in chat.", "id": "Catatan rapatnya sudah saya bagikan di chat." }
    },
    "w_tasukaru": {
      "id": "w_tasukaru",
      "surface": "助かる",
      "reading": "たすかる",
      "romaji": "tasukaru",
      "jlpt": "N3",
      "pos": ["v5r"],
      "gloss_en": "to be helped; to be a huge help / lifesaver",
      "gloss_id": "sangat terbantu; tertolong",
      "kanji_breakdown": [
        { "char": "助", "readings_on": ["ジョ"], "readings_kun": ["たす.ける", "たす.かる"], "meaning_en": "help; rescue", "meaning_id": "bantu; tolong", "strokes": 7, "jlpt": "N3" }
      ],
      "register_note": { "tag": "polite", "en": "〜ていただけると助かります = indirect polite request; 助かりました = 'That saved me!'", "id": "〜ていただけると助かります = permintaan halus; 助かりました = 'Sangat terbantu!'" },
      "example": { "ja": "手伝ってくれて本当に助かりました！", "reading": "てつだってくれてほんとうにたすかりました！", "romaji": "Tetsudatte kurete hontou ni tasukarimashita!", "en": "Thank you so much for helping—you saved me!", "id": "Terima kasih sudah bantu, saya terbantu banget!" }
    }
  }
}
```

---

## 6. Legal, Licensing & Attribution Compliance Spec for `/credits`

### 6.1 Dual-Track Licensing Strategy & Zero-Copy Guardrails

To ensure **JapsEasy** remains legally clean from Day 1 — including if later monetized (ads, memberships, or Pro tiers) — all content and data follow the PRD's **Two-Track Licensing Architecture**:

1. **100% Original Authored Content (JapsEasy IP — Track B Commercial-Ready):**
   - All N5–N3 dialogs, N2–N1 roadmap summaries, Dual-Register comparisons, Anime-Bridge notes, Indonesian translations (`id`, `gloss_id`), roleplay prompts, and Tier-5 Guided Fallback trees are **independently authored original works** owned by JapsEasy.
   - **Why Indonesian glosses MUST be original:** Per EDRDG's official licence statement (`edrdg.org/edrdg/licence.html`), non-English translations inside JMdict hold separate copyrights belonging to their respective compilers; only the Japanese–English core is uniformly covered under CC BY-SA 4.0. Writing original natural Indonesian glosses eliminates third-party copyright ambiguity *and* delivers far superior colloquial Indonesian for learners.
2. **Strict Zero Re-Hosting Policy for The Japan Foundation's IRODORI:**
   - **NEVER** copy, mirror, embed, or re-host IRODORI PDFs, MP3 audio ZIPs, dialog scripts, exercises, or illustrations inside the JapsEasy repository, `dist/`, or Cloudflare R2.
   - **Legal reason:** IRODORI is copyrighted by The Japan Foundation (NOT Creative Commons). Its Terms of Use forbid commercial exploitation, forbid editing illustrations, forbid creating unrelated new materials, and specify Japanese law (Saitama District Court jurisdiction).
   - **Technical reason:** IRODORI "PDF with audio" files range from **51.4 MB (L3) to 181 MB (L7)** — far exceeding Cloudflare Pages/Workers' **25 MiB per-file static asset limit**.
   - **Compliant integration:** Provide clear, respectful **official outbound reference links** on `/credits` (and an optional "Official Free Textbook Reference" link card) pointing learners directly to The Japan Foundation's official **IRODORI Indonesia** and **IRODORI Global** portals.
3. **ShareAlike Scope (CC BY-SA 4.0 / 3.0):**
   - ShareAlike obligations apply to any redistributed/adapted open data files (e.g., filtered `dictionary.json` derived from JMdict/KANJIDIC2, adapted KanjiVG SVG stroke datasets, or Kanjium pitch-accent data), while preserving JapsEasy's original UI codebase and original authored dialogs cleanly. *(Standard open-data compliance practice; consult qualified counsel before commercial legal filings.)*
4. **Persistent Visibility Requirement (EDRDG Mandate):**
   - EDRDG explicitly states that attribution **cannot appear only on a launch/splash screen**. Therefore, `/credits` MUST be persistently linked in:
     1. Global site footer on desktop & mobile,
     2. Settings navigation (`/settings` → "Licenses & Attribution"), and
     3. Bottom footer of the **Tap-to-Lookup Dictionary Drawer** (`Data: JMdict/KANJIDIC2 CC BY-SA 4.0 · Credits → /credits`).

---

### 6.2 Mandatory Attribution Matrix for `/credits`

| Resource / Source | Usage in JapsEasy | Exact License | Required License & Project URLs | Special Compliance Notes |
| :-- | :-- | :-- | :-- | :-- |
| **JMdict / EDICT** *(Electronic Dictionary Research and Development Group — EDRDG)* | Curated English dictionary glosses & POS metadata for Tap-to-Lookup (`dictionary.json`) | **CC BY-SA 4.0** (JA–EN core) | Project: `https://www.edrdg.org/jmdict/j_jmdict.html`<br>Licence: `https://www.edrdg.org/edrdg/licence.html`<br>CC Deed: `https://creativecommons.org/licenses/by-sa/4.0/` | Attribution must be persistently accessible (never splash-only). Indonesian glosses are authored independently by JapsEasy. |
| **KANJIDIC2 & RADKFILE/KRADFILE** *(EDRDG)* | Kanji readings, stroke counts, JLPT bands & radical breakdowns inside Tap-to-Lookup | **CC BY-SA 4.0** | Project: `https://www.edrdg.org/wiki/index.php/KANJIDIC_Project`<br>Licence: `https://www.edrdg.org/edrdg/licence.html`<br>CC Deed: `https://creativecommons.org/licenses/by-sa/4.0/` | ShareAlike applies to derived kanji data subsets. |
| **KanjiVG** *(Ulrich Apel)* | Kanji stroke-order SVG paths & animation viewer (P1 feature, covering 100% of 2,136 Joyo kanji) | **CC BY-SA 3.0** | Project: `https://kanjivg.tagaini.net/`<br>CC Deed: `https://creativecommons.org/licenses/by-sa/3.0/` | Any adapted/animated KanjiVG SVG files remain licensed under CC BY-SA 3.0. |
| **Tatoeba** *(Tatoeba Community Contributors)* | Optional supplemental example sentences & CC0 audio (all JapsEasy core dialogs remain 100% original) | Text: **CC BY 2.0 FR**<br>Audio: **CC0 1.0** | Project: `https://tatoeba.org/`<br>Text Licence: `https://creativecommons.org/licenses/by/2.0/fr/`<br>Audio Deed: `https://creativecommons.org/publicdomain/zero/1.0/` | Whenever any Tatoeba sentence is displayed, retain contributor attribution + sentence ID link; CC0 audio requires no restriction. |
| **Kanjium** *(Uros Ozvatic / Uros O.)* | Tokyo Japanese pitch-accent markings (P2 feature) | **CC BY-SA 4.0** | Project: `https://github.com/mifunetoshiro/kanjium`<br>CC Deed: `https://creativecommons.org/licenses/by-sa/4.0/` | ShareAlike applies to derived pitch-accent dataset. |
| **Kanji alive** *(University of Chicago / Kanji alive)* | Optional P1/P2 vocabulary pronunciation audio clips | **CC BY 4.0** | Project: `https://app.kanjialive.com/`<br>CC Deed: `https://creativecommons.org/licenses/by/4.0/` | Attribution required if pronunciation audio assets are bundled/streamed. |
| **IRODORI: Japanese for Life in Japan** *(The Japan Foundation)* | **Outbound Official Reference ONLY** — zero hosted PDFs, MP3s, text, or illustrations | **Copyright © The Japan Foundation** *(All Rights Reserved; Non-CC)* | **IRODORI Indonesia (JF Jakarta):** `https://sites.google.com/view/jf-irodori/halaman-muka`<br>**IRODORI Global:** `https://www.irodori.jpf.go.jp/`<br>**IRODORI Online Course:** `https://www.irodori-online.jpf.go.jp/` | Explicit non-affiliation statement required. Official JF Jakarta contact (from public portal): Tel `(021) 520 1266`, Email `pkj@jpf.go.jp`. |

---

### 6.3 Exact Required Copy & Ready-to-Implement `/credits` Data Payload (`src/data/credits.ts`)

Codex should render `/credits` directly from this bilingual (`en` / `id`) data module so every legal clause, license string, and outbound URL is guaranteed present and clickable.

```ts
export interface CreditEntry {
  id: string;
  name: string;
  authorOrOrg: string;
  phase: 'MVP (Active)' | 'P1 (Planned)' | 'P2 (Planned)' | 'Official Outbound Reference';
  licenseName: string;
  licenseUrl: string;
  projectUrl: string;
  extraLinks?: { label_en: string; label_id: string; url: string }[];
  attribution_en: string;
  attribution_id: string;
}

export const CREDITS_DISCLOSURES = {
  pageTitle_en: 'Open Data Licenses, Attribution & Official References',
  pageTitle_id: 'Lisensi Data Terbuka, Atribusi & Tautan Resmi',
  originalContentNotice_en:
    'All JapsEasy conversation dialogs (JLPT N5–N3), dual-register comparisons, anime-bridge cultural notes, roleplay scripts, and Indonesian glosses are 100% original works authored independently for JapsEasy.',
  originalContentNotice_id:
    'Seluruh dialog percakapan JapsEasy (JLPT N5–N3), perbandingan ragam Teineigo vs Futsuukei, catatan budaya jembatan anime, skrip roleplay, serta glosa Bahasa Indonesia ditulis 100% secara orisinal untuk JapsEasy.',
  japanFoundationNonAffiliation_en:
    'JapsEasy is an independent learning application and is not affiliated with, endorsed by, or sponsored by The Japan Foundation. JapsEasy does NOT re-host any IRODORI PDFs, MP3 audio files, scripts, or illustrations. Official IRODORI materials are linked directly to The Japan Foundation portals below.',
  japanFoundationNonAffiliation_id:
    'JapsEasy adalah aplikasi belajar independen dan tidak berafiliasi dengan, didukung oleh, maupun disponsori oleh The Japan Foundation. JapsEasy TIDAK meng-host ulang berkas PDF, audio MP3, naskah, maupun ilustrasi IRODORI. Materi resmi IRODORI ditautkan langsung ke portal resmi The Japan Foundation di bawah ini.',
  aiDisclaimer_en:
    'AI Roleplay outputs are generated automatically by third-party or edge language models. Always cross-check grammar and keigo nuances against JapsEasy curated dialogs.',
  aiDisclaimer_id:
    'Respons AI Roleplay dihasilkan secara otomatis oleh model bahasa pihak ketiga/edge. Selalu cocokkan nuansa tata bahasa dan keigo dengan dialog terkurasi JapsEasy.',
} as const;

export const OPEN_DATA_CREDITS: CreditEntry[] = [
  {
    id: 'edrdg-jmdict',
    name: 'JMdict / EDICT Japanese–English Dictionary',
    authorOrOrg: 'Electronic Dictionary Research and Development Group (EDRDG)',
    phase: 'MVP (Active)',
    licenseName: 'CC BY-SA 4.0',
    licenseUrl: 'https://www.edrdg.org/edrdg/licence.html',
    projectUrl: 'https://www.edrdg.org/jmdict/j_jmdict.html',
    extraLinks: [
      {
        label_en: 'Creative Commons BY-SA 4.0 Deed',
        label_id: 'Teks Lisensi CC BY-SA 4.0',
        url: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
    ],
    attribution_en:
      'This application uses curated Japanese–English lexical data derived from the JMdict/EDICT dictionary files, which are the property of the Electronic Dictionary Research and Development Group (EDRDG) and are used in conformance with the Group’s licence (CC BY-SA 4.0). Indonesian translations in JapsEasy are independently authored.',
    attribution_id:
      'Aplikasi ini menggunakan data leksikal Jepang–Inggris terkurasi yang diturunkan dari berkas kamus JMdict/EDICT milik Electronic Dictionary Research and Development Group (EDRDG) sesuai ketentuan lisensi CC BY-SA 4.0. Glosa Bahasa Indonesia di JapsEasy disusun secara independen.',
  },
  {
    id: 'edrdg-kanjidic2',
    name: 'KANJIDIC2 & RADKFILE/KRADFILE',
    authorOrOrg: 'Electronic Dictionary Research and Development Group (EDRDG)',
    phase: 'MVP (Active)',
    licenseName: 'CC BY-SA 4.0',
    licenseUrl: 'https://www.edrdg.org/edrdg/licence.html',
    projectUrl: 'https://www.edrdg.org/wiki/index.php/KANJIDIC_Project',
    attribution_en:
      'Kanji readings, stroke counts, JLPT metadata, and radical information are derived from the KANJIDIC2 and RADKFILE/KRADFILE projects of the Electronic Dictionary Research and Development Group (EDRDG), licensed under CC BY-SA 4.0.',
    attribution_id:
      'Bacaan kanji, jumlah guratan, metadata JLPT, dan dekomposisi radikal berasal dari proyek KANJIDIC2 serta RADKFILE/KRADFILE milik EDRDG di bawah lisensi CC BY-SA 4.0.',
  },
  {
    id: 'kanjivg',
    name: 'KanjiVG Stroke Order SVG Data',
    authorOrOrg: 'Ulrich Apel & KanjiVG Contributors',
    phase: 'P1 (Planned)',
    licenseName: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    projectUrl: 'https://kanjivg.tagaini.net/',
    attribution_en:
      'Kanji stroke-order vector diagrams (Kanji Stroke Order Viewer) are based on KanjiVG data, copyright © Ulrich Apel, released under the Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0) licence.',
    attribution_id:
      'Diagram vektor urutan guratan kanji (Kanji Stroke Order Viewer) berbasis data KanjiVG hak cipta © Ulrich Apel yang dirilis di bawah lisensi Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0).',
  },
  {
    id: 'tatoeba',
    name: 'Tatoeba Example Sentences & Audio',
    authorOrOrg: 'Tatoeba Project Contributors',
    phase: 'MVP (Active)',
    licenseName: 'CC BY 2.0 FR (Text) / CC0 1.0 (Audio)',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/fr/',
    projectUrl: 'https://tatoeba.org/',
    extraLinks: [
      {
        label_en: 'CC0 1.0 Public Domain Dedication (Audio)',
        label_id: 'Lisensi CC0 1.0 Domain Publik (Audio)',
        url: 'https://creativecommons.org/publicdomain/zero/1.0/',
      },
    ],
    attribution_en:
      'Supplemental community example sentences (when referenced outside JapsEasy original dialogs) are sourced from Tatoeba contributors under CC BY 2.0 FR, and supplemental community audio under CC0 1.0.',
    attribution_id:
      'Contoh kalimat komunitas tambahan (bila ditampilkan di luar dialog orisinal JapsEasy) bersumber dari para kontributor Tatoeba di bawah lisensi CC BY 2.0 FR, sedangkan audio komunitas berlisensi CC0 1.0.',
  },
  {
    id: 'kanjium',
    name: 'Kanjium Pitch Accent Database',
    authorOrOrg: 'Uros O. (Kanjium Project)',
    phase: 'P2 (Planned)',
    licenseName: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    projectUrl: 'https://github.com/mifunetoshiro/kanjium',
    attribution_en:
      'Tokyo Japanese pitch-accent annotations (P2 feature) use pitch-accent data from the Kanjium project, licensed under CC BY-SA 4.0.',
    attribution_id:
      'Penanda aksen nada Tokyo (fitur P2) menggunakan data aksen nada dari proyek Kanjium di bawah lisensi CC BY-SA 4.0.',
  },
  {
    id: 'kanji-alive',
    name: 'Kanji alive Audio Dataset',
    authorOrOrg: 'Kanji alive (University of Chicago)',
    phase: 'P1 (Planned)',
    licenseName: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    projectUrl: 'https://app.kanjialive.com/',
    attribution_en:
      'Optional supplemental kanji/vocabulary pronunciation audio references Kanji alive open media licensed under CC BY 4.0.',
    attribution_id:
      'Audio pelafalan kosakata/kanji tambahan opsional merujuk pada media terbuka Kanji alive berlisensi CC BY 4.0.',
  },
];

export const OFFICIAL_EXTERNAL_RESOURCES: CreditEntry[] = [
  {
    id: 'jf-irodori-id',
    name: 'IRODORI: Bahasa Jepang untuk Kehidupan di Jepang (Edisi Bahasa Indonesia)',
    authorOrOrg: 'The Japan Foundation, Jakarta',
    phase: 'Official Outbound Reference',
    licenseName: 'Copyright © The Japan Foundation (External Official Link Only)',
    licenseUrl: 'https://www.irodori.jpf.go.jp/en/privacy.html',
    projectUrl: 'https://sites.google.com/view/jf-irodori/halaman-muka',
    extraLinks: [
      {
        label_en: 'IRODORI Global Official Portal',
        label_id: 'Portal Resmi IRODORI Global',
        url: 'https://www.irodori.jpf.go.jp/',
      },
      {
        label_en: 'IRODORI Japanese Online Course',
        label_id: 'Kursus Daring Resmi IRODORI Online',
        url: 'https://www.irodori-online.jpf.go.jp/',
      },
    ],
    attribution_en:
      'Looking for official free Japanese textbooks for daily life in Japan? Access IRODORI (Starter A1 – Elementary A2) directly on The Japan Foundation, Jakarta website (Tel: (021) 520 1266 · Email: pkj@jpf.go.jp) or the global IRODORI portal. JapsEasy links externally only and never re-hosts copyrighted Japan Foundation files.',
    attribution_id:
      'Ingin mengunduh buku teks resmi gratis untuk kehidupan sehari-hari di Jepang? Akses langsung IRODORI (Starter A1 – Elementary A2) melalui situs resmi The Japan Foundation, Jakarta (Tel: (021) 520 1266 · Email: pkj@jpf.go.jp) atau portal global IRODORI. JapsEasy hanya menautkan keluar dan tidak pernah meng-host ulang berkas berhak cipta milik The Japan Foundation.',
  },
];
```

### 6.4 Pre-Deployment Legal & Content QA Checklist

Before merging the curriculum & `/credits` branch to production (`*.pages.dev`):
- [ ] **Zero Irodori Assets Check:** Confirm zero `.pdf`, `.mp3`, `.zip`, or illustration files from IRODORI exist anywhere in `src/`, `public/`, `dist/`, or Cloudflare R2.
- [ ] **Persistent `/credits` Links:** Confirm `/credits` is reachable in 1 click from the global footer, `/settings`, AND inside the Tap-to-Lookup Dictionary Drawer (fulfilling EDRDG's non-launch-page rule).
- [ ] **All Required URLs Live & Exact:** Verify outbound links render with `rel="noopener noreferrer" target="_blank"` for `edrdg.org/edrdg/licence.html`, `kanjivg.tagaini.net`, `tatoeba.org`, `github.com/mifunetoshiro/kanjium`, `sites.google.com/view/jf-irodori/halaman-muka`, and `irodori.jpf.go.jp`.
- [ ] **AI Output Banner Present:** Confirm the Roleplay chat UI displays the non-authoritative disclaimer (*"AI-generated response — cross-check with curated dialogs"* / *"Keluaran AI — cocokkan dengan dialog terkurasi"*).
- [ ] **Curriculum Integrity Validation Passed:** Confirm `tokens.map(t => t.surface).join('') === text_ja` and 100% of `TokenSegment.dictId` keys resolve in `public/data/dictionary.json` with `< 50 ms` client lookup and `0` Worker calls.
