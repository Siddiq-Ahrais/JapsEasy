import type { LessonModule } from '../../types/curriculum'
import { catalog } from './catalog'

export const N5_LESSONS: LessonModule[] = [
  {
    ...catalog['n5-01'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "アンディ",
        "name_romaji": "Andi",
        "role_en": "Student",
        "role_id": "Pelajar",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "佐藤",
        "name_romaji": "Satou",
        "role_en": "Partner",
        "role_id": "Teman",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "Nice to meet you. I'm Andi, from Indonesia. Pleased to meet you.",
        "id": "Salam kenal. Saya Andi, asal Indonesia. Mohon bimbingannya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "はじめまして。アンディです。インドネシアから来ました。よろしくお願いします。",
            "reading_kana": "はじめまして。アンディです。インドネシアからきました。よろしくおねがいします。",
            "ruby_segments": [
              { "base": "はじめまして。アンディです。インドネシアから" },
              { "base": "来", "rt": "き" },
              { "base": "ました。よろしくお" },
              { "base": "願", "rt": "ねが" },
              { "base": "いします。" }
            ],
            "romaji": "Hajimemashite. Andi desu. Indoneshia kara kimashita. Yoroshiku onegai shimasu.",
            "tokens": [
              { "surface": "はじめまして", "reading": "はじめまして", "romaji": "hajimemashite", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "アンディ", "reading": "あんでぃ", "romaji": "andi", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "インドネシア", "reading": "いんどねしあ", "romaji": "indoneshia", "dictId": null },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "来ました", "reading": "きました", "romaji": "kimashita", "dictId": null, "ruby": [ { "base": "来", "rt": "き" }, { "base": "ました" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "よろしく", "reading": "よろしく", "romaji": "yoroshiku", "dictId": null },
              { "surface": "お願い", "reading": "おねがい", "romaji": "onegai", "dictId": null, "ruby": [ { "base": "お" }, { "base": "願", "rt": "ねが" }, { "base": "い" } ] },
              { "surface": "します", "reading": "します", "romaji": "shimasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "はじめまして、アンディだよ。インドネシアから来たんだ。よろしくね！",
            "reading_kana": "はじめまして、アンディだよ。インドネシアからきたんだ。よろしくね！",
            "ruby_segments": [
              { "base": "はじめまして、アンディだよ。インドネシアから" },
              { "base": "来", "rt": "き" },
              { "base": "たんだ。よろしくね！" }
            ],
            "romaji": "Hajimemashite, Andi da yo. Indoneshia kara kita nda. Yoroshiku ne!",
            "tokens": [
              { "surface": "はじめまして", "reading": "はじめまして", "romaji": "hajimemashite", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "アンディ", "reading": "あんでぃ", "romaji": "andi", "dictId": null },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "インドネシア", "reading": "いんどねしあ", "romaji": "indoneshia", "dictId": null },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "来た", "reading": "きた", "romaji": "kita", "dictId": null, "ruby": [ { "base": "来", "rt": "き" }, { "base": "た" } ] },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "よろしく", "reading": "よろしく", "romaji": "yoroshiku", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "です→だよ"
          ],
          "animeBridgeNote_en": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
          "animeBridgeNote_id": "Di anime, perkenalan sering memakai 俺は〜だ！よろしくな！. Di pertemuan nyata pertama kali, wajib pakai 〜です + よろしくお願いします. Perhatikan partikel に (bukan で) pada 東京に住んでいます."
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "Nice to meet you, I'm Satou. Do you live in Tokyo now?",
        "id": "Salam kenal, saya Satou. Sekarang tinggal di Tokyo?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "はじめまして、佐藤です。今、東京に住んでいますか。",
            "reading_kana": "はじめまして、さとうです。いま、とうきょうにすんでいますか。",
            "ruby_segments": [
              { "base": "はじめまして、" },
              { "base": "佐藤", "rt": "さとう" },
              { "base": "です。" },
              { "base": "今", "rt": "いま" },
              { "base": "、" },
              { "base": "東京", "rt": "とうきょう" },
              { "base": "に" },
              { "base": "住", "rt": "す" },
              { "base": "んでいますか。" }
            ],
            "romaji": "Hajimemashite, Satou desu. Ima, Toukyou ni sunde imasu ka.",
            "tokens": [
              { "surface": "はじめまして", "reading": "はじめまして", "romaji": "hajimemashite", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "佐藤", "reading": "さとう", "romaji": "satou", "dictId": null, "ruby": [ { "base": "佐藤", "rt": "さとう" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "今", "reading": "いま", "romaji": "ima", "dictId": "w_ima", "ruby": [ { "base": "今", "rt": "いま" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "東京", "reading": "とうきょう", "romaji": "toukyou", "dictId": null, "ruby": [ { "base": "東京", "rt": "とうきょう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "住んで", "reading": "すんで", "romaji": "sunde", "dictId": null, "ruby": [ { "base": "住", "rt": "す" }, { "base": "んで" } ] },
              { "surface": "います", "reading": "います", "romaji": "imasu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "はじめまして、佐藤だよ。今、東京に住んでるの？",
            "reading_kana": "はじめまして、さとうだよ。いま、とうきょうにすんでるの？",
            "ruby_segments": [
              { "base": "はじめまして、" },
              { "base": "佐藤", "rt": "さとう" },
              { "base": "だよ。" },
              { "base": "今", "rt": "いま" },
              { "base": "、" },
              { "base": "東京", "rt": "とうきょう" },
              { "base": "に" },
              { "base": "住", "rt": "す" },
              { "base": "んでるの？" }
            ],
            "romaji": "Hajimemashite, Satou da yo. Ima, Toukyou ni sunderu no?",
            "tokens": [
              { "surface": "はじめまして", "reading": "はじめまして", "romaji": "hajimemashite", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "佐藤", "reading": "さとう", "romaji": "satou", "dictId": null, "ruby": [ { "base": "佐藤", "rt": "さとう" } ] },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "今", "reading": "いま", "romaji": "ima", "dictId": "w_ima", "ruby": [ { "base": "今", "rt": "いま" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "東京", "reading": "とうきょう", "romaji": "toukyou", "dictId": null, "ruby": [ { "base": "東京", "rt": "とうきょう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "住んでる", "reading": "すんでる", "romaji": "sunderu", "dictId": null, "ruby": [ { "base": "住", "rt": "す" }, { "base": "んでる" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "住んでいます→住んでる"
          ],
          "animeBridgeNote_en": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
          "animeBridgeNote_id": "Di anime, perkenalan sering memakai 俺は〜だ！よろしくな！. Di pertemuan nyata pertama kali, wajib pakai 〜です + よろしくお願いします. Perhatikan partikel に (bukan で) pada 東京に住んでいます."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "Excuse me, one more time slowly please. I'm still studying Japanese.",
        "id": "Maaf, boleh diulang pelan-pelan? Bahasa Jepang saya masih belajar.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "すみません、もう一度ゆっくりお願いします。日本語はまだ勉強中です。",
            "reading_kana": "すみません、もういちどゆっくりおねがいします。にほんごはまだべんきょうちゅうです。",
            "ruby_segments": [
              { "base": "すみません、もう" },
              { "base": "一度", "rt": "いちど" },
              { "base": "ゆっくりお" },
              { "base": "願", "rt": "ねが" },
              { "base": "いします。" },
              { "base": "日本語", "rt": "にほんご" },
              { "base": "はまだ" },
              { "base": "勉強中", "rt": "べんきょうちゅう" },
              { "base": "です。" }
            ],
            "romaji": "Sumimasen, mou ichido yukkuri onegai shimasu. Nihongo wa mada benkyouchuu desu.",
            "tokens": [
              { "surface": "すみません", "reading": "すみません", "romaji": "sumimasen", "dictId": "w_sumimasen" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "もう", "reading": "もう", "romaji": "mou", "dictId": null },
              { "surface": "一度", "reading": "いちど", "romaji": "ichido", "dictId": null, "ruby": [ { "base": "一度", "rt": "いちど" } ] },
              { "surface": "ゆっくり", "reading": "ゆっくり", "romaji": "yukkuri", "dictId": null },
              { "surface": "お願い", "reading": "おねがい", "romaji": "onegai", "dictId": null, "ruby": [ { "base": "お" }, { "base": "願", "rt": "ねが" }, { "base": "い" } ] },
              { "surface": "します", "reading": "します", "romaji": "shimasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "日本語", "reading": "にほんご", "romaji": "nihongo", "dictId": null, "ruby": [ { "base": "日本語", "rt": "にほんご" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "まだ", "reading": "まだ", "romaji": "mada", "dictId": "w_mada" },
              { "surface": "勉強中", "reading": "べんきょうちゅう", "romaji": "benkyouchuu", "dictId": null, "ruby": [ { "base": "勉強中", "rt": "べんきょうちゅう" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ごめん、もう一回ゆっくり言ってくれる？日本語まだ勉強中なんだ。",
            "reading_kana": "ごめん、もういっかいゆっくりいってくれる？にほんごまだべんきょうちゅうなんだ。",
            "ruby_segments": [
              { "base": "ごめん、もう" },
              { "base": "一回", "rt": "いっかい" },
              { "base": "ゆっくり" },
              { "base": "言", "rt": "い" },
              { "base": "ってくれる？" },
              { "base": "日本語", "rt": "にほんご" },
              { "base": "まだ" },
              { "base": "勉強中", "rt": "べんきょうちゅう" },
              { "base": "なんだ。" }
            ],
            "romaji": "Gomen, mou ikkai yukkuri itte kureru? Nihongo mada benkyouchuu nanda.",
            "tokens": [
              { "surface": "ごめん", "reading": "ごめん", "romaji": "gomen", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "もう", "reading": "もう", "romaji": "mou", "dictId": null },
              { "surface": "一回", "reading": "いっかい", "romaji": "ikkai", "dictId": null, "ruby": [ { "base": "一回", "rt": "いっかい" } ] },
              { "surface": "ゆっくり", "reading": "ゆっくり", "romaji": "yukkuri", "dictId": null },
              { "surface": "言って", "reading": "いって", "romaji": "itte", "dictId": null, "ruby": [ { "base": "言", "rt": "い" }, { "base": "って" } ] },
              { "surface": "くれる", "reading": "くれる", "romaji": "kureru", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true },
              { "surface": "日本語", "reading": "にほんご", "romaji": "nihongo", "dictId": null, "ruby": [ { "base": "日本語", "rt": "にほんご" } ] },
              { "surface": "まだ", "reading": "まだ", "romaji": "mada", "dictId": "w_mada" },
              { "surface": "勉強中", "reading": "べんきょうちゅう", "romaji": "benkyouchuu", "dictId": null, "ruby": [ { "base": "勉強中", "rt": "べんきょうちゅう" } ] },
              { "surface": "なんだ", "reading": "なんだ", "romaji": "nanda", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "お願いします→言ってくれる"
          ],
          "animeBridgeNote_en": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
          "animeBridgeNote_id": "Di anime, perkenalan sering memakai 俺は〜だ！よろしくな！. Di pertemuan nyata pertama kali, wajib pakai 〜です + よろしくお願いします. Perhatikan partikel に (bukan で) pada 東京に住んでいます."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "Of course! Do you live in Tokyo now? Let's speak slowly.",
        "id": "Tentu! Sekarang tinggal di Tokyo? Kita ngobrol pelan-pelan saja ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "もちろんです！今、東京に住んでいますか。ゆっくり話しましょう。",
            "reading_kana": "もちろんです！いま、とうきょうにすんでいますか。ゆっくりはなしましょう。",
            "ruby_segments": [
              { "base": "もちろんです！" },
              { "base": "今", "rt": "いま" },
              { "base": "、" },
              { "base": "東京", "rt": "とうきょう" },
              { "base": "に" },
              { "base": "住", "rt": "す" },
              { "base": "んでいますか。ゆっくり" },
              { "base": "話", "rt": "はな" },
              { "base": "しましょう。" }
            ],
            "romaji": "Mochiron desu! Ima, Toukyou ni sunde imasu ka. Yukkuri hanashimashou.",
            "tokens": [
              { "surface": "もちろん", "reading": "もちろん", "romaji": "mochiron", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "今", "reading": "いま", "romaji": "ima", "dictId": "w_ima", "ruby": [ { "base": "今", "rt": "いま" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "東京", "reading": "とうきょう", "romaji": "toukyou", "dictId": null, "ruby": [ { "base": "東京", "rt": "とうきょう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "住んで", "reading": "すんで", "romaji": "sunde", "dictId": null, "ruby": [ { "base": "住", "rt": "す" }, { "base": "んで" } ] },
              { "surface": "います", "reading": "います", "romaji": "imasu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "ゆっくり", "reading": "ゆっくり", "romaji": "yukkuri", "dictId": null },
              { "surface": "話しましょう", "reading": "はなしましょう", "romaji": "hanashimashou", "dictId": null, "ruby": [ { "base": "話", "rt": "はな" }, { "base": "しましょう" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "もちろん！今、東京に住んでる？ゆっくり話そうね。",
            "reading_kana": "もちろん！いま、とうきょうにすんでる？ゆっくりはなそうね。",
            "ruby_segments": [
              { "base": "もちろん！" },
              { "base": "今", "rt": "いま" },
              { "base": "、" },
              { "base": "東京", "rt": "とうきょう" },
              { "base": "に" },
              { "base": "住", "rt": "す" },
              { "base": "んでる？ゆっくり" },
              { "base": "話", "rt": "はな" },
              { "base": "そうね。" }
            ],
            "romaji": "Mochiron! Ima, Toukyou ni sunderu? Yukkuri hanasou ne.",
            "tokens": [
              { "surface": "もちろん", "reading": "もちろん", "romaji": "mochiron", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "今", "reading": "いま", "romaji": "ima", "dictId": "w_ima", "ruby": [ { "base": "今", "rt": "いま" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "東京", "reading": "とうきょう", "romaji": "toukyou", "dictId": null, "ruby": [ { "base": "東京", "rt": "とうきょう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "住んでる", "reading": "すんでる", "romaji": "sunderu", "dictId": null, "ruby": [ { "base": "住", "rt": "す" }, { "base": "んでる" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true },
              { "surface": "ゆっくり", "reading": "ゆっくり", "romaji": "yukkuri", "dictId": null },
              { "surface": "話そう", "reading": "はなそう", "romaji": "hanasou", "dictId": "w_hanasu", "ruby": [ { "base": "話", "rt": "はな" }, { "base": "そう" } ] },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "話しましょう→話そう"
          ],
          "animeBridgeNote_en": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
          "animeBridgeNote_id": "Di anime, perkenalan sering memakai 俺は〜だ！よろしくな！. Di pertemuan nyata pertama kali, wajib pakai 〜です + よろしくお願いします. Perhatikan partikel に (bukan で) pada 東京に住んでいます."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n5-01",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": true,
      "maxTurns": 8,
      "mission_en": "Meet a new language partner and ask them to slow down.",
      "mission_id": "Kenalan dengan teman belajar dan minta dia bicara lebih pelan.",
      "checklist_en": [
        "Introduce yourself",
        "Ask for a slower repeat",
        "Say where you live and close"
      ],
      "checklist_id": [
        "Perkenalkan diri",
        "Minta diulangi lebih pelan",
        "Sebutkan tempat tinggal dan akhiri"
      ],
      "compressedSystemPrompt_en": "Role: Satou (friendly JP language-exchange peer). Level: JLPT N5 teineigo. Ask learner's name, country, where they live, and study time. Speak slightly fast on Turn 2 so learner can practice asking 'yukkuri onegai shimasu'. Max 2 short JA sentences. Strict pipe format.",
      "openingTurn": {
        "teineigo": {
          "ja": "お名前は？",
          "reading_kana": "おなまえは？",
          "romaji": "Onamae wa?",
          "en": "Your name?",
          "id": "Namamu siapa?",
          "fix": "ok",
          "tip": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
          "next": "Introduce yourself"
        },
        "futsuukei": {
          "ja": "お名前は？",
          "reading_kana": "おなまえは？",
          "romaji": "Onamae wa?",
          "en": "Your name?",
          "id": "Namamu siapa?",
          "fix": "ok",
          "tip": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
          "next": "Introduce yourself"
        }
      },
      "fallbackTree": {
        "startNodeId": "n5_01_t1",
        "nodes": {
          "n5_01_t1": {
            "nodeId": "n5_01_t1",
            "turnIndex": 1,
            "promptCue_en": "Introduce yourself",
            "promptCue_id": "Perkenalkan diri",
            "options": [
              {
                "id": "n5_01_t1_polite",
                "userPrompt_ja": "はじめまして。アンディです。インドネシアから来ました。よろしくお願いします。",
                "userPrompt_romaji": "Hajimemashite. Andi desu. Indoneshia kara kimashita. Yoroshiku onegai shimasu.",
                "userPrompt_en": "Nice to meet you. I'm Andi, from Indonesia. Pleased to meet you.",
                "userPrompt_id": "Salam kenal. Saya Andi, asal Indonesia. Mohon bimbingannya.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "はじめまして、佐藤です。今、東京に住んでいますか。",
                  "reading_kana": "はじめまして、さとうです。いま、とうきょうにすんでいますか。",
                  "romaji": "Hajimemashite, Satou desu. Ima, Toukyou ni sunde imasu ka.",
                  "en": "Nice to meet you, I'm Satou. Do you live in Tokyo now?",
                  "id": "Salam kenal, saya Satou. Sekarang tinggal di Tokyo?",
                  "fix": "ok",
                  "tip": "Give your name with です, then your country with から来ました.",
                  "next": "Ask for a slower repeat"
                },
                "nextNodeId": "n5_01_t2"
              },
              {
                "id": "n5_01_t1_casual",
                "userPrompt_ja": "はじめまして、アンディだよ。インドネシアから来たんだ。よろしくね！",
                "userPrompt_romaji": "Hajimemashite, Andi da yo. Indoneshia kara kita nda. Yoroshiku ne!",
                "userPrompt_en": "Nice to meet you. I'm Andi, from Indonesia. Pleased to meet you.",
                "userPrompt_id": "Salam kenal. Saya Andi, asal Indonesia. Mohon bimbingannya.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "はじめまして、佐藤です。今、東京に住んでいますか。",
                  "reading_kana": "はじめまして、さとうです。いま、とうきょうにすんでいますか。",
                  "romaji": "Hajimemashite, Satou desu. Ima, Toukyou ni sunde imasu ka.",
                  "en": "Nice to meet you, I'm Satou. Do you live in Tokyo now?",
                  "id": "Salam kenal, saya Satou. Sekarang tinggal di Tokyo?",
                  "fix": "Try the polite form here: はじめまして。アンディです。インドネシアから来ました。よろしくお願いします。",
                  "tip": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
                  "next": "Ask for a slower repeat"
                },
                "nextNodeId": "n5_01_t2"
              }
            ]
          },
          "n5_01_t2": {
            "nodeId": "n5_01_t2",
            "turnIndex": 2,
            "promptCue_en": "Ask for a slower repeat",
            "promptCue_id": "Minta diulangi lebih pelan",
            "options": [
              {
                "id": "n5_01_t2_polite",
                "userPrompt_ja": "すみません、もう一度ゆっくりお願いします。日本語はまだ勉強中です。",
                "userPrompt_romaji": "Sumimasen, mou ichido yukkuri onegai shimasu. Nihongo wa mada benkyouchuu desu.",
                "userPrompt_en": "Excuse me, one more time slowly please. I'm still studying Japanese.",
                "userPrompt_id": "Maaf, boleh diulang pelan-pelan? Bahasa Jepang saya masih belajar.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "もちろんです！今、東京に住んでいますか。ゆっくり話しましょう。",
                  "reading_kana": "もちろんです！いま、とうきょうにすんでいますか。ゆっくりはなしましょう。",
                  "romaji": "Mochiron desu! Ima, Toukyou ni sunde imasu ka. Yukkuri hanashimashou.",
                  "en": "Of course! Do you live in Tokyo now? Let's speak slowly.",
                  "id": "Tentu! Sekarang tinggal di Tokyo? Kita ngobrol pelan-pelan saja ya.",
                  "fix": "ok",
                  "tip": "Pair もう一度 with ゆっくり to ask for a slower repeat.",
                  "next": "Say where you live and close"
                },
                "nextNodeId": "n5_01_t3"
              },
              {
                "id": "n5_01_t2_casual",
                "userPrompt_ja": "ごめん、もう一回ゆっくり言ってくれる？日本語まだ勉強中なんだ。",
                "userPrompt_romaji": "Gomen, mou ikkai yukkuri itte kureru? Nihongo mada benkyouchuu nanda.",
                "userPrompt_en": "Excuse me, one more time slowly please. I'm still studying Japanese.",
                "userPrompt_id": "Maaf, boleh diulang pelan-pelan? Bahasa Jepang saya masih belajar.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "もちろんです！今、東京に住んでいますか。ゆっくり話しましょう。",
                  "reading_kana": "もちろんです！いま、とうきょうにすんでいますか。ゆっくりはなしましょう。",
                  "romaji": "Mochiron desu! Ima, Toukyou ni sunde imasu ka. Yukkuri hanashimashou.",
                  "en": "Of course! Do you live in Tokyo now? Let's speak slowly.",
                  "id": "Tentu! Sekarang tinggal di Tokyo? Kita ngobrol pelan-pelan saja ya.",
                  "fix": "Try the polite form here: すみません、もう一度ゆっくりお願いします。日本語はまだ勉強中です。",
                  "tip": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
                  "next": "Say where you live and close"
                },
                "nextNodeId": "n5_01_t3"
              }
            ]
          },
          "n5_01_t3": {
            "nodeId": "n5_01_t3",
            "turnIndex": 3,
            "promptCue_en": "Say where you live and close",
            "promptCue_id": "Sebutkan tempat tinggal dan akhiri",
            "options": [
              {
                "id": "n5_01_t3_polite",
                "userPrompt_ja": "東京に住んでいます。よろしくお願いします。",
                "userPrompt_romaji": "Toukyou ni sunde imasu. Yoroshiku onegai shimasu.",
                "userPrompt_en": "I live in Tokyo. Nice to meet you!",
                "userPrompt_id": "Saya tinggal di Tokyo. Salam kenal!",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "こちらこそ、よろしくお願いします。",
                  "reading_kana": "こちらこそ、よろしくおねがいします。",
                  "romaji": "Kochira koso, yoroshiku onegai shimasu.",
                  "en": "Likewise. Nice to meet you!",
                  "id": "Saya juga, salam kenal!",
                  "fix": "ok",
                  "tip": "Mark your home with に in 東京に住んでいます.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              },
              {
                "id": "n5_01_t3_casual",
                "userPrompt_ja": "東京に住んでるよ。よろしくね！",
                "userPrompt_romaji": "Toukyou ni sunderu yo. Yoroshiku ne!",
                "userPrompt_en": "I live in Tokyo. Nice to meet you!",
                "userPrompt_id": "Saya tinggal di Tokyo. Salam kenal!",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "こちらこそ、よろしくお願いします。",
                  "reading_kana": "こちらこそ、よろしくおねがいします。",
                  "romaji": "Kochira koso, yoroshiku onegai shimasu.",
                  "en": "Likewise. Nice to meet you!",
                  "id": "Saya juga, salam kenal!",
                  "fix": "Try the polite form here: 東京に住んでいます。よろしくお願いします。",
                  "tip": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              }
            ]
          }
        },
        "completionMessage_en": "You introduced yourself and asked Satou to slow down.",
        "completionMessage_id": "Kamu sudah berkenalan dan meminta Satou bicara lebih pelan."
      }
    },
    "starterSrsPhrases": [
      {
        "id": "srs-n5-01-01",
        "lesson_id": "n5-01",
        "jlpt_level": "N5",
        "surface_ja": "はじめまして",
        "reading": "はじめまして",
        "romaji": "hajimemashite",
        "gloss_en": "Nice to meet you",
        "gloss_id": "Salam kenal",
        "register_note": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
        "example_ja": "はじめまして。アンディです。インドネシアから来ました。よろしくお願いします。",
        "example_id": "Salam kenal. Saya Andi, asal Indonesia. Mohon bimbingannya."
      },
      {
        "id": "srs-n5-01-02",
        "lesson_id": "n5-01",
        "jlpt_level": "N5",
        "surface_ja": "〜に住んでいます",
        "reading": "〜にすんでいます",
        "romaji": "~ni sunde imasu",
        "gloss_en": "I live in…",
        "gloss_id": "Saya tinggal di…",
        "register_note": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
        "example_ja": "はじめまして、佐藤です。今、東京に住んでいますか。",
        "example_id": "Salam kenal, saya Satou. Sekarang tinggal di Tokyo?"
      },
      {
        "id": "srs-n5-01-03",
        "lesson_id": "n5-01",
        "jlpt_level": "N5",
        "surface_ja": "もう一度ゆっくりお願いします",
        "reading": "もういちどゆっくりおねがいします",
        "romaji": "mou ichido yukkuri onegai shimasu",
        "gloss_en": "Once more, slowly please",
        "gloss_id": "Tolong ulangi pelan-pelan",
        "register_note": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
        "example_ja": "すみません、もう一度ゆっくりお願いします。日本語はまだ勉強中です。",
        "example_id": "Maaf, boleh diulang pelan-pelan? Bahasa Jepang saya masih belajar."
      }
    ]
  },
  {
    ...catalog['n5-02'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ナディア",
        "name_romaji": "Nadia",
        "role_en": "Student",
        "role_id": "Pelajar",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "ユイ",
        "name_romaji": "Yui",
        "role_en": "Classmate",
        "role_id": "Teman sekelas",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "B",
        "en": "Around what time do you wake up every day, Nadia?",
        "id": "Nadia biasanya bangun sekitar jam berapa tiap hari?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "ナディアさんは毎日何時ごろ起きますか。",
            "reading_kana": "ナディアさんはまいにちなんじごろおきますか。",
            "ruby_segments": [
              { "base": "ナディアさんは" },
              { "base": "毎日", "rt": "まいにち" },
              { "base": "何時", "rt": "なんじ" },
              { "base": "ごろ" },
              { "base": "起", "rt": "お" },
              { "base": "きますか。" }
            ],
            "romaji": "Nadia-san wa mainichi nanji goro okimasu ka.",
            "tokens": [
              { "surface": "ナディア", "reading": "なでぃあ", "romaji": "nadia", "dictId": null },
              { "surface": "さん", "reading": "さん", "romaji": "san", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "毎日", "reading": "まいにち", "romaji": "mainichi", "dictId": "w_mainichi", "ruby": [ { "base": "毎日", "rt": "まいにち" } ] },
              { "surface": "何時", "reading": "なんじ", "romaji": "nanji", "dictId": null, "ruby": [ { "base": "何時", "rt": "なんじ" } ] },
              { "surface": "ごろ", "reading": "ごろ", "romaji": "goro", "dictId": null },
              { "surface": "起きます", "reading": "おきます", "romaji": "okimasu", "dictId": null, "ruby": [ { "base": "起", "rt": "お" }, { "base": "きます" } ] },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ナディアって毎日何時ごろ起きるの？",
            "reading_kana": "ナディアってまいにちなんじごろおきるの？",
            "ruby_segments": [
              { "base": "ナディアって" },
              { "base": "毎日", "rt": "まいにち" },
              { "base": "何時", "rt": "なんじ" },
              { "base": "ごろ" },
              { "base": "起", "rt": "お" },
              { "base": "きるの？" }
            ],
            "romaji": "Nadia tte mainichi nanji goro okiru no?",
            "tokens": [
              { "surface": "ナディア", "reading": "なでぃあ", "romaji": "nadia", "dictId": null },
              { "surface": "って", "reading": "って", "romaji": "tte", "dictId": null },
              { "surface": "毎日", "reading": "まいにち", "romaji": "mainichi", "dictId": "w_mainichi", "ruby": [ { "base": "毎日", "rt": "まいにち" } ] },
              { "surface": "何時", "reading": "なんじ", "romaji": "nanji", "dictId": null, "ruby": [ { "base": "何時", "rt": "なんじ" } ] },
              { "surface": "ごろ", "reading": "ごろ", "romaji": "goro", "dictId": null },
              { "surface": "起きる", "reading": "おきる", "romaji": "okiru", "dictId": null, "ruby": [ { "base": "起", "rt": "お" }, { "base": "きる" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "起きますか→起きるの"
          ],
          "animeBridgeNote_en": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
          "animeBridgeNote_id": "Jangan bingung membedakan 貸す (kasu = meminjamkan) dan 借りる (kariru = meminjam): saat meminta pinjam barang orang, ucapkan 貸してください (\"tolong pinjamkan\") atau 借りてもいいですか (\"boleh saya pinjam?\")."
        }
      },
      {
        "turnNo": 2,
        "speakerId": "A",
        "en": "I wake up at 6:30. Class is from 9 to 12.",
        "id": "Bangun jam 6.30. Kelasnya dari jam 9 sampai jam 12.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "6時半に起きます。授業は9時から12時までです。",
            "reading_kana": "ろくじはんにおきます。じゅぎょうはくじからじゅうにじまでです。",
            "ruby_segments": [
              { "base": "6", "rt": "ろく" },
              { "base": "時半", "rt": "じはん" },
              { "base": "に" },
              { "base": "起", "rt": "お" },
              { "base": "きます。" },
              { "base": "授業", "rt": "じゅぎょう" },
              { "base": "は" },
              { "base": "9", "rt": "く" },
              { "base": "時", "rt": "じ" },
              { "base": "から" },
              { "base": "12", "rt": "じゅうに" },
              { "base": "時", "rt": "じ" },
              { "base": "までです。" }
            ],
            "romaji": "Rokuji han ni okimasu. Jugyou wa kuji kara juuniji made desu.",
            "tokens": [
              { "surface": "6時半", "reading": "ろくじはん", "romaji": "rokujihan", "dictId": null, "ruby": [ { "base": "6", "rt": "ろく" }, { "base": "時半", "rt": "じはん" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "起きます", "reading": "おきます", "romaji": "okimasu", "dictId": null, "ruby": [ { "base": "起", "rt": "お" }, { "base": "きます" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "授業", "reading": "じゅぎょう", "romaji": "jugyou", "dictId": null, "ruby": [ { "base": "授業", "rt": "じゅぎょう" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "9時", "reading": "くじ", "romaji": "kuji", "dictId": null, "ruby": [ { "base": "9", "rt": "く" }, { "base": "時", "rt": "じ" } ] },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "12時", "reading": "じゅうにじ", "romaji": "juuniji", "dictId": null, "ruby": [ { "base": "12", "rt": "じゅうに" }, { "base": "時", "rt": "じ" } ] },
              { "surface": "まで", "reading": "まで", "romaji": "made", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "6時半に起きるよ。授業は9時から12時まで。",
            "reading_kana": "ろくじはんにおきるよ。じゅぎょうはくじからじゅうにじまで。",
            "ruby_segments": [
              { "base": "6", "rt": "ろく" },
              { "base": "時半", "rt": "じはん" },
              { "base": "に" },
              { "base": "起", "rt": "お" },
              { "base": "きるよ。" },
              { "base": "授業", "rt": "じゅぎょう" },
              { "base": "は" },
              { "base": "9", "rt": "く" },
              { "base": "時", "rt": "じ" },
              { "base": "から" },
              { "base": "12", "rt": "じゅうに" },
              { "base": "時", "rt": "じ" },
              { "base": "まで。" }
            ],
            "romaji": "Rokuji han ni okiru yo. Jugyou wa kuji kara juuniji made.",
            "tokens": [
              { "surface": "6時半", "reading": "ろくじはん", "romaji": "rokujihan", "dictId": null, "ruby": [ { "base": "6", "rt": "ろく" }, { "base": "時半", "rt": "じはん" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "起きる", "reading": "おきる", "romaji": "okiru", "dictId": null, "ruby": [ { "base": "起", "rt": "お" }, { "base": "きる" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "授業", "reading": "じゅぎょう", "romaji": "jugyou", "dictId": null, "ruby": [ { "base": "授業", "rt": "じゅぎょう" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "9時", "reading": "くじ", "romaji": "kuji", "dictId": null, "ruby": [ { "base": "9", "rt": "く" }, { "base": "時", "rt": "じ" } ] },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "12時", "reading": "じゅうにじ", "romaji": "juuniji", "dictId": null, "ruby": [ { "base": "12", "rt": "じゅうに" }, { "base": "時", "rt": "じ" } ] },
              { "surface": "まで", "reading": "まで", "romaji": "made", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "起きます→起きるよ"
          ],
          "animeBridgeNote_en": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
          "animeBridgeNote_id": "Jangan bingung membedakan 貸す (kasu = meminjamkan) dan 借りる (kariru = meminjam): saat meminta pinjam barang orang, ucapkan 貸してください (\"tolong pinjamkan\") atau 借りてもいいですか (\"boleh saya pinjam?\")."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "B",
        "en": "Then shall we study together during lunch break? How about 12:30?",
        "id": "Kalau begitu, belajar bareng pas istirahat siang yuk? Jam 12.30 gimana?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "じゃあ、昼休みに一緒に勉強しましょうか。12時半はどうですか。",
            "reading_kana": "じゃあ、ひるやすみにいっしょにべんきょうしましょうか。じゅうにじはんはどうですか。",
            "ruby_segments": [
              { "base": "じゃあ、" },
              { "base": "昼休", "rt": "ひるやす" },
              { "base": "みに" },
              { "base": "一緒", "rt": "いっしょ" },
              { "base": "に" },
              { "base": "勉強", "rt": "べんきょう" },
              { "base": "しましょうか。" },
              { "base": "12", "rt": "じゅうに" },
              { "base": "時半", "rt": "じはん" },
              { "base": "はどうですか。" }
            ],
            "romaji": "Jaa, hiruyasumi ni issho ni benkyou shimashou ka. Juuniji han wa dou desu ka.",
            "tokens": [
              { "surface": "じゃあ", "reading": "じゃあ", "romaji": "jaa", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "昼休み", "reading": "ひるやすみ", "romaji": "hiruyasumi", "dictId": null, "ruby": [ { "base": "昼休", "rt": "ひるやす" }, { "base": "み" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "一緒", "reading": "いっしょ", "romaji": "issho", "dictId": null, "ruby": [ { "base": "一緒", "rt": "いっしょ" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "勉強", "reading": "べんきょう", "romaji": "benkyou", "dictId": null, "ruby": [ { "base": "勉強", "rt": "べんきょう" } ] },
              { "surface": "しましょう", "reading": "しましょう", "romaji": "shimashou", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "12時半", "reading": "じゅうにじはん", "romaji": "juunijihan", "dictId": null, "ruby": [ { "base": "12", "rt": "じゅうに" }, { "base": "時半", "rt": "じはん" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "どう", "reading": "どう", "romaji": "dou", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "じゃあ、昼休みに一緒に勉強しない？12時半はどう？",
            "reading_kana": "じゃあ、ひるやすみにいっしょにべんきょうしない？じゅうにじはんはどう？",
            "ruby_segments": [
              { "base": "じゃあ、" },
              { "base": "昼休", "rt": "ひるやす" },
              { "base": "みに" },
              { "base": "一緒", "rt": "いっしょ" },
              { "base": "に" },
              { "base": "勉強", "rt": "べんきょう" },
              { "base": "しない？" },
              { "base": "12", "rt": "じゅうに" },
              { "base": "時半", "rt": "じはん" },
              { "base": "はどう？" }
            ],
            "romaji": "Jaa, hiruyasumi ni issho ni benkyou shinai? Juuniji han wa dou?",
            "tokens": [
              { "surface": "じゃあ", "reading": "じゃあ", "romaji": "jaa", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "昼休み", "reading": "ひるやすみ", "romaji": "hiruyasumi", "dictId": null, "ruby": [ { "base": "昼休", "rt": "ひるやす" }, { "base": "み" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "一緒", "reading": "いっしょ", "romaji": "issho", "dictId": null, "ruby": [ { "base": "一緒", "rt": "いっしょ" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "勉強", "reading": "べんきょう", "romaji": "benkyou", "dictId": null, "ruby": [ { "base": "勉強", "rt": "べんきょう" } ] },
              { "surface": "しない", "reading": "しない", "romaji": "shinai", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true },
              { "surface": "12時半", "reading": "じゅうにじはん", "romaji": "juunijihan", "dictId": null, "ruby": [ { "base": "12", "rt": "じゅうに" }, { "base": "時半", "rt": "じはん" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "どう", "reading": "どう", "romaji": "dou", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "しましょうか→しない"
          ],
          "animeBridgeNote_en": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
          "animeBridgeNote_id": "Jangan bingung membedakan 貸す (kasu = meminjamkan) dan 借りる (kariru = meminjam): saat meminta pinjam barang orang, ucapkan 貸してください (\"tolong pinjamkan\") atau 借りてもいいですか (\"boleh saya pinjam?\")."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "A",
        "en": "Sounds great! Oh, excuse me, could you lend me your charger for a bit?",
        "id": "Boleh banget! Eh maaf, boleh pinjam charger sebentar?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "いいですね！あ、すみません、ちょっと充電器を貸してください。",
            "reading_kana": "いいですね！あ、すみません、ちょっとじゅうでんきをかしてください。",
            "ruby_segments": [
              { "base": "いいですね！あ、すみません、ちょっと" },
              { "base": "充電器", "rt": "じゅうでんき" },
              { "base": "を" },
              { "base": "貸", "rt": "か" },
              { "base": "してください。" }
            ],
            "romaji": "Ii desu ne! A, sumimasen, chotto juudenki o kashite kudasai.",
            "tokens": [
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "あ", "reading": "あ", "romaji": "a", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "すみません", "reading": "すみません", "romaji": "sumimasen", "dictId": "w_sumimasen" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
              { "surface": "充電器", "reading": "じゅうでんき", "romaji": "juudenki", "dictId": null, "ruby": [ { "base": "充電器", "rt": "じゅうでんき" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "貸して", "reading": "かして", "romaji": "kashite", "dictId": null, "ruby": [ { "base": "貸", "rt": "か" }, { "base": "して" } ] },
              { "surface": "ください", "reading": "ください", "romaji": "kudasai", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "いいね！あ、ごめん、ちょっと充電器貸してくれる？",
            "reading_kana": "いいね！あ、ごめん、ちょっとじゅうでんきかしてくれる？",
            "ruby_segments": [
              { "base": "いいね！あ、ごめん、ちょっと" },
              { "base": "充電器", "rt": "じゅうでんき" },
              { "base": "貸", "rt": "か" },
              { "base": "してくれる？" }
            ],
            "romaji": "Ii ne! A, gomen, chotto juudenki kashite kureru?",
            "tokens": [
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "あ", "reading": "あ", "romaji": "a", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ごめん", "reading": "ごめん", "romaji": "gomen", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
              { "surface": "充電器", "reading": "じゅうでんき", "romaji": "juudenki", "dictId": null, "ruby": [ { "base": "充電器", "rt": "じゅうでんき" } ] },
              { "surface": "貸して", "reading": "かして", "romaji": "kashite", "dictId": null, "ruby": [ { "base": "貸", "rt": "か" }, { "base": "して" } ] },
              { "surface": "くれる", "reading": "くれる", "romaji": "kureru", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "貸してください→貸してくれる"
          ],
          "animeBridgeNote_en": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
          "animeBridgeNote_id": "Jangan bingung membedakan 貸す (kasu = meminjamkan) dan 借りる (kariru = meminjam): saat meminta pinjam barang orang, ucapkan 貸してください (\"tolong pinjamkan\") atau 借りてもいいですか (\"boleh saya pinjam?\")."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n5-02",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": true,
      "maxTurns": 8,
      "mission_en": "Compare class schedules and borrow a charger.",
      "mission_id": "Cocokkan jadwal kuliah dan pinjam pengisi daya.",
      "checklist_en": [
        "Share your schedule",
        "Agree on a time",
        "Borrow a charger"
      ],
      "checklist_id": [
        "Ceritakan jadwalmu",
        "Sepakati jamnya",
        "Pinjam pengisi daya"
      ],
      "compressedSystemPrompt_en": "Role: Yui (Japanese classmate). Level: JLPT N5. Ask learner's morning schedule, propose a study meetup time (12:30 or 14:00), and react warmly if learner asks to borrow a pen/charger. Keep JA <= 2 sentences. Strict pipe format.",
      "openingTurn": {
        "teineigo": {
          "ja": "ナディアさんは毎日何時ごろ起きますか。",
          "reading_kana": "ナディアさんはまいにちなんじごろおきますか。",
          "romaji": "Nadia-san wa mainichi nanji goro okimasu ka.",
          "en": "Around what time do you wake up every day, Nadia?",
          "id": "Nadia biasanya bangun sekitar jam berapa tiap hari?",
          "fix": "ok",
          "tip": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
          "next": "Share your schedule"
        },
        "futsuukei": {
          "ja": "ナディアって毎日何時ごろ起きるの？",
          "reading_kana": "ナディアってまいにちなんじごろおきるの？",
          "romaji": "Nadia tte mainichi nanji goro okiru no?",
          "en": "Around what time do you wake up every day, Nadia?",
          "id": "Nadia biasanya bangun sekitar jam berapa tiap hari?",
          "fix": "ok",
          "tip": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
          "next": "Share your schedule"
        }
      },
      "fallbackTree": {
        "startNodeId": "n5_02_t1",
        "nodes": {
          "n5_02_t1": {
            "nodeId": "n5_02_t1",
            "turnIndex": 1,
            "promptCue_en": "Share your schedule",
            "promptCue_id": "Ceritakan jadwalmu",
            "options": [
              {
                "id": "n5_02_t1_polite",
                "userPrompt_ja": "6時半に起きます。授業は9時から12時までです。",
                "userPrompt_romaji": "Rokuji han ni okimasu. Jugyou wa kuji kara juuniji made desu.",
                "userPrompt_en": "I wake up at 6:30. Class is from 9 to 12.",
                "userPrompt_id": "Bangun jam 6.30. Kelasnya dari jam 9 sampai jam 12.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "じゃあ、昼休みに一緒に勉強しましょうか。12時半はどうですか。",
                  "reading_kana": "じゃあ、ひるやすみにいっしょにべんきょうしましょうか。じゅうにじはんはどうですか。",
                  "romaji": "Jaa, hiruyasumi ni issho ni benkyou shimashou ka. Juuniji han wa dou desu ka.",
                  "en": "Then shall we study together during lunch break? How about 12:30?",
                  "id": "Kalau begitu, belajar bareng pas istirahat siang yuk? Jam 12.30 gimana?",
                  "fix": "ok",
                  "tip": "Use から and まで to mark the start and end of class.",
                  "next": "Agree on a time"
                },
                "nextNodeId": "n5_02_t2"
              },
              {
                "id": "n5_02_t1_casual",
                "userPrompt_ja": "6時半に起きるよ。授業は9時から12時まで。",
                "userPrompt_romaji": "Rokuji han ni okiru yo. Jugyou wa kuji kara juuniji made.",
                "userPrompt_en": "I wake up at 6:30. Class is from 9 to 12.",
                "userPrompt_id": "Bangun jam 6.30. Kelasnya dari jam 9 sampai jam 12.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "じゃあ、昼休みに一緒に勉強しましょうか。12時半はどうですか。",
                  "reading_kana": "じゃあ、ひるやすみにいっしょにべんきょうしましょうか。じゅうにじはんはどうですか。",
                  "romaji": "Jaa, hiruyasumi ni issho ni benkyou shimashou ka. Juuniji han wa dou desu ka.",
                  "en": "Then shall we study together during lunch break? How about 12:30?",
                  "id": "Kalau begitu, belajar bareng pas istirahat siang yuk? Jam 12.30 gimana?",
                  "fix": "ok",
                  "tip": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
                  "next": "Agree on a time"
                },
                "nextNodeId": "n5_02_t2"
              }
            ]
          },
          "n5_02_t2": {
            "nodeId": "n5_02_t2",
            "turnIndex": 2,
            "promptCue_en": "Agree on a time",
            "promptCue_id": "Sepakati jamnya",
            "options": [
              {
                "id": "n5_02_t2_polite",
                "userPrompt_ja": "12時半にしましょう。",
                "userPrompt_romaji": "Juuniji han ni shimashou.",
                "userPrompt_en": "Let's meet at 12:30.",
                "userPrompt_id": "Kita ketemu jam 12.30 saja.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "では、図書館で。",
                  "reading_kana": "では、としょかんで。",
                  "romaji": "Dewa, toshokan de.",
                  "en": "See you at the library.",
                  "id": "Sampai ketemu di perpustakaan.",
                  "fix": "ok",
                  "tip": "にしましょう settles the time once you agree.",
                  "next": "Borrow a charger"
                },
                "nextNodeId": "n5_02_t3"
              },
              {
                "id": "n5_02_t2_casual",
                "userPrompt_ja": "12時半にしよう！",
                "userPrompt_romaji": "Juuniji han ni shiyou!",
                "userPrompt_en": "Let's meet at 12:30.",
                "userPrompt_id": "Kita ketemu jam 12.30 saja.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "では、図書館で。",
                  "reading_kana": "では、としょかんで。",
                  "romaji": "Dewa, toshokan de.",
                  "en": "See you at the library.",
                  "id": "Sampai ketemu di perpustakaan.",
                  "fix": "ok",
                  "tip": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
                  "next": "Borrow a charger"
                },
                "nextNodeId": "n5_02_t3"
              }
            ]
          },
          "n5_02_t3": {
            "nodeId": "n5_02_t3",
            "turnIndex": 3,
            "promptCue_en": "Borrow a charger",
            "promptCue_id": "Pinjam pengisi daya",
            "options": [
              {
                "id": "n5_02_t3_polite",
                "userPrompt_ja": "いいですね！あ、すみません、ちょっと充電器を貸してください。",
                "userPrompt_romaji": "Ii desu ne! A, sumimasen, chotto juudenki o kashite kudasai.",
                "userPrompt_en": "Sounds great! Oh, excuse me, could you lend me your charger for a bit?",
                "userPrompt_id": "Boleh banget! Eh maaf, boleh pinjam charger sebentar?",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "はい、どうぞ。",
                  "reading_kana": "はい、どうぞ。",
                  "romaji": "Hai, douzo.",
                  "en": "Sure, here you go.",
                  "id": "Boleh, ini.",
                  "fix": "ok",
                  "tip": "Use 貸してください when asking the owner to lend something.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              },
              {
                "id": "n5_02_t3_casual",
                "userPrompt_ja": "いいね！あ、ごめん、ちょっと充電器貸してくれる？",
                "userPrompt_romaji": "Ii ne! A, gomen, chotto juudenki kashite kureru?",
                "userPrompt_en": "Sounds great! Oh, excuse me, could you lend me your charger for a bit?",
                "userPrompt_id": "Boleh banget! Eh maaf, boleh pinjam charger sebentar?",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "はい、どうぞ。",
                  "reading_kana": "はい、どうぞ。",
                  "romaji": "Hai, douzo.",
                  "en": "Sure, here you go.",
                  "id": "Boleh, ini.",
                  "fix": "ok",
                  "tip": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              }
            ]
          }
        },
        "completionMessage_en": "You agreed on a study time and borrowed a charger.",
        "completionMessage_id": "Kamu sudah menyepakati jam belajar dan meminjam pengisi daya."
      }
    },
    "starterSrsPhrases": [
      {
        "id": "srs-n5-02-01",
        "lesson_id": "n5-02",
        "jlpt_level": "N5",
        "surface_ja": "〜時から〜時まで",
        "reading": "〜じから〜じまで",
        "romaji": "~ji kara ~ji made",
        "gloss_en": "From… until…",
        "gloss_id": "Dari jam… sampai jam…",
        "register_note": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
        "example_ja": "6時半に起きます。授業は9時から12時までです。",
        "example_id": "Bangun jam 6.30. Kelasnya dari jam 9 sampai jam 12."
      },
      {
        "id": "srs-n5-02-02",
        "lesson_id": "n5-02",
        "jlpt_level": "N5",
        "surface_ja": "昼休み",
        "reading": "ひるやすみ",
        "romaji": "hiruyasumi",
        "gloss_en": "Lunch break",
        "gloss_id": "Istirahat siang",
        "register_note": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
        "example_ja": "じゃあ、昼休みに一緒に勉強しましょうか。12時半はどうですか。",
        "example_id": "Kalau begitu, belajar bareng pas istirahat siang yuk? Jam 12.30 gimana?"
      },
      {
        "id": "srs-n5-02-03",
        "lesson_id": "n5-02",
        "jlpt_level": "N5",
        "surface_ja": "貸してください",
        "reading": "かしてください",
        "romaji": "kashite kudasai",
        "gloss_en": "Please lend me…",
        "gloss_id": "Tolong pinjamkan…",
        "register_note": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
        "example_ja": "いいですね！あ、すみません、ちょっと充電器を貸してください。",
        "example_id": "Boleh banget! Eh maaf, boleh pinjam charger sebentar?"
      }
    ]
  },
  {
    ...catalog['n5-03'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ラカ",
        "name_romaji": "Raka",
        "role_en": "Customer",
        "role_id": "Pelanggan",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "店員",
        "name_romaji": "Ten'in",
        "role_en": "Clerk",
        "role_id": "Kasir",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "Excuse me, this bento box and one hot coffee, please.",
        "id": "Permisi, saya pesan bento ini sama kopi panas satu ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "すみません、このお弁当とホットコーヒーを一つお願いします。",
            "reading_kana": "すみません、このおべんとうとホットコーヒーをひとつおねがいします。",
            "ruby_segments": [
              { "base": "すみません、このお" },
              { "base": "弁当", "rt": "べんとう" },
              { "base": "とホットコーヒーを" },
              { "base": "一", "rt": "ひと" },
              { "base": "つお" },
              { "base": "願", "rt": "ねが" },
              { "base": "いします。" }
            ],
            "romaji": "Sumimasen, kono obentou to hotto koohii o hitotsu onegai shimasu.",
            "tokens": [
              { "surface": "すみません", "reading": "すみません", "romaji": "sumimasen", "dictId": "w_sumimasen" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "この", "reading": "この", "romaji": "kono", "dictId": "w_kono" },
              { "surface": "お弁当", "reading": "おべんとう", "romaji": "obentou", "dictId": "w_obentou", "ruby": [ { "base": "お" }, { "base": "弁当", "rt": "べんとう" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "ホットコーヒー", "reading": "ほっとこーひー", "romaji": "hotto koohii", "dictId": "w_koohii" },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "一つ", "reading": "ひとつ", "romaji": "hitotsu", "dictId": "w_hitotsu", "ruby": [ { "base": "一", "rt": "ひと" }, { "base": "つ" } ] },
              { "surface": "お願いします", "reading": "おねがいします", "romaji": "onegai shimasu", "dictId": "w_onegai_shimasu", "ruby": [ { "base": "お" }, { "base": "願", "rt": "ねが" }, { "base": "いします" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "このお弁当とホットコーヒー一つちょうだい。",
            "reading_kana": "このおべんとうとホットコーヒーひとつちょうだい。",
            "ruby_segments": [
              { "base": "このお" },
              { "base": "弁当", "rt": "べんとう" },
              { "base": "とホットコーヒー" },
              { "base": "一", "rt": "ひと" },
              { "base": "つちょうだい。" }
            ],
            "romaji": "Kono obentou to hotto koohii hitotsu choudai.",
            "tokens": [
              { "surface": "この", "reading": "この", "romaji": "kono", "dictId": "w_kono" },
              { "surface": "お弁当", "reading": "おべんとう", "romaji": "obentou", "dictId": "w_obentou", "ruby": [ { "base": "お" }, { "base": "弁当", "rt": "べんとう" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "ホット", "reading": "ほっと", "romaji": "hotto", "dictId": null },
              { "surface": "コーヒー", "reading": "こーひー", "romaji": "koohii", "dictId": "w_koohii" },
              { "surface": "一つ", "reading": "ひとつ", "romaji": "hitotsu", "dictId": "w_hitotsu", "ruby": [ { "base": "一", "rt": "ひと" }, { "base": "つ" } ] },
              { "surface": "ちょうだい", "reading": "ちょうだい", "romaji": "choudai", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "お願いします→ちょうだい"
          ],
          "animeBridgeNote_en": "At a shop, お願いします sounds more considerate than ちょうだい.",
          "animeBridgeNote_id": "ちょうだい sering muncul di anime antar teman/keluarga, tapi terdengar manja/kurang sopan ke kasir. Selalu pakai 〜をお願いします."
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "Certainly. Would you like the bento heated up?",
        "id": "Baik. Bentonya mau dihangatkan?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "かしこまりました。お弁当は温めますか。",
            "reading_kana": "かしこまりました。おべんとうはあたためますか。",
            "ruby_segments": [
              { "base": "かしこまりました。お" },
              { "base": "弁当", "rt": "べんとう" },
              { "base": "は" },
              { "base": "温", "rt": "あたた" },
              { "base": "めますか。" }
            ],
            "romaji": "Kashikomarimashita. Obentou wa atatamemasu ka.",
            "tokens": [
              { "surface": "かしこまりました", "reading": "かしこまりました", "romaji": "kashikomarimashita", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "お弁当", "reading": "おべんとう", "romaji": "obentou", "dictId": "w_obentou", "ruby": [ { "base": "お" }, { "base": "弁当", "rt": "べんとう" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "温めます", "reading": "あたためます", "romaji": "atatamemasu", "dictId": null, "ruby": [ { "base": "温", "rt": "あたた" }, { "base": "めます" } ] },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "わかった。お弁当、温める？",
            "reading_kana": "わかった。おべんとう、あたためる？",
            "ruby_segments": [
              { "base": "わかった。お" },
              { "base": "弁当", "rt": "べんとう" },
              { "base": "、" },
              { "base": "温", "rt": "あたた" },
              { "base": "める？" }
            ],
            "romaji": "Wakatta. Obentou, atatameru?",
            "tokens": [
              { "surface": "わかった", "reading": "わかった", "romaji": "wakatta", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "お弁当", "reading": "おべんとう", "romaji": "obentou", "dictId": "w_obentou", "ruby": [ { "base": "お" }, { "base": "弁当", "rt": "べんとう" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "温める", "reading": "あたためる", "romaji": "atatameru", "dictId": null, "ruby": [ { "base": "温", "rt": "あたた" }, { "base": "める" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "かしこまりました→わかった"
          ],
          "animeBridgeNote_en": "At a shop, お願いします sounds more considerate than ちょうだい.",
          "animeBridgeNote_id": "Kamu tidak perlu mengucapkan かしこまりました (bahasa staf), cukup kenali artinya (\"Baik, segera diproses\")."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "Yes, please. Also, could I get chopsticks too?",
        "id": "Ya, tolong. Sama boleh minta sumpit juga?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "はい、お願いします。あと、お箸もいただけますか。",
            "reading_kana": "はい、おねがいします。あと、おはしもいただけますか。",
            "ruby_segments": [
              { "base": "はい、お" },
              { "base": "願", "rt": "ねが" },
              { "base": "いします。あと、お" },
              { "base": "箸", "rt": "はし" },
              { "base": "もいただけますか。" }
            ],
            "romaji": "Hai, onegai shimasu. Ato, ohashi mo itadakemasu ka.",
            "tokens": [
              { "surface": "はい", "reading": "はい", "romaji": "hai", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "お願い", "reading": "おねがい", "romaji": "onegai", "dictId": null, "ruby": [ { "base": "お" }, { "base": "願", "rt": "ねが" }, { "base": "い" } ] },
              { "surface": "します", "reading": "します", "romaji": "shimasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "あと", "reading": "あと", "romaji": "ato", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "お箸", "reading": "おはし", "romaji": "ohashi", "dictId": null, "ruby": [ { "base": "お" }, { "base": "箸", "rt": "はし" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "いただけます", "reading": "いただけます", "romaji": "itadakemasu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "うん、よろしく。あと、箸もちょうだい。",
            "reading_kana": "うん、よろしく。あと、はしもちょうだい。",
            "ruby_segments": [
              { "base": "うん、よろしく。あと、" },
              { "base": "箸", "rt": "はし" },
              { "base": "もちょうだい。" }
            ],
            "romaji": "Un, yoroshiku. Ato, hashi mo choudai.",
            "tokens": [
              { "surface": "うん", "reading": "うん", "romaji": "un", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "よろしく", "reading": "よろしく", "romaji": "yoroshiku", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "あと", "reading": "あと", "romaji": "ato", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "箸", "reading": "はし", "romaji": "hashi", "dictId": null, "ruby": [ { "base": "箸", "rt": "はし" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "ちょうだい", "reading": "ちょうだい", "romaji": "choudai", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "いただけますか→ちょうだい"
          ],
          "animeBridgeNote_en": "At a shop, お願いします sounds more considerate than ちょうだい.",
          "animeBridgeNote_id": "Tambahan prefiks お pada お箸 + いただけますか terdengar jauh lebih sopan daripada 箸ちょうだい."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "Sure, chopsticks. Do you need a shopping bag?",
        "id": "Baik, sumpit ya. Perlu kantong plastik?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "はい、お箸ですね。レジ袋はご利用ですか。",
            "reading_kana": "はい、おはしですね。レジぶくろはごりようですか。",
            "ruby_segments": [
              { "base": "はい、お" },
              { "base": "箸", "rt": "はし" },
              { "base": "ですね。レジ" },
              { "base": "袋", "rt": "ぶくろ" },
              { "base": "はご" },
              { "base": "利用", "rt": "りよう" },
              { "base": "ですか。" }
            ],
            "romaji": "Hai, ohashi desu ne. Rejibukuro wa goriyou desu ka.",
            "tokens": [
              { "surface": "はい", "reading": "はい", "romaji": "hai", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "お箸", "reading": "おはし", "romaji": "ohashi", "dictId": null, "ruby": [ { "base": "お" }, { "base": "箸", "rt": "はし" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "レジ袋", "reading": "れじぶくろ", "romaji": "rejibukuro", "dictId": null, "ruby": [ { "base": "レジ" }, { "base": "袋", "rt": "ぶくろ" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "ご利用", "reading": "ごりよう", "romaji": "goriyou", "dictId": null, "ruby": [ { "base": "ご" }, { "base": "利用", "rt": "りよう" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "いいよ、箸ね。レジ袋はいる？",
            "reading_kana": "いいよ、はしね。レジぶくろはいる？",
            "ruby_segments": [
              { "base": "いいよ、" },
              { "base": "箸", "rt": "はし" },
              { "base": "ね。レジ" },
              { "base": "袋", "rt": "ぶくろ" },
              { "base": "はいる？" }
            ],
            "romaji": "Ii yo, hashi ne. Rejibukuro wa iru?",
            "tokens": [
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "箸", "reading": "はし", "romaji": "hashi", "dictId": null, "ruby": [ { "base": "箸", "rt": "はし" } ] },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "レジ袋", "reading": "れじぶくろ", "romaji": "rejibukuro", "dictId": null, "ruby": [ { "base": "レジ" }, { "base": "袋", "rt": "ぶくろ" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "いる", "reading": "いる", "romaji": "iru", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "ご利用ですか→いる"
          ],
          "animeBridgeNote_en": "At a shop, お願いします sounds more considerate than ちょうだい.",
          "animeBridgeNote_id": "Kasir memakai bentuk sopan ご利用ですか (apakah menggunakan); di percakapan santai cukup いる？."
        }
      },
      {
        "turnNo": 5,
        "speakerId": "A",
        "en": "No thanks, I'm fine. Can I pay by IC card?",
        "id": "Tidak usah, makasih. Bisa bayar pakai kartu IC?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "大丈夫です。ICカードで払えますか。",
            "reading_kana": "だいじょうぶです。あいしーカードではらえますか。",
            "ruby_segments": [
              { "base": "大丈夫", "rt": "だいじょうぶ" },
              { "base": "です。" },
              { "base": "IC", "rt": "あいしー" },
              { "base": "カードで" },
              { "base": "払", "rt": "はら" },
              { "base": "えますか。" }
            ],
            "romaji": "Daijoubu desu. Aishii kaado de haraemasu ka.",
            "tokens": [
              { "surface": "大丈夫", "reading": "だいじょうぶ", "romaji": "daijoubu", "dictId": "w_daijoubu", "ruby": [ { "base": "大丈夫", "rt": "だいじょうぶ" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "ICカード", "reading": "あいしーかーど", "romaji": "aishii kaado", "dictId": "w_ic_card" },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "払えます", "reading": "はらえます", "romaji": "haraemasu", "dictId": "w_harau", "ruby": [ { "base": "払", "rt": "はら" }, { "base": "えます" } ] },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "いらないよ。カードで払える？",
            "reading_kana": "いらないよ。カードではらえる？",
            "ruby_segments": [
              { "base": "いらないよ。カードで" },
              { "base": "払", "rt": "はら" },
              { "base": "える？" }
            ],
            "romaji": "Iranai yo. Kaado de haraeru?",
            "tokens": [
              { "surface": "いらない", "reading": "いらない", "romaji": "iranai", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "カード", "reading": "かーど", "romaji": "kaado", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "払える", "reading": "はらえる", "romaji": "haraeru", "dictId": "w_harau", "ruby": [ { "base": "払", "rt": "はら" }, { "base": "える" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "anime-caution",
          "keyTransformations": [
            "大丈夫です→いらないよ"
          ],
          "animeBridgeNote_en": "At a shop, お願いします sounds more considerate than ちょうだい.",
          "animeBridgeNote_id": "Jebakan klasik: 大丈夫です di sini berarti \"tidak usah\" secara halus. いらないよ terlalu ketus untuk staf toko!"
        }
      },
      {
        "turnNo": 6,
        "speakerId": "B",
        "en": "Yes, that comes to 650 yen in total. Please tap here.",
        "id": "Ya, totalnya 650 yen. Silakan tempel kartunya di sini ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "はい、全部で650円になります。こちらにタッチをお願いします。",
            "reading_kana": "はい、ぜんぶでろっぴゃくごじゅうえんになります。こちらにタッチをおねがいします。",
            "ruby_segments": [
              { "base": "はい、" },
              { "base": "全部", "rt": "ぜんぶ" },
              { "base": "で" },
              { "base": "650", "rt": "ろっぴゃくごじゅう" },
              { "base": "円", "rt": "えん" },
              { "base": "になります。こちらにタッチをお" },
              { "base": "願", "rt": "ねが" },
              { "base": "いします。" }
            ],
            "romaji": "Hai, zenbu de roppyaku gojuu en ni narimasu. Kochira ni tacchi o onegai shimasu.",
            "tokens": [
              { "surface": "はい", "reading": "はい", "romaji": "hai", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "全部", "reading": "ぜんぶ", "romaji": "zenbu", "dictId": null, "ruby": [ { "base": "全部", "rt": "ぜんぶ" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "650", "reading": "ろっぴゃくごじゅう", "romaji": "roppyakugojuu", "dictId": null, "ruby": [ { "base": "650", "rt": "ろっぴゃくごじゅう" } ] },
              { "surface": "円", "reading": "えん", "romaji": "en", "dictId": null, "ruby": [ { "base": "円", "rt": "えん" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "なります", "reading": "なります", "romaji": "narimasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "こちら", "reading": "こちら", "romaji": "kochira", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "タッチ", "reading": "たっち", "romaji": "tacchi", "dictId": null },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "お願い", "reading": "おねがい", "romaji": "onegai", "dictId": null, "ruby": [ { "base": "お" }, { "base": "願", "rt": "ねが" }, { "base": "い" } ] },
              { "surface": "します", "reading": "します", "romaji": "shimasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "うん、全部で650円だよ。ここにタッチしてね。",
            "reading_kana": "うん、ぜんぶでろっぴゃくごじゅうえんだよ。ここにタッチしてね。",
            "ruby_segments": [
              { "base": "うん、" },
              { "base": "全部", "rt": "ぜんぶ" },
              { "base": "で" },
              { "base": "650", "rt": "ろっぴゃくごじゅう" },
              { "base": "円", "rt": "えん" },
              { "base": "だよ。ここにタッチしてね。" }
            ],
            "romaji": "Un, zenbu de roppyaku gojuu en da yo. Koko ni tacchi shite ne.",
            "tokens": [
              { "surface": "うん", "reading": "うん", "romaji": "un", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "全部", "reading": "ぜんぶ", "romaji": "zenbu", "dictId": null, "ruby": [ { "base": "全部", "rt": "ぜんぶ" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "650", "reading": "ろっぴゃくごじゅう", "romaji": "roppyakugojuu", "dictId": null, "ruby": [ { "base": "650", "rt": "ろっぴゃくごじゅう" } ] },
              { "surface": "円", "reading": "えん", "romaji": "en", "dictId": null, "ruby": [ { "base": "円", "rt": "えん" } ] },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "ここ", "reading": "ここ", "romaji": "koko", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "タッチ", "reading": "たっち", "romaji": "tacchi", "dictId": null },
              { "surface": "して", "reading": "して", "romaji": "shite", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "になります→だよ"
          ],
          "animeBridgeNote_en": "At a shop, お願いします sounds more considerate than ちょうだい.",
          "animeBridgeNote_id": "Pelafalan: 600 dibaca ろっぴゃく (roppyaku, bukan rokuhyaku). 〜になります adalah pola standar total belanja."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n5-03",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": false,
      "maxTurns": 8,
      "mission_en": "Buy a bento and hot coffee at a Tokyo konbini: ask to heat the bento, politely decline a bag, and pay by card.",
      "mission_id": "Beli bento dan kopi panas di konbini Tokyo: minta hangatkan bento, tolak kantong plastik dengan sopan, lalu bayar pakai kartu.",
      "checklist_en": [
        "Order bento + drink politely",
        "Answer heat-up & bag prompts",
        "Confirm card payment"
      ],
      "checklist_id": [
        "Pesan bento + minuman secara sopan",
        "Jawab tawaran hangatkan & kantong plastik",
        "Konfirmasi bayar pakai kartu"
      ],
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
    },
    "starterSrsPhrases": [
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
  },
  {
    ...catalog['n5-04'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ケンジ",
        "name_romaji": "Kenji",
        "role_en": "Student",
        "role_id": "Mahasiswa",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "ラカ",
        "name_romaji": "Raka",
        "role_en": "Fan",
        "role_id": "Penggemar anime",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "What kind of anime do you like, Raka?",
        "id": "Raka suka anime genre apa?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "ラカさんはどんなアニメが好きですか。",
            "reading_kana": "ラカさんはどんなアニメがすきですか。",
            "ruby_segments": [
              { "base": "ラカさんはどんなアニメが" },
              { "base": "好", "rt": "す" },
              { "base": "きですか。" }
            ],
            "romaji": "Raka-san wa donna anime ga suki desu ka.",
            "tokens": [
              { "surface": "ラカ", "reading": "らか", "romaji": "raka", "dictId": null },
              { "surface": "さん", "reading": "さん", "romaji": "san", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "どんな", "reading": "どんな", "romaji": "donna", "dictId": null },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "好き", "reading": "すき", "romaji": "suki", "dictId": "w_suki", "ruby": [ { "base": "好", "rt": "す" }, { "base": "き" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ラカはどんなアニメが好き？",
            "reading_kana": "ラカはどんなアニメがすき？",
            "ruby_segments": [
              { "base": "ラカはどんなアニメが" },
              { "base": "好", "rt": "す" },
              { "base": "き？" }
            ],
            "romaji": "Raka wa donna anime ga suki?",
            "tokens": [
              { "surface": "ラカ", "reading": "らか", "romaji": "raka", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "どんな", "reading": "どんな", "romaji": "donna", "dictId": null },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "好き", "reading": "すき", "romaji": "suki", "dictId": "w_suki", "ruby": [ { "base": "好", "rt": "す" }, { "base": "き" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "好きですか→好き"
          ],
          "animeBridgeNote_en": "Listen for 見てる in place of 見ています. Use 俺 only when it suits your relationship.",
          "animeBridgeNote_id": "Di ragam kasual, ですか hilang dan nada akhir naik. Hanya panggil tanpa さん setelah sudah akrab!"
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "I like fantasy and slice-of-life. Lately I've been watching a new fantasy show.",
        "id": "Aku suka fantasi dan slice-of-life. Belakangan ini lagi nonton fantasi yang baru rilis.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "私はファンタジーと日常系が好きです。最近は新作のファンタジーを見ています。",
            "reading_kana": "わたしはファンタジーとにちじょうけいがすきです。さいきんはしんさくのファンタジーをみています。",
            "ruby_segments": [
              { "base": "私", "rt": "わたし" },
              { "base": "はファンタジーと" },
              { "base": "日常系", "rt": "にちじょうけい" },
              { "base": "が" },
              { "base": "好", "rt": "す" },
              { "base": "きです。" },
              { "base": "最近", "rt": "さいきん" },
              { "base": "は" },
              { "base": "新作", "rt": "しんさく" },
              { "base": "のファンタジーを" },
              { "base": "見", "rt": "み" },
              { "base": "ています。" }
            ],
            "romaji": "Watashi wa fantajii to nichijoukei ga suki desu. Saikin wa shinsaku no fantajii o mite imasu.",
            "tokens": [
              { "surface": "私", "reading": "わたし", "romaji": "watashi", "dictId": "w_watashi", "ruby": [ { "base": "私", "rt": "わたし" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "ファンタジー", "reading": "ふぁんたじー", "romaji": "fantajii", "dictId": "w_fantajii" },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "日常系", "reading": "にちじょうけい", "romaji": "nichijoukei", "dictId": "w_nichijoukei", "ruby": [ { "base": "日常系", "rt": "にちじょうけい" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "好き", "reading": "すき", "romaji": "suki", "dictId": "w_suki", "ruby": [ { "base": "好", "rt": "す" }, { "base": "き" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "最近", "reading": "さいきん", "romaji": "saikin", "dictId": "w_saikin", "ruby": [ { "base": "最近", "rt": "さいきん" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "新作", "reading": "しんさく", "romaji": "shinsaku", "dictId": "w_shinsaku", "ruby": [ { "base": "新作", "rt": "しんさく" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "ファンタジー", "reading": "ふぁんたじー", "romaji": "fantajii", "dictId": "w_fantajii" },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "見て", "reading": "みて", "romaji": "mite", "dictId": "w_miru", "ruby": [ { "base": "見", "rt": "み" }, { "base": "て" } ] },
              { "surface": "います", "reading": "います", "romaji": "imasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "俺はファンタジーとか日常系が好きだよ。最近は新作のファンタジー、見てるんだ。",
            "reading_kana": "おれはファンタジーとかにちじょうけいがすきだよ。さいきんはしんさくのファンタジー、みてるんだ。",
            "ruby_segments": [
              { "base": "俺", "rt": "おれ" },
              { "base": "はファンタジーとか" },
              { "base": "日常系", "rt": "にちじょうけい" },
              { "base": "が" },
              { "base": "好", "rt": "す" },
              { "base": "きだよ。" },
              { "base": "最近", "rt": "さいきん" },
              { "base": "は" },
              { "base": "新作", "rt": "しんさく" },
              { "base": "のファンタジー、" },
              { "base": "見", "rt": "み" },
              { "base": "てるんだ。" }
            ],
            "romaji": "Ore wa fantajii toka nichijoukei ga suki da yo. Saikin wa shinsaku no fantajii, miteru nda.",
            "tokens": [
              { "surface": "俺", "reading": "おれ", "romaji": "ore", "dictId": "w_ore", "ruby": [ { "base": "俺", "rt": "おれ" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "ファンタジー", "reading": "ふぁんたじー", "romaji": "fantajii", "dictId": "w_fantajii" },
              { "surface": "とか", "reading": "とか", "romaji": "toka", "dictId": "w_toka" },
              { "surface": "日常系", "reading": "にちじょうけい", "romaji": "nichijoukei", "dictId": "w_nichijoukei", "ruby": [ { "base": "日常系", "rt": "にちじょうけい" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "好き", "reading": "すき", "romaji": "suki", "dictId": "w_suki", "ruby": [ { "base": "好", "rt": "す" }, { "base": "き" } ] },
              { "surface": "だよ", "reading": "だよ", "romaji": "da yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "最近", "reading": "さいきん", "romaji": "saikin", "dictId": "w_saikin", "ruby": [ { "base": "最近", "rt": "さいきん" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "新作", "reading": "しんさく", "romaji": "shinsaku", "dictId": "w_shinsaku", "ruby": [ { "base": "新作", "rt": "しんさく" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "ファンタジー", "reading": "ふぁんたじー", "romaji": "fantajii", "dictId": "w_fantajii" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "見てる", "reading": "みてる", "romaji": "miteru", "dictId": "w_miru", "ruby": [ { "base": "見", "rt": "み" }, { "base": "てる" } ] },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "anime-caution",
          "keyTransformations": [
            "見ています→見てる"
          ],
          "animeBridgeNote_en": "Listen for 見てる in place of 見ています. Use 俺 only when it suits your relationship.",
          "animeBridgeNote_id": "Hati-hati 俺 (ore): Dipakai laki-laki ke teman dekat; hindari ke orang baru/lebih tua (pakai 私/僕). Perhatikan peluruhan 見ています → 見てるんだ dan partikel を yang luluh."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "Oh, nice! Can you understand it without subtitles?",
        "id": "Wah seru tuh! Paham tanpa subtitel?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "へえ、面白いですね！字幕なしで分かりますか。",
            "reading_kana": "へえ、おもしろいですね！じまくなしでわかりますか。",
            "ruby_segments": [
              { "base": "へえ、" },
              { "base": "面白", "rt": "おもしろ" },
              { "base": "いですね！" },
              { "base": "字幕", "rt": "じまく" },
              { "base": "なしで" },
              { "base": "分", "rt": "わ" },
              { "base": "かりますか。" }
            ],
            "romaji": "Hee, omoshiroi desu ne! Jimaku nashi de wakarimasu ka.",
            "tokens": [
              { "surface": "へえ", "reading": "へえ", "romaji": "hee", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "面白い", "reading": "おもしろい", "romaji": "omoshiroi", "dictId": null, "ruby": [ { "base": "面白", "rt": "おもしろ" }, { "base": "い" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "字幕", "reading": "じまく", "romaji": "jimaku", "dictId": null, "ruby": [ { "base": "字幕", "rt": "じまく" } ] },
              { "surface": "なし", "reading": "なし", "romaji": "nashi", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "分かります", "reading": "わかります", "romaji": "wakarimasu", "dictId": null, "ruby": [ { "base": "分", "rt": "わ" }, { "base": "かります" } ] },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "へえ、面白いよね！字幕なしで分かる？",
            "reading_kana": "へえ、おもしろいよね！じまくなしでわかる？",
            "ruby_segments": [
              { "base": "へえ、" },
              { "base": "面白", "rt": "おもしろ" },
              { "base": "いよね！" },
              { "base": "字幕", "rt": "じまく" },
              { "base": "なしで" },
              { "base": "分", "rt": "わ" },
              { "base": "かる？" }
            ],
            "romaji": "Hee, omoshiroi yo ne! Jimaku nashi de wakaru?",
            "tokens": [
              { "surface": "へえ", "reading": "へえ", "romaji": "hee", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "面白い", "reading": "おもしろい", "romaji": "omoshiroi", "dictId": null, "ruby": [ { "base": "面白", "rt": "おもしろ" }, { "base": "い" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "字幕", "reading": "じまく", "romaji": "jimaku", "dictId": null, "ruby": [ { "base": "字幕", "rt": "じまく" } ] },
              { "surface": "なし", "reading": "なし", "romaji": "nashi", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "分かる", "reading": "わかる", "romaji": "wakaru", "dictId": null, "ruby": [ { "base": "分", "rt": "わ" }, { "base": "かる" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "分かりますか→分かる"
          ],
          "animeBridgeNote_en": "Listen for 見てる in place of 見ています. Use 俺 only when it suits your relationship.",
          "animeBridgeNote_id": "よね membangun kesan sepakat akrab (\"seru kan ya!\"). 〜なしで = tanpa ~."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "No, it's still a bit hard. But I practice listening every day.",
        "id": "Belum sih, masih agak susah. Tapi aku latihan dengar tiap hari.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "いいえ、まだ少し難しいです。でも、毎日聞く練習をしています。",
            "reading_kana": "いいえ、まだすこしむずかしいです。でも、まいにちきくれんしゅうをしています。",
            "ruby_segments": [
              { "base": "いいえ、まだ" },
              { "base": "少", "rt": "すこ" },
              { "base": "し" },
              { "base": "難", "rt": "むずか" },
              { "base": "しいです。でも、" },
              { "base": "毎日", "rt": "まいにち" },
              { "base": "聞", "rt": "き" },
              { "base": "く" },
              { "base": "練習", "rt": "れんしゅう" },
              { "base": "をしています。" }
            ],
            "romaji": "Iie, mada sukoshi muzukashii desu. Demo, mainichi kiku renshuu o shite imasu.",
            "tokens": [
              { "surface": "いいえ", "reading": "いいえ", "romaji": "iie", "dictId": "w_iie" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "まだ", "reading": "まだ", "romaji": "mada", "dictId": "w_mada" },
              { "surface": "少し", "reading": "すこし", "romaji": "sukoshi", "dictId": "w_sukoshi", "ruby": [ { "base": "少", "rt": "すこ" }, { "base": "し" } ] },
              { "surface": "難しい", "reading": "むずかしい", "romaji": "muzukashii", "dictId": "w_muzukashii", "ruby": [ { "base": "難", "rt": "むずか" }, { "base": "しい" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "でも", "reading": "でも", "romaji": "demo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "毎日", "reading": "まいにち", "romaji": "mainichi", "dictId": "w_mainichi", "ruby": [ { "base": "毎日", "rt": "まいにち" } ] },
              { "surface": "聞く", "reading": "きく", "romaji": "kiku", "dictId": "w_kiku", "ruby": [ { "base": "聞", "rt": "き" }, { "base": "く" } ] },
              { "surface": "練習", "reading": "れんしゅう", "romaji": "renshuu", "dictId": "w_renshuu", "ruby": [ { "base": "練習", "rt": "れんしゅう" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "しています", "reading": "しています", "romaji": "shite imasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ううん、まだちょっと難しいかな。でも、毎日聞く練習してるんだ。",
            "reading_kana": "ううん、まだちょっとむずかしいかな。でも、まいにちきくれんしゅうしてるんだ。",
            "ruby_segments": [
              { "base": "ううん、まだちょっと" },
              { "base": "難", "rt": "むずか" },
              { "base": "しいかな。でも、" },
              { "base": "毎日", "rt": "まいにち" },
              { "base": "聞", "rt": "き" },
              { "base": "く" },
              { "base": "練習", "rt": "れんしゅう" },
              { "base": "してるんだ。" }
            ],
            "romaji": "Uun, mada chotto muzukashii kana. Demo, mainichi kiku renshuu shiteru nda.",
            "tokens": [
              { "surface": "ううん", "reading": "ううん", "romaji": "uun", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "まだ", "reading": "まだ", "romaji": "mada", "dictId": "w_mada" },
              { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
              { "surface": "難しい", "reading": "むずかしい", "romaji": "muzukashii", "dictId": "w_muzukashii", "ruby": [ { "base": "難", "rt": "むずか" }, { "base": "しい" } ] },
              { "surface": "かな", "reading": "かな", "romaji": "kana", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "でも", "reading": "でも", "romaji": "demo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "毎日", "reading": "まいにち", "romaji": "mainichi", "dictId": "w_mainichi", "ruby": [ { "base": "毎日", "rt": "まいにち" } ] },
              { "surface": "聞く", "reading": "きく", "romaji": "kiku", "dictId": "w_kiku", "ruby": [ { "base": "聞", "rt": "き" }, { "base": "く" } ] },
              { "surface": "練習", "reading": "れんしゅう", "romaji": "renshuu", "dictId": "w_renshuu", "ruby": [ { "base": "練習", "rt": "れんしゅう" } ] },
              { "surface": "してる", "reading": "してる", "romaji": "shiteru", "dictId": null },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "anime-caution",
          "keyTransformations": [
            "いいえ→ううん"
          ],
          "animeBridgeNote_en": "Listen for 見てる in place of 見ています. Use 俺 only when it suits your relationship.",
          "animeBridgeNote_id": "Pelafalan kritis: うん (pendek, turun) = YA; ううん (panjang 2 ketukan, turun-naik) = TIDAK. Banyak penonton anime tertukar!"
        }
      },
      {
        "turnNo": 5,
        "speakerId": "A",
        "en": "That's awesome! Please tell me your anime recommendations next time.",
        "id": "Keren banget! Kapan-kapan kasih tahu rekomendasi animemu ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "すごいですね！今度おすすめのアニメを教えてください。",
            "reading_kana": "すごいですね！こんどおすすめのアニメをおしえてください。",
            "ruby_segments": [
              { "base": "すごいですね！" },
              { "base": "今度", "rt": "こんど" },
              { "base": "おすすめのアニメを" },
              { "base": "教", "rt": "おし" },
              { "base": "えてください。" }
            ],
            "romaji": "Sugoi desu ne! Kondo osusume no anime o oshiete kudasai.",
            "tokens": [
              { "surface": "すごい", "reading": "すごい", "romaji": "sugoi", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "今度", "reading": "こんど", "romaji": "kondo", "dictId": null, "ruby": [ { "base": "今度", "rt": "こんど" } ] },
              { "surface": "おすすめ", "reading": "おすすめ", "romaji": "osusume", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "教えて", "reading": "おしえて", "romaji": "oshiete", "dictId": null, "ruby": [ { "base": "教", "rt": "おし" }, { "base": "えて" } ] },
              { "surface": "ください", "reading": "ください", "romaji": "kudasai", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "すごいじゃん！今度おすすめのアニメ、教えてよ。",
            "reading_kana": "すごいじゃん！こんどおすすめのアニメ、おしえてよ。",
            "ruby_segments": [
              { "base": "すごいじゃん！" },
              { "base": "今度", "rt": "こんど" },
              { "base": "おすすめのアニメ、" },
              { "base": "教", "rt": "おし" },
              { "base": "えてよ。" }
            ],
            "romaji": "Sugoi jan! Kondo osusume no anime, oshiete yo.",
            "tokens": [
              { "surface": "すごい", "reading": "すごい", "romaji": "sugoi", "dictId": null },
              { "surface": "じゃん", "reading": "じゃん", "romaji": "jan", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "今度", "reading": "こんど", "romaji": "kondo", "dictId": null, "ruby": [ { "base": "今度", "rt": "こんど" } ] },
              { "surface": "おすすめ", "reading": "おすすめ", "romaji": "osusume", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "教えて", "reading": "おしえて", "romaji": "oshiete", "dictId": null, "ruby": [ { "base": "教", "rt": "おし" }, { "base": "えて" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "教えてください→教えてよ"
          ],
          "animeBridgeNote_en": "Listen for 見てる in place of 見ています. Use 俺 only when it suits your relationship.",
          "animeBridgeNote_id": "じゃん (jan) adalah kontraksi kasual Tokyo dari じゃないか; hangat ke teman sebaya, hindari ke dosen/atasan."
        }
      },
      {
        "turnNo": 6,
        "speakerId": "B",
        "en": "Of course! I'd love to hear your recommendations too, Kenji.",
        "id": "Pasti dong! Aku juga mau dengar rekomendasi dari Kenji.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "もちろんです！ケンジさんのおすすめも聞きたいです。",
            "reading_kana": "もちろんです！ケンジさんのおすすめもききたいです。",
            "ruby_segments": [
              { "base": "もちろんです！ケンジさんのおすすめも" },
              { "base": "聞", "rt": "き" },
              { "base": "きたいです。" }
            ],
            "romaji": "Mochiron desu! Kenji-san no osusume mo kikitai desu.",
            "tokens": [
              { "surface": "もちろん", "reading": "もちろん", "romaji": "mochiron", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "ケンジ", "reading": "けんじ", "romaji": "kenji", "dictId": null },
              { "surface": "さん", "reading": "さん", "romaji": "san", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "おすすめ", "reading": "おすすめ", "romaji": "osusume", "dictId": null },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "聞きたい", "reading": "ききたい", "romaji": "kikitai", "dictId": "w_kiku", "ruby": [ { "base": "聞", "rt": "き" }, { "base": "きたい" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "もちろん！ケンジのおすすめも聞きたいな。",
            "reading_kana": "もちろん！ケンジのおすすめもききたいな。",
            "ruby_segments": [
              { "base": "もちろん！ケンジのおすすめも" },
              { "base": "聞", "rt": "き" },
              { "base": "きたいな。" }
            ],
            "romaji": "Mochiron! Kenji no osusume mo kikitai na.",
            "tokens": [
              { "surface": "もちろん", "reading": "もちろん", "romaji": "mochiron", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "ケンジ", "reading": "けんじ", "romaji": "kenji", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "おすすめ", "reading": "おすすめ", "romaji": "osusume", "dictId": null },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "聞きたい", "reading": "ききたい", "romaji": "kikitai", "dictId": "w_kiku", "ruby": [ { "base": "聞", "rt": "き" }, { "base": "きたい" } ] },
              { "surface": "な", "reading": "な", "romaji": "na", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "聞きたいです→聞きたいな"
          ],
          "animeBridgeNote_en": "Listen for 見てる in place of 見ています. Use 俺 only when it suits your relationship.",
          "animeBridgeNote_id": "Partikel akhir な pada 聞きたいな memberi nuansa antusias yang lembut dan akrab."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n5-04",
      "recommendedRegister": "futsuukei",
      "allowRegisterToggle": true,
      "maxTurns": 8,
      "mission_en": "Chat with Kenji (Japanese anime fan): share your favorite genre, talk about watching with/without subtitles, and exchange one recommendation.",
      "mission_id": "Ngobrol dengan Kenji (sesama penggemar anime): ceritakan genre favorit, kebiasaan nonton pakai/tanpa subtitel, dan tukar rekomendasi.",
      "checklist_en": [
        "Name your favorite genre",
        "Answer about subtitles",
        "Ask for or share a recommendation"
      ],
      "checklist_id": [
        "Sebutkan genre anime favorit",
        "Jawab soal subtitel",
        "Minta atau beri rekomendasi anime"
      ],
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
    },
    "starterSrsPhrases": [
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
  },
  {
    ...catalog['n5-05'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ラカ",
        "name_romaji": "Raka",
        "role_en": "Passenger",
        "role_id": "Penumpang",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "駅員",
        "name_romaji": "Ekiin",
        "role_en": "Station attendant",
        "role_id": "Petugas stasiun",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "Excuse me, which way is the East Exit ticket gate?",
        "id": "Permisi, gerbang tiket Pintu Timur sebelah mana ya?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "すみません、東口の改札はどちらですか。",
            "reading_kana": "すみません、ひがしぐちのかいさつはどちらですか。",
            "ruby_segments": [
              { "base": "すみません、" },
              { "base": "東口", "rt": "ひがしぐち" },
              { "base": "の" },
              { "base": "改札", "rt": "かいさつ" },
              { "base": "はどちらですか。" }
            ],
            "romaji": "Sumimasen, higashiguchi no kaisatsu wa dochira desu ka.",
            "tokens": [
              { "surface": "すみません", "reading": "すみません", "romaji": "sumimasen", "dictId": "w_sumimasen" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "東口", "reading": "ひがしぐち", "romaji": "higashiguchi", "dictId": null, "ruby": [ { "base": "東口", "rt": "ひがしぐち" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "改札", "reading": "かいさつ", "romaji": "kaisatsu", "dictId": null, "ruby": [ { "base": "改札", "rt": "かいさつ" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "どちら", "reading": "どちら", "romaji": "dochira", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ねえ、東口の改札ってどっち？",
            "reading_kana": "ねえ、ひがしぐちのかいさつってどっち？",
            "ruby_segments": [
              { "base": "ねえ、" },
              { "base": "東口", "rt": "ひがしぐち" },
              { "base": "の" },
              { "base": "改札", "rt": "かいさつ" },
              { "base": "ってどっち？" }
            ],
            "romaji": "Nee, higashiguchi no kaisatsu tte docchi?",
            "tokens": [
              { "surface": "ねえ", "reading": "ねえ", "romaji": "nee", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "東口", "reading": "ひがしぐち", "romaji": "higashiguchi", "dictId": null, "ruby": [ { "base": "東口", "rt": "ひがしぐち" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "改札", "reading": "かいさつ", "romaji": "kaisatsu", "dictId": null, "ruby": [ { "base": "改札", "rt": "かいさつ" } ] },
              { "surface": "って", "reading": "って", "romaji": "tte", "dictId": null },
              { "surface": "どっち", "reading": "どっち", "romaji": "docchi", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "どちらですか→どっち"
          ],
          "animeBridgeNote_en": "Open with すみません and ask どちらですか when approaching a stranger.",
          "animeBridgeNote_id": "Untuk bertanya arah ke orang asing di stasiun Jepang, selalu buka dengan すみません dan pakai どちらですか (lebih halus dari どこですか) atau 〜に行きますか. Hindari おい、どっち？ ala anime!"
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "Go straight down this path and it's on your right.",
        "id": "Jalan lurus saja lewat sini, nanti ada di sebelah kanan.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "この道を真っすぐ行って、右側にありますよ。",
            "reading_kana": "このみちをまっすぐいって、みぎがわにありますよ。",
            "ruby_segments": [
              { "base": "この" },
              { "base": "道", "rt": "みち" },
              { "base": "を" },
              { "base": "真", "rt": "ま" },
              { "base": "っすぐ" },
              { "base": "行", "rt": "い" },
              { "base": "って、" },
              { "base": "右側", "rt": "みぎがわ" },
              { "base": "にありますよ。" }
            ],
            "romaji": "Kono michi o massugu itte, migigawa ni arimasu yo.",
            "tokens": [
              { "surface": "この", "reading": "この", "romaji": "kono", "dictId": "w_kono" },
              { "surface": "道", "reading": "みち", "romaji": "michi", "dictId": null, "ruby": [ { "base": "道", "rt": "みち" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "真っすぐ", "reading": "まっすぐ", "romaji": "massugu", "dictId": null, "ruby": [ { "base": "真", "rt": "ま" }, { "base": "っすぐ" } ] },
              { "surface": "行って", "reading": "いって", "romaji": "itte", "dictId": null, "ruby": [ { "base": "行", "rt": "い" }, { "base": "って" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "右側", "reading": "みぎがわ", "romaji": "migigawa", "dictId": null, "ruby": [ { "base": "右側", "rt": "みぎがわ" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "あります", "reading": "あります", "romaji": "arimasu", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "この道を真っすぐ行くと、右側にあるよ。",
            "reading_kana": "このみちをまっすぐいくと、みぎがわにあるよ。",
            "ruby_segments": [
              { "base": "この" },
              { "base": "道", "rt": "みち" },
              { "base": "を" },
              { "base": "真", "rt": "ま" },
              { "base": "っすぐ" },
              { "base": "行", "rt": "い" },
              { "base": "くと、" },
              { "base": "右側", "rt": "みぎがわ" },
              { "base": "にあるよ。" }
            ],
            "romaji": "Kono michi o massugu iku to, migigawa ni aru yo.",
            "tokens": [
              { "surface": "この", "reading": "この", "romaji": "kono", "dictId": "w_kono" },
              { "surface": "道", "reading": "みち", "romaji": "michi", "dictId": null, "ruby": [ { "base": "道", "rt": "みち" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "真っすぐ", "reading": "まっすぐ", "romaji": "massugu", "dictId": null, "ruby": [ { "base": "真", "rt": "ま" }, { "base": "っすぐ" } ] },
              { "surface": "行く", "reading": "いく", "romaji": "iku", "dictId": null, "ruby": [ { "base": "行", "rt": "い" }, { "base": "く" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "右側", "reading": "みぎがわ", "romaji": "migigawa", "dictId": null, "ruby": [ { "base": "右側", "rt": "みぎがわ" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "ある", "reading": "ある", "romaji": "aru", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "あります→ある"
          ],
          "animeBridgeNote_en": "Open with すみません and ask どちらですか when approaching a stranger.",
          "animeBridgeNote_id": "Untuk bertanya arah ke orang asing di stasiun Jepang, selalu buka dengan すみません dan pakai どちらですか (lebih halus dari どこですか) atau 〜に行きますか. Hindari おい、どっち？ ala anime!"
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "Thank you. Does this train go to Shibuya?",
        "id": "Terima kasih. Kereta ini menuju Shibuya?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "ありがとうございます。この電車は渋谷に行きますか。",
            "reading_kana": "ありがとうございます。このでんしゃはしぶやにいきますか。",
            "ruby_segments": [
              { "base": "ありがとうございます。この" },
              { "base": "電車", "rt": "でんしゃ" },
              { "base": "は" },
              { "base": "渋谷", "rt": "しぶや" },
              { "base": "に" },
              { "base": "行", "rt": "い" },
              { "base": "きますか。" }
            ],
            "romaji": "Arigatou gozaimasu. Kono densha wa Shibuya ni ikimasu ka.",
            "tokens": [
              { "surface": "ありがとう", "reading": "ありがとう", "romaji": "arigatou", "dictId": null },
              { "surface": "ございます", "reading": "ございます", "romaji": "gozaimasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "この", "reading": "この", "romaji": "kono", "dictId": "w_kono" },
              { "surface": "電車", "reading": "でんしゃ", "romaji": "densha", "dictId": null, "ruby": [ { "base": "電車", "rt": "でんしゃ" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "渋谷", "reading": "しぶや", "romaji": "shibuya", "dictId": null, "ruby": [ { "base": "渋谷", "rt": "しぶや" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "行きます", "reading": "いきます", "romaji": "ikimasu", "dictId": null, "ruby": [ { "base": "行", "rt": "い" }, { "base": "きます" } ] },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ありがとう！この電車、渋谷に行く？",
            "reading_kana": "ありがとう！このでんしゃ、しぶやにいく？",
            "ruby_segments": [
              { "base": "ありがとう！この" },
              { "base": "電車", "rt": "でんしゃ" },
              { "base": "、" },
              { "base": "渋谷", "rt": "しぶや" },
              { "base": "に" },
              { "base": "行", "rt": "い" },
              { "base": "く？" }
            ],
            "romaji": "Arigatou! Kono densha, Shibuya ni iku?",
            "tokens": [
              { "surface": "ありがとう", "reading": "ありがとう", "romaji": "arigatou", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "この", "reading": "この", "romaji": "kono", "dictId": "w_kono" },
              { "surface": "電車", "reading": "でんしゃ", "romaji": "densha", "dictId": null, "ruby": [ { "base": "電車", "rt": "でんしゃ" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "渋谷", "reading": "しぶや", "romaji": "shibuya", "dictId": null, "ruby": [ { "base": "渋谷", "rt": "しぶや" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "行く", "reading": "いく", "romaji": "iku", "dictId": null, "ruby": [ { "base": "行", "rt": "い" }, { "base": "く" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "行きますか→行く"
          ],
          "animeBridgeNote_en": "Open with すみません and ask どちらですか when approaching a stranger.",
          "animeBridgeNote_id": "Untuk bertanya arah ke orang asing di stasiun Jepang, selalu buka dengan すみません dan pakai どちらですか (lebih halus dari どこですか) atau 〜に行きますか. Hindari おい、どっち？ ala anime!"
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "Yes, it does. About 10 minutes with no transfers.",
        "id": "Ya, lewat kok. Sekitar 10 menit tanpa transit.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "はい、行きますよ。乗り換えなしで10分ぐらいです。",
            "reading_kana": "はい、いきますよ。のりかえなしでじゅっぷんぐらいです。",
            "ruby_segments": [
              { "base": "はい、" },
              { "base": "行", "rt": "い" },
              { "base": "きますよ。" },
              { "base": "乗", "rt": "の" },
              { "base": "り" },
              { "base": "換", "rt": "か" },
              { "base": "えなしで" },
              { "base": "10", "rt": "じゅっ" },
              { "base": "分", "rt": "ぷん" },
              { "base": "ぐらいです。" }
            ],
            "romaji": "Hai, ikimasu yo. Norikae nashi de juppun gurai desu.",
            "tokens": [
              { "surface": "はい", "reading": "はい", "romaji": "hai", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "行きます", "reading": "いきます", "romaji": "ikimasu", "dictId": null, "ruby": [ { "base": "行", "rt": "い" }, { "base": "きます" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "乗り換え", "reading": "のりかえ", "romaji": "norikae", "dictId": null, "ruby": [ { "base": "乗", "rt": "の" }, { "base": "り" }, { "base": "換", "rt": "か" }, { "base": "え" } ] },
              { "surface": "なし", "reading": "なし", "romaji": "nashi", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "10分", "reading": "じゅっぷん", "romaji": "juppun", "dictId": null, "ruby": [ { "base": "10", "rt": "じゅっ" }, { "base": "分", "rt": "ぷん" } ] },
              { "surface": "ぐらい", "reading": "ぐらい", "romaji": "gurai", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "うん、行くよ！乗り換えなしで10分くらい。",
            "reading_kana": "うん、いくよ！のりかえなしでじゅっぷんくらい。",
            "ruby_segments": [
              { "base": "うん、" },
              { "base": "行", "rt": "い" },
              { "base": "くよ！" },
              { "base": "乗", "rt": "の" },
              { "base": "り" },
              { "base": "換", "rt": "か" },
              { "base": "えなしで" },
              { "base": "10", "rt": "じゅっ" },
              { "base": "分", "rt": "ぷん" },
              { "base": "くらい。" }
            ],
            "romaji": "Un, iku yo! Norikae nashi de juppun kurai.",
            "tokens": [
              { "surface": "うん", "reading": "うん", "romaji": "un", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "行く", "reading": "いく", "romaji": "iku", "dictId": null, "ruby": [ { "base": "行", "rt": "い" }, { "base": "く" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "乗り換え", "reading": "のりかえ", "romaji": "norikae", "dictId": null, "ruby": [ { "base": "乗", "rt": "の" }, { "base": "り" }, { "base": "換", "rt": "か" }, { "base": "え" } ] },
              { "surface": "なし", "reading": "なし", "romaji": "nashi", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "10分", "reading": "じゅっぷん", "romaji": "juppun", "dictId": null, "ruby": [ { "base": "10", "rt": "じゅっ" }, { "base": "分", "rt": "ぷん" } ] },
              { "surface": "くらい", "reading": "くらい", "romaji": "kurai", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "はい→うん"
          ],
          "animeBridgeNote_en": "Open with すみません and ask どちらですか when approaching a stranger.",
          "animeBridgeNote_id": "Untuk bertanya arah ke orang asing di stasiun Jepang, selalu buka dengan すみません dan pakai どちらですか (lebih halus dari どこですか) atau 〜に行きますか. Hindari おい、どっち？ ala anime!"
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n5-05",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": false,
      "maxTurns": 8,
      "mission_en": "Find the east exit and check the train to Shibuya.",
      "mission_id": "Cari pintu timur dan pastikan kereta menuju Shibuya.",
      "checklist_en": [
        "Find the east gate",
        "Check the Shibuya train",
        "Ask how long and thank them"
      ],
      "checklist_id": [
        "Cari gerbang timur",
        "Pastikan kereta ke Shibuya",
        "Tanyakan lama perjalanan dan ucapkan terima kasih"
      ],
      "compressedSystemPrompt_en": "Role: Helpful Shinjuku station commuter. Level: JLPT N5 teineigo. Give clear directions (straight -> right for East Exit), confirm train goes to Shibuya without transfers (10 min). Keep JA <= 2 sentences. Strict pipe format.",
      "openingTurn": {
        "teineigo": {
          "ja": "どうしましたか。",
          "reading_kana": "どうしましたか。",
          "romaji": "Dou shimashita ka.",
          "en": "Can I help?",
          "id": "Ada yang bisa dibantu?",
          "fix": "ok",
          "tip": "Open with すみません and ask どちらですか when approaching a stranger.",
          "next": "Find the east gate"
        },
        "futsuukei": {
          "ja": "どうしましたか。",
          "reading_kana": "どうしましたか。",
          "romaji": "Dou shimashita ka.",
          "en": "Can I help?",
          "id": "Ada yang bisa dibantu?",
          "fix": "ok",
          "tip": "Open with すみません and ask どちらですか when approaching a stranger.",
          "next": "Find the east gate"
        }
      },
      "fallbackTree": {
        "startNodeId": "n5_05_t1",
        "nodes": {
          "n5_05_t1": {
            "nodeId": "n5_05_t1",
            "turnIndex": 1,
            "promptCue_en": "Find the east gate",
            "promptCue_id": "Cari gerbang timur",
            "options": [
              {
                "id": "n5_05_t1_polite",
                "userPrompt_ja": "すみません、東口の改札はどちらですか。",
                "userPrompt_romaji": "Sumimasen, higashiguchi no kaisatsu wa dochira desu ka.",
                "userPrompt_en": "Excuse me, which way is the East Exit ticket gate?",
                "userPrompt_id": "Permisi, gerbang tiket Pintu Timur sebelah mana ya?",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "この道を真っすぐ行って、右側にありますよ。",
                  "reading_kana": "このみちをまっすぐいって、みぎがわにありますよ。",
                  "romaji": "Kono michi o massugu itte, migigawa ni arimasu yo.",
                  "en": "Go straight down this path and it's on your right.",
                  "id": "Jalan lurus saja lewat sini, nanti ada di sebelah kanan.",
                  "fix": "ok",
                  "tip": "すみません gets a stranger's attention politely.",
                  "next": "Check the Shibuya train"
                },
                "nextNodeId": "n5_05_t2"
              },
              {
                "id": "n5_05_t1_casual",
                "userPrompt_ja": "ねえ、東口の改札ってどっち？",
                "userPrompt_romaji": "Nee, higashiguchi no kaisatsu tte docchi?",
                "userPrompt_en": "Excuse me, which way is the East Exit ticket gate?",
                "userPrompt_id": "Permisi, gerbang tiket Pintu Timur sebelah mana ya?",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "この道を真っすぐ行って、右側にありますよ。",
                  "reading_kana": "このみちをまっすぐいって、みぎがわにありますよ。",
                  "romaji": "Kono michi o massugu itte, migigawa ni arimasu yo.",
                  "en": "Go straight down this path and it's on your right.",
                  "id": "Jalan lurus saja lewat sini, nanti ada di sebelah kanan.",
                  "fix": "Try the polite form here: すみません、東口の改札はどちらですか。",
                  "tip": "Open with すみません and ask どちらですか when approaching a stranger.",
                  "next": "Check the Shibuya train"
                },
                "nextNodeId": "n5_05_t2"
              }
            ]
          },
          "n5_05_t2": {
            "nodeId": "n5_05_t2",
            "turnIndex": 2,
            "promptCue_en": "Check the Shibuya train",
            "promptCue_id": "Pastikan kereta ke Shibuya",
            "options": [
              {
                "id": "n5_05_t2_polite",
                "userPrompt_ja": "ありがとうございます。この電車は渋谷に行きますか。",
                "userPrompt_romaji": "Arigatou gozaimasu. Kono densha wa Shibuya ni ikimasu ka.",
                "userPrompt_en": "Thank you. Does this train go to Shibuya?",
                "userPrompt_id": "Terima kasih. Kereta ini menuju Shibuya?",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "はい、乗り換えはありません。",
                  "reading_kana": "はい、のりかえはありません。",
                  "romaji": "Hai, norikae wa arimasen.",
                  "en": "Yes, it's direct.",
                  "id": "Ya, langsung tanpa transit.",
                  "fix": "ok",
                  "tip": "Add に to the destination before 行きますか.",
                  "next": "Ask how long and thank them"
                },
                "nextNodeId": "n5_05_t3"
              },
              {
                "id": "n5_05_t2_casual",
                "userPrompt_ja": "ありがとう！この電車、渋谷に行く？",
                "userPrompt_romaji": "Arigatou! Kono densha, Shibuya ni iku?",
                "userPrompt_en": "Thank you. Does this train go to Shibuya?",
                "userPrompt_id": "Terima kasih. Kereta ini menuju Shibuya?",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "はい、乗り換えはありません。",
                  "reading_kana": "はい、のりかえはありません。",
                  "romaji": "Hai, norikae wa arimasen.",
                  "en": "Yes, it's direct.",
                  "id": "Ya, langsung tanpa transit.",
                  "fix": "Try the polite form here: ありがとうございます。この電車は渋谷に行きますか。",
                  "tip": "Open with すみません and ask どちらですか when approaching a stranger.",
                  "next": "Ask how long and thank them"
                },
                "nextNodeId": "n5_05_t3"
              }
            ]
          },
          "n5_05_t3": {
            "nodeId": "n5_05_t3",
            "turnIndex": 3,
            "promptCue_en": "Ask how long and thank them",
            "promptCue_id": "Tanyakan lama perjalanan dan ucapkan terima kasih",
            "options": [
              {
                "id": "n5_05_t3_polite",
                "userPrompt_ja": "何分ぐらいですか。ありがとうございます。",
                "userPrompt_romaji": "Nanpun gurai desu ka. Arigatou gozaimasu.",
                "userPrompt_en": "About how many minutes? Thanks!",
                "userPrompt_id": "Kira-kira berapa menit? Terima kasih!",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "10分ぐらいです。",
                  "reading_kana": "じゅっぷんぐらいです。",
                  "romaji": "Juppun gurai desu.",
                  "en": "About ten minutes.",
                  "id": "Sekitar sepuluh menit.",
                  "fix": "ok",
                  "tip": "何分 asks for a duration in minutes.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              },
              {
                "id": "n5_05_t3_casual",
                "userPrompt_ja": "何分ぐらい？ありがとう！",
                "userPrompt_romaji": "Nanpun gurai? Arigatou!",
                "userPrompt_en": "About how many minutes? Thanks!",
                "userPrompt_id": "Kira-kira berapa menit? Terima kasih!",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "10分ぐらいです。",
                  "reading_kana": "じゅっぷんぐらいです。",
                  "romaji": "Juppun gurai desu.",
                  "en": "About ten minutes.",
                  "id": "Sekitar sepuluh menit.",
                  "fix": "Try the polite form here: 何分ぐらいですか。ありがとうございます。",
                  "tip": "Open with すみません and ask どちらですか when approaching a stranger.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              }
            ]
          }
        },
        "completionMessage_en": "You found the gate and checked the route to Shibuya.",
        "completionMessage_id": "Kamu sudah menemukan gerbang dan memastikan rute ke Shibuya."
      }
    },
    "starterSrsPhrases": [
      {
        "id": "srs-n5-05-01",
        "lesson_id": "n5-05",
        "jlpt_level": "N5",
        "surface_ja": "改札",
        "reading": "かいさつ",
        "romaji": "kaisatsu",
        "gloss_en": "Ticket gate",
        "gloss_id": "Gerbang tiket",
        "register_note": "Open with すみません and ask どちらですか when approaching a stranger.",
        "example_ja": "すみません、東口の改札はどちらですか。",
        "example_id": "Permisi, gerbang tiket Pintu Timur sebelah mana ya?"
      },
      {
        "id": "srs-n5-05-02",
        "lesson_id": "n5-05",
        "jlpt_level": "N5",
        "surface_ja": "真っすぐ行って",
        "reading": "まっすぐいって",
        "romaji": "massugu itte",
        "gloss_en": "Go straight",
        "gloss_id": "Jalan lurus",
        "register_note": "Open with すみません and ask どちらですか when approaching a stranger.",
        "example_ja": "この道を真っすぐ行って、右側にありますよ。",
        "example_id": "Jalan lurus saja lewat sini, nanti ada di sebelah kanan."
      },
      {
        "id": "srs-n5-05-03",
        "lesson_id": "n5-05",
        "jlpt_level": "N5",
        "surface_ja": "乗り換えなし",
        "reading": "のりかえなし",
        "romaji": "norikae nashi",
        "gloss_en": "No transfers",
        "gloss_id": "Tanpa transit",
        "register_note": "Open with すみません and ask どちらですか when approaching a stranger.",
        "example_ja": "はい、行きますよ。乗り換えなしで10分ぐらいです。",
        "example_id": "Ya, lewat kok. Sekitar 10 menit tanpa transit."
      }
    ]
  },
  {
    ...catalog['n5-06'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ケンジ",
        "name_romaji": "Kenji",
        "role_en": "Friend",
        "role_id": "Teman",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "アンディ",
        "name_romaji": "Andi",
        "role_en": "Friend",
        "role_id": "Teman",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 0.92,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "What did you do last weekend?",
        "id": "Akhir pekan kemarin ngapain aja?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "先週末は何をしましたか。",
            "reading_kana": "せんしゅうまつはなにをしましたか。",
            "ruby_segments": [
              { "base": "先週末", "rt": "せんしゅうまつ" },
              { "base": "は" },
              { "base": "何", "rt": "なに" },
              { "base": "をしましたか。" }
            ],
            "romaji": "Senshuumatsu wa nani o shimashita ka.",
            "tokens": [
              { "surface": "先週末", "reading": "せんしゅうまつ", "romaji": "senshuumatsu", "dictId": null, "ruby": [ { "base": "先週末", "rt": "せんしゅうまつ" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "何", "reading": "なに", "romaji": "nani", "dictId": null, "ruby": [ { "base": "何", "rt": "なに" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "しました", "reading": "しました", "romaji": "shimashita", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "先週末、何してたの？",
            "reading_kana": "せんしゅうまつ、なにしてたの？",
            "ruby_segments": [
              { "base": "先週末", "rt": "せんしゅうまつ" },
              { "base": "、" },
              { "base": "何", "rt": "なに" },
              { "base": "してたの？" }
            ],
            "romaji": "Senshuumatsu, nani shiteta no?",
            "tokens": [
              { "surface": "先週末", "reading": "せんしゅうまつ", "romaji": "senshuumatsu", "dictId": null, "ruby": [ { "base": "先週末", "rt": "せんしゅうまつ" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "何", "reading": "なに", "romaji": "nani", "dictId": null, "ruby": [ { "base": "何", "rt": "なに" } ] },
              { "surface": "してた", "reading": "してた", "romaji": "shiteta", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "anime-caution",
          "keyTransformations": [
            "しましたか→してたの"
          ],
          "animeBridgeNote_en": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
          "animeBridgeNote_id": "Di Jepang, menolak ajakan dengan いいえ、行けません terdengar terlalu dingin. Gunakan 〜はちょっと用事があって… (menggantung) lalu langsung tawarkan hari alternatif (日曜日なら大丈夫です)!"
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "I went to see an anime movie with a friend. It was so good!",
        "id": "Pergi nonton film anime bareng teman. Bagus banget!",
        "dualRegister": {
          "teineigo": {
            "text_ja": "友達とアニメの映画を見に行きました。すごく良かったです！",
            "reading_kana": "ともだちとアニメのえいがをみにいきました。すごくよかったです！",
            "ruby_segments": [
              { "base": "友達", "rt": "ともだち" },
              { "base": "とアニメの" },
              { "base": "映画", "rt": "えいが" },
              { "base": "を" },
              { "base": "見", "rt": "み" },
              { "base": "に" },
              { "base": "行", "rt": "い" },
              { "base": "きました。すごく" },
              { "base": "良", "rt": "よ" },
              { "base": "かったです！" }
            ],
            "romaji": "Tomodachi to anime no eiga o mi ni ikimashita. Sugoku yokatta desu!",
            "tokens": [
              { "surface": "友達", "reading": "ともだち", "romaji": "tomodachi", "dictId": null, "ruby": [ { "base": "友達", "rt": "ともだち" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "映画", "reading": "えいが", "romaji": "eiga", "dictId": null, "ruby": [ { "base": "映画", "rt": "えいが" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "見", "reading": "み", "romaji": "mi", "dictId": null, "ruby": [ { "base": "見", "rt": "み" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "行きました", "reading": "いきました", "romaji": "ikimashita", "dictId": null, "ruby": [ { "base": "行", "rt": "い" }, { "base": "きました" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "すごく", "reading": "すごく", "romaji": "sugoku", "dictId": null },
              { "surface": "良かった", "reading": "よかった", "romaji": "yokatta", "dictId": null, "ruby": [ { "base": "良", "rt": "よ" }, { "base": "かった" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "友達とアニメ映画を見に行ったよ。めっちゃ良かった！",
            "reading_kana": "ともだちとアニメえいがをみにいったよ。めっちゃよかった！",
            "ruby_segments": [
              { "base": "友達", "rt": "ともだち" },
              { "base": "とアニメ" },
              { "base": "映画", "rt": "えいが" },
              { "base": "を" },
              { "base": "見", "rt": "み" },
              { "base": "に" },
              { "base": "行", "rt": "い" },
              { "base": "ったよ。めっちゃ" },
              { "base": "良", "rt": "よ" },
              { "base": "かった！" }
            ],
            "romaji": "Tomodachi to anime eiga o mi ni itta yo. Meccha yokatta!",
            "tokens": [
              { "surface": "友達", "reading": "ともだち", "romaji": "tomodachi", "dictId": null, "ruby": [ { "base": "友達", "rt": "ともだち" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "映画", "reading": "えいが", "romaji": "eiga", "dictId": null, "ruby": [ { "base": "映画", "rt": "えいが" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "見", "reading": "み", "romaji": "mi", "dictId": null, "ruby": [ { "base": "見", "rt": "み" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "行った", "reading": "いった", "romaji": "itta", "dictId": null, "ruby": [ { "base": "行", "rt": "い" }, { "base": "った" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "めっちゃ", "reading": "めっちゃ", "romaji": "meccha", "dictId": null },
              { "surface": "良かった", "reading": "よかった", "romaji": "yokatta", "dictId": null, "ruby": [ { "base": "良", "rt": "よ" }, { "base": "かった" } ] },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "anime-caution",
          "keyTransformations": [
            "行きました→行ったよ"
          ],
          "animeBridgeNote_en": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
          "animeBridgeNote_id": "Di Jepang, menolak ajakan dengan いいえ、行けません terdengar terlalu dingin. Gunakan 〜はちょっと用事があって… (menggantung) lalu langsung tawarkan hari alternatif (日曜日なら大丈夫です)!"
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "Nice! Would you like to go to Akihabara together this Saturday?",
        "id": "Seru tuh! Sabtu minggu ini mau main ke Akihabara bareng?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "いいですね！今週の土曜日、一緒に秋葉原へ行きませんか。",
            "reading_kana": "いいですね！こんしゅうのどようび、いっしょにあきはばらへいきませんか。",
            "ruby_segments": [
              { "base": "いいですね！" },
              { "base": "今週", "rt": "こんしゅう" },
              { "base": "の" },
              { "base": "土曜日", "rt": "どようび" },
              { "base": "、" },
              { "base": "一緒", "rt": "いっしょ" },
              { "base": "に" },
              { "base": "秋葉原", "rt": "あきはばら" },
              { "base": "へ" },
              { "base": "行", "rt": "い" },
              { "base": "きませんか。" }
            ],
            "romaji": "Ii desu ne! Konshuu no doyoubi, issho ni Akihabara e ikimasen ka.",
            "tokens": [
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "今週", "reading": "こんしゅう", "romaji": "konshuu", "dictId": null, "ruby": [ { "base": "今週", "rt": "こんしゅう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "土曜日", "reading": "どようび", "romaji": "doyoubi", "dictId": null, "ruby": [ { "base": "土曜日", "rt": "どようび" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "一緒", "reading": "いっしょ", "romaji": "issho", "dictId": null, "ruby": [ { "base": "一緒", "rt": "いっしょ" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "秋葉原", "reading": "あきはばら", "romaji": "akihabara", "dictId": null, "ruby": [ { "base": "秋葉原", "rt": "あきはばら" } ] },
              { "surface": "へ", "reading": "へ", "romaji": "e", "dictId": null },
              { "surface": "行きません", "reading": "いきません", "romaji": "ikimasen", "dictId": null, "ruby": [ { "base": "行", "rt": "い" }, { "base": "きません" } ] },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "いいな！今週の土曜、一緒に秋葉原行かない？",
            "reading_kana": "いいな！こんしゅうのどよう、いっしょにあきはばらいかない？",
            "ruby_segments": [
              { "base": "いいな！" },
              { "base": "今週", "rt": "こんしゅう" },
              { "base": "の" },
              { "base": "土曜", "rt": "どよう" },
              { "base": "、" },
              { "base": "一緒", "rt": "いっしょ" },
              { "base": "に" },
              { "base": "秋葉原", "rt": "あきはばら" },
              { "base": "行", "rt": "い" },
              { "base": "かない？" }
            ],
            "romaji": "Ii na! Konshuu no doyou, issho ni Akihabara ikanai?",
            "tokens": [
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "な", "reading": "な", "romaji": "na", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "今週", "reading": "こんしゅう", "romaji": "konshuu", "dictId": null, "ruby": [ { "base": "今週", "rt": "こんしゅう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "土曜", "reading": "どよう", "romaji": "doyou", "dictId": null, "ruby": [ { "base": "土曜", "rt": "どよう" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "一緒", "reading": "いっしょ", "romaji": "issho", "dictId": null, "ruby": [ { "base": "一緒", "rt": "いっしょ" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "秋葉原", "reading": "あきはばら", "romaji": "akihabara", "dictId": null, "ruby": [ { "base": "秋葉原", "rt": "あきはばら" } ] },
              { "surface": "行かない", "reading": "いかない", "romaji": "ikanai", "dictId": null, "ruby": [ { "base": "行", "rt": "い" }, { "base": "かない" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "anime-caution",
          "keyTransformations": [
            "行きませんか→行かない"
          ],
          "animeBridgeNote_en": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
          "animeBridgeNote_id": "Di Jepang, menolak ajakan dengan いいえ、行けません terdengar terlalu dingin. Gunakan 〜はちょっと用事があって… (menggantung) lalu langsung tawarkan hari alternatif (日曜日なら大丈夫です)!"
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "Sorry, I have something come up on Saturday... Sunday works for me!",
        "id": "Maaf, Sabtu agak ada urusan nih... Kalau Minggu aku bisa!",
        "dualRegister": {
          "teineigo": {
            "text_ja": "すみません、土曜日はちょっと用事があって…。日曜日なら大丈夫です！",
            "reading_kana": "すみません、どようびはちょっとようじがあって…。にちようびならだいじょうぶです！",
            "ruby_segments": [
              { "base": "すみません、" },
              { "base": "土曜日", "rt": "どようび" },
              { "base": "はちょっと" },
              { "base": "用事", "rt": "ようじ" },
              { "base": "があって…。" },
              { "base": "日曜日", "rt": "にちようび" },
              { "base": "なら" },
              { "base": "大丈夫", "rt": "だいじょうぶ" },
              { "base": "です！" }
            ],
            "romaji": "Sumimasen, doyoubi wa chotto youji ga atte... Nichiyoubi nara daijoubu desu!",
            "tokens": [
              { "surface": "すみません", "reading": "すみません", "romaji": "sumimasen", "dictId": "w_sumimasen" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "土曜日", "reading": "どようび", "romaji": "doyoubi", "dictId": null, "ruby": [ { "base": "土曜日", "rt": "どようび" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
              { "surface": "用事", "reading": "ようじ", "romaji": "youji", "dictId": null, "ruby": [ { "base": "用事", "rt": "ようじ" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "あって", "reading": "あって", "romaji": "atte", "dictId": null },
              { "surface": "…", "reading": "…", "romaji": "...", "dictId": null, "isPunctuation": true },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "日曜日", "reading": "にちようび", "romaji": "nichiyoubi", "dictId": null, "ruby": [ { "base": "日曜日", "rt": "にちようび" } ] },
              { "surface": "なら", "reading": "なら", "romaji": "nara", "dictId": null },
              { "surface": "大丈夫", "reading": "だいじょうぶ", "romaji": "daijoubu", "dictId": "w_daijoubu", "ruby": [ { "base": "大丈夫", "rt": "だいじょうぶ" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ごめん、土曜はちょっと用事があって…。日曜なら空いてるよ！",
            "reading_kana": "ごめん、どようはちょっとようじがあって…。にちようならあいてるよ！",
            "ruby_segments": [
              { "base": "ごめん、" },
              { "base": "土曜", "rt": "どよう" },
              { "base": "はちょっと" },
              { "base": "用事", "rt": "ようじ" },
              { "base": "があって…。" },
              { "base": "日曜", "rt": "にちよう" },
              { "base": "なら" },
              { "base": "空", "rt": "あ" },
              { "base": "いてるよ！" }
            ],
            "romaji": "Gomen, doyou wa chotto youji ga atte... Nichiyou nara aiteru yo!",
            "tokens": [
              { "surface": "ごめん", "reading": "ごめん", "romaji": "gomen", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "土曜", "reading": "どよう", "romaji": "doyou", "dictId": null, "ruby": [ { "base": "土曜", "rt": "どよう" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
              { "surface": "用事", "reading": "ようじ", "romaji": "youji", "dictId": null, "ruby": [ { "base": "用事", "rt": "ようじ" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "あって", "reading": "あって", "romaji": "atte", "dictId": null },
              { "surface": "…", "reading": "…", "romaji": "...", "dictId": null, "isPunctuation": true },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "日曜", "reading": "にちよう", "romaji": "nichiyou", "dictId": null, "ruby": [ { "base": "日曜", "rt": "にちよう" } ] },
              { "surface": "なら", "reading": "なら", "romaji": "nara", "dictId": null },
              { "surface": "空いてる", "reading": "あいてる", "romaji": "aiteru", "dictId": null, "ruby": [ { "base": "空", "rt": "あ" }, { "base": "いてる" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "anime-caution",
          "keyTransformations": [
            "すみません→ごめん"
          ],
          "animeBridgeNote_en": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
          "animeBridgeNote_id": "Di Jepang, menolak ajakan dengan いいえ、行けません terdengar terlalu dingin. Gunakan 〜はちょっと用事があって… (menggantung) lalu langsung tawarkan hari alternatif (日曜日なら大丈夫です)!"
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n5-06",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": true,
      "maxTurns": 8,
      "mission_en": "Turn down a Saturday invitation and suggest Sunday.",
      "mission_id": "Tolak ajakan hari Sabtu dengan halus dan usulkan hari Minggu.",
      "checklist_en": [
        "Describe last weekend",
        "Decline gently",
        "Suggest Sunday"
      ],
      "checklist_id": [
        "Ceritakan akhir pekan lalu",
        "Tolak dengan halus",
        "Usulkan hari Minggu"
      ],
      "compressedSystemPrompt_en": "Role: Kenji (Japanese friend). Level: JLPT N5. Ask what learner did last weekend, then invite them to Akihabara or ramen on Saturday. If learner softly declines Saturday, gladly accept Sunday instead. Keep JA <= 2 sentences. Strict pipe format.",
      "openingTurn": {
        "teineigo": {
          "ja": "先週末は何をしましたか。",
          "reading_kana": "せんしゅうまつはなにをしましたか。",
          "romaji": "Senshuumatsu wa nani o shimashita ka.",
          "en": "What did you do last weekend?",
          "id": "Akhir pekan kemarin ngapain aja?",
          "fix": "ok",
          "tip": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
          "next": "Describe last weekend"
        },
        "futsuukei": {
          "ja": "先週末、何してたの？",
          "reading_kana": "せんしゅうまつ、なにしてたの？",
          "romaji": "Senshuumatsu, nani shiteta no?",
          "en": "What did you do last weekend?",
          "id": "Akhir pekan kemarin ngapain aja?",
          "fix": "ok",
          "tip": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
          "next": "Describe last weekend"
        }
      },
      "fallbackTree": {
        "startNodeId": "n5_06_t1",
        "nodes": {
          "n5_06_t1": {
            "nodeId": "n5_06_t1",
            "turnIndex": 1,
            "promptCue_en": "Describe last weekend",
            "promptCue_id": "Ceritakan akhir pekan lalu",
            "options": [
              {
                "id": "n5_06_t1_polite",
                "userPrompt_ja": "友達とアニメの映画を見に行きました。すごく良かったです！",
                "userPrompt_romaji": "Tomodachi to anime no eiga o mi ni ikimashita. Sugoku yokatta desu!",
                "userPrompt_en": "I went to see an anime movie with a friend. It was so good!",
                "userPrompt_id": "Pergi nonton film anime bareng teman. Bagus banget!",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "いいですね！今週の土曜日、一緒に秋葉原へ行きませんか。",
                  "reading_kana": "いいですね！こんしゅうのどようび、いっしょにあきはばらへいきませんか。",
                  "romaji": "Ii desu ne! Konshuu no doyoubi, issho ni Akihabara e ikimasen ka.",
                  "en": "Nice! Would you like to go to Akihabara together this Saturday?",
                  "id": "Seru tuh! Sabtu minggu ini mau main ke Akihabara bareng?",
                  "fix": "ok",
                  "tip": "見に行きました describes the purpose of the trip.",
                  "next": "Decline gently"
                },
                "nextNodeId": "n5_06_t2"
              },
              {
                "id": "n5_06_t1_casual",
                "userPrompt_ja": "友達とアニメ映画を見に行ったよ。めっちゃ良かった！",
                "userPrompt_romaji": "Tomodachi to anime eiga o mi ni itta yo. Meccha yokatta!",
                "userPrompt_en": "I went to see an anime movie with a friend. It was so good!",
                "userPrompt_id": "Pergi nonton film anime bareng teman. Bagus banget!",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "いいですね！今週の土曜日、一緒に秋葉原へ行きませんか。",
                  "reading_kana": "いいですね！こんしゅうのどようび、いっしょにあきはばらへいきませんか。",
                  "romaji": "Ii desu ne! Konshuu no doyoubi, issho ni Akihabara e ikimasen ka.",
                  "en": "Nice! Would you like to go to Akihabara together this Saturday?",
                  "id": "Seru tuh! Sabtu minggu ini mau main ke Akihabara bareng?",
                  "fix": "ok",
                  "tip": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
                  "next": "Decline gently"
                },
                "nextNodeId": "n5_06_t2"
              }
            ]
          },
          "n5_06_t2": {
            "nodeId": "n5_06_t2",
            "turnIndex": 2,
            "promptCue_en": "Decline gently",
            "promptCue_id": "Tolak dengan halus",
            "options": [
              {
                "id": "n5_06_t2_polite",
                "userPrompt_ja": "土曜日はちょっと用事があって…。",
                "userPrompt_romaji": "Doyoubi wa chotto youji ga atte...",
                "userPrompt_en": "I have plans on Saturday.",
                "userPrompt_id": "Sabtu aku ada urusan.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "いつなら大丈夫ですか。",
                  "reading_kana": "いつならだいじょうぶですか。",
                  "romaji": "Itsu nara daijoubu desu ka.",
                  "en": "When would work?",
                  "id": "Kapan kamu bisa?",
                  "fix": "ok",
                  "tip": "A trailing があって… leaves the refusal implicit.",
                  "next": "Suggest Sunday"
                },
                "nextNodeId": "n5_06_t3"
              },
              {
                "id": "n5_06_t2_casual",
                "userPrompt_ja": "ごめん、土曜は用事があるんだ。",
                "userPrompt_romaji": "Gomen, doyou wa youji ga aru nda.",
                "userPrompt_en": "I have plans on Saturday.",
                "userPrompt_id": "Sabtu aku ada urusan.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "いつなら大丈夫ですか。",
                  "reading_kana": "いつならだいじょうぶですか。",
                  "romaji": "Itsu nara daijoubu desu ka.",
                  "en": "When would work?",
                  "id": "Kapan kamu bisa?",
                  "fix": "ok",
                  "tip": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
                  "next": "Suggest Sunday"
                },
                "nextNodeId": "n5_06_t3"
              }
            ]
          },
          "n5_06_t3": {
            "nodeId": "n5_06_t3",
            "turnIndex": 3,
            "promptCue_en": "Suggest Sunday",
            "promptCue_id": "Usulkan hari Minggu",
            "options": [
              {
                "id": "n5_06_t3_polite",
                "userPrompt_ja": "日曜日なら大丈夫です。",
                "userPrompt_romaji": "Nichiyoubi nara daijoubu desu.",
                "userPrompt_en": "Sunday works for me.",
                "userPrompt_id": "Kalau Minggu aku bisa.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "では、日曜日にしましょう！",
                  "reading_kana": "では、にちようびにしましょう！",
                  "romaji": "Dewa, nichiyoubi ni shimashou!",
                  "en": "Sunday it is!",
                  "id": "Kalau begitu, hari Minggu ya!",
                  "fix": "ok",
                  "tip": "なら offers an alternative day.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              },
              {
                "id": "n5_06_t3_casual",
                "userPrompt_ja": "日曜なら空いてるよ！",
                "userPrompt_romaji": "Nichiyou nara aiteru yo!",
                "userPrompt_en": "Sunday works for me.",
                "userPrompt_id": "Kalau Minggu aku bisa.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "では、日曜日にしましょう！",
                  "reading_kana": "では、にちようびにしましょう！",
                  "romaji": "Dewa, nichiyoubi ni shimashou!",
                  "en": "Sunday it is!",
                  "id": "Kalau begitu, hari Minggu ya!",
                  "fix": "ok",
                  "tip": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              }
            ]
          }
        },
        "completionMessage_en": "You changed the plan from Saturday to Sunday.",
        "completionMessage_id": "Kamu berhasil memindahkan janji dari Sabtu ke Minggu."
      }
    },
    "starterSrsPhrases": [
      {
        "id": "srs-n5-06-01",
        "lesson_id": "n5-06",
        "jlpt_level": "N5",
        "surface_ja": "〜を見に行きました",
        "reading": "〜をみにいきました",
        "romaji": "~o mi ni ikimashita",
        "gloss_en": "Went to see…",
        "gloss_id": "Pergi menonton…",
        "register_note": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
        "example_ja": "友達とアニメの映画を見に行きました。すごく良かったです！",
        "example_id": "Pergi nonton film anime bareng teman. Bagus banget!"
      },
      {
        "id": "srs-n5-06-02",
        "lesson_id": "n5-06",
        "jlpt_level": "N5",
        "surface_ja": "一緒に〜ませんか",
        "reading": "いっしょに〜ませんか",
        "romaji": "issho ni ~masen ka",
        "gloss_en": "Would you like to… together?",
        "gloss_id": "Mau… bersama?",
        "register_note": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
        "example_ja": "いいですね！今週の土曜日、一緒に秋葉原へ行きませんか。",
        "example_id": "Seru tuh! Sabtu minggu ini mau main ke Akihabara bareng?"
      },
      {
        "id": "srs-n5-06-03",
        "lesson_id": "n5-06",
        "jlpt_level": "N5",
        "surface_ja": "ちょっと用事があって…",
        "reading": "ちょっとようじがあって…",
        "romaji": "chotto youji ga atte...",
        "gloss_en": "I have plans…",
        "gloss_id": "Saya ada urusan…",
        "register_note": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
        "example_ja": "すみません、土曜日はちょっと用事があって…。日曜日なら大丈夫です！",
        "example_id": "Maaf, Sabtu agak ada urusan nih... Kalau Minggu aku bisa!"
      }
    ]
  }
]
