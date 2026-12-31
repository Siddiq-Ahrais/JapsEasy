import type { LessonModule } from '../../types/curriculum'
import { catalog } from './catalog'

export const N4_LESSONS: LessonModule[] = [
  {
    ...catalog['n4-01'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ナディア",
        "name_romaji": "Nadia",
        "role_en": "Intern",
        "role_id": "Peserta magang",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "高橋先輩",
        "name_romaji": "Takahashi-senpai",
        "role_en": "Senior",
        "role_id": "Senior",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "Takahashi-senpai, do you have a moment? Could you check my presentation slides?",
        "id": "Kak Takahashi, boleh ganggu sebentar? Bisa tolong cek bahan presentasi saya?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "高橋先輩、今少しよろしいでしょうか。発表の資料を確認していただけますか。",
            "reading_kana": "たかはしせんぱい、いますこしよろしいでしょうか。はっぴょうのしりょうをかくにんしていただけますか。",
            "ruby_segments": [
              { "base": "高橋", "rt": "たかはし" },
              { "base": "先輩", "rt": "せんぱい" },
              { "base": "、" },
              { "base": "今", "rt": "いま" },
              { "base": "少", "rt": "すこ" },
              { "base": "しよろしいでしょうか。" },
              { "base": "発表", "rt": "はっぴょう" },
              { "base": "の" },
              { "base": "資料", "rt": "しりょう" },
              { "base": "を" },
              { "base": "確認", "rt": "かくにん" },
              { "base": "していただけますか。" }
            ],
            "romaji": "Takahashi-senpai, ima sukoshi yoroshii deshou ka. Happyou no shiryou o kakunin shite itadakemasu ka.",
            "tokens": [
              { "surface": "高橋", "reading": "たかはし", "romaji": "Takahashi", "dictId": null, "ruby": [ { "base": "高橋", "rt": "たかはし" } ] },
              { "surface": "先輩", "reading": "せんぱい", "romaji": "senpai", "dictId": "w_senpai", "ruby": [ { "base": "先輩", "rt": "せんぱい" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "今", "reading": "いま", "romaji": "ima", "dictId": "w_ima", "ruby": [ { "base": "今", "rt": "いま" } ] },
              { "surface": "少し", "reading": "すこし", "romaji": "sukoshi", "dictId": "w_sukoshi", "ruby": [ { "base": "少", "rt": "すこ" }, { "base": "し" } ] },
              { "surface": "よろしいでしょうか", "reading": "よろしいでしょうか", "romaji": "yoroshii deshou ka", "dictId": "w_yoroshii" },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "発表", "reading": "はっぴょう", "romaji": "happyou", "dictId": "w_happyou", "ruby": [ { "base": "発表", "rt": "はっぴょう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "資料", "reading": "しりょう", "romaji": "shiryou", "dictId": "w_shiryou", "ruby": [ { "base": "資料", "rt": "しりょう" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "確認", "reading": "かくにん", "romaji": "kakunin", "dictId": "w_kakunin", "ruby": [ { "base": "確認", "rt": "かくにん" } ] },
              { "surface": "していただけますか", "reading": "していただけますか", "romaji": "shite itadakemasu ka", "dictId": "w_te_itadakemasu_ka" },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ねえ、今ちょっと大丈夫？発表の資料、見てくれる？",
            "reading_kana": "ねえ、いまちょっとだいじょうぶ？はっぴょうのしりょう、みてくれる？",
            "ruby_segments": [
              { "base": "ねえ、" },
              { "base": "今", "rt": "いま" },
              { "base": "ちょっと" },
              { "base": "大丈夫", "rt": "だいじょうぶ" },
              { "base": "？" },
              { "base": "発表", "rt": "はっぴょう" },
              { "base": "の" },
              { "base": "資料", "rt": "しりょう" },
              { "base": "、" },
              { "base": "見", "rt": "み" },
              { "base": "てくれる？" }
            ],
            "romaji": "Nee, ima chotto daijoubu? Happyou no shiryou, mite kureru?",
            "tokens": [
              { "surface": "ねえ", "reading": "ねえ", "romaji": "nee", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "今", "reading": "いま", "romaji": "ima", "dictId": "w_ima", "ruby": [ { "base": "今", "rt": "いま" } ] },
              { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
              { "surface": "大丈夫", "reading": "だいじょうぶ", "romaji": "daijoubu", "dictId": "w_daijoubu", "ruby": [ { "base": "大丈夫", "rt": "だいじょうぶ" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true },
              { "surface": "発表", "reading": "はっぴょう", "romaji": "happyou", "dictId": "w_happyou", "ruby": [ { "base": "発表", "rt": "はっぴょう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "資料", "reading": "しりょう", "romaji": "shiryou", "dictId": "w_shiryou", "ruby": [ { "base": "資料", "rt": "しりょう" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "見て", "reading": "みて", "romaji": "mite", "dictId": "w_miru", "ruby": [ { "base": "見", "rt": "み" }, { "base": "て" } ] },
              { "surface": "くれる", "reading": "くれる", "romaji": "kureru", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "確認していただけますか→見てくれる"
          ],
          "animeBridgeNote_en": "見てくれる works with friends. Give a senior room to decline with いただけますか.",
          "animeBridgeNote_id": "Jangan gunakan 見てくれ! ala anime ke senior/dosen. Pakai 〜ていただけますか untuk atasan/senior, dan 〜てくれる？ untuk teman sebaya."
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "Sure thing. By when do you need it?",
        "id": "Boleh kok. Butuh paling lambat kapan?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "いいですよ。いつまでに必要ですか。",
            "reading_kana": "いいですよ。いつまでにひつようですか。",
            "ruby_segments": [
              { "base": "いいですよ。いつまでに" },
              { "base": "必要", "rt": "ひつよう" },
              { "base": "ですか。" }
            ],
            "romaji": "Ii desu yo. Itsu made ni hitsuyou desu ka.",
            "tokens": [
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "いつ", "reading": "いつ", "romaji": "itsu", "dictId": null },
              { "surface": "まで", "reading": "まで", "romaji": "made", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "必要", "reading": "ひつよう", "romaji": "hitsuyou", "dictId": null, "ruby": [ { "base": "必要", "rt": "ひつよう" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "いいよ。いつまでにいるの？",
            "reading_kana": "いいよ。いつまでにいるの？",
            "ruby_segments": [
              { "base": "いいよ。いつまでにいるの？" }
            ],
            "romaji": "Ii yo. Itsu made ni iru no?",
            "tokens": [
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "いつ", "reading": "いつ", "romaji": "itsu", "dictId": null },
              { "surface": "まで", "reading": "まで", "romaji": "made", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "いる", "reading": "いる", "romaji": "iru", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "必要ですか→いるの"
          ],
          "animeBridgeNote_en": "見てくれる works with friends. Give a senior room to decline with いただけますか.",
          "animeBridgeNote_id": "Bedakan まで (terus berlangsung sampai) dan までに (tenggat / deadline paling lambat)."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "If possible I'd like it by 5 PM today—sorry for the short notice.",
        "id": "Kalau memungkinkan sebelum jam 5 sore hari ini, maaf banget mendadak.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "できれば今日の夕方5時までにお願いしたいのですが、急ですみません。",
            "reading_kana": "できればきょうのゆうがたごじまでにおねがいしたいのですが、きゅうですみません。",
            "ruby_segments": [
              { "base": "できれば" },
              { "base": "今日", "rt": "きょう" },
              { "base": "の" },
              { "base": "夕方", "rt": "ゆうがた" },
              { "base": "5", "rt": "ご" },
              { "base": "時", "rt": "じ" },
              { "base": "までにお" },
              { "base": "願", "rt": "ねが" },
              { "base": "いしたいのですが、" },
              { "base": "急", "rt": "きゅう" },
              { "base": "ですみません。" }
            ],
            "romaji": "Dekireba kyou no yuugata goji made ni onegai shitai no desu ga, kyuu de sumimasen.",
            "tokens": [
              { "surface": "できれば", "reading": "できれば", "romaji": "dekireba", "dictId": "w_dekireba" },
              { "surface": "今日", "reading": "きょう", "romaji": "kyou", "dictId": "w_kyou", "ruby": [ { "base": "今日", "rt": "きょう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "夕方", "reading": "ゆうがた", "romaji": "yuugata", "dictId": "w_yuugata", "ruby": [ { "base": "夕方", "rt": "ゆうがた" } ] },
              { "surface": "5時", "reading": "ごじ", "romaji": "goji", "dictId": null, "ruby": [ { "base": "5" }, { "base": "時", "rt": "じ" } ] },
              { "surface": "までに", "reading": "までに", "romaji": "made ni", "dictId": "w_made_ni" },
              { "surface": "お願いしたい", "reading": "おねがいしたい", "romaji": "onegai shitai", "dictId": "w_onegai_shimasu", "ruby": [ { "base": "お" }, { "base": "願", "rt": "ねが" }, { "base": "いしたい" } ] },
              { "surface": "のですが", "reading": "のですが", "romaji": "no desu ga", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "急", "reading": "きゅう", "romaji": "kyuu", "dictId": "w_kyuu", "ruby": [ { "base": "急", "rt": "きゅう" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "すみません", "reading": "すみません", "romaji": "sumimasen", "dictId": "w_sumimasen" },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "できれば今日の5時までに見てほしいんだけど、急でごめんね。",
            "reading_kana": "できればきょうのごじまでにみてほしいんだけど、きゅうでごめんね。",
            "ruby_segments": [
              { "base": "できれば" },
              { "base": "今日", "rt": "きょう" },
              { "base": "の" },
              { "base": "5", "rt": "ご" },
              { "base": "時", "rt": "じ" },
              { "base": "までに" },
              { "base": "見", "rt": "み" },
              { "base": "てほしいんだけど、" },
              { "base": "急", "rt": "きゅう" },
              { "base": "でごめんね。" }
            ],
            "romaji": "Dekireba kyou no goji made ni mite hoshii nda kedo, kyuu de gomen ne.",
            "tokens": [
              { "surface": "できれば", "reading": "できれば", "romaji": "dekireba", "dictId": "w_dekireba" },
              { "surface": "今日", "reading": "きょう", "romaji": "kyou", "dictId": "w_kyou", "ruby": [ { "base": "今日", "rt": "きょう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "5時", "reading": "ごじ", "romaji": "goji", "dictId": null, "ruby": [ { "base": "5", "rt": "ご" }, { "base": "時", "rt": "じ" } ] },
              { "surface": "まで", "reading": "まで", "romaji": "made", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "見て", "reading": "みて", "romaji": "mite", "dictId": "w_miru", "ruby": [ { "base": "見", "rt": "み" }, { "base": "て" } ] },
              { "surface": "ほしい", "reading": "ほしい", "romaji": "hoshii", "dictId": null },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "けど", "reading": "けど", "romaji": "kedo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "急", "reading": "きゅう", "romaji": "kyuu", "dictId": "w_kyuu", "ruby": [ { "base": "急", "rt": "きゅう" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "ごめん", "reading": "ごめん", "romaji": "gomen", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "すみません→ごめんね"
          ],
          "animeBridgeNote_en": "見てくれる works with friends. Give a senior room to decline with いただけますか.",
          "animeBridgeNote_id": "Menambah できれば (kalau memungkinkan) + 急ですみません (maaf mendadak) membuat permintaan mendadak terasa sangat sopan di Jepang."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "No problem. I'm free from 3 o'clock, so I'll look through it then.",
        "id": "Aman kok. Jam 3 aku luang, nanti kucek pas jam segitu ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "大丈夫ですよ。3時から時間があるので、その時に見ておきますね。",
            "reading_kana": "だいじょうぶですよ。さんじからじかんがあるので、そのときにみておきますね。",
            "ruby_segments": [
              { "base": "大丈夫", "rt": "だいじょうぶ" },
              { "base": "ですよ。" },
              { "base": "3", "rt": "さん" },
              { "base": "時", "rt": "じ" },
              { "base": "から" },
              { "base": "時間", "rt": "じかん" },
              { "base": "があるので、その" },
              { "base": "時", "rt": "とき" },
              { "base": "に" },
              { "base": "見", "rt": "み" },
              { "base": "ておきますね。" }
            ],
            "romaji": "Daijoubu desu yo. Sanji kara jikan ga aru node, sono toki ni mite okimasu ne.",
            "tokens": [
              { "surface": "大丈夫", "reading": "だいじょうぶ", "romaji": "daijoubu", "dictId": "w_daijoubu", "ruby": [ { "base": "大丈夫", "rt": "だいじょうぶ" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "3時", "reading": "さんじ", "romaji": "sanji", "dictId": null, "ruby": [ { "base": "3", "rt": "さん" }, { "base": "時", "rt": "じ" } ] },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "時間", "reading": "じかん", "romaji": "jikan", "dictId": null, "ruby": [ { "base": "時間", "rt": "じかん" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "ある", "reading": "ある", "romaji": "aru", "dictId": null },
              { "surface": "ので", "reading": "ので", "romaji": "node", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "その", "reading": "その", "romaji": "sono", "dictId": null },
              { "surface": "時", "reading": "とき", "romaji": "toki", "dictId": "w_toki", "ruby": [ { "base": "時", "rt": "とき" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "見て", "reading": "みて", "romaji": "mite", "dictId": "w_miru", "ruby": [ { "base": "見", "rt": "み" }, { "base": "て" } ] },
              { "surface": "おきます", "reading": "おきます", "romaji": "okimasu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "全然大丈夫！3時から空いてるから、その時に見とくね。",
            "reading_kana": "ぜんぜんだいじょうぶ！さんじからあいてるから、そのときにみとくね。",
            "ruby_segments": [
              { "base": "全然", "rt": "ぜんぜん" },
              { "base": "大丈夫", "rt": "だいじょうぶ" },
              { "base": "！" },
              { "base": "3", "rt": "さん" },
              { "base": "時", "rt": "じ" },
              { "base": "から" },
              { "base": "空", "rt": "あ" },
              { "base": "いてるから、その" },
              { "base": "時", "rt": "とき" },
              { "base": "に" },
              { "base": "見", "rt": "み" },
              { "base": "とくね。" }
            ],
            "romaji": "Zenzen daijoubu! Sanji kara aiteru kara, sono toki ni mitoku ne.",
            "tokens": [
              { "surface": "全然", "reading": "ぜんぜん", "romaji": "zenzen", "dictId": null, "ruby": [ { "base": "全然", "rt": "ぜんぜん" } ] },
              { "surface": "大丈夫", "reading": "だいじょうぶ", "romaji": "daijoubu", "dictId": "w_daijoubu", "ruby": [ { "base": "大丈夫", "rt": "だいじょうぶ" } ] },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "3時", "reading": "さんじ", "romaji": "sanji", "dictId": null, "ruby": [ { "base": "3", "rt": "さん" }, { "base": "時", "rt": "じ" } ] },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "空いてる", "reading": "あいてる", "romaji": "aiteru", "dictId": null, "ruby": [ { "base": "空", "rt": "あ" }, { "base": "いてる" } ] },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "その", "reading": "その", "romaji": "sono", "dictId": null },
              { "surface": "時", "reading": "とき", "romaji": "toki", "dictId": "w_toki", "ruby": [ { "base": "時", "rt": "とき" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "見とく", "reading": "みとく", "romaji": "mitoku", "dictId": null, "ruby": [ { "base": "見", "rt": "み" }, { "base": "とく" } ] },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "見ておきます→見とく"
          ],
          "animeBridgeNote_en": "見てくれる works with friends. Give a senior room to decline with いただけますか.",
          "animeBridgeNote_id": "Kontraksi wajib tahu N4: 見ておく (cek dulu sebagai persiapan) → luluh jadi 見とく (mitoku) dalam percakapan natural & anime!"
        }
      },
      {
        "turnNo": 5,
        "speakerId": "A",
        "en": "Thank you! May I send the file over chat?",
        "id": "Terima kasih! Boleh saya kirim filenya lewat chat?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "ありがとうございます！チャットでファイルを送ってもいいですか。",
            "reading_kana": "ありがとうございます！チャットでファイルをおくってもいいですか。",
            "ruby_segments": [
              { "base": "ありがとうございます！チャットでファイルを" },
              { "base": "送", "rt": "おく" },
              { "base": "ってもいいですか。" }
            ],
            "romaji": "Arigatou gozaimasu! Chatto de fairu o okutte mo ii desu ka.",
            "tokens": [
              { "surface": "ありがとう", "reading": "ありがとう", "romaji": "arigatou", "dictId": null },
              { "surface": "ございます", "reading": "ございます", "romaji": "gozaimasu", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "チャット", "reading": "ちゃっと", "romaji": "chatto", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "ファイル", "reading": "ふぁいる", "romaji": "fairu", "dictId": null },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "送って", "reading": "おくって", "romaji": "okutte", "dictId": null, "ruby": [ { "base": "送", "rt": "おく" }, { "base": "って" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ありがとう！チャットでファイル送ってもいい？",
            "reading_kana": "ありがとう！チャットでファイルおくってもいい？",
            "ruby_segments": [
              { "base": "ありがとう！チャットでファイル" },
              { "base": "送", "rt": "おく" },
              { "base": "ってもいい？" }
            ],
            "romaji": "Arigatou! Chatto de fairu okutte mo ii?",
            "tokens": [
              { "surface": "ありがとう", "reading": "ありがとう", "romaji": "arigatou", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "チャット", "reading": "ちゃっと", "romaji": "chatto", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "ファイル", "reading": "ふぁいる", "romaji": "fairu", "dictId": null },
              { "surface": "送って", "reading": "おくって", "romaji": "okutte", "dictId": null, "ruby": [ { "base": "送", "rt": "おく" }, { "base": "って" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "いいですか→いい"
          ],
          "animeBridgeNote_en": "見てくれる works with friends. Give a senior room to decline with いただけますか.",
          "animeBridgeNote_id": "Pola izin 〜てもいいですか bisa disingkat menjadi 〜てもいい？ ke teman akrab."
        }
      },
      {
        "turnNo": 6,
        "speakerId": "B",
        "en": "Yes, go ahead. If anything catches my eye, I'll leave comments.",
        "id": "Ya, kirim saja. Kalau ada bagian yang perlu catatan, nanti kutambahkan komentarnya ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "はい、送ってください。気になる点があればコメントを入れておきますね。",
            "reading_kana": "はい、おくってください。きになるてんがあればコメントをいれておきますね。",
            "ruby_segments": [
              { "base": "はい、" },
              { "base": "送", "rt": "おく" },
              { "base": "ってください。" },
              { "base": "気", "rt": "き" },
              { "base": "になる" },
              { "base": "点", "rt": "てん" },
              { "base": "があればコメントを" },
              { "base": "入", "rt": "い" },
              { "base": "れておきますね。" }
            ],
            "romaji": "Hai, okutte kudasai. Ki ni naru ten ga areba komento o irete okimasu ne.",
            "tokens": [
              { "surface": "はい", "reading": "はい", "romaji": "hai", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "送って", "reading": "おくって", "romaji": "okutte", "dictId": null, "ruby": [ { "base": "送", "rt": "おく" }, { "base": "って" } ] },
              { "surface": "ください", "reading": "ください", "romaji": "kudasai", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "気", "reading": "き", "romaji": "ki", "dictId": null, "ruby": [ { "base": "気", "rt": "き" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "なる", "reading": "なる", "romaji": "naru", "dictId": null },
              { "surface": "点", "reading": "てん", "romaji": "ten", "dictId": null, "ruby": [ { "base": "点", "rt": "てん" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "あれば", "reading": "あれば", "romaji": "areba", "dictId": null },
              { "surface": "コメント", "reading": "こめんと", "romaji": "komento", "dictId": null },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "入れて", "reading": "いれて", "romaji": "irete", "dictId": null, "ruby": [ { "base": "入", "rt": "い" }, { "base": "れて" } ] },
              { "surface": "おきます", "reading": "おきます", "romaji": "okimasu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "うん、送って！気になるところがあったらコメント入れとくね。",
            "reading_kana": "うん、おくって！きになるところがあったらコメントいれとくね。",
            "ruby_segments": [
              { "base": "うん、" },
              { "base": "送", "rt": "おく" },
              { "base": "って！" },
              { "base": "気", "rt": "き" },
              { "base": "になるところがあったらコメント" },
              { "base": "入", "rt": "い" },
              { "base": "れとくね。" }
            ],
            "romaji": "Un, okutte! Ki ni naru tokoro ga attara komento iretoku ne.",
            "tokens": [
              { "surface": "うん", "reading": "うん", "romaji": "un", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "送って", "reading": "おくって", "romaji": "okutte", "dictId": null, "ruby": [ { "base": "送", "rt": "おく" }, { "base": "って" } ] },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "気", "reading": "き", "romaji": "ki", "dictId": null, "ruby": [ { "base": "気", "rt": "き" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "なる", "reading": "なる", "romaji": "naru", "dictId": null },
              { "surface": "ところ", "reading": "ところ", "romaji": "tokoro", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "あったら", "reading": "あったら", "romaji": "attara", "dictId": null },
              { "surface": "コメント", "reading": "こめんと", "romaji": "komento", "dictId": null },
              { "surface": "入れとく", "reading": "いれとく", "romaji": "iretoku", "dictId": null, "ruby": [ { "base": "入", "rt": "い" }, { "base": "れとく" } ] },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "入れておきます→入れとく"
          ],
          "animeBridgeNote_en": "見てくれる works with friends. Give a senior room to decline with いただけますか.",
          "animeBridgeNote_id": "Perhatikan 入れておきます → 入れとく dan 〜があれば (sedikit lebih rapi) → 〜があったら (kasual)."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n4-01",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": true,
      "maxTurns": 10,
      "mission_en": "Ask Takahashi-senpai to check your presentation slides before 5 PM today, apologize for short notice, and ask permission to send the file via chat.",
      "mission_id": "Minta tolong Kak Takahashi mengecek bahan presentasi sebelum jam 5 sore hari ini, minta maaf karena mendadak, lalu izin kirim file lewat chat.",
      "checklist_en": [
        "Open politely & ask for review",
        "State the 5 PM deadline softly",
        "Ask permission to send the file"
      ],
      "checklist_id": [
        "Buka sopan & minta cek dokumen",
        "Sebutkan tenggat jam 5 dengan halus",
        "Minta izin mengirim file"
      ],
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
    },
    "starterSrsPhrases": [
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
  },
  {
    ...catalog['n4-02'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ケンジ",
        "name_romaji": "Kenji",
        "role_en": "Fan",
        "role_id": "Penggemar",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "ラカ",
        "name_romaji": "Raka",
        "role_en": "Fan",
        "role_id": "Penggemar",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "For this season's show, do you prefer the TV anime or the original manga?",
        "id": "Untuk seri musim ini, lebih suka versi anime TV atau manga aslinya?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "今期のアニメ、テレビ版と原作のマンガはどちらが好きですか。",
            "reading_kana": "こんきのアニメ、テレビばんとげんさくのマンガはどちらがすきですか。",
            "ruby_segments": [
              { "base": "今期", "rt": "こんき" },
              { "base": "のアニメ、テレビ" },
              { "base": "版", "rt": "ばん" },
              { "base": "と" },
              { "base": "原作", "rt": "げんさく" },
              { "base": "のマンガはどちらが" },
              { "base": "好", "rt": "す" },
              { "base": "きですか。" }
            ],
            "romaji": "Konki no anime, terebiban to gensaku no manga wa dochira ga suki desu ka.",
            "tokens": [
              { "surface": "今期", "reading": "こんき", "romaji": "konki", "dictId": null, "ruby": [ { "base": "今期", "rt": "こんき" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "テレビ版", "reading": "てれびばん", "romaji": "terebiban", "dictId": null, "ruby": [ { "base": "テレビ" }, { "base": "版", "rt": "ばん" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "原作", "reading": "げんさく", "romaji": "gensaku", "dictId": null, "ruby": [ { "base": "原作", "rt": "げんさく" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "マンガ", "reading": "まんが", "romaji": "manga", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "どちら", "reading": "どちら", "romaji": "dochira", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "好き", "reading": "すき", "romaji": "suki", "dictId": "w_suki", "ruby": [ { "base": "好", "rt": "す" }, { "base": "き" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "今期のアニメ、テレビ版と原作マンガどっちが好き？",
            "reading_kana": "こんきのアニメ、テレビばんとげんさくマンガどっちがすき？",
            "ruby_segments": [
              { "base": "今期", "rt": "こんき" },
              { "base": "のアニメ、テレビ" },
              { "base": "版", "rt": "ばん" },
              { "base": "と" },
              { "base": "原作", "rt": "げんさく" },
              { "base": "マンガどっちが" },
              { "base": "好", "rt": "す" },
              { "base": "き？" }
            ],
            "romaji": "Konki no anime, terebiban to gensaku manga docchi ga suki?",
            "tokens": [
              { "surface": "今期", "reading": "こんき", "romaji": "konki", "dictId": null, "ruby": [ { "base": "今期", "rt": "こんき" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "テレビ版", "reading": "てれびばん", "romaji": "terebiban", "dictId": null, "ruby": [ { "base": "テレビ" }, { "base": "版", "rt": "ばん" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "原作", "reading": "げんさく", "romaji": "gensaku", "dictId": null, "ruby": [ { "base": "原作", "rt": "げんさく" } ] },
              { "surface": "マンガ", "reading": "まんが", "romaji": "manga", "dictId": null },
              { "surface": "どっち", "reading": "どっち", "romaji": "docchi", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "好き", "reading": "すき", "romaji": "suki", "dictId": "w_suki", "ruby": [ { "base": "好", "rt": "す" }, { "base": "き" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "どちら→どっち"
          ],
          "animeBridgeNote_en": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
          "animeBridgeNote_id": "Menggunakan 〜かもしれない (〜かも) saat mengkritik karya membuat pendapatmu terdengar objektif dan santun, bukan menyerang selera orang lain."
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "I think the anime has more impact than the manga. The animation is gorgeous and the soundtrack is awesome too.",
        "id": "Menurutku animenya lebih nendang dibanding manganya. Animasi (sakuga)-nya bagus, musiknya juga juara banget.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "原作よりアニメのほうが迫力があると思います。作画もきれいだし、音楽も最高なんです。",
            "reading_kana": "げんさくよりアニメのほうがはくりょくがあるとおもいます。さくがもきれいだし、おんがくもさいこうなんです。",
            "ruby_segments": [
              { "base": "原作", "rt": "げんさく" },
              { "base": "よりアニメのほうが" },
              { "base": "迫力", "rt": "はくりょく" },
              { "base": "があると" },
              { "base": "思", "rt": "おも" },
              { "base": "います。" },
              { "base": "作画", "rt": "さくが" },
              { "base": "もきれいだし、" },
              { "base": "音楽", "rt": "おんがく" },
              { "base": "も" },
              { "base": "最高", "rt": "さいこう" },
              { "base": "なんです。" }
            ],
            "romaji": "Gensaku yori anime no hou ga hakuryoku ga aru to omoimasu. Sakuga mo kirei da shi, ongaku mo saikou nandesu.",
            "tokens": [
              { "surface": "原作", "reading": "げんさく", "romaji": "gensaku", "dictId": null, "ruby": [ { "base": "原作", "rt": "げんさく" } ] },
              { "surface": "より", "reading": "より", "romaji": "yori", "dictId": null },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "ほう", "reading": "ほう", "romaji": "hou", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "迫力", "reading": "はくりょく", "romaji": "hakuryoku", "dictId": null, "ruby": [ { "base": "迫力", "rt": "はくりょく" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "ある", "reading": "ある", "romaji": "aru", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "思います", "reading": "おもいます", "romaji": "omoimasu", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "います" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "作画", "reading": "さくが", "romaji": "sakuga", "dictId": null, "ruby": [ { "base": "作画", "rt": "さくが" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "きれい", "reading": "きれい", "romaji": "kirei", "dictId": null },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "し", "reading": "し", "romaji": "shi", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "音楽", "reading": "おんがく", "romaji": "ongaku", "dictId": null, "ruby": [ { "base": "音楽", "rt": "おんがく" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "最高", "reading": "さいこう", "romaji": "saikou", "dictId": null, "ruby": [ { "base": "最高", "rt": "さいこう" } ] },
              { "surface": "なんです", "reading": "なんです", "romaji": "nandesu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "原作よりアニメのほうが迫力あると思うよ。作画もきれいだし、音楽も最高なんだよね。",
            "reading_kana": "げんさくよりアニメのほうがはくりょくあるとおもうよ。さくがもきれいだし、おんがくもさいこうなんだよね。",
            "ruby_segments": [
              { "base": "原作", "rt": "げんさく" },
              { "base": "よりアニメのほうが" },
              { "base": "迫力", "rt": "はくりょく" },
              { "base": "あると" },
              { "base": "思", "rt": "おも" },
              { "base": "うよ。" },
              { "base": "作画", "rt": "さくが" },
              { "base": "もきれいだし、" },
              { "base": "音楽", "rt": "おんがく" },
              { "base": "も" },
              { "base": "最高", "rt": "さいこう" },
              { "base": "なんだよね。" }
            ],
            "romaji": "Gensaku yori anime no hou ga hakuryoku aru to omou yo. Sakuga mo kirei da shi, ongaku mo saikou nanda yo ne.",
            "tokens": [
              { "surface": "原作", "reading": "げんさく", "romaji": "gensaku", "dictId": null, "ruby": [ { "base": "原作", "rt": "げんさく" } ] },
              { "surface": "より", "reading": "より", "romaji": "yori", "dictId": null },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "ほう", "reading": "ほう", "romaji": "hou", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "迫力", "reading": "はくりょく", "romaji": "hakuryoku", "dictId": null, "ruby": [ { "base": "迫力", "rt": "はくりょく" } ] },
              { "surface": "ある", "reading": "ある", "romaji": "aru", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "思う", "reading": "おもう", "romaji": "omou", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "う" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "作画", "reading": "さくが", "romaji": "sakuga", "dictId": null, "ruby": [ { "base": "作画", "rt": "さくが" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "きれい", "reading": "きれい", "romaji": "kirei", "dictId": null },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "し", "reading": "し", "romaji": "shi", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "音楽", "reading": "おんがく", "romaji": "ongaku", "dictId": null, "ruby": [ { "base": "音楽", "rt": "おんがく" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "最高", "reading": "さいこう", "romaji": "saikou", "dictId": null, "ruby": [ { "base": "最高", "rt": "さいこう" } ] },
              { "surface": "なんだ", "reading": "なんだ", "romaji": "nanda", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "思います→思うよ"
          ],
          "animeBridgeNote_en": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
          "animeBridgeNote_id": "Menggunakan 〜かもしれない (〜かも) saat mengkritik karya membuat pendapatmu terdengar objektif dan santun, bukan menyerang selera orang lain."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "True! Though the story pacing might be a little fast.",
        "id": "Bener juga sih! Cuma alur ceritanya mungkin agak terlalu cepat ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "たしかに！でも、話の展開は少し早いかもしれませんね。",
            "reading_kana": "たしかに！でも、はなしのてんかいはすこしはやいかもしれませんね。",
            "ruby_segments": [
              { "base": "たしかに！でも、" },
              { "base": "話", "rt": "はなし" },
              { "base": "の" },
              { "base": "展開", "rt": "てんかい" },
              { "base": "は" },
              { "base": "少", "rt": "すこ" },
              { "base": "し" },
              { "base": "早", "rt": "はや" },
              { "base": "いかもしれませんね。" }
            ],
            "romaji": "Tashika ni! Demo, hanashi no tenkai wa sukoshi hayai kamo shiremasen ne.",
            "tokens": [
              { "surface": "たしか", "reading": "たしか", "romaji": "tashika", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "でも", "reading": "でも", "romaji": "demo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "話", "reading": "はなし", "romaji": "hanashi", "dictId": null, "ruby": [ { "base": "話", "rt": "はなし" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "展開", "reading": "てんかい", "romaji": "tenkai", "dictId": null, "ruby": [ { "base": "展開", "rt": "てんかい" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "少し", "reading": "すこし", "romaji": "sukoshi", "dictId": "w_sukoshi", "ruby": [ { "base": "少", "rt": "すこ" }, { "base": "し" } ] },
              { "surface": "早い", "reading": "はやい", "romaji": "hayai", "dictId": null, "ruby": [ { "base": "早", "rt": "はや" }, { "base": "い" } ] },
              { "surface": "かも", "reading": "かも", "romaji": "kamo", "dictId": null },
              { "surface": "しれません", "reading": "しれません", "romaji": "shiremasen", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "たしかに！でも、話の展開はちょっと早いかもね。",
            "reading_kana": "たしかに！でも、はなしのてんかいはちょっとはやいかもね。",
            "ruby_segments": [
              { "base": "たしかに！でも、" },
              { "base": "話", "rt": "はなし" },
              { "base": "の" },
              { "base": "展開", "rt": "てんかい" },
              { "base": "はちょっと" },
              { "base": "早", "rt": "はや" },
              { "base": "いかもね。" }
            ],
            "romaji": "Tashika ni! Demo, hanashi no tenkai wa chotto hayai kamo ne.",
            "tokens": [
              { "surface": "たしか", "reading": "たしか", "romaji": "tashika", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "でも", "reading": "でも", "romaji": "demo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "話", "reading": "はなし", "romaji": "hanashi", "dictId": null, "ruby": [ { "base": "話", "rt": "はなし" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "展開", "reading": "てんかい", "romaji": "tenkai", "dictId": null, "ruby": [ { "base": "展開", "rt": "てんかい" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
              { "surface": "早い", "reading": "はやい", "romaji": "hayai", "dictId": null, "ruby": [ { "base": "早", "rt": "はや" }, { "base": "い" } ] },
              { "surface": "かも", "reading": "かも", "romaji": "kamo", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "かもしれません→かも"
          ],
          "animeBridgeNote_en": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
          "animeBridgeNote_id": "Menggunakan 〜かもしれない (〜かも) saat mengkritik karya membuat pendapatmu terdengar objektif dan santun, bukan menyerang selera orang lain."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "Agreed. If you want to catch the subtle foreshadowing, reading the manga too is worth it.",
        "id": "Iya sih. Kalau mau nangkep petunjuk cerita (foreshadowing) detailnya, memang lebih enak baca manganya juga.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "そうですね。細かい伏線を知りたいなら、原作も読んだほうがいいと思います。",
            "reading_kana": "そうですね。こまかいふくせんをしりたいなら、げんさくもよんだほうがいいとおもいます。",
            "ruby_segments": [
              { "base": "そうですね。" },
              { "base": "細", "rt": "こま" },
              { "base": "かい" },
              { "base": "伏線", "rt": "ふくせん" },
              { "base": "を" },
              { "base": "知", "rt": "し" },
              { "base": "りたいなら、" },
              { "base": "原作", "rt": "げんさく" },
              { "base": "も" },
              { "base": "読", "rt": "よ" },
              { "base": "んだほうがいいと" },
              { "base": "思", "rt": "おも" },
              { "base": "います。" }
            ],
            "romaji": "Sou desu ne. Komakai fukusen o shiritai nara, gensaku mo yonda hou ga ii to omoimasu.",
            "tokens": [
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "細かい", "reading": "こまかい", "romaji": "komakai", "dictId": null, "ruby": [ { "base": "細", "rt": "こま" }, { "base": "かい" } ] },
              { "surface": "伏線", "reading": "ふくせん", "romaji": "fukusen", "dictId": null, "ruby": [ { "base": "伏線", "rt": "ふくせん" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "知りたい", "reading": "しりたい", "romaji": "shiritai", "dictId": null, "ruby": [ { "base": "知", "rt": "し" }, { "base": "りたい" } ] },
              { "surface": "なら", "reading": "なら", "romaji": "nara", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "原作", "reading": "げんさく", "romaji": "gensaku", "dictId": null, "ruby": [ { "base": "原作", "rt": "げんさく" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "読んだ", "reading": "よんだ", "romaji": "yonda", "dictId": null, "ruby": [ { "base": "読", "rt": "よ" }, { "base": "んだ" } ] },
              { "surface": "ほう", "reading": "ほう", "romaji": "hou", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "思います", "reading": "おもいます", "romaji": "omoimasu", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "います" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "そうだね。細かい伏線を知りたいなら、原作も読んだほうがいいかも。",
            "reading_kana": "そうだね。こまかいふくせんをしりたいなら、げんさくもよんだほうがいいかも。",
            "ruby_segments": [
              { "base": "そうだね。" },
              { "base": "細", "rt": "こま" },
              { "base": "かい" },
              { "base": "伏線", "rt": "ふくせん" },
              { "base": "を" },
              { "base": "知", "rt": "し" },
              { "base": "りたいなら、" },
              { "base": "原作", "rt": "げんさく" },
              { "base": "も" },
              { "base": "読", "rt": "よ" },
              { "base": "んだほうがいいかも。" }
            ],
            "romaji": "Sou da ne. Komakai fukusen o shiritai nara, gensaku mo yonda hou ga ii kamo.",
            "tokens": [
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "細かい", "reading": "こまかい", "romaji": "komakai", "dictId": null, "ruby": [ { "base": "細", "rt": "こま" }, { "base": "かい" } ] },
              { "surface": "伏線", "reading": "ふくせん", "romaji": "fukusen", "dictId": null, "ruby": [ { "base": "伏線", "rt": "ふくせん" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "知りたい", "reading": "しりたい", "romaji": "shiritai", "dictId": null, "ruby": [ { "base": "知", "rt": "し" }, { "base": "りたい" } ] },
              { "surface": "なら", "reading": "なら", "romaji": "nara", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "原作", "reading": "げんさく", "romaji": "gensaku", "dictId": null, "ruby": [ { "base": "原作", "rt": "げんさく" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "読んだ", "reading": "よんだ", "romaji": "yonda", "dictId": null, "ruby": [ { "base": "読", "rt": "よ" }, { "base": "んだ" } ] },
              { "surface": "ほう", "reading": "ほう", "romaji": "hou", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "かも", "reading": "かも", "romaji": "kamo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "そうですね→そうだね"
          ],
          "animeBridgeNote_en": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
          "animeBridgeNote_id": "Menggunakan 〜かもしれない (〜かも) saat mengkritik karya membuat pendapatmu terdengar objektif dan santun, bukan menyerang selera orang lain."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n4-02",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": true,
      "maxTurns": 8,
      "mission_en": "Compare the pacing, artwork and music of an adaptation.",
      "mission_id": "Bandingkan alur, gambar, dan musik sebuah adaptasi.",
      "checklist_en": [
        "Compare the two versions",
        "Give two reasons",
        "Acknowledge the pacing and recommend the manga"
      ],
      "checklist_id": [
        "Bandingkan kedua versi",
        "Sebutkan dua alasan",
        "Akui soal alur lalu sarankan manganya"
      ],
      "compressedSystemPrompt_en": "Role: Kenji (anime/manga enthusiast). Level: JLPT N4. Ask learner to compare an anime vs its manga/novel (using ~yori ~no hou ga and ~shi ~shi). Gently introduce one counterpoint about fast pacing. Keep JA <= 2 sentences. Strict pipe format.",
      "openingTurn": {
        "teineigo": {
          "ja": "今期のアニメ、テレビ版と原作のマンガはどちらが好きですか。",
          "reading_kana": "こんきのアニメ、テレビばんとげんさくのマンガはどちらがすきですか。",
          "romaji": "Konki no anime, terebiban to gensaku no manga wa dochira ga suki desu ka.",
          "en": "For this season's show, do you prefer the TV anime or the original manga?",
          "id": "Untuk seri musim ini, lebih suka versi anime TV atau manga aslinya?",
          "fix": "ok",
          "tip": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
          "next": "Compare the two versions"
        },
        "futsuukei": {
          "ja": "今期のアニメ、テレビ版と原作マンガどっちが好き？",
          "reading_kana": "こんきのアニメ、テレビばんとげんさくマンガどっちがすき？",
          "romaji": "Konki no anime, terebiban to gensaku manga docchi ga suki?",
          "en": "For this season's show, do you prefer the TV anime or the original manga?",
          "id": "Untuk seri musim ini, lebih suka versi anime TV atau manga aslinya?",
          "fix": "ok",
          "tip": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
          "next": "Compare the two versions"
        }
      },
      "fallbackTree": {
        "startNodeId": "n4_02_t1",
        "nodes": {
          "n4_02_t1": {
            "nodeId": "n4_02_t1",
            "turnIndex": 1,
            "promptCue_en": "Compare the two versions",
            "promptCue_id": "Bandingkan kedua versi",
            "options": [
              {
                "id": "n4_02_t1_polite",
                "userPrompt_ja": "原作よりアニメのほうが好きです。",
                "userPrompt_romaji": "Gensaku yori anime no hou ga suki desu.",
                "userPrompt_en": "I prefer the anime to the original.",
                "userPrompt_id": "Aku lebih suka animenya daripada versi asli.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "どんなところが好きですか。",
                  "reading_kana": "どんなところがすきですか。",
                  "romaji": "Donna tokoro ga suki desu ka.",
                  "en": "What do you like about it?",
                  "id": "Bagian mana yang kamu suka?",
                  "fix": "ok",
                  "tip": "Place the alternative before より and the preferred option before ほうが.",
                  "next": "Give two reasons"
                },
                "nextNodeId": "n4_02_t2"
              },
              {
                "id": "n4_02_t1_casual",
                "userPrompt_ja": "原作よりアニメのほうが好き。",
                "userPrompt_romaji": "Gensaku yori anime no hou ga suki.",
                "userPrompt_en": "I prefer the anime to the original.",
                "userPrompt_id": "Aku lebih suka animenya daripada versi asli.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "どんなところが好きですか。",
                  "reading_kana": "どんなところがすきですか。",
                  "romaji": "Donna tokoro ga suki desu ka.",
                  "en": "What do you like about it?",
                  "id": "Bagian mana yang kamu suka?",
                  "fix": "ok",
                  "tip": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
                  "next": "Give two reasons"
                },
                "nextNodeId": "n4_02_t2"
              }
            ]
          },
          "n4_02_t2": {
            "nodeId": "n4_02_t2",
            "turnIndex": 2,
            "promptCue_en": "Give two reasons",
            "promptCue_id": "Sebutkan dua alasan",
            "options": [
              {
                "id": "n4_02_t2_polite",
                "userPrompt_ja": "原作よりアニメのほうが迫力があると思います。作画もきれいだし、音楽も最高なんです。",
                "userPrompt_romaji": "Gensaku yori anime no hou ga hakuryoku ga aru to omoimasu. Sakuga mo kirei da shi, ongaku mo saikou nandesu.",
                "userPrompt_en": "I think the anime has more impact than the manga. The animation is gorgeous and the soundtrack is awesome too.",
                "userPrompt_id": "Menurutku animenya lebih nendang dibanding manganya. Animasi (sakuga)-nya bagus, musiknya juga juara banget.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "たしかに！でも、話の展開は少し早いかもしれませんね。",
                  "reading_kana": "たしかに！でも、はなしのてんかいはすこしはやいかもしれませんね。",
                  "romaji": "Tashika ni! Demo, hanashi no tenkai wa sukoshi hayai kamo shiremasen ne.",
                  "en": "True! Though the story pacing might be a little fast.",
                  "id": "Bener juga sih! Cuma alur ceritanya mungkin agak terlalu cepat ya.",
                  "fix": "ok",
                  "tip": "Use し to add another reason.",
                  "next": "Acknowledge the pacing and recommend the manga"
                },
                "nextNodeId": "n4_02_t3"
              },
              {
                "id": "n4_02_t2_casual",
                "userPrompt_ja": "原作よりアニメのほうが迫力あると思うよ。作画もきれいだし、音楽も最高なんだよね。",
                "userPrompt_romaji": "Gensaku yori anime no hou ga hakuryoku aru to omou yo. Sakuga mo kirei da shi, ongaku mo saikou nanda yo ne.",
                "userPrompt_en": "I think the anime has more impact than the manga. The animation is gorgeous and the soundtrack is awesome too.",
                "userPrompt_id": "Menurutku animenya lebih nendang dibanding manganya. Animasi (sakuga)-nya bagus, musiknya juga juara banget.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "たしかに！でも、話の展開は少し早いかもしれませんね。",
                  "reading_kana": "たしかに！でも、はなしのてんかいはすこしはやいかもしれませんね。",
                  "romaji": "Tashika ni! Demo, hanashi no tenkai wa sukoshi hayai kamo shiremasen ne.",
                  "en": "True! Though the story pacing might be a little fast.",
                  "id": "Bener juga sih! Cuma alur ceritanya mungkin agak terlalu cepat ya.",
                  "fix": "ok",
                  "tip": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
                  "next": "Acknowledge the pacing and recommend the manga"
                },
                "nextNodeId": "n4_02_t3"
              }
            ]
          },
          "n4_02_t3": {
            "nodeId": "n4_02_t3",
            "turnIndex": 3,
            "promptCue_en": "Acknowledge the pacing and recommend the manga",
            "promptCue_id": "Akui soal alur lalu sarankan manganya",
            "options": [
              {
                "id": "n4_02_t3_polite",
                "userPrompt_ja": "そうですね。細かい伏線を知りたいなら、原作も読んだほうがいいと思います。",
                "userPrompt_romaji": "Sou desu ne. Komakai fukusen o shiritai nara, gensaku mo yonda hou ga ii to omoimasu.",
                "userPrompt_en": "Agreed. If you want to catch the subtle foreshadowing, reading the manga too is worth it.",
                "userPrompt_id": "Iya sih. Kalau mau nangkep petunjuk cerita (foreshadowing) detailnya, memang lebih enak baca manganya juga.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "では、原作も読んでみます！",
                  "reading_kana": "では、げんさくもよんでみます！",
                  "romaji": "Dewa, gensaku mo yonde mimasu!",
                  "en": "I'll try the manga too!",
                  "id": "Aku coba baca manganya juga!",
                  "fix": "ok",
                  "tip": "なら connects your recommendation to what the listener wants.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              },
              {
                "id": "n4_02_t3_casual",
                "userPrompt_ja": "そうだね。細かい伏線を知りたいなら、原作も読んだほうがいいかも。",
                "userPrompt_romaji": "Sou da ne. Komakai fukusen o shiritai nara, gensaku mo yonda hou ga ii kamo.",
                "userPrompt_en": "Agreed. If you want to catch the subtle foreshadowing, reading the manga too is worth it.",
                "userPrompt_id": "Iya sih. Kalau mau nangkep petunjuk cerita (foreshadowing) detailnya, memang lebih enak baca manganya juga.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "では、原作も読んでみます！",
                  "reading_kana": "では、げんさくもよんでみます！",
                  "romaji": "Dewa, gensaku mo yonde mimasu!",
                  "en": "I'll try the manga too!",
                  "id": "Aku coba baca manganya juga!",
                  "fix": "ok",
                  "tip": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              }
            ]
          }
        },
        "completionMessage_en": "You compared the two versions and recommended the manga.",
        "completionMessage_id": "Kamu sudah membandingkan dua versi dan merekomendasikan manganya."
      }
    },
    "starterSrsPhrases": [
      {
        "id": "srs-n4-02-01",
        "lesson_id": "n4-02",
        "jlpt_level": "N4",
        "surface_ja": "原作",
        "reading": "げんさく",
        "romaji": "gensaku",
        "gloss_en": "Original work",
        "gloss_id": "Karya asli",
        "register_note": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
        "example_ja": "今期のアニメ、テレビ版と原作のマンガはどちらが好きですか。",
        "example_id": "Untuk seri musim ini, lebih suka versi anime TV atau manga aslinya?"
      },
      {
        "id": "srs-n4-02-02",
        "lesson_id": "n4-02",
        "jlpt_level": "N4",
        "surface_ja": "作画",
        "reading": "さくが",
        "romaji": "sakuga",
        "gloss_en": "Animation artwork",
        "gloss_id": "Gambar animasi",
        "register_note": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
        "example_ja": "原作よりアニメのほうが迫力があると思います。作画もきれいだし、音楽も最高なんです。",
        "example_id": "Menurutku animenya lebih nendang dibanding manganya. Animasi (sakuga)-nya bagus, musiknya juga juara banget."
      },
      {
        "id": "srs-n4-02-03",
        "lesson_id": "n4-02",
        "jlpt_level": "N4",
        "surface_ja": "〜し、〜し",
        "reading": "〜し、〜し",
        "romaji": "~shi, ~shi",
        "gloss_en": "For one thing… and also…",
        "gloss_id": "Selain… juga…",
        "register_note": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
        "example_ja": "原作よりアニメのほうが迫力があると思います。作画もきれいだし、音楽も最高なんです。",
        "example_id": "Menurutku animenya lebih nendang dibanding manganya. Animasi (sakuga)-nya bagus, musiknya juga juara banget."
      }
    ]
  },
  {
    ...catalog['n4-03'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ナディア",
        "name_romaji": "Nadia",
        "role_en": "Customer",
        "role_id": "Pelanggan",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "薬剤師",
        "name_romaji": "Yakuzaishi",
        "role_en": "Pharmacist",
        "role_id": "Apoteker",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "Excuse me, my throat has hurt since yesterday and I also have a slight fever.",
        "id": "Permisi, sejak kemarin tenggorokan saya sakit dan agak demam juga.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "すみません、昨日から喉が痛くて、少し熱もあるんです。",
            "reading_kana": "すみません、きのうからのどがいたくて、すこしねつもあるんです。",
            "ruby_segments": [
              { "base": "すみません、" },
              { "base": "昨日", "rt": "きのう" },
              { "base": "から" },
              { "base": "喉", "rt": "のど" },
              { "base": "が" },
              { "base": "痛", "rt": "いた" },
              { "base": "くて、" },
              { "base": "少", "rt": "すこ" },
              { "base": "し" },
              { "base": "熱", "rt": "ねつ" },
              { "base": "もあるんです。" }
            ],
            "romaji": "Sumimasen, kinou kara nodo ga itakute, sukoshi netsu mo aru ndesu.",
            "tokens": [
              { "surface": "すみません", "reading": "すみません", "romaji": "sumimasen", "dictId": "w_sumimasen" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "昨日", "reading": "きのう", "romaji": "kinou", "dictId": null, "ruby": [ { "base": "昨日", "rt": "きのう" } ] },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "喉", "reading": "のど", "romaji": "nodo", "dictId": null, "ruby": [ { "base": "喉", "rt": "のど" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "痛くて", "reading": "いたくて", "romaji": "itakute", "dictId": null, "ruby": [ { "base": "痛", "rt": "いた" }, { "base": "くて" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "少し", "reading": "すこし", "romaji": "sukoshi", "dictId": "w_sukoshi", "ruby": [ { "base": "少", "rt": "すこ" }, { "base": "し" } ] },
              { "surface": "熱", "reading": "ねつ", "romaji": "netsu", "dictId": null, "ruby": [ { "base": "熱", "rt": "ねつ" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "ある", "reading": "ある", "romaji": "aru", "dictId": null },
              { "surface": "んです", "reading": "んです", "romaji": "ndesu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "昨日から喉が痛くて、ちょっと熱もあるんだよね…。",
            "reading_kana": "きのうからのどがいたくて、ちょっとねつもあるんだよね…。",
            "ruby_segments": [
              { "base": "昨日", "rt": "きのう" },
              { "base": "から" },
              { "base": "喉", "rt": "のど" },
              { "base": "が" },
              { "base": "痛", "rt": "いた" },
              { "base": "くて、ちょっと" },
              { "base": "熱", "rt": "ねつ" },
              { "base": "もあるんだよね…。" }
            ],
            "romaji": "Kinou kara nodo ga itakute, chotto netsu mo aru nda yo ne...",
            "tokens": [
              { "surface": "昨日", "reading": "きのう", "romaji": "kinou", "dictId": null, "ruby": [ { "base": "昨日", "rt": "きのう" } ] },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "喉", "reading": "のど", "romaji": "nodo", "dictId": null, "ruby": [ { "base": "喉", "rt": "のど" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "痛くて", "reading": "いたくて", "romaji": "itakute", "dictId": null, "ruby": [ { "base": "痛", "rt": "いた" }, { "base": "くて" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
              { "surface": "熱", "reading": "ねつ", "romaji": "netsu", "dictId": null, "ruby": [ { "base": "熱", "rt": "ねつ" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "ある", "reading": "ある", "romaji": "aru", "dictId": null },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "…", "reading": "…", "romaji": "...", "dictId": null, "isPunctuation": true },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "あるんです→あるんだ"
          ],
          "animeBridgeNote_en": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
          "animeBridgeNote_id": "Di Jepang, minum obat memakai kata kerja 飲む (nomu = minum, bukan taberu). Kenali kontraksi kasual 〜なければならない → 〜なきゃ yang super sering muncul di anime!"
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "That sounds rough. Do you have any medication allergies?",
        "id": "Kasihan ya, pasti tidak nyaman. Apakah ada alergi obat?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "それはお辛いですね。お薬のアレルギーはありますか。",
            "reading_kana": "それはおつらいですね。おくすりのアレルギーはありますか。",
            "ruby_segments": [
              { "base": "それはお" },
              { "base": "辛", "rt": "つら" },
              { "base": "いですね。お" },
              { "base": "薬", "rt": "くすり" },
              { "base": "のアレルギーはありますか。" }
            ],
            "romaji": "Sore wa otsurai desu ne. Okusuri no arerugii wa arimasu ka.",
            "tokens": [
              { "surface": "それ", "reading": "それ", "romaji": "sore", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "お辛い", "reading": "おつらい", "romaji": "otsurai", "dictId": null, "ruby": [ { "base": "お" }, { "base": "辛", "rt": "つら" }, { "base": "い" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "お薬", "reading": "おくすり", "romaji": "okusuri", "dictId": null, "ruby": [ { "base": "お" }, { "base": "薬", "rt": "くすり" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "アレルギー", "reading": "あれるぎー", "romaji": "arerugii", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "あります", "reading": "あります", "romaji": "arimasu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "それはつらいね。薬のアレルギーってある？",
            "reading_kana": "それはつらいね。くすりのアレルギーってある？",
            "ruby_segments": [
              { "base": "それはつらいね。" },
              { "base": "薬", "rt": "くすり" },
              { "base": "のアレルギーってある？" }
            ],
            "romaji": "Sore wa tsurai ne. Kusuri no arerugii tte aru?",
            "tokens": [
              { "surface": "それ", "reading": "それ", "romaji": "sore", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "つらい", "reading": "つらい", "romaji": "tsurai", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "薬", "reading": "くすり", "romaji": "kusuri", "dictId": null, "ruby": [ { "base": "薬", "rt": "くすり" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "アレルギー", "reading": "あれるぎー", "romaji": "arerugii", "dictId": null },
              { "surface": "って", "reading": "って", "romaji": "tte", "dictId": null },
              { "surface": "ある", "reading": "ある", "romaji": "aru", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "ありますか→ある"
          ],
          "animeBridgeNote_en": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
          "animeBridgeNote_id": "Di Jepang, minum obat memakai kata kerja 飲む (nomu = minum, bukan taberu). Kenali kontraksi kasual 〜なければならない → 〜なきゃ yang super sering muncul di anime!"
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "No, I don't. When should I take this medicine?",
        "id": "Tidak ada. Obat ini sebaiknya diminum kapan ya?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "いいえ、ありません。この薬はいつ飲めばいいですか。",
            "reading_kana": "いいえ、ありません。このくすりはいつのめばいいですか。",
            "ruby_segments": [
              { "base": "いいえ、ありません。この" },
              { "base": "薬", "rt": "くすり" },
              { "base": "はいつ" },
              { "base": "飲", "rt": "の" },
              { "base": "めばいいですか。" }
            ],
            "romaji": "Iie, arimasen. Kono kusuri wa itsu nomeba ii desu ka.",
            "tokens": [
              { "surface": "いいえ", "reading": "いいえ", "romaji": "iie", "dictId": "w_iie" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ありません", "reading": "ありません", "romaji": "arimasen", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "この", "reading": "この", "romaji": "kono", "dictId": "w_kono" },
              { "surface": "薬", "reading": "くすり", "romaji": "kusuri", "dictId": null, "ruby": [ { "base": "薬", "rt": "くすり" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "いつ", "reading": "いつ", "romaji": "itsu", "dictId": null },
              { "surface": "飲めば", "reading": "のめば", "romaji": "nomeba", "dictId": null, "ruby": [ { "base": "飲", "rt": "の" }, { "base": "めば" } ] },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ううん、ないよ。この薬っていつ飲めばいい？",
            "reading_kana": "ううん、ないよ。このくすりっていつのめばいい？",
            "ruby_segments": [
              { "base": "ううん、ないよ。この" },
              { "base": "薬", "rt": "くすり" },
              { "base": "っていつ" },
              { "base": "飲", "rt": "の" },
              { "base": "めばいい？" }
            ],
            "romaji": "Uun, nai yo. Kono kusuri tte itsu nomeba ii?",
            "tokens": [
              { "surface": "ううん", "reading": "ううん", "romaji": "uun", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ない", "reading": "ない", "romaji": "nai", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "この", "reading": "この", "romaji": "kono", "dictId": "w_kono" },
              { "surface": "薬", "reading": "くすり", "romaji": "kusuri", "dictId": null, "ruby": [ { "base": "薬", "rt": "くすり" } ] },
              { "surface": "って", "reading": "って", "romaji": "tte", "dictId": null },
              { "surface": "いつ", "reading": "いつ", "romaji": "itsu", "dictId": null },
              { "surface": "飲めば", "reading": "のめば", "romaji": "nomeba", "dictId": null, "ruby": [ { "base": "飲", "rt": "の" }, { "base": "めば" } ] },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "ありません→ないよ"
          ],
          "animeBridgeNote_en": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
          "animeBridgeNote_id": "Di Jepang, minum obat memakai kata kerja 飲む (nomu = minum, bukan taberu). Kenali kontraksi kasual 〜なければならない → 〜なきゃ yang super sering muncul di anime!"
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "You must take it three times a day after meals. You'd better get some rest early today.",
        "id": "Harus diminum 3 kali sehari setelah makan. Hari ini sebaiknya istirahat lebih awal ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "食後に1日3回飲まなければなりません。今日は早めに休んだほうがいいですよ。",
            "reading_kana": "しょくごにいちにちさんかいのまなければなりません。きょうははやめにやすんだほうがいいですよ。",
            "ruby_segments": [
              { "base": "食後", "rt": "しょくご" },
              { "base": "に" },
              { "base": "1", "rt": "いち" },
              { "base": "日", "rt": "にち" },
              { "base": "3", "rt": "さん" },
              { "base": "回", "rt": "かい" },
              { "base": "飲", "rt": "の" },
              { "base": "まなければなりません。" },
              { "base": "今日", "rt": "きょう" },
              { "base": "は" },
              { "base": "早", "rt": "はや" },
              { "base": "めに" },
              { "base": "休", "rt": "やす" },
              { "base": "んだほうがいいですよ。" }
            ],
            "romaji": "Shokugo ni ichinichi sankai nomanakereba narimasen. Kyou wa hayame ni yasunda hou ga ii desu yo.",
            "tokens": [
              { "surface": "食後", "reading": "しょくご", "romaji": "shokugo", "dictId": null, "ruby": [ { "base": "食後", "rt": "しょくご" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "1日", "reading": "いちにち", "romaji": "ichinichi", "dictId": null, "ruby": [ { "base": "1", "rt": "いち" }, { "base": "日", "rt": "にち" } ] },
              { "surface": "3回", "reading": "さんかい", "romaji": "sankai", "dictId": null, "ruby": [ { "base": "3", "rt": "さん" }, { "base": "回", "rt": "かい" } ] },
              { "surface": "飲まなければ", "reading": "のまなければ", "romaji": "nomanakereba", "dictId": null, "ruby": [ { "base": "飲", "rt": "の" }, { "base": "まなければ" } ] },
              { "surface": "なりません", "reading": "なりません", "romaji": "narimasen", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "今日", "reading": "きょう", "romaji": "kyou", "dictId": "w_kyou", "ruby": [ { "base": "今日", "rt": "きょう" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "早め", "reading": "はやめ", "romaji": "hayame", "dictId": null, "ruby": [ { "base": "早", "rt": "はや" }, { "base": "め" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "休んだ", "reading": "やすんだ", "romaji": "yasunda", "dictId": null, "ruby": [ { "base": "休", "rt": "やす" }, { "base": "んだ" } ] },
              { "surface": "ほう", "reading": "ほう", "romaji": "hou", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ごはんのあとに1日3回飲まなきゃダメだよ。今日は早く休んだほうがいいよ。",
            "reading_kana": "ごはんのあとにいちにちさんかいのまなきゃダメだよ。きょうははやくやすんだほうがいいよ。",
            "ruby_segments": [
              { "base": "ごはんのあとに" },
              { "base": "1", "rt": "いち" },
              { "base": "日", "rt": "にち" },
              { "base": "3", "rt": "さん" },
              { "base": "回", "rt": "かい" },
              { "base": "飲", "rt": "の" },
              { "base": "まなきゃダメだよ。" },
              { "base": "今日", "rt": "きょう" },
              { "base": "は" },
              { "base": "早", "rt": "はや" },
              { "base": "く" },
              { "base": "休", "rt": "やす" },
              { "base": "んだほうがいいよ。" }
            ],
            "romaji": "Gohan no ato ni ichinichi sankai nomanakya dame da yo. Kyou wa hayaku yasunda hou ga ii yo.",
            "tokens": [
              { "surface": "ごはん", "reading": "ごはん", "romaji": "gohan", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "あと", "reading": "あと", "romaji": "ato", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "1日", "reading": "いちにち", "romaji": "ichinichi", "dictId": null, "ruby": [ { "base": "1", "rt": "いち" }, { "base": "日", "rt": "にち" } ] },
              { "surface": "3回", "reading": "さんかい", "romaji": "sankai", "dictId": null, "ruby": [ { "base": "3", "rt": "さん" }, { "base": "回", "rt": "かい" } ] },
              { "surface": "飲まなきゃ", "reading": "のまなきゃ", "romaji": "nomanakya", "dictId": null, "ruby": [ { "base": "飲", "rt": "の" }, { "base": "まなきゃ" } ] },
              { "surface": "ダメ", "reading": "だめ", "romaji": "dame", "dictId": null },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "今日", "reading": "きょう", "romaji": "kyou", "dictId": "w_kyou", "ruby": [ { "base": "今日", "rt": "きょう" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "早く", "reading": "はやく", "romaji": "hayaku", "dictId": null, "ruby": [ { "base": "早", "rt": "はや" }, { "base": "く" } ] },
              { "surface": "休んだ", "reading": "やすんだ", "romaji": "yasunda", "dictId": null, "ruby": [ { "base": "休", "rt": "やす" }, { "base": "んだ" } ] },
              { "surface": "ほう", "reading": "ほう", "romaji": "hou", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "なければなりません→なきゃ"
          ],
          "animeBridgeNote_en": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
          "animeBridgeNote_id": "Di Jepang, minum obat memakai kata kerja 飲む (nomu = minum, bukan taberu). Kenali kontraksi kasual 〜なければならない → 〜なきゃ yang super sering muncul di anime!"
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n4-03",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": false,
      "maxTurns": 8,
      "mission_en": "Describe symptoms and clarify instructions at the pharmacy.",
      "mission_id": "Jelaskan keluhan dan tanyakan petunjuk penggunaan obat di apotek.",
      "checklist_en": [
        "Describe your symptoms",
        "Answer and ask when to take it",
        "Confirm the timing and say thanks"
      ],
      "checklist_id": [
        "Jelaskan keluhanmu",
        "Jawab dan tanyakan waktu minum obat",
        "Konfirmasi waktunya dan ucapkan terima kasih"
      ],
      "compressedSystemPrompt_en": "Role: Neighborhood Japanese pharmacist (polite, caring). Level: JLPT N4 teineigo. Ask symptoms, check allergies, explain 3x/day after-meal dosage (~nakereba narimasen) and give rest advice (~hou ga ii). Keep JA <= 2 sentences. Strict pipe format.",
      "openingTurn": {
        "teineigo": {
          "ja": "今日はどうしましたか。",
          "reading_kana": "きょうはどうしましたか。",
          "romaji": "Kyou wa dou shimashita ka.",
          "en": "What brings you in today?",
          "id": "Apa keluhanmu hari ini?",
          "fix": "ok",
          "tip": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
          "next": "Describe your symptoms"
        },
        "futsuukei": {
          "ja": "今日はどうしましたか。",
          "reading_kana": "きょうはどうしましたか。",
          "romaji": "Kyou wa dou shimashita ka.",
          "en": "What brings you in today?",
          "id": "Apa keluhanmu hari ini?",
          "fix": "ok",
          "tip": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
          "next": "Describe your symptoms"
        }
      },
      "fallbackTree": {
        "startNodeId": "n4_03_t1",
        "nodes": {
          "n4_03_t1": {
            "nodeId": "n4_03_t1",
            "turnIndex": 1,
            "promptCue_en": "Describe your symptoms",
            "promptCue_id": "Jelaskan keluhanmu",
            "options": [
              {
                "id": "n4_03_t1_polite",
                "userPrompt_ja": "すみません、昨日から喉が痛くて、少し熱もあるんです。",
                "userPrompt_romaji": "Sumimasen, kinou kara nodo ga itakute, sukoshi netsu mo aru ndesu.",
                "userPrompt_en": "Excuse me, my throat has hurt since yesterday and I also have a slight fever.",
                "userPrompt_id": "Permisi, sejak kemarin tenggorokan saya sakit dan agak demam juga.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "それはお辛いですね。お薬のアレルギーはありますか。",
                  "reading_kana": "それはおつらいですね。おくすりのアレルギーはありますか。",
                  "romaji": "Sore wa otsurai desu ne. Okusuri no arerugii wa arimasu ka.",
                  "en": "That sounds rough. Do you have any medication allergies?",
                  "id": "Kasihan ya, pasti tidak nyaman. Apakah ada alergi obat?",
                  "fix": "ok",
                  "tip": "昨日から tells the pharmacist when symptoms began.",
                  "next": "Answer and ask when to take it"
                },
                "nextNodeId": "n4_03_t2"
              },
              {
                "id": "n4_03_t1_casual",
                "userPrompt_ja": "昨日から喉が痛くて、ちょっと熱もあるんだよね…。",
                "userPrompt_romaji": "Kinou kara nodo ga itakute, chotto netsu mo aru nda yo ne...",
                "userPrompt_en": "Excuse me, my throat has hurt since yesterday and I also have a slight fever.",
                "userPrompt_id": "Permisi, sejak kemarin tenggorokan saya sakit dan agak demam juga.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "それはお辛いですね。お薬のアレルギーはありますか。",
                  "reading_kana": "それはおつらいですね。おくすりのアレルギーはありますか。",
                  "romaji": "Sore wa otsurai desu ne. Okusuri no arerugii wa arimasu ka.",
                  "en": "That sounds rough. Do you have any medication allergies?",
                  "id": "Kasihan ya, pasti tidak nyaman. Apakah ada alergi obat?",
                  "fix": "Try the polite form here: すみません、昨日から喉が痛くて、少し熱もあるんです。",
                  "tip": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
                  "next": "Answer and ask when to take it"
                },
                "nextNodeId": "n4_03_t2"
              }
            ]
          },
          "n4_03_t2": {
            "nodeId": "n4_03_t2",
            "turnIndex": 2,
            "promptCue_en": "Answer and ask when to take it",
            "promptCue_id": "Jawab dan tanyakan waktu minum obat",
            "options": [
              {
                "id": "n4_03_t2_polite",
                "userPrompt_ja": "いいえ、ありません。この薬はいつ飲めばいいですか。",
                "userPrompt_romaji": "Iie, arimasen. Kono kusuri wa itsu nomeba ii desu ka.",
                "userPrompt_en": "No, I don't. When should I take this medicine?",
                "userPrompt_id": "Tidak ada. Obat ini sebaiknya diminum kapan ya?",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "食後に1日3回飲まなければなりません。今日は早めに休んだほうがいいですよ。",
                  "reading_kana": "しょくごにいちにちさんかいのまなければなりません。きょうははやめにやすんだほうがいいですよ。",
                  "romaji": "Shokugo ni ichinichi sankai nomanakereba narimasen. Kyou wa hayame ni yasunda hou ga ii desu yo.",
                  "en": "You must take it three times a day after meals. You'd better get some rest early today.",
                  "id": "Harus diminum 3 kali sehari setelah makan. Hari ini sebaiknya istirahat lebih awal ya.",
                  "fix": "ok",
                  "tip": "いつ飲めばいいですか asks the pharmacist to clarify the timing.",
                  "next": "Confirm the timing and say thanks"
                },
                "nextNodeId": "n4_03_t3"
              },
              {
                "id": "n4_03_t2_casual",
                "userPrompt_ja": "ううん、ないよ。この薬っていつ飲めばいい？",
                "userPrompt_romaji": "Uun, nai yo. Kono kusuri tte itsu nomeba ii?",
                "userPrompt_en": "No, I don't. When should I take this medicine?",
                "userPrompt_id": "Tidak ada. Obat ini sebaiknya diminum kapan ya?",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "食後に1日3回飲まなければなりません。今日は早めに休んだほうがいいですよ。",
                  "reading_kana": "しょくごにいちにちさんかいのまなければなりません。きょうははやめにやすんだほうがいいですよ。",
                  "romaji": "Shokugo ni ichinichi sankai nomanakereba narimasen. Kyou wa hayame ni yasunda hou ga ii desu yo.",
                  "en": "You must take it three times a day after meals. You'd better get some rest early today.",
                  "id": "Harus diminum 3 kali sehari setelah makan. Hari ini sebaiknya istirahat lebih awal ya.",
                  "fix": "Try the polite form here: いいえ、ありません。この薬はいつ飲めばいいですか。",
                  "tip": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
                  "next": "Confirm the timing and say thanks"
                },
                "nextNodeId": "n4_03_t3"
              }
            ]
          },
          "n4_03_t3": {
            "nodeId": "n4_03_t3",
            "turnIndex": 3,
            "promptCue_en": "Confirm the timing and say thanks",
            "promptCue_id": "Konfirmasi waktunya dan ucapkan terima kasih",
            "options": [
              {
                "id": "n4_03_t3_polite",
                "userPrompt_ja": "食後に飲みます。ありがとうございます。",
                "userPrompt_romaji": "Shokugo ni nomimasu. Arigatou gozaimasu.",
                "userPrompt_en": "After meals, got it. Thank you.",
                "userPrompt_id": "Sesudah makan, ya. Terima kasih.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "どうぞお大事に。",
                  "reading_kana": "どうぞおだいじに。",
                  "romaji": "Douzo odaiji ni.",
                  "en": "Take care.",
                  "id": "Semoga lekas sembuh.",
                  "fix": "ok",
                  "tip": "Repeat 食後 to confirm what you heard.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              },
              {
                "id": "n4_03_t3_casual",
                "userPrompt_ja": "ごはんのあとに飲むね。ありがとう。",
                "userPrompt_romaji": "Gohan no ato ni nomu ne. Arigatou.",
                "userPrompt_en": "After meals, got it. Thank you.",
                "userPrompt_id": "Sesudah makan, ya. Terima kasih.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "どうぞお大事に。",
                  "reading_kana": "どうぞおだいじに。",
                  "romaji": "Douzo odaiji ni.",
                  "en": "Take care.",
                  "id": "Semoga lekas sembuh.",
                  "fix": "Try the polite form here: 食後に飲みます。ありがとうございます。",
                  "tip": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              }
            ]
          }
        },
        "completionMessage_en": "You described the symptoms and checked the instructions.",
        "completionMessage_id": "Kamu sudah menjelaskan keluhan dan memastikan petunjuknya."
      }
    },
    "starterSrsPhrases": [
      {
        "id": "srs-n4-03-01",
        "lesson_id": "n4-03",
        "jlpt_level": "N4",
        "surface_ja": "喉が痛い",
        "reading": "のどがいたい",
        "romaji": "nodo ga itai",
        "gloss_en": "My throat hurts",
        "gloss_id": "Tenggorokan saya sakit",
        "register_note": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
        "example_ja": "すみません、昨日から喉が痛くて、少し熱もあるんです。",
        "example_id": "Permisi, sejak kemarin tenggorokan saya sakit dan agak demam juga."
      },
      {
        "id": "srs-n4-03-02",
        "lesson_id": "n4-03",
        "jlpt_level": "N4",
        "surface_ja": "〜なければなりません",
        "reading": "〜なければなりません",
        "romaji": "~nakereba narimasen",
        "gloss_en": "Must…",
        "gloss_id": "Harus…",
        "register_note": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
        "example_ja": "食後に1日3回飲まなければなりません。今日は早めに休んだほうがいいですよ。",
        "example_id": "Harus diminum 3 kali sehari setelah makan. Hari ini sebaiknya istirahat lebih awal ya."
      },
      {
        "id": "srs-n4-03-03",
        "lesson_id": "n4-03",
        "jlpt_level": "N4",
        "surface_ja": "〜たほうがいい",
        "reading": "〜たほうがいい",
        "romaji": "~ta hou ga ii",
        "gloss_en": "It would be better to…",
        "gloss_id": "Sebaiknya…",
        "register_note": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
        "example_ja": "食後に1日3回飲まなければなりません。今日は早めに休んだほうがいいですよ。",
        "example_id": "Harus diminum 3 kali sehari setelah makan. Hari ini sebaiknya istirahat lebih awal ya."
      }
    ]
  },
  {
    ...catalog['n4-04'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ディマス",
        "name_romaji": "Dimas",
        "role_en": "Guest",
        "role_id": "Tamu",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "フロントスタッフ",
        "name_romaji": "Furonto-sutaffu",
        "role_en": "Receptionist",
        "role_id": "Resepsionis",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "Excuse me, I meant to book a non-smoking room, but accidentally booked a smoking room.",
        "id": "Permisi, niatnya pesan kamar bebas rokok, tapi malah terpesan kamar merokok.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "すみません、禁煙の部屋を頼んだつもりが、喫煙で予約してしまいました。",
            "reading_kana": "すみません、きんえんのへやをたのんだつもりが、きつえんでよやくしてしまいました。",
            "ruby_segments": [
              { "base": "すみません、" },
              { "base": "禁煙", "rt": "きんえん" },
              { "base": "の" },
              { "base": "部屋", "rt": "へや" },
              { "base": "を" },
              { "base": "頼", "rt": "たの" },
              { "base": "んだつもりが、" },
              { "base": "喫煙", "rt": "きつえん" },
              { "base": "で" },
              { "base": "予約", "rt": "よやく" },
              { "base": "してしまいました。" }
            ],
            "romaji": "Sumimasen, kin'en no heya o tanonda tsumori ga, kitsuen de yoyaku shite shimaimashita.",
            "tokens": [
              { "surface": "すみません", "reading": "すみません", "romaji": "sumimasen", "dictId": "w_sumimasen" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "禁煙", "reading": "きんえん", "romaji": "kin'en", "dictId": null, "ruby": [ { "base": "禁煙", "rt": "きんえん" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "部屋", "reading": "へや", "romaji": "heya", "dictId": null, "ruby": [ { "base": "部屋", "rt": "へや" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "頼んだ", "reading": "たのんだ", "romaji": "tanonda", "dictId": null, "ruby": [ { "base": "頼", "rt": "たの" }, { "base": "んだ" } ] },
              { "surface": "つもり", "reading": "つもり", "romaji": "tsumori", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "喫煙", "reading": "きつえん", "romaji": "kitsuen", "dictId": null, "ruby": [ { "base": "喫煙", "rt": "きつえん" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "予約", "reading": "よやく", "romaji": "yoyaku", "dictId": null, "ruby": [ { "base": "予約", "rt": "よやく" } ] },
              { "surface": "して", "reading": "して", "romaji": "shite", "dictId": null },
              { "surface": "しまいました", "reading": "しまいました", "romaji": "shimaimashita", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "やばい、禁煙のつもりが喫煙部屋を予約しちゃった！",
            "reading_kana": "やばい、きんえんのつもりがきつえんべやをよやくしちゃった！",
            "ruby_segments": [
              { "base": "やばい、" },
              { "base": "禁煙", "rt": "きんえん" },
              { "base": "のつもりが" },
              { "base": "喫煙", "rt": "きつえん" },
              { "base": "部屋", "rt": "べや" },
              { "base": "を" },
              { "base": "予約", "rt": "よやく" },
              { "base": "しちゃった！" }
            ],
            "romaji": "Yabai, kin'en no tsumori ga kitsuen beya o yoyaku shichatta!",
            "tokens": [
              { "surface": "やばい", "reading": "やばい", "romaji": "yabai", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "禁煙", "reading": "きんえん", "romaji": "kin'en", "dictId": null, "ruby": [ { "base": "禁煙", "rt": "きんえん" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "つもり", "reading": "つもり", "romaji": "tsumori", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "喫煙", "reading": "きつえん", "romaji": "kitsuen", "dictId": null, "ruby": [ { "base": "喫煙", "rt": "きつえん" } ] },
              { "surface": "部屋", "reading": "べや", "romaji": "beya", "dictId": null, "ruby": [ { "base": "部屋", "rt": "べや" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "予約", "reading": "よやく", "romaji": "yoyaku", "dictId": null, "ruby": [ { "base": "予約", "rt": "よやく" } ] },
              { "surface": "しちゃった", "reading": "しちゃった", "romaji": "shichatta", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "してしまいました→しちゃった"
          ],
          "animeBridgeNote_en": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
          "animeBridgeNote_id": "〜てしまいました (menyesal/tak sengaja) di percakapan santai & anime selalu luluh jadi 〜ちゃった (予約しちゃった). Di resepsionis hotel, wajib pakai 〜てしまいました penuh!"
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "Let me check for you. If we have availability we can change it, so please wait a moment.",
        "id": "Saya cek dulu ya. Kalau ada yang kosong bisa diganti, mohon tunggu sebentar.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "お調べいたします。空きがあれば変更できますので、少々お待ちください。",
            "reading_kana": "おしらべいたします。あきがあればへんこうできますので、しょうしょうおまちください。",
            "ruby_segments": [
              { "base": "お" },
              { "base": "調", "rt": "しら" },
              { "base": "べいたします。" },
              { "base": "空", "rt": "あ" },
              { "base": "きがあれば" },
              { "base": "変更", "rt": "へんこう" },
              { "base": "できますので、" },
              { "base": "少々", "rt": "しょうしょう" },
              { "base": "お" },
              { "base": "待", "rt": "ま" },
              { "base": "ちください。" }
            ],
            "romaji": "Oshirabe itashimasu. Aki ga areba henkou dekimasu node, shoushou omachi kudasai.",
            "tokens": [
              { "surface": "お調べ", "reading": "おしらべ", "romaji": "oshirabe", "dictId": null, "ruby": [ { "base": "お" }, { "base": "調", "rt": "しら" }, { "base": "べ" } ] },
              { "surface": "いたします", "reading": "いたします", "romaji": "itashimasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "空き", "reading": "あき", "romaji": "aki", "dictId": null, "ruby": [ { "base": "空", "rt": "あ" }, { "base": "き" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "あれば", "reading": "あれば", "romaji": "areba", "dictId": null },
              { "surface": "変更", "reading": "へんこう", "romaji": "henkou", "dictId": null, "ruby": [ { "base": "変更", "rt": "へんこう" } ] },
              { "surface": "できます", "reading": "できます", "romaji": "dekimasu", "dictId": null },
              { "surface": "ので", "reading": "ので", "romaji": "node", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "少々", "reading": "しょうしょう", "romaji": "shoushou", "dictId": null, "ruby": [ { "base": "少々", "rt": "しょうしょう" } ] },
              { "surface": "お待ち", "reading": "おまち", "romaji": "omachi", "dictId": null, "ruby": [ { "base": "お" }, { "base": "待", "rt": "ま" }, { "base": "ち" } ] },
              { "surface": "ください", "reading": "ください", "romaji": "kudasai", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "調べてみるね。空いてたら変えられるから、ちょっと待ってね。",
            "reading_kana": "しらべてみるね。あいてたらかえられるから、ちょっとまってね。",
            "ruby_segments": [
              { "base": "調", "rt": "しら" },
              { "base": "べてみるね。" },
              { "base": "空", "rt": "あ" },
              { "base": "いてたら" },
              { "base": "変", "rt": "か" },
              { "base": "えられるから、ちょっと" },
              { "base": "待", "rt": "ま" },
              { "base": "ってね。" }
            ],
            "romaji": "Shirabete miru ne. Aitetara kaerareru kara, chotto matte ne.",
            "tokens": [
              { "surface": "調べて", "reading": "しらべて", "romaji": "shirabete", "dictId": null, "ruby": [ { "base": "調", "rt": "しら" }, { "base": "べて" } ] },
              { "surface": "みる", "reading": "みる", "romaji": "miru", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "空いてたら", "reading": "あいてたら", "romaji": "aitetara", "dictId": null, "ruby": [ { "base": "空", "rt": "あ" }, { "base": "いてたら" } ] },
              { "surface": "変えられる", "reading": "かえられる", "romaji": "kaerareru", "dictId": null, "ruby": [ { "base": "変", "rt": "か" }, { "base": "えられる" } ] },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
              { "surface": "待って", "reading": "まって", "romaji": "matte", "dictId": null, "ruby": [ { "base": "待", "rt": "ま" }, { "base": "って" } ] },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "お待ちください→待ってね"
          ],
          "animeBridgeNote_en": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
          "animeBridgeNote_id": "〜てしまいました (menyesal/tak sengaja) di percakapan santai & anime selalu luluh jadi 〜ちゃった (予約しちゃった). Di resepsionis hotel, wajib pakai 〜てしまいました penuh!"
        }
      },
      {
        "turnNo": 3,
        "speakerId": "B",
        "en": "Thank you for waiting. We were able to switch you to a non-smoking room.",
        "id": "Terima kasih sudah menunggu. Sudah berhasil diganti ke kamar bebas rokok.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "お待たせしました。禁煙ルームに変更できました。",
            "reading_kana": "おまたせしました。きんえんルームにへんこうできました。",
            "ruby_segments": [
              { "base": "お" },
              { "base": "待", "rt": "ま" },
              { "base": "たせしました。" },
              { "base": "禁煙", "rt": "きんえん" },
              { "base": "ルームに" },
              { "base": "変更", "rt": "へんこう" },
              { "base": "できました。" }
            ],
            "romaji": "Omatase shimashita. Kin'en ruumu ni henkou dekimashita.",
            "tokens": [
              { "surface": "お待たせ", "reading": "おまたせ", "romaji": "omatase", "dictId": null, "ruby": [ { "base": "お" }, { "base": "待", "rt": "ま" }, { "base": "たせ" } ] },
              { "surface": "しました", "reading": "しました", "romaji": "shimashita", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "禁煙", "reading": "きんえん", "romaji": "kin'en", "dictId": null, "ruby": [ { "base": "禁煙", "rt": "きんえん" } ] },
              { "surface": "ルーム", "reading": "るーむ", "romaji": "ruumu", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "変更", "reading": "へんこう", "romaji": "henkou", "dictId": null, "ruby": [ { "base": "変更", "rt": "へんこう" } ] },
              { "surface": "できました", "reading": "できました", "romaji": "dekimashita", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "待たせたね！禁煙ルームに変えられたよ。",
            "reading_kana": "またせたね！きんえんルームにかえられたよ。",
            "ruby_segments": [
              { "base": "待", "rt": "ま" },
              { "base": "たせたね！" },
              { "base": "禁煙", "rt": "きんえん" },
              { "base": "ルームに" },
              { "base": "変", "rt": "か" },
              { "base": "えられたよ。" }
            ],
            "romaji": "Mataseta ne! Kin'en ruumu ni kaerareta yo.",
            "tokens": [
              { "surface": "待たせた", "reading": "またせた", "romaji": "mataseta", "dictId": null, "ruby": [ { "base": "待", "rt": "ま" }, { "base": "たせた" } ] },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "禁煙", "reading": "きんえん", "romaji": "kin'en", "dictId": null, "ruby": [ { "base": "禁煙", "rt": "きんえん" } ] },
              { "surface": "ルーム", "reading": "るーむ", "romaji": "ruumu", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "変えられた", "reading": "かえられた", "romaji": "kaerareta", "dictId": null, "ruby": [ { "base": "変", "rt": "か" }, { "base": "えられた" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "変更できました→変えられたよ"
          ],
          "animeBridgeNote_en": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
          "animeBridgeNote_id": "〜てしまいました (menyesal/tak sengaja) di percakapan santai & anime selalu luluh jadi 〜ちゃった (予約しちゃった). Di resepsionis hotel, wajib pakai 〜てしまいました penuh!"
        }
      },
      {
        "turnNo": 4,
        "speakerId": "A",
        "en": "Thank you so much! May I leave my luggage here until check-in?",
        "id": "Terima kasih banyak! Boleh saya titipkan koper dulu sampai jam check-in?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "本当にありがとうございます！チェックインまで荷物を預けてもいいですか。",
            "reading_kana": "ほんとうにありがとうございます！チェックインまでにもつをあずけてもいいですか。",
            "ruby_segments": [
              { "base": "本当", "rt": "ほんとう" },
              { "base": "にありがとうございます！チェックインまで" },
              { "base": "荷物", "rt": "にもつ" },
              { "base": "を" },
              { "base": "預", "rt": "あず" },
              { "base": "けてもいいですか。" }
            ],
            "romaji": "Hontou ni arigatou gozaimasu! Chekkuin made nimotsu o azukete mo ii desu ka.",
            "tokens": [
              { "surface": "本当", "reading": "ほんとう", "romaji": "hontou", "dictId": "w_hontou", "ruby": [ { "base": "本当", "rt": "ほんとう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "ありがとう", "reading": "ありがとう", "romaji": "arigatou", "dictId": null },
              { "surface": "ございます", "reading": "ございます", "romaji": "gozaimasu", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "チェックイン", "reading": "ちぇっくいん", "romaji": "chekkuin", "dictId": null },
              { "surface": "まで", "reading": "まで", "romaji": "made", "dictId": null },
              { "surface": "荷物", "reading": "にもつ", "romaji": "nimotsu", "dictId": null, "ruby": [ { "base": "荷物", "rt": "にもつ" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "預けて", "reading": "あずけて", "romaji": "azukete", "dictId": null, "ruby": [ { "base": "預", "rt": "あず" }, { "base": "けて" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ありがとう！チェックインまで荷物預けていい？",
            "reading_kana": "ありがとう！チェックインまでにもつあずけていい？",
            "ruby_segments": [
              { "base": "ありがとう！チェックインまで" },
              { "base": "荷物", "rt": "にもつ" },
              { "base": "預", "rt": "あず" },
              { "base": "けていい？" }
            ],
            "romaji": "Arigatou! Chekkuin made nimotsu azukete ii?",
            "tokens": [
              { "surface": "ありがとう", "reading": "ありがとう", "romaji": "arigatou", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "チェックイン", "reading": "ちぇっくいん", "romaji": "chekkuin", "dictId": null },
              { "surface": "まで", "reading": "まで", "romaji": "made", "dictId": null },
              { "surface": "荷物", "reading": "にもつ", "romaji": "nimotsu", "dictId": null, "ruby": [ { "base": "荷物", "rt": "にもつ" } ] },
              { "surface": "預けて", "reading": "あずけて", "romaji": "azukete", "dictId": null, "ruby": [ { "base": "預", "rt": "あず" }, { "base": "けて" } ] },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "てもいいですか→ていい"
          ],
          "animeBridgeNote_en": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
          "animeBridgeNote_id": "〜てしまいました (menyesal/tak sengaja) di percakapan santai & anime selalu luluh jadi 〜ちゃった (予約しちゃった). Di resepsionis hotel, wajib pakai 〜てしまいました penuh!"
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n4-04",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": false,
      "maxTurns": 8,
      "mission_en": "Correct a room booking and leave bags at reception.",
      "mission_id": "Ubah pesanan kamar dan titipkan koper di resepsionis.",
      "checklist_en": [
        "Explain the booking mistake",
        "Request a non-smoking room",
        "Ask to leave your bags"
      ],
      "checklist_id": [
        "Jelaskan kesalahan reservasi",
        "Minta kamar bebas rokok",
        "Tanyakan soal titip koper"
      ],
      "compressedSystemPrompt_en": "Role: Kyoto hotel front-desk clerk (polite keigo). Level: JLPT N4. Learner accidentally booked a smoking room instead of non-smoking. Confirm availability, switch room, and gladly accept pre-check-in luggage storage. Keep JA <= 2 sentences. Strict pipe format.",
      "openingTurn": {
        "teineigo": {
          "ja": "いらっしゃいませ。",
          "reading_kana": "いらっしゃいませ。",
          "romaji": "Irasshaimase.",
          "en": "Welcome.",
          "id": "Selamat datang.",
          "fix": "ok",
          "tip": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
          "next": "Explain the booking mistake"
        },
        "futsuukei": {
          "ja": "いらっしゃいませ。",
          "reading_kana": "いらっしゃいませ。",
          "romaji": "Irasshaimase.",
          "en": "Welcome.",
          "id": "Selamat datang.",
          "fix": "ok",
          "tip": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
          "next": "Explain the booking mistake"
        }
      },
      "fallbackTree": {
        "startNodeId": "n4_04_t1",
        "nodes": {
          "n4_04_t1": {
            "nodeId": "n4_04_t1",
            "turnIndex": 1,
            "promptCue_en": "Explain the booking mistake",
            "promptCue_id": "Jelaskan kesalahan reservasi",
            "options": [
              {
                "id": "n4_04_t1_polite",
                "userPrompt_ja": "すみません、禁煙の部屋を頼んだつもりが、喫煙で予約してしまいました。",
                "userPrompt_romaji": "Sumimasen, kin'en no heya o tanonda tsumori ga, kitsuen de yoyaku shite shimaimashita.",
                "userPrompt_en": "Excuse me, I meant to book a non-smoking room, but accidentally booked a smoking room.",
                "userPrompt_id": "Permisi, niatnya pesan kamar bebas rokok, tapi malah terpesan kamar merokok.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "お調べいたします。空きがあれば変更できますので、少々お待ちください。",
                  "reading_kana": "おしらべいたします。あきがあればへんこうできますので、しょうしょうおまちください。",
                  "romaji": "Oshirabe itashimasu. Aki ga areba henkou dekimasu node, shoushou omachi kudasai.",
                  "en": "Let me check for you. If we have availability we can change it, so please wait a moment.",
                  "id": "Saya cek dulu ya. Kalau ada yang kosong bisa diganti, mohon tunggu sebentar.",
                  "fix": "ok",
                  "tip": "てしまいました signals an unintended outcome.",
                  "next": "Request a non-smoking room"
                },
                "nextNodeId": "n4_04_t2"
              },
              {
                "id": "n4_04_t1_casual",
                "userPrompt_ja": "やばい、禁煙のつもりが喫煙部屋を予約しちゃった！",
                "userPrompt_romaji": "Yabai, kin'en no tsumori ga kitsuen beya o yoyaku shichatta!",
                "userPrompt_en": "Excuse me, I meant to book a non-smoking room, but accidentally booked a smoking room.",
                "userPrompt_id": "Permisi, niatnya pesan kamar bebas rokok, tapi malah terpesan kamar merokok.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "お調べいたします。空きがあれば変更できますので、少々お待ちください。",
                  "reading_kana": "おしらべいたします。あきがあればへんこうできますので、しょうしょうおまちください。",
                  "romaji": "Oshirabe itashimasu. Aki ga areba henkou dekimasu node, shoushou omachi kudasai.",
                  "en": "Let me check for you. If we have availability we can change it, so please wait a moment.",
                  "id": "Saya cek dulu ya. Kalau ada yang kosong bisa diganti, mohon tunggu sebentar.",
                  "fix": "Try the polite form here: すみません、禁煙の部屋を頼んだつもりが、喫煙で予約してしまいました。",
                  "tip": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
                  "next": "Request a non-smoking room"
                },
                "nextNodeId": "n4_04_t2"
              }
            ]
          },
          "n4_04_t2": {
            "nodeId": "n4_04_t2",
            "turnIndex": 2,
            "promptCue_en": "Request a non-smoking room",
            "promptCue_id": "Minta kamar bebas rokok",
            "options": [
              {
                "id": "n4_04_t2_polite",
                "userPrompt_ja": "禁煙に変更できますか。",
                "userPrompt_romaji": "Kin'en ni henkou dekimasu ka.",
                "userPrompt_en": "Can I switch to non-smoking?",
                "userPrompt_id": "Bisa ganti ke kamar bebas rokok?",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "お待たせしました。禁煙ルームに変更できました。",
                  "reading_kana": "おまたせしました。きんえんルームにへんこうできました。",
                  "romaji": "Omatase shimashita. Kin'en ruumu ni henkou dekimashita.",
                  "en": "Thank you for waiting. We were able to switch you to a non-smoking room.",
                  "id": "Terima kasih sudah menunggu. Sudah berhasil diganti ke kamar bebas rokok.",
                  "fix": "ok",
                  "tip": "Use に for the new room type in 変更できますか.",
                  "next": "Ask to leave your bags"
                },
                "nextNodeId": "n4_04_t3"
              },
              {
                "id": "n4_04_t2_casual",
                "userPrompt_ja": "禁煙に変えられる？",
                "userPrompt_romaji": "Kin'en ni kaerareru?",
                "userPrompt_en": "Can I switch to non-smoking?",
                "userPrompt_id": "Bisa ganti ke kamar bebas rokok?",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "お待たせしました。禁煙ルームに変更できました。",
                  "reading_kana": "おまたせしました。きんえんルームにへんこうできました。",
                  "romaji": "Omatase shimashita. Kin'en ruumu ni henkou dekimashita.",
                  "en": "Thank you for waiting. We were able to switch you to a non-smoking room.",
                  "id": "Terima kasih sudah menunggu. Sudah berhasil diganti ke kamar bebas rokok.",
                  "fix": "Try the polite form here: 禁煙に変更できますか。",
                  "tip": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
                  "next": "Ask to leave your bags"
                },
                "nextNodeId": "n4_04_t3"
              }
            ]
          },
          "n4_04_t3": {
            "nodeId": "n4_04_t3",
            "turnIndex": 3,
            "promptCue_en": "Ask to leave your bags",
            "promptCue_id": "Tanyakan soal titip koper",
            "options": [
              {
                "id": "n4_04_t3_polite",
                "userPrompt_ja": "本当にありがとうございます！チェックインまで荷物を預けてもいいですか。",
                "userPrompt_romaji": "Hontou ni arigatou gozaimasu! Chekkuin made nimotsu o azukete mo ii desu ka.",
                "userPrompt_en": "Thank you so much! May I leave my luggage here until check-in?",
                "userPrompt_id": "Terima kasih banyak! Boleh saya titipkan koper dulu sampai jam check-in?",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "はい、お預かりします。",
                  "reading_kana": "はい、おあずかりします。",
                  "romaji": "Hai, oazukari shimasu.",
                  "en": "Certainly, we'll keep them here.",
                  "id": "Tentu, kami simpan di sini.",
                  "fix": "ok",
                  "tip": "てもいいですか asks for permission.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              },
              {
                "id": "n4_04_t3_casual",
                "userPrompt_ja": "ありがとう！チェックインまで荷物預けていい？",
                "userPrompt_romaji": "Arigatou! Chekkuin made nimotsu azukete ii?",
                "userPrompt_en": "Thank you so much! May I leave my luggage here until check-in?",
                "userPrompt_id": "Terima kasih banyak! Boleh saya titipkan koper dulu sampai jam check-in?",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "はい、お預かりします。",
                  "reading_kana": "はい、おあずかりします。",
                  "romaji": "Hai, oazukari shimasu.",
                  "en": "Certainly, we'll keep them here.",
                  "id": "Tentu, kami simpan di sini.",
                  "fix": "Try the polite form here: 本当にありがとうございます！チェックインまで荷物を預けてもいいですか。",
                  "tip": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              }
            ]
          }
        },
        "completionMessage_en": "You arranged the room change and luggage storage.",
        "completionMessage_id": "Kamu sudah mengganti kamar dan menitipkan koper."
      }
    },
    "starterSrsPhrases": [
      {
        "id": "srs-n4-04-01",
        "lesson_id": "n4-04",
        "jlpt_level": "N4",
        "surface_ja": "〜てしまいました",
        "reading": "〜てしまいました",
        "romaji": "~te shimaimashita",
        "gloss_en": "I accidentally…",
        "gloss_id": "Saya tidak sengaja…",
        "register_note": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
        "example_ja": "すみません、禁煙の部屋を頼んだつもりが、喫煙で予約してしまいました。",
        "example_id": "Permisi, niatnya pesan kamar bebas rokok, tapi malah terpesan kamar merokok."
      },
      {
        "id": "srs-n4-04-02",
        "lesson_id": "n4-04",
        "jlpt_level": "N4",
        "surface_ja": "禁煙",
        "reading": "きんえん",
        "romaji": "kin'en",
        "gloss_en": "Non-smoking",
        "gloss_id": "Bebas rokok",
        "register_note": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
        "example_ja": "すみません、禁煙の部屋を頼んだつもりが、喫煙で予約してしまいました。",
        "example_id": "Permisi, niatnya pesan kamar bebas rokok, tapi malah terpesan kamar merokok."
      },
      {
        "id": "srs-n4-04-03",
        "lesson_id": "n4-04",
        "jlpt_level": "N4",
        "surface_ja": "荷物を預ける",
        "reading": "にもつをあずける",
        "romaji": "nimotsu o azukeru",
        "gloss_en": "Leave luggage in someone's care",
        "gloss_id": "Menitipkan barang",
        "register_note": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
        "example_ja": "本当にありがとうございます！チェックインまで荷物を預けてもいいですか。",
        "example_id": "Terima kasih banyak! Boleh saya titipkan koper dulu sampai jam check-in?"
      }
    ]
  },
  {
    ...catalog['n4-05'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "美咲先輩",
        "name_romaji": "Misaki-senpai",
        "role_en": "Senior",
        "role_id": "Senior",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "ラカ",
        "name_romaji": "Raka",
        "role_en": "Junior",
        "role_id": "Junior",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "Thanks for helping today, Raka! Doesn't using polite speech all the time get tiring?",
        "id": "Makasih ya Raka sudah bantu hari ini! Ngomong-ngomong, pakai keigo terus nggak capek?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "ラカさん、今日はお手伝いありがとうございました。いつも敬語だと疲れませんか。",
            "reading_kana": "ラカさん、きょうはおてつだいありがとうございました。いつもけいごだとつかれませんか。",
            "ruby_segments": [
              { "base": "ラカさん、" },
              { "base": "今日", "rt": "きょう" },
              { "base": "はお" },
              { "base": "手伝", "rt": "てつだ" },
              { "base": "いありがとうございました。いつも" },
              { "base": "敬語", "rt": "けいご" },
              { "base": "だと" },
              { "base": "疲", "rt": "つか" },
              { "base": "れませんか。" }
            ],
            "romaji": "Raka-san, kyou wa otetsudai arigatou gozaimashita. Itsumo keigo da to tsukaremasen ka.",
            "tokens": [
              { "surface": "ラカ", "reading": "らか", "romaji": "raka", "dictId": null },
              { "surface": "さん", "reading": "さん", "romaji": "san", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "今日", "reading": "きょう", "romaji": "kyou", "dictId": "w_kyou", "ruby": [ { "base": "今日", "rt": "きょう" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "お手伝い", "reading": "おてつだい", "romaji": "otetsudai", "dictId": null, "ruby": [ { "base": "お" }, { "base": "手伝", "rt": "てつだ" }, { "base": "い" } ] },
              { "surface": "ありがとう", "reading": "ありがとう", "romaji": "arigatou", "dictId": null },
              { "surface": "ございました", "reading": "ございました", "romaji": "gozaimashita", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "いつも", "reading": "いつも", "romaji": "itsumo", "dictId": null },
              { "surface": "敬語", "reading": "けいご", "romaji": "keigo", "dictId": null, "ruby": [ { "base": "敬語", "rt": "けいご" } ] },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "疲れません", "reading": "つかれません", "romaji": "tsukaremasen", "dictId": null, "ruby": [ { "base": "疲", "rt": "つか" }, { "base": "れません" } ] },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ラカ、今日は手伝ってくれてありがとう！ねえ、いつも敬語だと疲れない？",
            "reading_kana": "ラカ、きょうはてつだってくれてありがとう！ねえ、いつもけいごだとつかれない？",
            "ruby_segments": [
              { "base": "ラカ、" },
              { "base": "今日", "rt": "きょう" },
              { "base": "は" },
              { "base": "手伝", "rt": "てつだ" },
              { "base": "ってくれてありがとう！ねえ、いつも" },
              { "base": "敬語", "rt": "けいご" },
              { "base": "だと" },
              { "base": "疲", "rt": "つか" },
              { "base": "れない？" }
            ],
            "romaji": "Raka, kyou wa tetsudatte kurete arigatou! Nee, itsumo keigo da to tsukarenai?",
            "tokens": [
              { "surface": "ラカ", "reading": "らか", "romaji": "raka", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "今日", "reading": "きょう", "romaji": "kyou", "dictId": "w_kyou", "ruby": [ { "base": "今日", "rt": "きょう" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "手伝って", "reading": "てつだって", "romaji": "tetsudatte", "dictId": null, "ruby": [ { "base": "手伝", "rt": "てつだ" }, { "base": "って" } ] },
              { "surface": "くれて", "reading": "くれて", "romaji": "kurete", "dictId": null },
              { "surface": "ありがとう", "reading": "ありがとう", "romaji": "arigatou", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "ねえ", "reading": "ねえ", "romaji": "nee", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "いつも", "reading": "いつも", "romaji": "itsumo", "dictId": null },
              { "surface": "敬語", "reading": "けいご", "romaji": "keigo", "dictId": null, "ruby": [ { "base": "敬語", "rt": "けいご" } ] },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "疲れない", "reading": "つかれない", "romaji": "tsukarenai", "dictId": null, "ruby": [ { "base": "疲", "rt": "つか" }, { "base": "れない" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "疲れませんか→疲れない"
          ],
          "animeBridgeNote_en": "Wait for an invitation to drop keigo. You can still keep 先輩 after a name.",
          "animeBridgeNote_id": "Senior sering berbicara kasual ke junior lebih dulu; itu tanda keakraban, bukan ketidaksopanan."
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "No, I'm fine! I just figured I should use polite speech since you're my senior.",
        "id": "Enggak kok, aman! Cuma kepikiran aja, karena kakak kan senpai, jadi mending pakai keigo.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "いいえ、大丈夫です！でも、先輩なので敬語を使ったほうがいいかなと思って。",
            "reading_kana": "いいえ、だいじょうぶです！でも、せんぱいなのでけいごをつかったほうがいいかなとおもって。",
            "ruby_segments": [
              { "base": "いいえ、" },
              { "base": "大丈夫", "rt": "だいじょうぶ" },
              { "base": "です！でも、" },
              { "base": "先輩", "rt": "せんぱい" },
              { "base": "なので" },
              { "base": "敬語", "rt": "けいご" },
              { "base": "を" },
              { "base": "使", "rt": "つか" },
              { "base": "ったほうがいいかなと" },
              { "base": "思", "rt": "おも" },
              { "base": "って。" }
            ],
            "romaji": "Iie, daijoubu desu! Demo, senpai na node keigo o tsukatta hou ga ii kana to omotte.",
            "tokens": [
              { "surface": "いいえ", "reading": "いいえ", "romaji": "iie", "dictId": "w_iie" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "大丈夫", "reading": "だいじょうぶ", "romaji": "daijoubu", "dictId": "w_daijoubu", "ruby": [ { "base": "大丈夫", "rt": "だいじょうぶ" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "でも", "reading": "でも", "romaji": "demo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "先輩", "reading": "せんぱい", "romaji": "senpai", "dictId": "w_senpai", "ruby": [ { "base": "先輩", "rt": "せんぱい" } ] },
              { "surface": "な", "reading": "な", "romaji": "na", "dictId": null },
              { "surface": "ので", "reading": "ので", "romaji": "node", "dictId": null },
              { "surface": "敬語", "reading": "けいご", "romaji": "keigo", "dictId": null, "ruby": [ { "base": "敬語", "rt": "けいご" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "使った", "reading": "つかった", "romaji": "tsukatta", "dictId": null, "ruby": [ { "base": "使", "rt": "つか" }, { "base": "った" } ] },
              { "surface": "ほう", "reading": "ほう", "romaji": "hou", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "かな", "reading": "かな", "romaji": "kana", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "思って", "reading": "おもって", "romaji": "omotte", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "って" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ううん、大丈夫だよ！でも、先輩だから敬語のほうがいいかなって思って。",
            "reading_kana": "ううん、だいじょうぶだよ！でも、せんぱいだからけいごのほうがいいかなっておもって。",
            "ruby_segments": [
              { "base": "ううん、" },
              { "base": "大丈夫", "rt": "だいじょうぶ" },
              { "base": "だよ！でも、" },
              { "base": "先輩", "rt": "せんぱい" },
              { "base": "だから" },
              { "base": "敬語", "rt": "けいご" },
              { "base": "のほうがいいかなって" },
              { "base": "思", "rt": "おも" },
              { "base": "って。" }
            ],
            "romaji": "Uun, daijoubu da yo! Demo, senpai dakara keigo no hou ga ii kana tte omotte.",
            "tokens": [
              { "surface": "ううん", "reading": "ううん", "romaji": "uun", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "大丈夫", "reading": "だいじょうぶ", "romaji": "daijoubu", "dictId": "w_daijoubu", "ruby": [ { "base": "大丈夫", "rt": "だいじょうぶ" } ] },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "でも", "reading": "でも", "romaji": "demo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "先輩", "reading": "せんぱい", "romaji": "senpai", "dictId": "w_senpai", "ruby": [ { "base": "先輩", "rt": "せんぱい" } ] },
              { "surface": "だから", "reading": "だから", "romaji": "dakara", "dictId": null },
              { "surface": "敬語", "reading": "けいご", "romaji": "keigo", "dictId": null, "ruby": [ { "base": "敬語", "rt": "けいご" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "ほう", "reading": "ほう", "romaji": "hou", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "かな", "reading": "かな", "romaji": "kana", "dictId": null },
              { "surface": "って", "reading": "って", "romaji": "tte", "dictId": null },
              { "surface": "思って", "reading": "おもって", "romaji": "omotte", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "って" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "なので→だから"
          ],
          "animeBridgeNote_en": "Wait for an invitation to drop keigo. You can still keep 先輩 after a name.",
          "animeBridgeNote_id": "Mengakhiri kalimat dengan 〜と思って (menggantung halus) sangat alami dalam bahasa Jepang lisan dibanding menutup keras dengan 思いました."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "Not at all! At least when we're at a cafe, don't hold back—let's speak casually.",
        "id": "Nggak usah gitu! Minimal pas lagi di kafe begini, nggak usah sungkan, ngobrol santai (tameguchi) aja yuk.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "そんなことないですよ。カフェにいる時くらいは、遠慮しないでタメ口で話してくださいね。",
            "reading_kana": "そんなことないですよ。カフェにいるときくらいは、えんりょしないでタメぐちではなしてくださいね。",
            "ruby_segments": [
              { "base": "そんなことないですよ。カフェにいる" },
              { "base": "時", "rt": "とき" },
              { "base": "くらいは、" },
              { "base": "遠慮", "rt": "えんりょ" },
              { "base": "しないでタメ" },
              { "base": "口", "rt": "ぐち" },
              { "base": "で" },
              { "base": "話", "rt": "はな" },
              { "base": "してくださいね。" }
            ],
            "romaji": "Sonna koto nai desu yo. Kafe ni iru toki kurai wa, enryo shinai de tameguchi de hanashite kudasai ne.",
            "tokens": [
              { "surface": "そんな", "reading": "そんな", "romaji": "sonna", "dictId": null },
              { "surface": "こと", "reading": "こと", "romaji": "koto", "dictId": null },
              { "surface": "ない", "reading": "ない", "romaji": "nai", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "カフェ", "reading": "かふぇ", "romaji": "kafe", "dictId": "w_kafe" },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "いる", "reading": "いる", "romaji": "iru", "dictId": null },
              { "surface": "時", "reading": "とき", "romaji": "toki", "dictId": "w_toki", "ruby": [ { "base": "時", "rt": "とき" } ] },
              { "surface": "くらい", "reading": "くらい", "romaji": "kurai", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "遠慮", "reading": "えんりょ", "romaji": "enryo", "dictId": "w_enryo", "ruby": [ { "base": "遠慮", "rt": "えんりょ" } ] },
              { "surface": "しない", "reading": "しない", "romaji": "shinai", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "タメ口", "reading": "ためぐち", "romaji": "tameguchi", "dictId": "w_tameguchi", "ruby": [ { "base": "タメ" }, { "base": "口", "rt": "ぐち" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "話して", "reading": "はなして", "romaji": "hanashite", "dictId": "w_hanasu", "ruby": [ { "base": "話", "rt": "はな" }, { "base": "して" } ] },
              { "surface": "ください", "reading": "ください", "romaji": "kudasai", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "そんなことないよ！カフェにいる時くらい、遠慮しないでタメ口で話そうよ。",
            "reading_kana": "そんなことないよ！カフェにいるときくらい、えんりょしないでタメぐちではなそうよ。",
            "ruby_segments": [
              { "base": "そんなことないよ！カフェにいる" },
              { "base": "時", "rt": "とき" },
              { "base": "くらい、" },
              { "base": "遠慮", "rt": "えんりょ" },
              { "base": "しないでタメ" },
              { "base": "口", "rt": "ぐち" },
              { "base": "で" },
              { "base": "話", "rt": "はな" },
              { "base": "そうよ。" }
            ],
            "romaji": "Sonna koto nai yo! Kafe ni iru toki kurai, enryo shinai de tameguchi de hanasou yo.",
            "tokens": [
              { "surface": "そんなことないよ", "reading": "そんなことないよ", "romaji": "sonna koto nai yo", "dictId": "w_sonna_koto_nai" },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "カフェ", "reading": "かふぇ", "romaji": "kafe", "dictId": "w_kafe" },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "いる", "reading": "いる", "romaji": "iru", "dictId": null },
              { "surface": "時", "reading": "とき", "romaji": "toki", "dictId": "w_toki", "ruby": [ { "base": "時", "rt": "とき" } ] },
              { "surface": "くらい", "reading": "くらい", "romaji": "kurai", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "遠慮", "reading": "えんりょ", "romaji": "enryo", "dictId": "w_enryo", "ruby": [ { "base": "遠慮", "rt": "えんりょ" } ] },
              { "surface": "しないで", "reading": "しないで", "romaji": "shinai de", "dictId": null },
              { "surface": "タメ口", "reading": "ためぐち", "romaji": "tameguchi", "dictId": "w_tameguchi", "ruby": [ { "base": "タメ" }, { "base": "口", "rt": "ぐち" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "話そう", "reading": "はなそう", "romaji": "hanasou", "dictId": "w_hanasu", "ruby": [ { "base": "話", "rt": "はな" }, { "base": "そう" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "話してください→話そうよ"
          ],
          "animeBridgeNote_en": "Wait for an invitation to drop keigo. You can still keep 先輩 after a name.",
          "animeBridgeNote_id": "Ini \"lampu hijau\" sosial di Jepang (タメ口で話そう / 敬語なしでいいよ). Tunggu sinyal seperti ini sebelum melepas desu/masu."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "Really? Then could I gradually switch to casual speech? I'm still not quite used to it though.",
        "id": "Beneran? Kalau gitu aku coba pelan-pelan pakai gaya santai boleh ya? Walau masih agak kaku sih.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "本当ですか。じゃあ、少しずつタメ口にしてみてもいいですか。",
            "reading_kana": "ほんとうですか。じゃあ、すこしずつタメぐちにしてみてもいいですか。",
            "ruby_segments": [
              { "base": "本当", "rt": "ほんとう" },
              { "base": "ですか。じゃあ、" },
              { "base": "少", "rt": "すこ" },
              { "base": "しずつタメ" },
              { "base": "口", "rt": "ぐち" },
              { "base": "にしてみてもいいですか。" }
            ],
            "romaji": "Hontou desu ka. Jaa, sukoshi zutsu tameguchi ni shite mite mo ii desu ka.",
            "tokens": [
              { "surface": "本当", "reading": "ほんとう", "romaji": "hontou", "dictId": "w_hontou", "ruby": [ { "base": "本当", "rt": "ほんとう" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "じゃあ", "reading": "じゃあ", "romaji": "jaa", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "少し", "reading": "すこし", "romaji": "sukoshi", "dictId": "w_sukoshi", "ruby": [ { "base": "少", "rt": "すこ" }, { "base": "し" } ] },
              { "surface": "ずつ", "reading": "ずつ", "romaji": "zutsu", "dictId": null },
              { "surface": "タメ口", "reading": "ためぐち", "romaji": "tameguchi", "dictId": "w_tameguchi", "ruby": [ { "base": "タメ" }, { "base": "口", "rt": "ぐち" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "して", "reading": "して", "romaji": "shite", "dictId": null },
              { "surface": "みて", "reading": "みて", "romaji": "mite", "dictId": null },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "いい", "reading": "いい", "romaji": "ii", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "本当？じゃあ、少しずつタメ口にしてみてもいい？まだちょっと慣れないけど。",
            "reading_kana": "ほんとう？じゃあ、すこしずつタメぐちにしてみてもいい？まだちょっとなれないけど。",
            "ruby_segments": [
              { "base": "本当", "rt": "ほんとう" },
              { "base": "？じゃあ、" },
              { "base": "少", "rt": "すこ" },
              { "base": "しずつタメ" },
              { "base": "口", "rt": "ぐち" },
              { "base": "にしてみてもいい？まだちょっと" },
              { "base": "慣", "rt": "な" },
              { "base": "れないけど。" }
            ],
            "romaji": "Hontou? Jaa, sukoshi zutsu tameguchi ni shite mite mo ii? Mada chotto narenai kedo.",
            "tokens": [
              { "surface": "本当", "reading": "ほんとう", "romaji": "hontou", "dictId": "w_hontou", "ruby": [ { "base": "本当", "rt": "ほんとう" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true },
              { "surface": "じゃあ", "reading": "じゃあ", "romaji": "jaa", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "少しずつ", "reading": "すこしずつ", "romaji": "sukoshi zutsu", "dictId": "w_sukoshi_zutsu", "ruby": [ { "base": "少", "rt": "すこ" }, { "base": "しずつ" } ] },
              { "surface": "タメ口", "reading": "ためぐち", "romaji": "tameguchi", "dictId": "w_tameguchi", "ruby": [ { "base": "タメ" }, { "base": "口", "rt": "ぐち" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "してみてもいい", "reading": "してみてもいい", "romaji": "shite mite mo ii", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true },
              { "surface": "まだ", "reading": "まだ", "romaji": "mada", "dictId": "w_mada" },
              { "surface": "ちょっと", "reading": "ちょっと", "romaji": "chotto", "dictId": null },
              { "surface": "慣れない", "reading": "なれない", "romaji": "narenai", "dictId": "w_nareru", "ruby": [ { "base": "慣", "rt": "な" }, { "base": "れない" } ] },
              { "surface": "けど", "reading": "けど", "romaji": "kedo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "本当ですか→本当"
          ],
          "animeBridgeNote_en": "Wait for an invitation to drop keigo. You can still keep 先輩 after a name.",
          "animeBridgeNote_id": "Tambahan 少しずつ (pelan-pelan) dan まだ慣れないけど menjaga rasa hormat saat baru beralih dari keigo."
        }
      },
      {
        "turnNo": 5,
        "speakerId": "A",
        "en": "Of course! Don't worry at all if it mixes with polite speech at first.",
        "id": "Tentu! Awalnya kecampur sama keigo pun nggak masalah sama sekali kok.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "もちろんです！最初は敬語と混ざっても全然気にしないでくださいね。",
            "reading_kana": "もちろんです！さいしょはけいごとまざってもぜんぜんきにしないでくださいね。",
            "ruby_segments": [
              { "base": "もちろんです！" },
              { "base": "最初", "rt": "さいしょ" },
              { "base": "は" },
              { "base": "敬語", "rt": "けいご" },
              { "base": "と" },
              { "base": "混", "rt": "ま" },
              { "base": "ざっても" },
              { "base": "全然", "rt": "ぜんぜん" },
              { "base": "気", "rt": "き" },
              { "base": "にしないでくださいね。" }
            ],
            "romaji": "Mochiron desu! Saisho wa keigo to mazatte mo zenzen ki ni shinai de kudasai ne.",
            "tokens": [
              { "surface": "もちろん", "reading": "もちろん", "romaji": "mochiron", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "最初", "reading": "さいしょ", "romaji": "saisho", "dictId": null, "ruby": [ { "base": "最初", "rt": "さいしょ" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "敬語", "reading": "けいご", "romaji": "keigo", "dictId": null, "ruby": [ { "base": "敬語", "rt": "けいご" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "混ざって", "reading": "まざって", "romaji": "mazatte", "dictId": null, "ruby": [ { "base": "混", "rt": "ま" }, { "base": "ざって" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "全然", "reading": "ぜんぜん", "romaji": "zenzen", "dictId": null, "ruby": [ { "base": "全然", "rt": "ぜんぜん" } ] },
              { "surface": "気", "reading": "き", "romaji": "ki", "dictId": null, "ruby": [ { "base": "気", "rt": "き" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "しない", "reading": "しない", "romaji": "shinai", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "ください", "reading": "ください", "romaji": "kudasai", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "もちろん！最初は敬語と混ざっても全然気にしないで。",
            "reading_kana": "もちろん！さいしょはけいごとまざってもぜんぜんきにしないで。",
            "ruby_segments": [
              { "base": "もちろん！" },
              { "base": "最初", "rt": "さいしょ" },
              { "base": "は" },
              { "base": "敬語", "rt": "けいご" },
              { "base": "と" },
              { "base": "混", "rt": "ま" },
              { "base": "ざっても" },
              { "base": "全然", "rt": "ぜんぜん" },
              { "base": "気", "rt": "き" },
              { "base": "にしないで。" }
            ],
            "romaji": "Mochiron! Saisho wa keigo to mazatte mo zenzen ki ni shinai de.",
            "tokens": [
              { "surface": "もちろん", "reading": "もちろん", "romaji": "mochiron", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "最初", "reading": "さいしょ", "romaji": "saisho", "dictId": null, "ruby": [ { "base": "最初", "rt": "さいしょ" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "敬語", "reading": "けいご", "romaji": "keigo", "dictId": null, "ruby": [ { "base": "敬語", "rt": "けいご" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "混ざって", "reading": "まざって", "romaji": "mazatte", "dictId": null, "ruby": [ { "base": "混", "rt": "ま" }, { "base": "ざって" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "全然", "reading": "ぜんぜん", "romaji": "zenzen", "dictId": null, "ruby": [ { "base": "全然", "rt": "ぜんぜん" } ] },
              { "surface": "気", "reading": "き", "romaji": "ki", "dictId": null, "ruby": [ { "base": "気", "rt": "き" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "しない", "reading": "しない", "romaji": "shinai", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "しないでください→しないで"
          ],
          "animeBridgeNote_en": "Wait for an invitation to drop keigo. You can still keep 先輩 after a name.",
          "animeBridgeNote_id": "Di Jepang nyata, \"敬語とタメ口が混ざる\" (keigo campur santai, sering disebut keigo-kuzushi) justru sangat wajar ke senpai yang akrab!"
        }
      },
      {
        "turnNo": 6,
        "speakerId": "B",
        "en": "Thanks, Misaki-senpai! Hearing you say that makes it so much easier to talk.",
        "id": "Makasih, Kak Misaki! Dibilang begitu jadi jauh lebih enak ngobrolnya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "ありがとうございます、美咲先輩！そう言ってもらえると話しやすいです。",
            "reading_kana": "ありがとうございます、みさきせんぱい！そういってもらえるとはなしやすいです。",
            "ruby_segments": [
              { "base": "ありがとうございます、" },
              { "base": "美咲", "rt": "みさき" },
              { "base": "先輩", "rt": "せんぱい" },
              { "base": "！そう" },
              { "base": "言", "rt": "い" },
              { "base": "ってもらえると" },
              { "base": "話", "rt": "はな" },
              { "base": "しやすいです。" }
            ],
            "romaji": "Arigatou gozaimasu, Misaki-senpai! Sou itte moraeru to hanashiyasui desu.",
            "tokens": [
              { "surface": "ありがとう", "reading": "ありがとう", "romaji": "arigatou", "dictId": null },
              { "surface": "ございます", "reading": "ございます", "romaji": "gozaimasu", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "美咲", "reading": "みさき", "romaji": "misaki", "dictId": null, "ruby": [ { "base": "美咲", "rt": "みさき" } ] },
              { "surface": "先輩", "reading": "せんぱい", "romaji": "senpai", "dictId": "w_senpai", "ruby": [ { "base": "先輩", "rt": "せんぱい" } ] },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "言って", "reading": "いって", "romaji": "itte", "dictId": null, "ruby": [ { "base": "言", "rt": "い" }, { "base": "って" } ] },
              { "surface": "もらえる", "reading": "もらえる", "romaji": "moraeru", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "話しやすい", "reading": "はなしやすい", "romaji": "hanashiyasui", "dictId": null, "ruby": [ { "base": "話", "rt": "はな" }, { "base": "しやすい" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ありがとう、美咲先輩！そう言ってもらえるとすごく話しやすいよ。",
            "reading_kana": "ありがとう、みさきせんぱい！そういってもらえるとすごくはなしやすいよ。",
            "ruby_segments": [
              { "base": "ありがとう、" },
              { "base": "美咲", "rt": "みさき" },
              { "base": "先輩", "rt": "せんぱい" },
              { "base": "！そう" },
              { "base": "言", "rt": "い" },
              { "base": "ってもらえるとすごく" },
              { "base": "話", "rt": "はな" },
              { "base": "しやすいよ。" }
            ],
            "romaji": "Arigatou, Misaki-senpai! Sou itte moraeru to sugoku hanashiyasui yo.",
            "tokens": [
              { "surface": "ありがとう", "reading": "ありがとう", "romaji": "arigatou", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "美咲", "reading": "みさき", "romaji": "misaki", "dictId": null, "ruby": [ { "base": "美咲", "rt": "みさき" } ] },
              { "surface": "先輩", "reading": "せんぱい", "romaji": "senpai", "dictId": "w_senpai", "ruby": [ { "base": "先輩", "rt": "せんぱい" } ] },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "言って", "reading": "いって", "romaji": "itte", "dictId": null, "ruby": [ { "base": "言", "rt": "い" }, { "base": "って" } ] },
              { "surface": "もらえる", "reading": "もらえる", "romaji": "moraeru", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "すごく", "reading": "すごく", "romaji": "sugoku", "dictId": null },
              { "surface": "話しやすい", "reading": "はなしやすい", "romaji": "hanashiyasui", "dictId": null, "ruby": [ { "base": "話", "rt": "はな" }, { "base": "しやすい" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "anime-caution",
          "keyTransformations": [
            "話しやすいです→話しやすいよ"
          ],
          "animeBridgeNote_en": "Wait for an invitation to drop keigo. You can still keep 先輩 after a name.",
          "animeBridgeNote_id": "Detail sosial penting: Walau sudah pakai tameguchi, Raka tetap memanggil 美咲先輩 (bukan langsung memanggil nama polos 美咲 seperti di anime!)."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n4-05",
      "recommendedRegister": "futsuukei",
      "allowRegisterToggle": true,
      "maxTurns": 10,
      "mission_en": "Chat with Misaki-senpai at a cafe after a club event. Wait for her green light to drop keigo, transition gradually into respectful casual speech, and keep her title.",
      "mission_id": "Ngobrol dengan Kak Misaki di kafe setelah acara klub. Tunggu sinyal lampu hijau untuk lepas keigo, beralih pelan ke gaya santai, tapi tetap jaga panggilan hormat.",
      "checklist_en": [
        "Explain politely why you used keigo",
        "Accept tameguchi gently after invitation",
        "Practice 1 relaxed line while keeping Misaki-senpai"
      ],
      "checklist_id": [
        "Jelaskan alasan pakai keigo dengan sopan",
        "Terima ajakan tameguchi setelah dipersilakan",
        "Coba 1 kalimat santai sambil tetap memanggil Misaki-senpai"
      ],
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
    },
    "starterSrsPhrases": [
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
  }
]
