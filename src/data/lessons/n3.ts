import type { LessonModule } from '../../types/curriculum'
import { catalog } from './catalog'

export const N3_LESSONS: LessonModule[] = [
  {
    ...catalog['n3-01'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ディマス",
        "name_romaji": "Dimas",
        "role_en": "Engineer",
        "role_id": "Teknisi",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1.05,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "鈴木さん",
        "name_romaji": "Suzuki-san",
        "role_en": "Team lead",
        "role_id": "Ketua tim",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1.05,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "Good work today. Could you kindly check the spec sheet from earlier?",
        "id": "Permisi, boleh tolong cek dokumen spesifikasi yang tadi?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "お疲れ様です。先ほどの仕様書、ご確認いただけますでしょうか。",
            "reading_kana": "おつかれさまです。さきほどのしようしょ、ごかくにんいただけますでしょうか。",
            "ruby_segments": [
              { "base": "お" },
              { "base": "疲", "rt": "つか" },
              { "base": "れ" },
              { "base": "様", "rt": "さま" },
              { "base": "です。" },
              { "base": "先", "rt": "さき" },
              { "base": "ほどの" },
              { "base": "仕様書", "rt": "しようしょ" },
              { "base": "、ご" },
              { "base": "確認", "rt": "かくにん" },
              { "base": "いただけますでしょうか。" }
            ],
            "romaji": "Otsukaresama desu. Sakihodo no shiyousho, gokakunin itadakemasu deshou ka.",
            "tokens": [
              { "surface": "お疲れ様です", "reading": "おつかれさまです", "romaji": "otsukaresama desu", "dictId": "w_otsukaresama", "ruby": [ { "base": "お" }, { "base": "疲", "rt": "つか" }, { "base": "れ" }, { "base": "様", "rt": "さま" }, { "base": "です" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "先ほど", "reading": "さきほど", "romaji": "sakihodo", "dictId": "w_sakihodo", "ruby": [ { "base": "先", "rt": "さき" }, { "base": "ほど" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "仕様書", "reading": "しようしょ", "romaji": "shiyousho", "dictId": "w_shiyousho", "ruby": [ { "base": "仕様書", "rt": "しようしょ" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ご確認", "reading": "ごかくにん", "romaji": "gokakunin", "dictId": "w_kakunin", "ruby": [ { "base": "ご" }, { "base": "確認", "rt": "かくにん" } ] },
              { "surface": "いただけますでしょうか", "reading": "いただけますでしょうか", "romaji": "itadakemasu deshou ka", "dictId": "w_te_itadakemasu_ka" },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "おつかれ！さっきの仕様書、もう見てくれた？",
            "reading_kana": "おつかれ！さっきのしようしょ、もうみてくれた？",
            "ruby_segments": [
              { "base": "おつかれ！さっきの" },
              { "base": "仕様書", "rt": "しようしょ" },
              { "base": "、もう" },
              { "base": "見", "rt": "み" },
              { "base": "てくれた？" }
            ],
            "romaji": "Otsukare! Sakki no shiyousho, mou mite kureta?",
            "tokens": [
              { "surface": "おつかれ", "reading": "おつかれ", "romaji": "otsukare", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "さっき", "reading": "さっき", "romaji": "sakki", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "仕様書", "reading": "しようしょ", "romaji": "shiyousho", "dictId": "w_shiyousho", "ruby": [ { "base": "仕様書", "rt": "しようしょ" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "もう", "reading": "もう", "romaji": "mou", "dictId": null },
              { "surface": "見て", "reading": "みて", "romaji": "mite", "dictId": "w_miru", "ruby": [ { "base": "見", "rt": "み" }, { "base": "て" } ] },
              { "surface": "くれた", "reading": "くれた", "romaji": "kureta", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "rude-to-strangers",
          "keyTransformations": [
            "先ほど→さっき"
          ],
          "animeBridgeNote_en": "An invitation out makes conversation warmer. Keep respectful endings with your team lead.",
          "animeBridgeNote_id": "Di kantor, 先ほど + ご確認いただけますでしょうか jauh lebih profesional daripada さっき + 見てくれた？."
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "Yes, I'm reviewing it right now. Looks like there aren't any major issues.",
        "id": "Ya, sedang saya cek sekarang. Sepertinya tidak ada masalah besar.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "はい、ただいま確認しております。大きな問題はなさそうですね。",
            "reading_kana": "はい、ただいまかくにんしております。おおきなもんだいはなさそうですね。",
            "ruby_segments": [
              { "base": "はい、ただいま" },
              { "base": "確認", "rt": "かくにん" },
              { "base": "しております。" },
              { "base": "大", "rt": "おお" },
              { "base": "きな" },
              { "base": "問題", "rt": "もんだい" },
              { "base": "はなさそうですね。" }
            ],
            "romaji": "Hai, tadaima kakunin shite orimasu. Ooki na mondai wa nasasou desu ne.",
            "tokens": [
              { "surface": "はい", "reading": "はい", "romaji": "hai", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ただいま", "reading": "ただいま", "romaji": "tadaima", "dictId": null },
              { "surface": "確認", "reading": "かくにん", "romaji": "kakunin", "dictId": "w_kakunin", "ruby": [ { "base": "確認", "rt": "かくにん" } ] },
              { "surface": "して", "reading": "して", "romaji": "shite", "dictId": null },
              { "surface": "おります", "reading": "おります", "romaji": "orimasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "大き", "reading": "おおき", "romaji": "ooki", "dictId": null, "ruby": [ { "base": "大", "rt": "おお" }, { "base": "き" } ] },
              { "surface": "な", "reading": "な", "romaji": "na", "dictId": null },
              { "surface": "問題", "reading": "もんだい", "romaji": "mondai", "dictId": null, "ruby": [ { "base": "問題", "rt": "もんだい" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "なさそう", "reading": "なさそう", "romaji": "nasasou", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "うん、今ちょうど見てるところ。でかい問題はなさそうだよ。",
            "reading_kana": "うん、いまちょうどみてるところ。でかいもんだいはなさそうだよ。",
            "ruby_segments": [
              { "base": "うん、" },
              { "base": "今", "rt": "いま" },
              { "base": "ちょうど" },
              { "base": "見", "rt": "み" },
              { "base": "てるところ。でかい" },
              { "base": "問題", "rt": "もんだい" },
              { "base": "はなさそうだよ。" }
            ],
            "romaji": "Un, ima choudo miteru tokoro. Dekai mondai wa nasasou da yo.",
            "tokens": [
              { "surface": "うん", "reading": "うん", "romaji": "un", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "今", "reading": "いま", "romaji": "ima", "dictId": "w_ima", "ruby": [ { "base": "今", "rt": "いま" } ] },
              { "surface": "ちょうど", "reading": "ちょうど", "romaji": "choudo", "dictId": null },
              { "surface": "見てる", "reading": "みてる", "romaji": "miteru", "dictId": "w_miru", "ruby": [ { "base": "見", "rt": "み" }, { "base": "てる" } ] },
              { "surface": "ところ", "reading": "ところ", "romaji": "tokoro", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "でかい", "reading": "でかい", "romaji": "dekai", "dictId": null },
              { "surface": "問題", "reading": "もんだい", "romaji": "mondai", "dictId": null, "ruby": [ { "base": "問題", "rt": "もんだい" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "なさそう", "reading": "なさそう", "romaji": "nasasou", "dictId": null },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "確認しております→見てる"
          ],
          "animeBridgeNote_en": "An invitation out makes conversation warmer. Keep respectful endings with your team lead.",
          "animeBridgeNote_id": "Perhatikan bentuk kenjougo 〜ております (padanan formal dari 〜ています). Hindari kata slang でかい di laporan kantor."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "Understood. If there are any revisions needed, please let me know anytime.",
        "id": "Baik, dimengerti. Kalau ada bagian yang perlu direvisi, kabari saya kapan saja ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "承知いたしました。修正点がございましたら、いつでもお知らせください。",
            "reading_kana": "しょうちいたしました。しゅうせいてんがございましたら、いつでもおしらせください。",
            "ruby_segments": [
              { "base": "承知", "rt": "しょうち" },
              { "base": "いたしました。" },
              { "base": "修正点", "rt": "しゅうせいてん" },
              { "base": "がございましたら、いつでもお" },
              { "base": "知", "rt": "し" },
              { "base": "らせください。" }
            ],
            "romaji": "Shouchi itashimashita. Shuuseiten ga gozaimashitara, itsu demo oshirase kudasai.",
            "tokens": [
              { "surface": "承知", "reading": "しょうち", "romaji": "shouchi", "dictId": null, "ruby": [ { "base": "承知", "rt": "しょうち" } ] },
              { "surface": "いたしました", "reading": "いたしました", "romaji": "itashimashita", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "修正点", "reading": "しゅうせいてん", "romaji": "shuuseiten", "dictId": null, "ruby": [ { "base": "修正点", "rt": "しゅうせいてん" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "ございましたら", "reading": "ございましたら", "romaji": "gozaimashitara", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "いつ", "reading": "いつ", "romaji": "itsu", "dictId": null },
              { "surface": "でも", "reading": "でも", "romaji": "demo", "dictId": null },
              { "surface": "お知らせ", "reading": "おしらせ", "romaji": "oshirase", "dictId": null, "ruby": [ { "base": "お" }, { "base": "知", "rt": "し" }, { "base": "らせ" } ] },
              { "surface": "ください", "reading": "ください", "romaji": "kudasai", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "わかった！直すところがあったら、いつでも言ってね。",
            "reading_kana": "わかった！なおすところがあったら、いつでもいってね。",
            "ruby_segments": [
              { "base": "わかった！" },
              { "base": "直", "rt": "なお" },
              { "base": "すところがあったら、いつでも" },
              { "base": "言", "rt": "い" },
              { "base": "ってね。" }
            ],
            "romaji": "Wakatta! Naosu tokoro ga attara, itsu demo itte ne.",
            "tokens": [
              { "surface": "わかった", "reading": "わかった", "romaji": "wakatta", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "直す", "reading": "なおす", "romaji": "naosu", "dictId": null, "ruby": [ { "base": "直", "rt": "なお" }, { "base": "す" } ] },
              { "surface": "ところ", "reading": "ところ", "romaji": "tokoro", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "あったら", "reading": "あったら", "romaji": "attara", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "いつ", "reading": "いつ", "romaji": "itsu", "dictId": null },
              { "surface": "でも", "reading": "でも", "romaji": "demo", "dictId": null },
              { "surface": "言って", "reading": "いって", "romaji": "itte", "dictId": null, "ruby": [ { "base": "言", "rt": "い" }, { "base": "って" } ] },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "承知いたしました→わかった"
          ],
          "animeBridgeNote_en": "An invitation out makes conversation warmer. Keep respectful endings with your team lead.",
          "animeBridgeNote_id": "Di kantor Jepang, pakai 承知いたしました atau かしこまりました ke atasan/klien—hindari 了解しました (terlalu setara/kasual) ke pimpinan tinggi."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "Whew, great work this week too! Alright, let's toast!",
        "id": "Wah, kerja keras banget minggu ini! Ayo, bersulang!",
        "dualRegister": {
          "teineigo": {
            "text_ja": "いやあ、今週も本当にお疲れ様でした！では、乾杯しましょう。",
            "reading_kana": "いやあ、こんしゅうもほんとうにおつかれさまでした！では、かんぱいしましょう。",
            "ruby_segments": [
              { "base": "いやあ、" },
              { "base": "今週", "rt": "こんしゅう" },
              { "base": "も" },
              { "base": "本当", "rt": "ほんとう" },
              { "base": "にお" },
              { "base": "疲", "rt": "つか" },
              { "base": "れ" },
              { "base": "様", "rt": "さま" },
              { "base": "でした！では、" },
              { "base": "乾杯", "rt": "かんぱい" },
              { "base": "しましょう。" }
            ],
            "romaji": "Iyaa, konshuu mo hontou ni otsukaresama deshita! Dewa, kanpai shimashou.",
            "tokens": [
              { "surface": "いやあ", "reading": "いやあ", "romaji": "iyaa", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "今週", "reading": "こんしゅう", "romaji": "konshuu", "dictId": null, "ruby": [ { "base": "今週", "rt": "こんしゅう" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "本当", "reading": "ほんとう", "romaji": "hontou", "dictId": "w_hontou", "ruby": [ { "base": "本当", "rt": "ほんとう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "お疲れ様", "reading": "おつかれさま", "romaji": "otsukaresama", "dictId": null, "ruby": [ { "base": "お" }, { "base": "疲", "rt": "つか" }, { "base": "れ" }, { "base": "様", "rt": "さま" } ] },
              { "surface": "でした", "reading": "でした", "romaji": "deshita", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "では", "reading": "では", "romaji": "dewa", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "乾杯", "reading": "かんぱい", "romaji": "kanpai", "dictId": "w_kanpai", "ruby": [ { "base": "乾杯", "rt": "かんぱい" } ] },
              { "surface": "しましょう", "reading": "しましょう", "romaji": "shimashou", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "いやあ、今週も本当におつかれ！よし、乾杯しようぜ！",
            "reading_kana": "いやあ、こんしゅうもほんとうにおつかれ！よし、かんぱいしようぜ！",
            "ruby_segments": [
              { "base": "いやあ、" },
              { "base": "今週", "rt": "こんしゅう" },
              { "base": "も" },
              { "base": "本当", "rt": "ほんとう" },
              { "base": "におつかれ！よし、" },
              { "base": "乾杯", "rt": "かんぱい" },
              { "base": "しようぜ！" }
            ],
            "romaji": "Iyaa, konshuu mo hontou ni otsukare! Yoshi, kanpai shiyou ze!",
            "tokens": [
              { "surface": "いやあ", "reading": "いやあ", "romaji": "iyaa", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "今週", "reading": "こんしゅう", "romaji": "konshuu", "dictId": null, "ruby": [ { "base": "今週", "rt": "こんしゅう" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "本当", "reading": "ほんとう", "romaji": "hontou", "dictId": "w_hontou", "ruby": [ { "base": "本当", "rt": "ほんとう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "おつかれ", "reading": "おつかれ", "romaji": "otsukare", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "よし", "reading": "よし", "romaji": "yoshi", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "乾杯", "reading": "かんぱい", "romaji": "kanpai", "dictId": "w_kanpai", "ruby": [ { "base": "乾杯", "rt": "かんぱい" } ] },
              { "surface": "しよう", "reading": "しよう", "romaji": "shiyou", "dictId": null },
              { "surface": "ぜ", "reading": "ぜ", "romaji": "ze", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "anime-caution",
          "keyTransformations": [
            "しましょう→しようぜ"
          ],
          "animeBridgeNote_en": "An invitation out makes conversation warmer. Keep respectful endings with your team lead.",
          "animeBridgeNote_id": "Di izakaya, atasan sering melepas keigo (乾杯しようぜ！), tapi bawahan tetap aman memakai teineigo santai (乾杯！〜んです)."
        }
      },
      {
        "turnNo": 5,
        "speakerId": "A",
        "en": "Cheers! Honestly, I was really nervous about today's presentation.",
        "id": "Kanpai! Jujur, presentasi hari ini bikin saya tegang banget tadi.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "乾杯！実は今日の発表、かなり緊張していたんです。",
            "reading_kana": "かんぱい！じつはきょうのはっぴょう、かなりきんちょうしていたんです。",
            "ruby_segments": [
              { "base": "乾杯", "rt": "かんぱい" },
              { "base": "！" },
              { "base": "実", "rt": "じつ" },
              { "base": "は" },
              { "base": "今日", "rt": "きょう" },
              { "base": "の" },
              { "base": "発表", "rt": "はっぴょう" },
              { "base": "、かなり" },
              { "base": "緊張", "rt": "きんちょう" },
              { "base": "していたんです。" }
            ],
            "romaji": "Kanpai! Jitsu wa kyou no happyou, kanari kinchou shite ita ndesu.",
            "tokens": [
              { "surface": "乾杯", "reading": "かんぱい", "romaji": "kanpai", "dictId": "w_kanpai", "ruby": [ { "base": "乾杯", "rt": "かんぱい" } ] },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "実", "reading": "じつ", "romaji": "jitsu", "dictId": null, "ruby": [ { "base": "実", "rt": "じつ" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "今日", "reading": "きょう", "romaji": "kyou", "dictId": "w_kyou", "ruby": [ { "base": "今日", "rt": "きょう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "発表", "reading": "はっぴょう", "romaji": "happyou", "dictId": "w_happyou", "ruby": [ { "base": "発表", "rt": "はっぴょう" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "かなり", "reading": "かなり", "romaji": "kanari", "dictId": null },
              { "surface": "緊張", "reading": "きんちょう", "romaji": "kinchou", "dictId": "w_kinchou", "ruby": [ { "base": "緊張", "rt": "きんちょう" } ] },
              { "surface": "して", "reading": "して", "romaji": "shite", "dictId": null },
              { "surface": "いた", "reading": "いた", "romaji": "ita", "dictId": null },
              { "surface": "んです", "reading": "んです", "romaji": "ndesu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "乾杯！実は今日の発表、めちゃくちゃ緊張してたんだよね。",
            "reading_kana": "かんぱい！じつはきょうのはっぴょう、めちゃくちゃきんちょうしてたんだよね。",
            "ruby_segments": [
              { "base": "乾杯", "rt": "かんぱい" },
              { "base": "！" },
              { "base": "実", "rt": "じつ" },
              { "base": "は" },
              { "base": "今日", "rt": "きょう" },
              { "base": "の" },
              { "base": "発表", "rt": "はっぴょう" },
              { "base": "、めちゃくちゃ" },
              { "base": "緊張", "rt": "きんちょう" },
              { "base": "してたんだよね。" }
            ],
            "romaji": "Kanpai! Jitsu wa kyou no happyou, mechakucha kinchou shiteta nda yo ne.",
            "tokens": [
              { "surface": "乾杯", "reading": "かんぱい", "romaji": "kanpai", "dictId": "w_kanpai", "ruby": [ { "base": "乾杯", "rt": "かんぱい" } ] },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "実は", "reading": "じつは", "romaji": "jitsu wa", "dictId": "w_jitsu_wa", "ruby": [ { "base": "実", "rt": "じつ" }, { "base": "は" } ] },
              { "surface": "今日", "reading": "きょう", "romaji": "kyou", "dictId": "w_kyou", "ruby": [ { "base": "今日", "rt": "きょう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "発表", "reading": "はっぴょう", "romaji": "happyou", "dictId": "w_happyou", "ruby": [ { "base": "発表", "rt": "はっぴょう" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "めちゃくちゃ", "reading": "めちゃくちゃ", "romaji": "mechakucha", "dictId": "w_mechakucha" },
              { "surface": "緊張", "reading": "きんちょう", "romaji": "kinchou", "dictId": "w_kinchou", "ruby": [ { "base": "緊張", "rt": "きんちょう" } ] },
              { "surface": "してた", "reading": "してた", "romaji": "shiteta", "dictId": null },
              { "surface": "んだよね", "reading": "んだよね", "romaji": "nda yo ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "していたんです→してたんだ"
          ],
          "animeBridgeNote_en": "An invitation out makes conversation warmer. Keep respectful endings with your team lead.",
          "animeBridgeNote_id": "実は〜んです (teineigo santai) adalah jembatan emas di izakaya untuk berbagi honne (perasaan asli) secara sopan tapi hangat."
        }
      },
      {
        "turnNo": 6,
        "speakerId": "B",
        "en": "Really? You didn't look nervous at all! It was super clear.",
        "id": "Serius? Nggak kelihatan tegang sama sekali lho! Penjelasannya jelas banget.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "そうだったんですか。全くそうは見えませんでしたよ。すごく分かりやすかったです。",
            "reading_kana": "そうだったんですか。まったくそうはみえませんでしたよ。すごくわかりやすかったです。",
            "ruby_segments": [
              { "base": "そうだったんですか。" },
              { "base": "全", "rt": "まった" },
              { "base": "くそうは" },
              { "base": "見", "rt": "み" },
              { "base": "えませんでしたよ。すごく" },
              { "base": "分", "rt": "わ" },
              { "base": "かりやすかったです。" }
            ],
            "romaji": "Sou datta ndesu ka. Mattaku sou wa miemasen deshita yo. Sugoku wakariyasukatta desu.",
            "tokens": [
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "だった", "reading": "だった", "romaji": "datta", "dictId": null },
              { "surface": "んです", "reading": "んです", "romaji": "ndesu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "全く", "reading": "まったく", "romaji": "mattaku", "dictId": null, "ruby": [ { "base": "全", "rt": "まった" }, { "base": "く" } ] },
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "見えません", "reading": "みえません", "romaji": "miemasen", "dictId": null, "ruby": [ { "base": "見", "rt": "み" }, { "base": "えません" } ] },
              { "surface": "でした", "reading": "でした", "romaji": "deshita", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "すごく", "reading": "すごく", "romaji": "sugoku", "dictId": null },
              { "surface": "分かりやすかった", "reading": "わかりやすかった", "romaji": "wakariyasukatta", "dictId": null, "ruby": [ { "base": "分", "rt": "わ" }, { "base": "かりやすかった" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "うそ、マジで？全然そう見えなかったじゃん！めっちゃ分かりやすかったよ。",
            "reading_kana": "うそ、マジで？ぜんぜんそうみえなかったじゃん！めっちゃわかりやすかったよ。",
            "ruby_segments": [
              { "base": "うそ、マジで？" },
              { "base": "全然", "rt": "ぜんぜん" },
              { "base": "そう" },
              { "base": "見", "rt": "み" },
              { "base": "えなかったじゃん！めっちゃ" },
              { "base": "分", "rt": "わ" },
              { "base": "かりやすかったよ。" }
            ],
            "romaji": "Uso, maji de? Zenzen sou mienakatta jan! Meccha wakariyasukatta yo.",
            "tokens": [
              { "surface": "うそ", "reading": "うそ", "romaji": "uso", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "マジ", "reading": "まじ", "romaji": "maji", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true },
              { "surface": "全然", "reading": "ぜんぜん", "romaji": "zenzen", "dictId": null, "ruby": [ { "base": "全然", "rt": "ぜんぜん" } ] },
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "見えなかった", "reading": "みえなかった", "romaji": "mienakatta", "dictId": null, "ruby": [ { "base": "見", "rt": "み" }, { "base": "えなかった" } ] },
              { "surface": "じゃん", "reading": "じゃん", "romaji": "jan", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "めっちゃ", "reading": "めっちゃ", "romaji": "meccha", "dictId": null },
              { "surface": "分かりやすかった", "reading": "わかりやすかった", "romaji": "wakariyasukatta", "dictId": null, "ruby": [ { "base": "分", "rt": "わ" }, { "base": "かりやすかった" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "見えませんでした→見えなかった"
          ],
          "animeBridgeNote_en": "An invitation out makes conversation warmer. Keep respectful endings with your team lead.",
          "animeBridgeNote_id": "Bandingkan 全く〜ませんでした (rapi) vs 全然〜なかったじゃん！ + めっちゃ (sangat kasual khas percakapan santai)."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n3-01",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": true,
      "maxTurns": 10,
      "mission_en": "Act 1 (Office): Ask team lead Suzuki-san to confirm your spec document in clean keigo. Act 2 (Izakaya): Shift smoothly to relaxed conversation over kanpai and share how nervous you felt.",
      "mission_id": "Babak 1 (Kantor): Minta team lead Suzuki-san mengecek dokumen spesifikasi dengan keigo rapi. Babak 2 (Izakaya): Beralih santai saat kanpai dan ceritakan perasaanmu.",
      "checklist_en": [
        "Use office keigo to ask for document check",
        "Acknowledge feedback with shouchi itashimashita",
        "Relax tone smoothly at the izakaya"
      ],
      "checklist_id": [
        "Gunakan keigo kantor untuk minta cek dokumen",
        "Tanggapi dengan shouchi itashimashita",
        "Beralih ke gaya santai-sopan saat di izakaya"
      ],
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
    },
    "starterSrsPhrases": [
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
  },
  {
    ...catalog['n3-02'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ユイ",
        "name_romaji": "Yui",
        "role_en": "Colleague",
        "role_id": "Rekan kerja",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1.05,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "ラカ",
        "name_romaji": "Raka",
        "role_en": "Colleague",
        "role_id": "Rekan kerja",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1.05,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "I heard more people in Indonesia are working from cafes lately—is that true?",
        "id": "Dengar-dengar belakangan makin banyak orang kerja dari kafe di Indonesia, beneran?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "最近、インドネシアのカフェで仕事をする人が増えていると聞きましたが、本当ですか。",
            "reading_kana": "さいきん、インドネシアのカフェでしごとをするひとがふえているとききましたが、ほんとうですか。",
            "ruby_segments": [
              { "base": "最近", "rt": "さいきん" },
              { "base": "、インドネシアのカフェで" },
              { "base": "仕事", "rt": "しごと" },
              { "base": "をする" },
              { "base": "人", "rt": "ひと" },
              { "base": "が" },
              { "base": "増", "rt": "ふ" },
              { "base": "えていると" },
              { "base": "聞", "rt": "き" },
              { "base": "きましたが、" },
              { "base": "本当", "rt": "ほんとう" },
              { "base": "ですか。" }
            ],
            "romaji": "Saikin, Indoneshia no kafe de shigoto o suru hito ga fuete iru to kikimashita ga, hontou desu ka.",
            "tokens": [
              { "surface": "最近", "reading": "さいきん", "romaji": "saikin", "dictId": "w_saikin", "ruby": [ { "base": "最近", "rt": "さいきん" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "インドネシア", "reading": "いんどねしあ", "romaji": "indoneshia", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "カフェ", "reading": "かふぇ", "romaji": "kafe", "dictId": "w_kafe" },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "仕事", "reading": "しごと", "romaji": "shigoto", "dictId": null, "ruby": [ { "base": "仕事", "rt": "しごと" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "する", "reading": "する", "romaji": "suru", "dictId": null },
              { "surface": "人", "reading": "ひと", "romaji": "hito", "dictId": null, "ruby": [ { "base": "人", "rt": "ひと" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "増えて", "reading": "ふえて", "romaji": "fuete", "dictId": null, "ruby": [ { "base": "増", "rt": "ふ" }, { "base": "えて" } ] },
              { "surface": "いる", "reading": "いる", "romaji": "iru", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "聞きました", "reading": "ききました", "romaji": "kikimashita", "dictId": null, "ruby": [ { "base": "聞", "rt": "き" }, { "base": "きました" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "本当", "reading": "ほんとう", "romaji": "hontou", "dictId": "w_hontou", "ruby": [ { "base": "本当", "rt": "ほんとう" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "最近、インドネシアのカフェで仕事する人が増えてるって聞いたけど、本当？",
            "reading_kana": "さいきん、インドネシアのカフェでしごとするひとがふえてるってきいたけど、ほんとう？",
            "ruby_segments": [
              { "base": "最近", "rt": "さいきん" },
              { "base": "、インドネシアのカフェで" },
              { "base": "仕事", "rt": "しごと" },
              { "base": "する" },
              { "base": "人", "rt": "ひと" },
              { "base": "が" },
              { "base": "増", "rt": "ふ" },
              { "base": "えてるって" },
              { "base": "聞", "rt": "き" },
              { "base": "いたけど、" },
              { "base": "本当", "rt": "ほんとう" },
              { "base": "？" }
            ],
            "romaji": "Saikin, Indoneshia no kafe de shigoto suru hito ga fueteru tte kiita kedo, hontou?",
            "tokens": [
              { "surface": "最近", "reading": "さいきん", "romaji": "saikin", "dictId": "w_saikin", "ruby": [ { "base": "最近", "rt": "さいきん" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "インドネシア", "reading": "いんどねしあ", "romaji": "indoneshia", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "カフェ", "reading": "かふぇ", "romaji": "kafe", "dictId": "w_kafe" },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "仕事", "reading": "しごと", "romaji": "shigoto", "dictId": null, "ruby": [ { "base": "仕事", "rt": "しごと" } ] },
              { "surface": "する", "reading": "する", "romaji": "suru", "dictId": null },
              { "surface": "人", "reading": "ひと", "romaji": "hito", "dictId": null, "ruby": [ { "base": "人", "rt": "ひと" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "増えてる", "reading": "ふえてる", "romaji": "fueteru", "dictId": null, "ruby": [ { "base": "増", "rt": "ふ" }, { "base": "えてる" } ] },
              { "surface": "って", "reading": "って", "romaji": "tte", "dictId": null },
              { "surface": "聞いた", "reading": "きいた", "romaji": "kiita", "dictId": "w_kiku", "ruby": [ { "base": "聞", "rt": "き" }, { "base": "いた" } ] },
              { "surface": "けど", "reading": "けど", "romaji": "kedo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "本当", "reading": "ほんとう", "romaji": "hontou", "dictId": "w_hontou", "ruby": [ { "base": "本当", "rt": "ほんとう" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "聞きました→聞いた"
          ],
          "animeBridgeNote_en": "Use ために for an intentional goal and ように for a desired outcome.",
          "animeBridgeNote_id": "Kunci tata bahasa N3: 〜ために menempel pada kata kerja kehendak/tujuan sadar (shuuchuu suru tame ni = demi fokus), sedangkan 〜ように menempel pada bentuk potensial/keadaan (sugoseru you ni = agar bisa nyaman)."
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "Yes—as a result of remote work spreading, lots of people use cafes in order to focus.",
        "id": "Iya, karena remote work makin meluas, banyak yang pakai kafe biar bisa fokus kerja.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "はい、リモートワークが広まった結果、集中するためにカフェを使う人が多いんです。",
            "reading_kana": "はい、リモートワークがひろまったけっか、しゅうちゅうするためにカフェをつかうひとがおおいんです。",
            "ruby_segments": [
              { "base": "はい、リモートワークが" },
              { "base": "広", "rt": "ひろ" },
              { "base": "まった" },
              { "base": "結果", "rt": "けっか" },
              { "base": "、" },
              { "base": "集中", "rt": "しゅうちゅう" },
              { "base": "するためにカフェを" },
              { "base": "使", "rt": "つか" },
              { "base": "う" },
              { "base": "人", "rt": "ひと" },
              { "base": "が" },
              { "base": "多", "rt": "おお" },
              { "base": "いんです。" }
            ],
            "romaji": "Hai, rimooto waaku ga hiromatta kekka, shuuchuu suru tame ni kafe o tsukau hito ga ooi ndesu.",
            "tokens": [
              { "surface": "はい", "reading": "はい", "romaji": "hai", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "リモート", "reading": "りもーと", "romaji": "rimooto", "dictId": null },
              { "surface": "ワーク", "reading": "わーく", "romaji": "waaku", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "広まった", "reading": "ひろまった", "romaji": "hiromatta", "dictId": null, "ruby": [ { "base": "広", "rt": "ひろ" }, { "base": "まった" } ] },
              { "surface": "結果", "reading": "けっか", "romaji": "kekka", "dictId": null, "ruby": [ { "base": "結果", "rt": "けっか" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "集中", "reading": "しゅうちゅう", "romaji": "shuuchuu", "dictId": null, "ruby": [ { "base": "集中", "rt": "しゅうちゅう" } ] },
              { "surface": "する", "reading": "する", "romaji": "suru", "dictId": null },
              { "surface": "ため", "reading": "ため", "romaji": "tame", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "カフェ", "reading": "かふぇ", "romaji": "kafe", "dictId": "w_kafe" },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "使う", "reading": "つかう", "romaji": "tsukau", "dictId": null, "ruby": [ { "base": "使", "rt": "つか" }, { "base": "う" } ] },
              { "surface": "人", "reading": "ひと", "romaji": "hito", "dictId": null, "ruby": [ { "base": "人", "rt": "ひと" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "多い", "reading": "おおい", "romaji": "ooi", "dictId": null, "ruby": [ { "base": "多", "rt": "おお" }, { "base": "い" } ] },
              { "surface": "んです", "reading": "んです", "romaji": "ndesu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "うん、リモートワークが広まったせいか、集中するためにカフェを使う人が多いんだよね。",
            "reading_kana": "うん、リモートワークがひろまったせいか、しゅうちゅうするためにカフェをつかうひとがおおいんだよね。",
            "ruby_segments": [
              { "base": "うん、リモートワークが" },
              { "base": "広", "rt": "ひろ" },
              { "base": "まったせいか、" },
              { "base": "集中", "rt": "しゅうちゅう" },
              { "base": "するためにカフェを" },
              { "base": "使", "rt": "つか" },
              { "base": "う" },
              { "base": "人", "rt": "ひと" },
              { "base": "が" },
              { "base": "多", "rt": "おお" },
              { "base": "いんだよね。" }
            ],
            "romaji": "Un, rimooto waaku ga hiromatta sei ka, shuuchuu suru tame ni kafe o tsukau hito ga ooi nda yo ne.",
            "tokens": [
              { "surface": "うん", "reading": "うん", "romaji": "un", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "リモート", "reading": "りもーと", "romaji": "rimooto", "dictId": null },
              { "surface": "ワーク", "reading": "わーく", "romaji": "waaku", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "広まった", "reading": "ひろまった", "romaji": "hiromatta", "dictId": null, "ruby": [ { "base": "広", "rt": "ひろ" }, { "base": "まった" } ] },
              { "surface": "せい", "reading": "せい", "romaji": "sei", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "集中", "reading": "しゅうちゅう", "romaji": "shuuchuu", "dictId": null, "ruby": [ { "base": "集中", "rt": "しゅうちゅう" } ] },
              { "surface": "する", "reading": "する", "romaji": "suru", "dictId": null },
              { "surface": "ため", "reading": "ため", "romaji": "tame", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "カフェ", "reading": "かふぇ", "romaji": "kafe", "dictId": "w_kafe" },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "使う", "reading": "つかう", "romaji": "tsukau", "dictId": null, "ruby": [ { "base": "使", "rt": "つか" }, { "base": "う" } ] },
              { "surface": "人", "reading": "ひと", "romaji": "hito", "dictId": null, "ruby": [ { "base": "人", "rt": "ひと" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "多い", "reading": "おおい", "romaji": "ooi", "dictId": null, "ruby": [ { "base": "多", "rt": "おお" }, { "base": "い" } ] },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "多いんです→多いんだ"
          ],
          "animeBridgeNote_en": "Use ために for an intentional goal and ように for a desired outcome.",
          "animeBridgeNote_id": "Kunci tata bahasa N3: 〜ために menempel pada kata kerja kehendak/tujuan sadar (shuuchuu suru tame ni = demi fokus), sedangkan 〜ように menempel pada bentuk potensial/keadaan (sugoseru you ni = agar bisa nyaman)."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "Ah, I see! So that explains why so many cafes have great Wi-Fi and power outlets.",
        "id": "Oh pantas! Itu sebabnya banyak kafe yang fasilitas Wi-Fi dan colokannya lengkap ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "なるほど！だからWi-Fiや電源が充実しているお店が多いわけですね。",
            "reading_kana": "なるほど！だからわいふぁいやでんげんがじゅうじつしているおみせがおおいわけですね。",
            "ruby_segments": [
              { "base": "なるほど！だから" },
              { "base": "Wi-Fi", "rt": "わいふぁい" },
              { "base": "や" },
              { "base": "電源", "rt": "でんげん" },
              { "base": "が" },
              { "base": "充実", "rt": "じゅうじつ" },
              { "base": "しているお" },
              { "base": "店", "rt": "みせ" },
              { "base": "が" },
              { "base": "多", "rt": "おお" },
              { "base": "いわけですね。" }
            ],
            "romaji": "Naruhodo! Dakara waifai ya dengen ga juujitsu shite iru omise ga ooi wake desu ne.",
            "tokens": [
              { "surface": "なるほど", "reading": "なるほど", "romaji": "naruhodo", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "だから", "reading": "だから", "romaji": "dakara", "dictId": null },
              { "surface": "Wi-Fi", "reading": "わいふぁい", "romaji": "waifai", "dictId": null, "ruby": [ { "base": "Wi-Fi", "rt": "わいふぁい" } ] },
              { "surface": "や", "reading": "や", "romaji": "ya", "dictId": null },
              { "surface": "電源", "reading": "でんげん", "romaji": "dengen", "dictId": null, "ruby": [ { "base": "電源", "rt": "でんげん" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "充実", "reading": "じゅうじつ", "romaji": "juujitsu", "dictId": null, "ruby": [ { "base": "充実", "rt": "じゅうじつ" } ] },
              { "surface": "して", "reading": "して", "romaji": "shite", "dictId": null },
              { "surface": "いる", "reading": "いる", "romaji": "iru", "dictId": null },
              { "surface": "お店", "reading": "おみせ", "romaji": "omise", "dictId": null, "ruby": [ { "base": "お" }, { "base": "店", "rt": "みせ" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "多い", "reading": "おおい", "romaji": "ooi", "dictId": null, "ruby": [ { "base": "多", "rt": "おお" }, { "base": "い" } ] },
              { "surface": "わけ", "reading": "わけ", "romaji": "wake", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "なるほど！だからWi-Fiとか電源が充実してるお店が多いわけだね。",
            "reading_kana": "なるほど！だからわいふぁいとかでんげんがじゅうじつしてるおみせがおおいわけだね。",
            "ruby_segments": [
              { "base": "なるほど！だから" },
              { "base": "Wi-Fi", "rt": "わいふぁい" },
              { "base": "とか" },
              { "base": "電源", "rt": "でんげん" },
              { "base": "が" },
              { "base": "充実", "rt": "じゅうじつ" },
              { "base": "してるお" },
              { "base": "店", "rt": "みせ" },
              { "base": "が" },
              { "base": "多", "rt": "おお" },
              { "base": "いわけだね。" }
            ],
            "romaji": "Naruhodo! Dakara waifai toka dengen ga juujitsu shiteru omise ga ooi wake da ne.",
            "tokens": [
              { "surface": "なるほど", "reading": "なるほど", "romaji": "naruhodo", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "だから", "reading": "だから", "romaji": "dakara", "dictId": null },
              { "surface": "Wi-Fi", "reading": "わいふぁい", "romaji": "waifai", "dictId": null, "ruby": [ { "base": "Wi-Fi", "rt": "わいふぁい" } ] },
              { "surface": "とか", "reading": "とか", "romaji": "toka", "dictId": "w_toka" },
              { "surface": "電源", "reading": "でんげん", "romaji": "dengen", "dictId": null, "ruby": [ { "base": "電源", "rt": "でんげん" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "充実", "reading": "じゅうじつ", "romaji": "juujitsu", "dictId": null, "ruby": [ { "base": "充実", "rt": "じゅうじつ" } ] },
              { "surface": "してる", "reading": "してる", "romaji": "shiteru", "dictId": null },
              { "surface": "お店", "reading": "おみせ", "romaji": "omise", "dictId": null, "ruby": [ { "base": "お" }, { "base": "店", "rt": "みせ" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "多い", "reading": "おおい", "romaji": "ooi", "dictId": null, "ruby": [ { "base": "多", "rt": "おお" }, { "base": "い" } ] },
              { "surface": "わけ", "reading": "わけ", "romaji": "wake", "dictId": null },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "わけですね→わけだね"
          ],
          "animeBridgeNote_en": "Use ために for an intentional goal and ように for a desired outcome.",
          "animeBridgeNote_id": "Kunci tata bahasa N3: 〜ために menempel pada kata kerja kehendak/tujuan sadar (shuuchuu suru tame ni = demi fokus), sedangkan 〜ように menempel pada bentuk potensial/keadaan (sugoseru you ni = agar bisa nyaman)."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "Exactly. Seats are even made roomier so that people can stay comfortably for hours.",
        "id": "Betul. Supaya tetap nyaman meski duduk lama, kursinya juga dibuat lebih lega.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "そうなんです。長くいても快適に過ごせるように、席も広めに作られています。",
            "reading_kana": "そうなんです。ながくいてもかいてきにすごせるように、せきもひろめにつくられています。",
            "ruby_segments": [
              { "base": "そうなんです。" },
              { "base": "長", "rt": "なが" },
              { "base": "くいても" },
              { "base": "快適", "rt": "かいてき" },
              { "base": "に" },
              { "base": "過", "rt": "す" },
              { "base": "ごせるように、" },
              { "base": "席", "rt": "せき" },
              { "base": "も" },
              { "base": "広", "rt": "ひろ" },
              { "base": "めに" },
              { "base": "作", "rt": "つく" },
              { "base": "られています。" }
            ],
            "romaji": "Sou nandesu. Nagaku ite mo kaiteki ni sugoseru you ni, seki mo hirome ni tsukurarete imasu.",
            "tokens": [
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "なんです", "reading": "なんです", "romaji": "nandesu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "長く", "reading": "ながく", "romaji": "nagaku", "dictId": null, "ruby": [ { "base": "長", "rt": "なが" }, { "base": "く" } ] },
              { "surface": "いて", "reading": "いて", "romaji": "ite", "dictId": null },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "快適", "reading": "かいてき", "romaji": "kaiteki", "dictId": null, "ruby": [ { "base": "快適", "rt": "かいてき" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "過ごせる", "reading": "すごせる", "romaji": "sugoseru", "dictId": null, "ruby": [ { "base": "過", "rt": "す" }, { "base": "ごせる" } ] },
              { "surface": "よう", "reading": "よう", "romaji": "you", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "席", "reading": "せき", "romaji": "seki", "dictId": null, "ruby": [ { "base": "席", "rt": "せき" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "広め", "reading": "ひろめ", "romaji": "hirome", "dictId": null, "ruby": [ { "base": "広", "rt": "ひろ" }, { "base": "め" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "作られて", "reading": "つくられて", "romaji": "tsukurarete", "dictId": null, "ruby": [ { "base": "作", "rt": "つく" }, { "base": "られて" } ] },
              { "surface": "います", "reading": "います", "romaji": "imasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "そうなんだ。長くいても快適に過ごせるように、席も広めに作られてるよ。",
            "reading_kana": "そうなんだ。ながくいてもかいてきにすごせるように、せきもひろめにつくられてるよ。",
            "ruby_segments": [
              { "base": "そうなんだ。" },
              { "base": "長", "rt": "なが" },
              { "base": "くいても" },
              { "base": "快適", "rt": "かいてき" },
              { "base": "に" },
              { "base": "過", "rt": "す" },
              { "base": "ごせるように、" },
              { "base": "席", "rt": "せき" },
              { "base": "も" },
              { "base": "広", "rt": "ひろ" },
              { "base": "めに" },
              { "base": "作", "rt": "つく" },
              { "base": "られてるよ。" }
            ],
            "romaji": "Sou nanda. Nagaku ite mo kaiteki ni sugoseru you ni, seki mo hirome ni tsukurareteru yo.",
            "tokens": [
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "なんだ", "reading": "なんだ", "romaji": "nanda", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "長く", "reading": "ながく", "romaji": "nagaku", "dictId": null, "ruby": [ { "base": "長", "rt": "なが" }, { "base": "く" } ] },
              { "surface": "いて", "reading": "いて", "romaji": "ite", "dictId": null },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "快適", "reading": "かいてき", "romaji": "kaiteki", "dictId": null, "ruby": [ { "base": "快適", "rt": "かいてき" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "過ごせる", "reading": "すごせる", "romaji": "sugoseru", "dictId": null, "ruby": [ { "base": "過", "rt": "す" }, { "base": "ごせる" } ] },
              { "surface": "よう", "reading": "よう", "romaji": "you", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "席", "reading": "せき", "romaji": "seki", "dictId": null, "ruby": [ { "base": "席", "rt": "せき" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "広め", "reading": "ひろめ", "romaji": "hirome", "dictId": null, "ruby": [ { "base": "広", "rt": "ひろ" }, { "base": "め" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "作られてる", "reading": "つくられてる", "romaji": "tsukurareteru", "dictId": null, "ruby": [ { "base": "作", "rt": "つく" }, { "base": "られてる" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "られています→られてる"
          ],
          "animeBridgeNote_en": "Use ために for an intentional goal and ように for a desired outcome.",
          "animeBridgeNote_id": "Kunci tata bahasa N3: 〜ために menempel pada kata kerja kehendak/tujuan sadar (shuuchuu suru tame ni = demi fokus), sedangkan 〜ように menempel pada bentuk potensial/keadaan (sugoseru you ni = agar bisa nyaman)."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n3-02",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": true,
      "maxTurns": 10,
      "mission_en": "Explain why people in Indonesia work from cafés.",
      "mission_id": "Jelaskan kenapa banyak orang di Indonesia bekerja dari kafe.",
      "checklist_en": [
        "Explain the purpose",
        "Explain how the design helps",
        "Compare your local cafés"
      ],
      "checklist_id": [
        "Jelaskan tujuannya",
        "Jelaskan manfaat desainnya",
        "Bandingkan kafe di daerahmu"
      ],
      "compressedSystemPrompt_en": "Role: Yui (curious Japanese coworker interested in Indonesia). Level: JLPT N3. Ask learner to explain an Indonesian daily habit, food, or work-from-cafe trend using ~tame ni, ~you ni, and respond with 'dakara ~wake desu ne'. Keep JA <= 2 sentences. Strict pipe format.",
      "openingTurn": {
        "teineigo": {
          "ja": "最近、インドネシアのカフェで仕事をする人が増えていると聞きましたが、本当ですか。",
          "reading_kana": "さいきん、インドネシアのカフェでしごとをするひとがふえているとききましたが、ほんとうですか。",
          "romaji": "Saikin, Indoneshia no kafe de shigoto o suru hito ga fuete iru to kikimashita ga, hontou desu ka.",
          "en": "I heard more people in Indonesia are working from cafes lately—is that true?",
          "id": "Dengar-dengar belakangan makin banyak orang kerja dari kafe di Indonesia, beneran?",
          "fix": "ok",
          "tip": "Use ために for an intentional goal and ように for a desired outcome.",
          "next": "Explain the purpose"
        },
        "futsuukei": {
          "ja": "最近、インドネシアのカフェで仕事する人が増えてるって聞いたけど、本当？",
          "reading_kana": "さいきん、インドネシアのカフェでしごとするひとがふえてるってきいたけど、ほんとう？",
          "romaji": "Saikin, Indoneshia no kafe de shigoto suru hito ga fueteru tte kiita kedo, hontou?",
          "en": "I heard more people in Indonesia are working from cafes lately—is that true?",
          "id": "Dengar-dengar belakangan makin banyak orang kerja dari kafe di Indonesia, beneran?",
          "fix": "ok",
          "tip": "Use ために for an intentional goal and ように for a desired outcome.",
          "next": "Explain the purpose"
        }
      },
      "fallbackTree": {
        "startNodeId": "n3_02_t1",
        "nodes": {
          "n3_02_t1": {
            "nodeId": "n3_02_t1",
            "turnIndex": 1,
            "promptCue_en": "Explain the purpose",
            "promptCue_id": "Jelaskan tujuannya",
            "options": [
              {
                "id": "n3_02_t1_polite",
                "userPrompt_ja": "はい、リモートワークが広まった結果、集中するためにカフェを使う人が多いんです。",
                "userPrompt_romaji": "Hai, rimooto waaku ga hiromatta kekka, shuuchuu suru tame ni kafe o tsukau hito ga ooi ndesu.",
                "userPrompt_en": "Yes—as a result of remote work spreading, lots of people use cafes in order to focus.",
                "userPrompt_id": "Iya, karena remote work makin meluas, banyak yang pakai kafe biar bisa fokus kerja.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "なるほど！だからWi-Fiや電源が充実しているお店が多いわけですね。",
                  "reading_kana": "なるほど！だからわいふぁいやでんげんがじゅうじつしているおみせがおおいわけですね。",
                  "romaji": "Naruhodo! Dakara waifai ya dengen ga juujitsu shite iru omise ga ooi wake desu ne.",
                  "en": "Ah, I see! So that explains why so many cafes have great Wi-Fi and power outlets.",
                  "id": "Oh pantas! Itu sebabnya banyak kafe yang fasilitas Wi-Fi dan colokannya lengkap ya.",
                  "fix": "ok",
                  "tip": "ために states the purpose of working at a café.",
                  "next": "Explain how the design helps"
                },
                "nextNodeId": "n3_02_t2"
              },
              {
                "id": "n3_02_t1_casual",
                "userPrompt_ja": "うん、リモートワークが広まったせいか、集中するためにカフェを使う人が多いんだよね。",
                "userPrompt_romaji": "Un, rimooto waaku ga hiromatta sei ka, shuuchuu suru tame ni kafe o tsukau hito ga ooi nda yo ne.",
                "userPrompt_en": "Yes—as a result of remote work spreading, lots of people use cafes in order to focus.",
                "userPrompt_id": "Iya, karena remote work makin meluas, banyak yang pakai kafe biar bisa fokus kerja.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "なるほど！だからWi-Fiや電源が充実しているお店が多いわけですね。",
                  "reading_kana": "なるほど！だからわいふぁいやでんげんがじゅうじつしているおみせがおおいわけですね。",
                  "romaji": "Naruhodo! Dakara waifai ya dengen ga juujitsu shite iru omise ga ooi wake desu ne.",
                  "en": "Ah, I see! So that explains why so many cafes have great Wi-Fi and power outlets.",
                  "id": "Oh pantas! Itu sebabnya banyak kafe yang fasilitas Wi-Fi dan colokannya lengkap ya.",
                  "fix": "ok",
                  "tip": "Use ために for an intentional goal and ように for a desired outcome.",
                  "next": "Explain how the design helps"
                },
                "nextNodeId": "n3_02_t2"
              }
            ]
          },
          "n3_02_t2": {
            "nodeId": "n3_02_t2",
            "turnIndex": 2,
            "promptCue_en": "Explain how the design helps",
            "promptCue_id": "Jelaskan manfaat desainnya",
            "options": [
              {
                "id": "n3_02_t2_polite",
                "userPrompt_ja": "そうなんです。長くいても快適に過ごせるように、席も広めに作られています。",
                "userPrompt_romaji": "Sou nandesu. Nagaku ite mo kaiteki ni sugoseru you ni, seki mo hirome ni tsukurarete imasu.",
                "userPrompt_en": "Exactly. Seats are even made roomier so that people can stay comfortably for hours.",
                "userPrompt_id": "Betul. Supaya tetap nyaman meski duduk lama, kursinya juga dibuat lebih lega.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "日本と比べてどうですか。",
                  "reading_kana": "にほんとくらべてどうですか。",
                  "romaji": "Nihon to kurabete dou desu ka.",
                  "en": "How does it compare with Japan?",
                  "id": "Bagaimana kalau dibandingkan dengan Jepang?",
                  "fix": "ok",
                  "tip": "ように introduces the intended result of the design.",
                  "next": "Compare your local cafés"
                },
                "nextNodeId": "n3_02_t3"
              },
              {
                "id": "n3_02_t2_casual",
                "userPrompt_ja": "そうなんだ。長くいても快適に過ごせるように、席も広めに作られてるよ。",
                "userPrompt_romaji": "Sou nanda. Nagaku ite mo kaiteki ni sugoseru you ni, seki mo hirome ni tsukurareteru yo.",
                "userPrompt_en": "Exactly. Seats are even made roomier so that people can stay comfortably for hours.",
                "userPrompt_id": "Betul. Supaya tetap nyaman meski duduk lama, kursinya juga dibuat lebih lega.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "日本と比べてどうですか。",
                  "reading_kana": "にほんとくらべてどうですか。",
                  "romaji": "Nihon to kurabete dou desu ka.",
                  "en": "How does it compare with Japan?",
                  "id": "Bagaimana kalau dibandingkan dengan Jepang?",
                  "fix": "ok",
                  "tip": "Use ために for an intentional goal and ように for a desired outcome.",
                  "next": "Compare your local cafés"
                },
                "nextNodeId": "n3_02_t3"
              }
            ]
          },
          "n3_02_t3": {
            "nodeId": "n3_02_t3",
            "turnIndex": 3,
            "promptCue_en": "Compare your local cafés",
            "promptCue_id": "Bandingkan kafe di daerahmu",
            "options": [
              {
                "id": "n3_02_t3_polite",
                "userPrompt_ja": "日本に比べて、近所のカフェは広いです。",
                "userPrompt_romaji": "Nihon ni kurabete, kinjo no kafe wa hiroi desu.",
                "userPrompt_en": "The cafés near me are bigger than those in Japan.",
                "userPrompt_id": "Kafe di dekat rumahku lebih luas dibandingkan di Jepang.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "一度行ってみたいです。",
                  "reading_kana": "いちどいってみたいです。",
                  "romaji": "Ichido itte mitai desu.",
                  "en": "I'd love to visit one.",
                  "id": "Aku ingin coba ke sana.",
                  "fix": "ok",
                  "tip": "に比べて marks the point of comparison.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              },
              {
                "id": "n3_02_t3_casual",
                "userPrompt_ja": "日本に比べて、近所のカフェは広いよ。",
                "userPrompt_romaji": "Nihon ni kurabete, kinjo no kafe wa hiroi yo.",
                "userPrompt_en": "The cafés near me are bigger than those in Japan.",
                "userPrompt_id": "Kafe di dekat rumahku lebih luas dibandingkan di Jepang.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "一度行ってみたいです。",
                  "reading_kana": "いちどいってみたいです。",
                  "romaji": "Ichido itte mitai desu.",
                  "en": "I'd love to visit one.",
                  "id": "Aku ingin coba ke sana.",
                  "fix": "ok",
                  "tip": "Use ために for an intentional goal and ように for a desired outcome.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              }
            ]
          }
        },
        "completionMessage_en": "You explained a work habit and compared local cafés.",
        "completionMessage_id": "Kamu sudah menjelaskan kebiasaan bekerja dan membandingkan kafe."
      }
    },
    "starterSrsPhrases": [
      {
        "id": "srs-n3-02-01",
        "lesson_id": "n3-02",
        "jlpt_level": "N3",
        "surface_ja": "〜ために",
        "reading": "〜ために",
        "romaji": "~tame ni",
        "gloss_en": "In order to…",
        "gloss_id": "Untuk…",
        "register_note": "Use ために for an intentional goal and ように for a desired outcome.",
        "example_ja": "はい、リモートワークが広まった結果、集中するためにカフェを使う人が多いんです。",
        "example_id": "Iya, karena remote work makin meluas, banyak yang pakai kafe biar bisa fokus kerja."
      },
      {
        "id": "srs-n3-02-02",
        "lesson_id": "n3-02",
        "jlpt_level": "N3",
        "surface_ja": "〜ように",
        "reading": "〜ように",
        "romaji": "~you ni",
        "gloss_en": "So that…",
        "gloss_id": "Agar…",
        "register_note": "Use ために for an intentional goal and ように for a desired outcome.",
        "example_ja": "そうなんです。長くいても快適に過ごせるように、席も広めに作られています。",
        "example_id": "Betul. Supaya tetap nyaman meski duduk lama, kursinya juga dibuat lebih lega."
      },
      {
        "id": "srs-n3-02-03",
        "lesson_id": "n3-02",
        "jlpt_level": "N3",
        "surface_ja": "〜わけですね",
        "reading": "〜わけですね",
        "romaji": "~wake desu ne",
        "gloss_en": "That explains why…",
        "gloss_id": "Pantas saja…",
        "register_note": "Use ために for an intentional goal and ように for a desired outcome.",
        "example_ja": "なるほど！だからWi-Fiや電源が充実しているお店が多いわけですね。",
        "example_id": "Oh pantas! Itu sebabnya banyak kafe yang fasilitas Wi-Fi dan colokannya lengkap ya."
      }
    ]
  },
  {
    ...catalog['n3-03'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "ナディア",
        "name_romaji": "Nadia",
        "role_en": "Coordinator",
        "role_id": "Koordinator",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1.05,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "佐藤さん",
        "name_romaji": "Satou-san",
        "role_en": "Partner",
        "role_id": "Rekan",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1.05,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "B",
        "en": "Nadia, I thought next Monday was the deadline—was I mistaken?",
        "id": "Nadia, kirain tenggatnya hari Senin depan, salah ya?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "ナディアさん、来週の月曜日が締め切りだと思っていたのですが、違いましたか。",
            "reading_kana": "ナディアさん、らいしゅうのげつようびがしめきりだとおもっていたのですが、ちがいましたか。",
            "ruby_segments": [
              { "base": "ナディアさん、" },
              { "base": "来週", "rt": "らいしゅう" },
              { "base": "の" },
              { "base": "月曜日", "rt": "げつようび" },
              { "base": "が" },
              { "base": "締", "rt": "し" },
              { "base": "め" },
              { "base": "切", "rt": "き" },
              { "base": "りだと" },
              { "base": "思", "rt": "おも" },
              { "base": "っていたのですが、" },
              { "base": "違", "rt": "ちが" },
              { "base": "いましたか。" }
            ],
            "romaji": "Nadia-san, raishuu no getsuyoubi ga shimekiri da to omotte ita no desu ga, chigaimashita ka.",
            "tokens": [
              { "surface": "ナディア", "reading": "なでぃあ", "romaji": "nadia", "dictId": null },
              { "surface": "さん", "reading": "さん", "romaji": "san", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "来週", "reading": "らいしゅう", "romaji": "raishuu", "dictId": null, "ruby": [ { "base": "来週", "rt": "らいしゅう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "月曜日", "reading": "げつようび", "romaji": "getsuyoubi", "dictId": null, "ruby": [ { "base": "月曜日", "rt": "げつようび" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "締め切り", "reading": "しめきり", "romaji": "shimekiri", "dictId": null, "ruby": [ { "base": "締", "rt": "し" }, { "base": "め" }, { "base": "切", "rt": "き" }, { "base": "り" } ] },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "思って", "reading": "おもって", "romaji": "omotte", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "って" } ] },
              { "surface": "いた", "reading": "いた", "romaji": "ita", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "違いました", "reading": "ちがいました", "romaji": "chigaimashita", "dictId": null, "ruby": [ { "base": "違", "rt": "ちが" }, { "base": "いました" } ] },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ナディア、来週の月曜が締め切りだと思ってたんだけど、違った？",
            "reading_kana": "ナディア、らいしゅうのげつようがしめきりだとおもってたんだけど、ちがった？",
            "ruby_segments": [
              { "base": "ナディア、" },
              { "base": "来週", "rt": "らいしゅう" },
              { "base": "の" },
              { "base": "月曜", "rt": "げつよう" },
              { "base": "が" },
              { "base": "締", "rt": "し" },
              { "base": "め" },
              { "base": "切", "rt": "き" },
              { "base": "りだと" },
              { "base": "思", "rt": "おも" },
              { "base": "ってたんだけど、" },
              { "base": "違", "rt": "ちが" },
              { "base": "った？" }
            ],
            "romaji": "Nadia, raishuu no getsuyou ga shimekiri da to omotteta nda kedo, chigatta?",
            "tokens": [
              { "surface": "ナディア", "reading": "なでぃあ", "romaji": "nadia", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "来週", "reading": "らいしゅう", "romaji": "raishuu", "dictId": null, "ruby": [ { "base": "来週", "rt": "らいしゅう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "月曜", "reading": "げつよう", "romaji": "getsuyou", "dictId": null, "ruby": [ { "base": "月曜", "rt": "げつよう" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "締め切り", "reading": "しめきり", "romaji": "shimekiri", "dictId": null, "ruby": [ { "base": "締", "rt": "し" }, { "base": "め" }, { "base": "切", "rt": "き" }, { "base": "り" } ] },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "思ってた", "reading": "おもってた", "romaji": "omotteta", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "ってた" } ] },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "けど", "reading": "けど", "romaji": "kedo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "違った", "reading": "ちがった", "romaji": "chigatta", "dictId": null, "ruby": [ { "base": "違", "rt": "ちが" }, { "base": "った" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "思っていた→思ってた"
          ],
          "animeBridgeNote_en": "Take responsibility with 私の伝え方 before proposing a compromise.",
          "animeBridgeNote_id": "Mengakhiri kalimat dengan 〜と思っていたのですが memberi ruang halus bagi lawan bicara untuk meluruskan tanpa merasa dituduh."
        }
      },
      {
        "turnNo": 2,
        "speakerId": "A",
        "en": "I'm really sorry. It looks like my unclear wording caused a misunderstanding.",
        "id": "Maaf banget. Sepertinya cara penyampaian saya kurang jelas sampai bikin salah paham.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "申し訳ありません。私の伝え方が悪かったせいで、誤解させてしまったようです。",
            "reading_kana": "もうしわけありません。わたしのつたえかたがわるかったせいで、ごかいさせてしまったようです。",
            "ruby_segments": [
              { "base": "申", "rt": "もう" },
              { "base": "し" },
              { "base": "訳", "rt": "わけ" },
              { "base": "ありません。" },
              { "base": "私", "rt": "わたし" },
              { "base": "の" },
              { "base": "伝", "rt": "つた" },
              { "base": "え" },
              { "base": "方", "rt": "かた" },
              { "base": "が" },
              { "base": "悪", "rt": "わる" },
              { "base": "かったせいで、" },
              { "base": "誤解", "rt": "ごかい" },
              { "base": "させてしまったようです。" }
            ],
            "romaji": "Moushiwake arimasen. Watashi no tsutaekata ga warukatta sei de, gokai sasete shimatta you desu.",
            "tokens": [
              { "surface": "申し訳ありません", "reading": "もうしわけありません", "romaji": "moushiwake arimasen", "dictId": "w_moushiwake", "ruby": [ { "base": "申", "rt": "もう" }, { "base": "し" }, { "base": "訳", "rt": "わけ" }, { "base": "ありません" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "私", "reading": "わたし", "romaji": "watashi", "dictId": "w_watashi", "ruby": [ { "base": "私", "rt": "わたし" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "伝え方", "reading": "つたえかた", "romaji": "tsutaekata", "dictId": "w_tsutaekata", "ruby": [ { "base": "伝", "rt": "つた" }, { "base": "え" }, { "base": "方", "rt": "かた" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "悪かった", "reading": "わるかった", "romaji": "warukatta", "dictId": null, "ruby": [ { "base": "悪", "rt": "わる" }, { "base": "かった" } ] },
              { "surface": "せいで", "reading": "せいで", "romaji": "sei de", "dictId": "w_sei_de" },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "誤解", "reading": "ごかい", "romaji": "gokai", "dictId": "w_gokai", "ruby": [ { "base": "誤解", "rt": "ごかい" } ] },
              { "surface": "させてしまった", "reading": "させてしまった", "romaji": "sasete shimatta", "dictId": null },
              { "surface": "ようです", "reading": "ようです", "romaji": "you desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ごめん！私の伝え方が悪くて、誤解させちゃったみたい。",
            "reading_kana": "ごめん！わたしのつたえかたがわるくて、ごかいさせちゃったみたい。",
            "ruby_segments": [
              { "base": "ごめん！" },
              { "base": "私", "rt": "わたし" },
              { "base": "の" },
              { "base": "伝", "rt": "つた" },
              { "base": "え" },
              { "base": "方", "rt": "かた" },
              { "base": "が" },
              { "base": "悪", "rt": "わる" },
              { "base": "くて、" },
              { "base": "誤解", "rt": "ごかい" },
              { "base": "させちゃったみたい。" }
            ],
            "romaji": "Gomen! Watashi no tsutaekata ga warukute, gokai sasechatta mitai.",
            "tokens": [
              { "surface": "ごめん", "reading": "ごめん", "romaji": "gomen", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "私", "reading": "わたし", "romaji": "watashi", "dictId": "w_watashi", "ruby": [ { "base": "私", "rt": "わたし" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "伝え方", "reading": "つたえかた", "romaji": "tsutaekata", "dictId": "w_tsutaekata", "ruby": [ { "base": "伝", "rt": "つた" }, { "base": "え" }, { "base": "方", "rt": "かた" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "悪くて", "reading": "わるくて", "romaji": "warukute", "dictId": null, "ruby": [ { "base": "悪", "rt": "わる" }, { "base": "くて" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "誤解", "reading": "ごかい", "romaji": "gokai", "dictId": "w_gokai", "ruby": [ { "base": "誤解", "rt": "ごかい" } ] },
              { "surface": "させちゃった", "reading": "させちゃった", "romaji": "sasechatta", "dictId": null },
              { "surface": "みたい", "reading": "みたい", "romaji": "mitai", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "anime-caution",
          "keyTransformations": [
            "申し訳ありません→ごめん"
          ],
          "animeBridgeNote_en": "Take responsibility with 私の伝え方 before proposing a compromise.",
          "animeBridgeNote_id": "Etika kerja Jepang: Jangan bilang 佐藤さんの勘違いですよ (\"Anda salah paham!\"). Ambil sebagian tanggung jawab (私の伝え方が悪かったせいで) supaya konflik langsung cair."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "B",
        "en": "Not at all, I should have confirmed earlier too. When is the actual final deadline?",
        "id": "Nggak apa-apa, saya juga harusnya cek lebih awal. Tenggat akhirnya kapan ya?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "いえいえ、こちらも早めに確認すればよかったです。最終締め切りはいつですか。",
            "reading_kana": "いえいえ、こちらもはやめにかくにんすればよかったです。さいしゅうしめきりはいつですか。",
            "ruby_segments": [
              { "base": "いえいえ、こちらも" },
              { "base": "早", "rt": "はや" },
              { "base": "めに" },
              { "base": "確認", "rt": "かくにん" },
              { "base": "すればよかったです。" },
              { "base": "最終", "rt": "さいしゅう" },
              { "base": "締", "rt": "し" },
              { "base": "め" },
              { "base": "切", "rt": "き" },
              { "base": "りはいつですか。" }
            ],
            "romaji": "Ieie, kochira mo hayame ni kakunin sureba yokatta desu. Saishuu shimekiri wa itsu desu ka.",
            "tokens": [
              { "surface": "いえいえ", "reading": "いえいえ", "romaji": "ieie", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "こちら", "reading": "こちら", "romaji": "kochira", "dictId": null },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "早め", "reading": "はやめ", "romaji": "hayame", "dictId": null, "ruby": [ { "base": "早", "rt": "はや" }, { "base": "め" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "確認", "reading": "かくにん", "romaji": "kakunin", "dictId": "w_kakunin", "ruby": [ { "base": "確認", "rt": "かくにん" } ] },
              { "surface": "すれば", "reading": "すれば", "romaji": "sureba", "dictId": null },
              { "surface": "よかった", "reading": "よかった", "romaji": "yokatta", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "最終", "reading": "さいしゅう", "romaji": "saishuu", "dictId": null, "ruby": [ { "base": "最終", "rt": "さいしゅう" } ] },
              { "surface": "締め切り", "reading": "しめきり", "romaji": "shimekiri", "dictId": null, "ruby": [ { "base": "締", "rt": "し" }, { "base": "め" }, { "base": "切", "rt": "き" }, { "base": "り" } ] },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "いつ", "reading": "いつ", "romaji": "itsu", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "いやいや、こっちも早めに確認すればよかったよ。本当の締め切りっていつ？",
            "reading_kana": "いやいや、こっちもはやめにかくにんすればよかったよ。ほんとうのしめきりっていつ？",
            "ruby_segments": [
              { "base": "いやいや、こっちも" },
              { "base": "早", "rt": "はや" },
              { "base": "めに" },
              { "base": "確認", "rt": "かくにん" },
              { "base": "すればよかったよ。" },
              { "base": "本当", "rt": "ほんとう" },
              { "base": "の" },
              { "base": "締", "rt": "し" },
              { "base": "め" },
              { "base": "切", "rt": "き" },
              { "base": "りっていつ？" }
            ],
            "romaji": "Iyaiya, kocchi mo hayame ni kakunin sureba yokatta yo. Hontou no shimekiri tte itsu?",
            "tokens": [
              { "surface": "いやいや", "reading": "いやいや", "romaji": "iyaiya", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "こっち", "reading": "こっち", "romaji": "kocchi", "dictId": null },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "早め", "reading": "はやめ", "romaji": "hayame", "dictId": null, "ruby": [ { "base": "早", "rt": "はや" }, { "base": "め" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "確認", "reading": "かくにん", "romaji": "kakunin", "dictId": "w_kakunin", "ruby": [ { "base": "確認", "rt": "かくにん" } ] },
              { "surface": "すれば", "reading": "すれば", "romaji": "sureba", "dictId": null },
              { "surface": "よかった", "reading": "よかった", "romaji": "yokatta", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "本当", "reading": "ほんとう", "romaji": "hontou", "dictId": "w_hontou", "ruby": [ { "base": "本当", "rt": "ほんとう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "締め切り", "reading": "しめきり", "romaji": "shimekiri", "dictId": null, "ruby": [ { "base": "締", "rt": "し" }, { "base": "め" }, { "base": "切", "rt": "き" }, { "base": "り" } ] },
              { "surface": "って", "reading": "って", "romaji": "tte", "dictId": null },
              { "surface": "いつ", "reading": "いつ", "romaji": "itsu", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "いつですか→いつ"
          ],
          "animeBridgeNote_en": "Take responsibility with 私の伝え方 before proposing a compromise.",
          "animeBridgeNote_id": "Pola N3 〜ばよかった (\"seharusnya dulu ~\") menunjukkan sikap kooperatif dan dewasa."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "A",
        "en": "It's this Friday, though it's not that I expect you to finish everything immediately.",
        "id": "Hari Jumat minggu ini sih, tapi bukan berarti harus langsung beres semua sekarang kok.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "今週の金曜日なのですが、すぐに全部終わらせてほしいというわけではないんです。",
            "reading_kana": "こんしゅうのきんようびなのですが、すぐにぜんぶおわらせてほしいというわけではないんです。",
            "ruby_segments": [
              { "base": "今週", "rt": "こんしゅう" },
              { "base": "の" },
              { "base": "金曜日", "rt": "きんようび" },
              { "base": "なのですが、すぐに" },
              { "base": "全部", "rt": "ぜんぶ" },
              { "base": "終", "rt": "お" },
              { "base": "わらせてほしいというわけではないんです。" }
            ],
            "romaji": "Konshuu no kin'youbi na no desu ga, sugu ni zenbu owarasete hoshii to iu wake de wa nai ndesu.",
            "tokens": [
              { "surface": "今週", "reading": "こんしゅう", "romaji": "konshuu", "dictId": null, "ruby": [ { "base": "今週", "rt": "こんしゅう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "金曜日", "reading": "きんようび", "romaji": "kin'youbi", "dictId": null, "ruby": [ { "base": "金曜日", "rt": "きんようび" } ] },
              { "surface": "な", "reading": "な", "romaji": "na", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "すぐ", "reading": "すぐ", "romaji": "sugu", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "全部", "reading": "ぜんぶ", "romaji": "zenbu", "dictId": null, "ruby": [ { "base": "全部", "rt": "ぜんぶ" } ] },
              { "surface": "終わらせて", "reading": "おわらせて", "romaji": "owarasete", "dictId": null, "ruby": [ { "base": "終", "rt": "お" }, { "base": "わらせて" } ] },
              { "surface": "ほしい", "reading": "ほしい", "romaji": "hoshii", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "いう", "reading": "いう", "romaji": "iu", "dictId": null },
              { "surface": "わけ", "reading": "わけ", "romaji": "wake", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "ない", "reading": "ない", "romaji": "nai", "dictId": null },
              { "surface": "んです", "reading": "んです", "romaji": "ndesu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "今週の金曜なんだけど、いきなり全部終わらせてほしいってわけじゃないんだ。",
            "reading_kana": "こんしゅうのきんようなんだけど、いきなりぜんぶおわらせてほしいってわけじゃないんだ。",
            "ruby_segments": [
              { "base": "今週", "rt": "こんしゅう" },
              { "base": "の" },
              { "base": "金曜", "rt": "きんよう" },
              { "base": "なんだけど、いきなり" },
              { "base": "全部", "rt": "ぜんぶ" },
              { "base": "終", "rt": "お" },
              { "base": "わらせてほしいってわけじゃないんだ。" }
            ],
            "romaji": "Konshuu no kin'you nanda kedo, ikinari zenbu owarasete hoshii tte wake janai nda.",
            "tokens": [
              { "surface": "今週", "reading": "こんしゅう", "romaji": "konshuu", "dictId": null, "ruby": [ { "base": "今週", "rt": "こんしゅう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "金曜", "reading": "きんよう", "romaji": "kin'you", "dictId": null, "ruby": [ { "base": "金曜", "rt": "きんよう" } ] },
              { "surface": "なんだ", "reading": "なんだ", "romaji": "nanda", "dictId": null },
              { "surface": "けど", "reading": "けど", "romaji": "kedo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "いきなり", "reading": "いきなり", "romaji": "ikinari", "dictId": null },
              { "surface": "全部", "reading": "ぜんぶ", "romaji": "zenbu", "dictId": null, "ruby": [ { "base": "全部", "rt": "ぜんぶ" } ] },
              { "surface": "終わらせて", "reading": "おわらせて", "romaji": "owarasete", "dictId": null, "ruby": [ { "base": "終", "rt": "お" }, { "base": "わらせて" } ] },
              { "surface": "ほしい", "reading": "ほしい", "romaji": "hoshii", "dictId": null },
              { "surface": "って", "reading": "って", "romaji": "tte", "dictId": null },
              { "surface": "わけ", "reading": "わけ", "romaji": "wake", "dictId": null },
              { "surface": "じゃない", "reading": "じゃない", "romaji": "janai", "dictId": null },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "friends-only",
          "keyTransformations": [
            "わけではない→わけじゃない"
          ],
          "animeBridgeNote_en": "Take responsibility with 私の伝え方 before proposing a compromise.",
          "animeBridgeNote_id": "Pola N3 kunci: 〜というわけではない (\"bukan berarti ~\") menjadi 〜ってわけじゃない dalam obrolan kasual."
        }
      },
      {
        "turnNo": 5,
        "speakerId": "A",
        "en": "I hate to trouble you, but if you could share even just a rough draft by Friday, it would really help.",
        "id": "Maaf merepotkan, tapi kalau sebelum Jumat bisa kirim draf kasarnya dulu saja, itu sudah sangat membantu.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "恐れ入りますが、金曜日までに下書きだけでも共有していただけると助かります。",
            "reading_kana": "おそれいりますが、きんようびまでにしたがきだけでもきょうゆうしていただけるとたすかります。",
            "ruby_segments": [
              { "base": "恐", "rt": "おそ" },
              { "base": "れ" },
              { "base": "入", "rt": "い" },
              { "base": "りますが、" },
              { "base": "金曜日", "rt": "きんようび" },
              { "base": "までに" },
              { "base": "下書", "rt": "したが" },
              { "base": "きだけでも" },
              { "base": "共有", "rt": "きょうゆう" },
              { "base": "していただけると" },
              { "base": "助", "rt": "たす" },
              { "base": "かります。" }
            ],
            "romaji": "Osoreirimasu ga, kin'youbi made ni shitagaki dake demo kyouyuu shite itadakeru to tasukarimasu.",
            "tokens": [
              { "surface": "恐れ入りますが", "reading": "おそれいりますが", "romaji": "osoreirimasu ga", "dictId": "w_osoreirimasu", "ruby": [ { "base": "恐", "rt": "おそ" }, { "base": "れ" }, { "base": "入", "rt": "い" }, { "base": "りますが" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "金曜日", "reading": "きんようび", "romaji": "kin'youbi", "dictId": null, "ruby": [ { "base": "金曜日", "rt": "きんようび" } ] },
              { "surface": "までに", "reading": "までに", "romaji": "made ni", "dictId": "w_made_ni" },
              { "surface": "下書き", "reading": "したがき", "romaji": "shitagaki", "dictId": "w_shitagaki", "ruby": [ { "base": "下書", "rt": "したが" }, { "base": "き" } ] },
              { "surface": "だけでも", "reading": "だけでも", "romaji": "dake demo", "dictId": null },
              { "surface": "共有", "reading": "きょうゆう", "romaji": "kyouyuu", "dictId": "w_kyouyuu", "ruby": [ { "base": "共有", "rt": "きょうゆう" } ] },
              { "surface": "していただけると", "reading": "していただけると", "romaji": "shite itadakeru to", "dictId": null },
              { "surface": "助かります", "reading": "たすかります", "romaji": "tasukarimasu", "dictId": "w_tasukaru", "ruby": [ { "base": "助", "rt": "たす" }, { "base": "かります" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "悪いんだけど、金曜までに下書きだけでも見せてくれると助かるな。",
            "reading_kana": "わるいんだけど、きんようまでにしたがきだけでもみせてくれるとたすかるな。",
            "ruby_segments": [
              { "base": "悪", "rt": "わる" },
              { "base": "いんだけど、" },
              { "base": "金曜", "rt": "きんよう" },
              { "base": "までに" },
              { "base": "下書", "rt": "したが" },
              { "base": "きだけでも" },
              { "base": "見", "rt": "み" },
              { "base": "せてくれると" },
              { "base": "助", "rt": "たす" },
              { "base": "かるな。" }
            ],
            "romaji": "Warui nda kedo, kin'you made ni shitagaki dake demo misete kureru to tasukaru na.",
            "tokens": [
              { "surface": "悪い", "reading": "わるい", "romaji": "warui", "dictId": null, "ruby": [ { "base": "悪", "rt": "わる" }, { "base": "い" } ] },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "けど", "reading": "けど", "romaji": "kedo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "金曜", "reading": "きんよう", "romaji": "kin'you", "dictId": null, "ruby": [ { "base": "金曜", "rt": "きんよう" } ] },
              { "surface": "まで", "reading": "まで", "romaji": "made", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "下書き", "reading": "したがき", "romaji": "shitagaki", "dictId": "w_shitagaki", "ruby": [ { "base": "下書", "rt": "したが" }, { "base": "き" } ] },
              { "surface": "だけ", "reading": "だけ", "romaji": "dake", "dictId": null },
              { "surface": "でも", "reading": "でも", "romaji": "demo", "dictId": null },
              { "surface": "見せて", "reading": "みせて", "romaji": "misete", "dictId": null, "ruby": [ { "base": "見", "rt": "み" }, { "base": "せて" } ] },
              { "surface": "くれる", "reading": "くれる", "romaji": "kureru", "dictId": null },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "助かる", "reading": "たすかる", "romaji": "tasukaru", "dictId": "w_tasukaru", "ruby": [ { "base": "助", "rt": "たす" }, { "base": "かる" } ] },
              { "surface": "な", "reading": "な", "romaji": "na", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "恐れ入りますが→悪いんだけど"
          ],
          "animeBridgeNote_en": "Take responsibility with 私の伝え方 before proposing a compromise.",
          "animeBridgeNote_id": "恐れ入りますが (kushon kotoba formal) + 〜ていただけると助かります adalah formula negosiasi paling ampuh di Jepang."
        }
      },
      {
        "turnNo": 6,
        "speakerId": "B",
        "en": "I can make that work! I'll send the draft Friday morning and turn in the final version on Monday.",
        "id": "Kalau begitu bisa diatur! Jumat pagi saya kirim drafnya, lalu Senin saya serahkan versi finalnya ya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "それなら調整できます。金曜日の午前中にお送りして、月曜日に完成版を出しますね。",
            "reading_kana": "それならちょうせいできます。きんようびのごぜんちゅうにおおくりして、げつようびにかんせいばんをだしますね。",
            "ruby_segments": [
              { "base": "それなら" },
              { "base": "調整", "rt": "ちょうせい" },
              { "base": "できます。" },
              { "base": "金曜日", "rt": "きんようび" },
              { "base": "の" },
              { "base": "午前中", "rt": "ごぜんちゅう" },
              { "base": "にお" },
              { "base": "送", "rt": "おく" },
              { "base": "りして、" },
              { "base": "月曜日", "rt": "げつようび" },
              { "base": "に" },
              { "base": "完成版", "rt": "かんせいばん" },
              { "base": "を" },
              { "base": "出", "rt": "だ" },
              { "base": "しますね。" }
            ],
            "romaji": "Sore nara chousei dekimasu. Kin'youbi no gozenchuu ni ookuri shite, getsuyoubi ni kanseiban o dashimasu ne.",
            "tokens": [
              { "surface": "それ", "reading": "それ", "romaji": "sore", "dictId": null },
              { "surface": "なら", "reading": "なら", "romaji": "nara", "dictId": null },
              { "surface": "調整", "reading": "ちょうせい", "romaji": "chousei", "dictId": null, "ruby": [ { "base": "調整", "rt": "ちょうせい" } ] },
              { "surface": "できます", "reading": "できます", "romaji": "dekimasu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "金曜日", "reading": "きんようび", "romaji": "kin'youbi", "dictId": null, "ruby": [ { "base": "金曜日", "rt": "きんようび" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "午前中", "reading": "ごぜんちゅう", "romaji": "gozenchuu", "dictId": null, "ruby": [ { "base": "午前中", "rt": "ごぜんちゅう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "お送り", "reading": "おおくり", "romaji": "ookuri", "dictId": null, "ruby": [ { "base": "お" }, { "base": "送", "rt": "おく" }, { "base": "り" } ] },
              { "surface": "して", "reading": "して", "romaji": "shite", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "月曜日", "reading": "げつようび", "romaji": "getsuyoubi", "dictId": null, "ruby": [ { "base": "月曜日", "rt": "げつようび" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "完成版", "reading": "かんせいばん", "romaji": "kanseiban", "dictId": null, "ruby": [ { "base": "完成版", "rt": "かんせいばん" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "出します", "reading": "だします", "romaji": "dashimasu", "dictId": null, "ruby": [ { "base": "出", "rt": "だ" }, { "base": "します" } ] },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "それなら間に合うよ！金曜の午前中に送って、月曜に完成版出すね。",
            "reading_kana": "それならまにあうよ！きんようのごぜんちゅうにおくって、げつようにかんせいばんだすね。",
            "ruby_segments": [
              { "base": "それなら" },
              { "base": "間", "rt": "ま" },
              { "base": "に" },
              { "base": "合", "rt": "あ" },
              { "base": "うよ！" },
              { "base": "金曜", "rt": "きんよう" },
              { "base": "の" },
              { "base": "午前中", "rt": "ごぜんちゅう" },
              { "base": "に" },
              { "base": "送", "rt": "おく" },
              { "base": "って、" },
              { "base": "月曜", "rt": "げつよう" },
              { "base": "に" },
              { "base": "完成版", "rt": "かんせいばん" },
              { "base": "出", "rt": "だ" },
              { "base": "すね。" }
            ],
            "romaji": "Sore nara ma ni au yo! Kin'you no gozenchuu ni okutte, getsuyou ni kanseiban dasu ne.",
            "tokens": [
              { "surface": "それ", "reading": "それ", "romaji": "sore", "dictId": null },
              { "surface": "なら", "reading": "なら", "romaji": "nara", "dictId": null },
              { "surface": "間", "reading": "ま", "romaji": "ma", "dictId": null, "ruby": [ { "base": "間", "rt": "ま" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "合う", "reading": "あう", "romaji": "au", "dictId": null, "ruby": [ { "base": "合", "rt": "あ" }, { "base": "う" } ] },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "金曜", "reading": "きんよう", "romaji": "kin'you", "dictId": null, "ruby": [ { "base": "金曜", "rt": "きんよう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "午前中", "reading": "ごぜんちゅう", "romaji": "gozenchuu", "dictId": null, "ruby": [ { "base": "午前中", "rt": "ごぜんちゅう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "送って", "reading": "おくって", "romaji": "okutte", "dictId": null, "ruby": [ { "base": "送", "rt": "おく" }, { "base": "って" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "月曜", "reading": "げつよう", "romaji": "getsuyou", "dictId": null, "ruby": [ { "base": "月曜", "rt": "げつよう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "完成版", "reading": "かんせいばん", "romaji": "kanseiban", "dictId": null, "ruby": [ { "base": "完成版", "rt": "かんせいばん" } ] },
              { "surface": "出す", "reading": "だす", "romaji": "dasu", "dictId": null, "ruby": [ { "base": "出", "rt": "だ" }, { "base": "す" } ] },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "お送りして→送って"
          ],
          "animeBridgeNote_en": "Take responsibility with 私の伝え方 before proposing a compromise.",
          "animeBridgeNote_id": "Perhatikan 調整できます (bisa diatur/disesuaikan — profesional) vs 間に合うよ (keburu kok — akrab)."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n3-03",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": true,
      "maxTurns": 10,
      "mission_en": "Satou-san thought the deadline was next Monday, but it is this Friday. De-escalate without blaming, clarify using ~to iu wake de wa nai, and negotiate getting a rough draft by Friday.",
      "mission_id": "Satou-san mengira tenggatnya Senin depan, padahal Jumat minggu ini. Redakan salah paham tanpa menyalahkan, luruskan dengan ~to iu wake de wa nai, lalu negosiasikan pengiriman draf pada hari Jumat.",
      "checklist_en": [
        "Acknowledge miscommunication politely without blaming",
        "Clarify with ~to iu wake de wa nai",
        "Negotiate a Friday draft compromise using kushon kotoba"
      ],
      "checklist_id": [
        "Minta maaf atas miskomunikasi tanpa menyalahkan",
        "Luruskan maksud dengan ~to iu wake de wa nai",
        "Negosiasikan kompromi draf Jumat dengan kalimat bantalan"
      ],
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
    },
    "starterSrsPhrases": [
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
  },
  {
    ...catalog['n3-04'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "アンディ",
        "name_romaji": "Andi",
        "role_en": "Passenger",
        "role_id": "Penumpang",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1.05,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "ケンジ",
        "name_romaji": "Kenji",
        "role_en": "Friend",
        "role_id": "Teman",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1.05,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "Yesterday I thought I'd boarded the express train, only to realize I was heading the wrong way!",
        "id": "Kemarin kukira sudah naik kereta ekspres, eh pas sadar ternyata arahnya kebalik!",
        "dualRegister": {
          "teineigo": {
            "text_ja": "昨日、急行に乗ったつもりだったのに、気がついたら逆方向の電車だったんです。",
            "reading_kana": "きのう、きゅうこうにのったつもりだったのに、きがついたらぎゃくほうこうのでんしゃだったんです。",
            "ruby_segments": [
              { "base": "昨日", "rt": "きのう" },
              { "base": "、" },
              { "base": "急行", "rt": "きゅうこう" },
              { "base": "に" },
              { "base": "乗", "rt": "の" },
              { "base": "ったつもりだったのに、" },
              { "base": "気", "rt": "き" },
              { "base": "がついたら" },
              { "base": "逆方向", "rt": "ぎゃくほうこう" },
              { "base": "の" },
              { "base": "電車", "rt": "でんしゃ" },
              { "base": "だったんです。" }
            ],
            "romaji": "Kinou, kyuukou ni notta tsumori datta no ni, ki ga tsuitara gyaku houkou no densha datta ndesu.",
            "tokens": [
              { "surface": "昨日", "reading": "きのう", "romaji": "kinou", "dictId": null, "ruby": [ { "base": "昨日", "rt": "きのう" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "急行", "reading": "きゅうこう", "romaji": "kyuukou", "dictId": null, "ruby": [ { "base": "急行", "rt": "きゅうこう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "乗った", "reading": "のった", "romaji": "notta", "dictId": null, "ruby": [ { "base": "乗", "rt": "の" }, { "base": "った" } ] },
              { "surface": "つもり", "reading": "つもり", "romaji": "tsumori", "dictId": null },
              { "surface": "だった", "reading": "だった", "romaji": "datta", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "気", "reading": "き", "romaji": "ki", "dictId": null, "ruby": [ { "base": "気", "rt": "き" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "ついたら", "reading": "ついたら", "romaji": "tsuitara", "dictId": null },
              { "surface": "逆方向", "reading": "ぎゃくほうこう", "romaji": "gyakuhoukou", "dictId": null, "ruby": [ { "base": "逆方向", "rt": "ぎゃくほうこう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "電車", "reading": "でんしゃ", "romaji": "densha", "dictId": null, "ruby": [ { "base": "電車", "rt": "でんしゃ" } ] },
              { "surface": "だった", "reading": "だった", "romaji": "datta", "dictId": null },
              { "surface": "んです", "reading": "んです", "romaji": "ndesu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "昨日、急行に乗ったつもりだったのに、気がついたら逆方向の電車だったんだよ。",
            "reading_kana": "きのう、きゅうこうにのったつもりだったのに、きがついたらぎゃくほうこうのでんしゃだったんだよ。",
            "ruby_segments": [
              { "base": "昨日", "rt": "きのう" },
              { "base": "、" },
              { "base": "急行", "rt": "きゅうこう" },
              { "base": "に" },
              { "base": "乗", "rt": "の" },
              { "base": "ったつもりだったのに、" },
              { "base": "気", "rt": "き" },
              { "base": "がついたら" },
              { "base": "逆方向", "rt": "ぎゃくほうこう" },
              { "base": "の" },
              { "base": "電車", "rt": "でんしゃ" },
              { "base": "だったんだよ。" }
            ],
            "romaji": "Kinou, kyuukou ni notta tsumori datta no ni, ki ga tsuitara gyaku houkou no densha datta nda yo.",
            "tokens": [
              { "surface": "昨日", "reading": "きのう", "romaji": "kinou", "dictId": null, "ruby": [ { "base": "昨日", "rt": "きのう" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "急行", "reading": "きゅうこう", "romaji": "kyuukou", "dictId": null, "ruby": [ { "base": "急行", "rt": "きゅうこう" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "乗った", "reading": "のった", "romaji": "notta", "dictId": null, "ruby": [ { "base": "乗", "rt": "の" }, { "base": "った" } ] },
              { "surface": "つもり", "reading": "つもり", "romaji": "tsumori", "dictId": null },
              { "surface": "だった", "reading": "だった", "romaji": "datta", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "気", "reading": "き", "romaji": "ki", "dictId": null, "ruby": [ { "base": "気", "rt": "き" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "ついたら", "reading": "ついたら", "romaji": "tsuitara", "dictId": null },
              { "surface": "逆方向", "reading": "ぎゃくほうこう", "romaji": "gyakuhoukou", "dictId": null, "ruby": [ { "base": "逆方向", "rt": "ぎゃくほうこう" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "電車", "reading": "でんしゃ", "romaji": "densha", "dictId": null, "ruby": [ { "base": "電車", "rt": "でんしゃ" } ] },
              { "surface": "だった", "reading": "だった", "romaji": "datta", "dictId": null },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "だったんです→だったんだよ"
          ],
          "animeBridgeNote_en": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
          "animeBridgeNote_id": "〜たところ (ketika dicoba/ditanyakan, hasilnya ternyata ~) terdengar rapi untuk cerita sopan, sementara 〜てみたら lebih santai. 〜っぱなし (dibiarkan terus dalam keadaan itu) sangat sering dipakai di percakapan harian & anime!"
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "Oh no, that must have been stressful! And you were in a hurry too, right?",
        "id": "Waduh, repot banget dong! Mana lagi buru-buru kan?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "うわあ、それは大変でしたね！しかも急いでいたんですよね。",
            "reading_kana": "うわあ、それはたいへんでしたね！しかもいそいでいたんですよね。",
            "ruby_segments": [
              { "base": "うわあ、それは" },
              { "base": "大変", "rt": "たいへん" },
              { "base": "でしたね！しかも" },
              { "base": "急", "rt": "いそ" },
              { "base": "いでいたんですよね。" }
            ],
            "romaji": "Uwaa, sore wa taihen deshita ne! Shikamo isoide ita ndesu yo ne.",
            "tokens": [
              { "surface": "うわあ", "reading": "うわあ", "romaji": "uwaa", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "それ", "reading": "それ", "romaji": "sore", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "大変", "reading": "たいへん", "romaji": "taihen", "dictId": null, "ruby": [ { "base": "大変", "rt": "たいへん" } ] },
              { "surface": "でした", "reading": "でした", "romaji": "deshita", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "しかも", "reading": "しかも", "romaji": "shikamo", "dictId": null },
              { "surface": "急いで", "reading": "いそいで", "romaji": "isoide", "dictId": null, "ruby": [ { "base": "急", "rt": "いそ" }, { "base": "いで" } ] },
              { "surface": "いた", "reading": "いた", "romaji": "ita", "dictId": null },
              { "surface": "んです", "reading": "んです", "romaji": "ndesu", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "うわあ、それは大変だったね！しかも急いでたんでしょ？",
            "reading_kana": "うわあ、それはたいへんだったね！しかもいそいでたんでしょ？",
            "ruby_segments": [
              { "base": "うわあ、それは" },
              { "base": "大変", "rt": "たいへん" },
              { "base": "だったね！しかも" },
              { "base": "急", "rt": "いそ" },
              { "base": "いでたんでしょ？" }
            ],
            "romaji": "Uwaa, sore wa taihen datta ne! Shikamo isoideta ndesho?",
            "tokens": [
              { "surface": "うわあ", "reading": "うわあ", "romaji": "uwaa", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "それ", "reading": "それ", "romaji": "sore", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "大変", "reading": "たいへん", "romaji": "taihen", "dictId": null, "ruby": [ { "base": "大変", "rt": "たいへん" } ] },
              { "surface": "だった", "reading": "だった", "romaji": "datta", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "しかも", "reading": "しかも", "romaji": "shikamo", "dictId": null },
              { "surface": "急いでた", "reading": "いそいでた", "romaji": "isoideta", "dictId": null, "ruby": [ { "base": "急", "rt": "いそ" }, { "base": "いでた" } ] },
              { "surface": "んでしょ", "reading": "んでしょ", "romaji": "ndesho", "dictId": null },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "大変でした→大変だった"
          ],
          "animeBridgeNote_en": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
          "animeBridgeNote_id": "〜たところ (ketika dicoba/ditanyakan, hasilnya ternyata ~) terdengar rapi untuk cerita sopan, sementara 〜てみたら lebih santai. 〜っぱなし (dibiarkan terus dalam keadaan itu) sangat sering dipakai di percakapan harian & anime!"
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "Right! When I asked the station staff, I learned I could still make it if I transferred at the next stop.",
        "id": "Iya bener. Pas kutanya petugas stasiun, ternyata masih keburu kalau pindah di stasiun berikutnya.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "そうなんです。駅員さんに聞いたところ、次の駅で乗り換えれば間に合うと分かりました。",
            "reading_kana": "そうなんです。えきいんさんにきいたところ、つぎのえきでのりかえればまにあうとわかりました。",
            "ruby_segments": [
              { "base": "そうなんです。" },
              { "base": "駅員", "rt": "えきいん" },
              { "base": "さんに" },
              { "base": "聞", "rt": "き" },
              { "base": "いたところ、" },
              { "base": "次", "rt": "つぎ" },
              { "base": "の" },
              { "base": "駅", "rt": "えき" },
              { "base": "で" },
              { "base": "乗", "rt": "の" },
              { "base": "り" },
              { "base": "換", "rt": "か" },
              { "base": "えれば" },
              { "base": "間", "rt": "ま" },
              { "base": "に" },
              { "base": "合", "rt": "あ" },
              { "base": "うと" },
              { "base": "分", "rt": "わ" },
              { "base": "かりました。" }
            ],
            "romaji": "Sou nandesu. Ekiin-san ni kiita tokoro, tsugi no eki de norikaereba ma ni au to wakarimashita.",
            "tokens": [
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "なんです", "reading": "なんです", "romaji": "nandesu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "駅員", "reading": "えきいん", "romaji": "ekiin", "dictId": null, "ruby": [ { "base": "駅員", "rt": "えきいん" } ] },
              { "surface": "さん", "reading": "さん", "romaji": "san", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "聞いた", "reading": "きいた", "romaji": "kiita", "dictId": "w_kiku", "ruby": [ { "base": "聞", "rt": "き" }, { "base": "いた" } ] },
              { "surface": "ところ", "reading": "ところ", "romaji": "tokoro", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "次", "reading": "つぎ", "romaji": "tsugi", "dictId": null, "ruby": [ { "base": "次", "rt": "つぎ" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "駅", "reading": "えき", "romaji": "eki", "dictId": null, "ruby": [ { "base": "駅", "rt": "えき" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "乗り換えれば", "reading": "のりかえれば", "romaji": "norikaereba", "dictId": null, "ruby": [ { "base": "乗", "rt": "の" }, { "base": "り" }, { "base": "換", "rt": "か" }, { "base": "えれば" } ] },
              { "surface": "間", "reading": "ま", "romaji": "ma", "dictId": null, "ruby": [ { "base": "間", "rt": "ま" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "合う", "reading": "あう", "romaji": "au", "dictId": null, "ruby": [ { "base": "合", "rt": "あ" }, { "base": "う" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "分かりました", "reading": "わかりました", "romaji": "wakarimashita", "dictId": null, "ruby": [ { "base": "分", "rt": "わ" }, { "base": "かりました" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "そうなんだよ。駅員さんに聞いてみたら、次の駅で乗り換えれば間に合うって分かったんだ。",
            "reading_kana": "そうなんだよ。えきいんさんにきいてみたら、つぎのえきでのりかえればまにあうってわかったんだ。",
            "ruby_segments": [
              { "base": "そうなんだよ。" },
              { "base": "駅員", "rt": "えきいん" },
              { "base": "さんに" },
              { "base": "聞", "rt": "き" },
              { "base": "いてみたら、" },
              { "base": "次", "rt": "つぎ" },
              { "base": "の" },
              { "base": "駅", "rt": "えき" },
              { "base": "で" },
              { "base": "乗", "rt": "の" },
              { "base": "り" },
              { "base": "換", "rt": "か" },
              { "base": "えれば" },
              { "base": "間", "rt": "ま" },
              { "base": "に" },
              { "base": "合", "rt": "あ" },
              { "base": "うって" },
              { "base": "分", "rt": "わ" },
              { "base": "かったんだ。" }
            ],
            "romaji": "Sou nanda yo. Ekiin-san ni kiite mitara, tsugi no eki de norikaereba ma ni au tte wakatta nda.",
            "tokens": [
              { "surface": "そう", "reading": "そう", "romaji": "sou", "dictId": null },
              { "surface": "なんだ", "reading": "なんだ", "romaji": "nanda", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "駅員", "reading": "えきいん", "romaji": "ekiin", "dictId": null, "ruby": [ { "base": "駅員", "rt": "えきいん" } ] },
              { "surface": "さん", "reading": "さん", "romaji": "san", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "聞いて", "reading": "きいて", "romaji": "kiite", "dictId": null, "ruby": [ { "base": "聞", "rt": "き" }, { "base": "いて" } ] },
              { "surface": "みたら", "reading": "みたら", "romaji": "mitara", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "次", "reading": "つぎ", "romaji": "tsugi", "dictId": null, "ruby": [ { "base": "次", "rt": "つぎ" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "駅", "reading": "えき", "romaji": "eki", "dictId": null, "ruby": [ { "base": "駅", "rt": "えき" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "乗り換えれば", "reading": "のりかえれば", "romaji": "norikaereba", "dictId": null, "ruby": [ { "base": "乗", "rt": "の" }, { "base": "り" }, { "base": "換", "rt": "か" }, { "base": "えれば" } ] },
              { "surface": "間", "reading": "ま", "romaji": "ma", "dictId": null, "ruby": [ { "base": "間", "rt": "ま" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "合う", "reading": "あう", "romaji": "au", "dictId": null, "ruby": [ { "base": "合", "rt": "あ" }, { "base": "う" } ] },
              { "surface": "って", "reading": "って", "romaji": "tte", "dictId": null },
              { "surface": "分かった", "reading": "わかった", "romaji": "wakatta", "dictId": null, "ruby": [ { "base": "分", "rt": "わ" }, { "base": "かった" } ] },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "聞いたところ→聞いてみたら"
          ],
          "animeBridgeNote_en": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
          "animeBridgeNote_id": "〜たところ (ketika dicoba/ditanyakan, hasilnya ternyata ~) terdengar rapi untuk cerita sopan, sementara 〜てみたら lebih santai. 〜っぱなし (dibiarkan terus dalam keadaan itu) sangat sering dipakai di percakapan harian & anime!"
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "What a relief! Actually, I often miss my stop too from leaving my earphones plugged in.",
        "id": "Syukurlah! Eh, aku juga sering kebablasan stasiun gara-gara kelamaan pasang earphone lho.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "よかったですね！あ、私もよくイヤホンをつけっぱなしで乗り過ごすんですよ。",
            "reading_kana": "よかったですね！あ、わたしもよくイヤホンをつけっぱなしでのりすごすんですよ。",
            "ruby_segments": [
              { "base": "よかったですね！あ、" },
              { "base": "私", "rt": "わたし" },
              { "base": "もよくイヤホンをつけっぱなしで" },
              { "base": "乗", "rt": "の" },
              { "base": "り" },
              { "base": "過", "rt": "す" },
              { "base": "ごすんですよ。" }
            ],
            "romaji": "Yokatta desu ne! A, watashi mo yoku iyahon o tsukeppanashi de norisugosu ndesu yo.",
            "tokens": [
              { "surface": "よかった", "reading": "よかった", "romaji": "yokatta", "dictId": null },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "あ", "reading": "あ", "romaji": "a", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "私", "reading": "わたし", "romaji": "watashi", "dictId": "w_watashi", "ruby": [ { "base": "私", "rt": "わたし" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "よく", "reading": "よく", "romaji": "yoku", "dictId": null },
              { "surface": "イヤホン", "reading": "いやほん", "romaji": "iyahon", "dictId": null },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "つけっぱなし", "reading": "つけっぱなし", "romaji": "tsukeppanashi", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "乗り過ごす", "reading": "のりすごす", "romaji": "norisugosu", "dictId": null, "ruby": [ { "base": "乗", "rt": "の" }, { "base": "り" }, { "base": "過", "rt": "す" }, { "base": "ごす" } ] },
              { "surface": "んです", "reading": "んです", "romaji": "ndesu", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "よかったじゃん！あ、俺もよくイヤホンつけっぱなしで乗り過ごすんだよね。",
            "reading_kana": "よかったじゃん！あ、おれもよくイヤホンつけっぱなしでのりすごすんだよね。",
            "ruby_segments": [
              { "base": "よかったじゃん！あ、" },
              { "base": "俺", "rt": "おれ" },
              { "base": "もよくイヤホンつけっぱなしで" },
              { "base": "乗", "rt": "の" },
              { "base": "り" },
              { "base": "過", "rt": "す" },
              { "base": "ごすんだよね。" }
            ],
            "romaji": "Yokatta jan! A, ore mo yoku iyahon tsukeppanashi de norisugosu nda yo ne.",
            "tokens": [
              { "surface": "よかった", "reading": "よかった", "romaji": "yokatta", "dictId": null },
              { "surface": "じゃん", "reading": "じゃん", "romaji": "jan", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "あ", "reading": "あ", "romaji": "a", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "俺", "reading": "おれ", "romaji": "ore", "dictId": "w_ore", "ruby": [ { "base": "俺", "rt": "おれ" } ] },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "よく", "reading": "よく", "romaji": "yoku", "dictId": null },
              { "surface": "イヤホン", "reading": "いやほん", "romaji": "iyahon", "dictId": null },
              { "surface": "つけっぱなし", "reading": "つけっぱなし", "romaji": "tsukeppanashi", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "乗り過ごす", "reading": "のりすごす", "romaji": "norisugosu", "dictId": null, "ruby": [ { "base": "乗", "rt": "の" }, { "base": "り" }, { "base": "過", "rt": "す" }, { "base": "ごす" } ] },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "よかったですね→よかったじゃん"
          ],
          "animeBridgeNote_en": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
          "animeBridgeNote_id": "〜たところ (ketika dicoba/ditanyakan, hasilnya ternyata ~) terdengar rapi untuk cerita sopan, sementara 〜てみたら lebih santai. 〜っぱなし (dibiarkan terus dalam keadaan itu) sangat sering dipakai di percakapan harian & anime!"
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n3-04",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": true,
      "maxTurns": 10,
      "mission_en": "Tell a friend about boarding the wrong train.",
      "mission_id": "Ceritakan pengalaman salah naik kereta.",
      "checklist_en": [
        "Set up the mishap",
        "Explain the solution",
        "Share a similar habit"
      ],
      "checklist_id": [
        "Ceritakan awal masalahnya",
        "Jelaskan solusinya",
        "Ceritakan kebiasaan serupa"
      ],
      "compressedSystemPrompt_en": "Role: Kenji (engaged Japanese listener giving natural aizuchi). Level: JLPT N3. Ask learner to tell a small travel/daily mishap story. Prompt them to use ~tsumori datta no ni, ~ta tokoro, or ~ppanashi. React warmly with aizuchi. Keep JA <= 2 sentences. Strict pipe format.",
      "openingTurn": {
        "teineigo": {
          "ja": "昨日はどうでしたか。",
          "reading_kana": "きのうはどうでしたか。",
          "romaji": "Kinou wa dou deshita ka.",
          "en": "How was yesterday?",
          "id": "Kemarin gimana?",
          "fix": "ok",
          "tip": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
          "next": "Set up the mishap"
        },
        "futsuukei": {
          "ja": "昨日はどうでしたか。",
          "reading_kana": "きのうはどうでしたか。",
          "romaji": "Kinou wa dou deshita ka.",
          "en": "How was yesterday?",
          "id": "Kemarin gimana?",
          "fix": "ok",
          "tip": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
          "next": "Set up the mishap"
        }
      },
      "fallbackTree": {
        "startNodeId": "n3_04_t1",
        "nodes": {
          "n3_04_t1": {
            "nodeId": "n3_04_t1",
            "turnIndex": 1,
            "promptCue_en": "Set up the mishap",
            "promptCue_id": "Ceritakan awal masalahnya",
            "options": [
              {
                "id": "n3_04_t1_polite",
                "userPrompt_ja": "昨日、急行に乗ったつもりだったのに、気がついたら逆方向の電車だったんです。",
                "userPrompt_romaji": "Kinou, kyuukou ni notta tsumori datta no ni, ki ga tsuitara gyaku houkou no densha datta ndesu.",
                "userPrompt_en": "Yesterday I thought I'd boarded the express train, only to realize I was heading the wrong way!",
                "userPrompt_id": "Kemarin kukira sudah naik kereta ekspres, eh pas sadar ternyata arahnya kebalik!",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "うわあ、それは大変でしたね！しかも急いでいたんですよね。",
                  "reading_kana": "うわあ、それはたいへんでしたね！しかもいそいでいたんですよね。",
                  "romaji": "Uwaa, sore wa taihen deshita ne! Shikamo isoide ita ndesu yo ne.",
                  "en": "Oh no, that must have been stressful! And you were in a hurry too, right?",
                  "id": "Waduh, repot banget dong! Mana lagi buru-buru kan?",
                  "fix": "ok",
                  "tip": "つもりだったのに sets up the unexpected twist.",
                  "next": "Explain the solution"
                },
                "nextNodeId": "n3_04_t2"
              },
              {
                "id": "n3_04_t1_casual",
                "userPrompt_ja": "昨日、急行に乗ったつもりだったのに、気がついたら逆方向の電車だったんだよ。",
                "userPrompt_romaji": "Kinou, kyuukou ni notta tsumori datta no ni, ki ga tsuitara gyaku houkou no densha datta nda yo.",
                "userPrompt_en": "Yesterday I thought I'd boarded the express train, only to realize I was heading the wrong way!",
                "userPrompt_id": "Kemarin kukira sudah naik kereta ekspres, eh pas sadar ternyata arahnya kebalik!",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "うわあ、それは大変でしたね！しかも急いでいたんですよね。",
                  "reading_kana": "うわあ、それはたいへんでしたね！しかもいそいでいたんですよね。",
                  "romaji": "Uwaa, sore wa taihen deshita ne! Shikamo isoide ita ndesu yo ne.",
                  "en": "Oh no, that must have been stressful! And you were in a hurry too, right?",
                  "id": "Waduh, repot banget dong! Mana lagi buru-buru kan?",
                  "fix": "ok",
                  "tip": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
                  "next": "Explain the solution"
                },
                "nextNodeId": "n3_04_t2"
              }
            ]
          },
          "n3_04_t2": {
            "nodeId": "n3_04_t2",
            "turnIndex": 2,
            "promptCue_en": "Explain the solution",
            "promptCue_id": "Jelaskan solusinya",
            "options": [
              {
                "id": "n3_04_t2_polite",
                "userPrompt_ja": "そうなんです。駅員さんに聞いたところ、次の駅で乗り換えれば間に合うと分かりました。",
                "userPrompt_romaji": "Sou nandesu. Ekiin-san ni kiita tokoro, tsugi no eki de norikaereba ma ni au to wakarimashita.",
                "userPrompt_en": "Right! When I asked the station staff, I learned I could still make it if I transferred at the next stop.",
                "userPrompt_id": "Iya bener. Pas kutanya petugas stasiun, ternyata masih keburu kalau pindah di stasiun berikutnya.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "よかったですね！あ、私もよくイヤホンをつけっぱなしで乗り過ごすんですよ。",
                  "reading_kana": "よかったですね！あ、わたしもよくイヤホンをつけっぱなしでのりすごすんですよ。",
                  "romaji": "Yokatta desu ne! A, watashi mo yoku iyahon o tsukeppanashi de norisugosu ndesu yo.",
                  "en": "What a relief! Actually, I often miss my stop too from leaving my earphones plugged in.",
                  "id": "Syukurlah! Eh, aku juga sering kebablasan stasiun gara-gara kelamaan pasang earphone lho.",
                  "fix": "ok",
                  "tip": "聞いたところ introduces what you found out.",
                  "next": "Share a similar habit"
                },
                "nextNodeId": "n3_04_t3"
              },
              {
                "id": "n3_04_t2_casual",
                "userPrompt_ja": "そうなんだよ。駅員さんに聞いてみたら、次の駅で乗り換えれば間に合うって分かったんだ。",
                "userPrompt_romaji": "Sou nanda yo. Ekiin-san ni kiite mitara, tsugi no eki de norikaereba ma ni au tte wakatta nda.",
                "userPrompt_en": "Right! When I asked the station staff, I learned I could still make it if I transferred at the next stop.",
                "userPrompt_id": "Iya bener. Pas kutanya petugas stasiun, ternyata masih keburu kalau pindah di stasiun berikutnya.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "よかったですね！あ、私もよくイヤホンをつけっぱなしで乗り過ごすんですよ。",
                  "reading_kana": "よかったですね！あ、わたしもよくイヤホンをつけっぱなしでのりすごすんですよ。",
                  "romaji": "Yokatta desu ne! A, watashi mo yoku iyahon o tsukeppanashi de norisugosu ndesu yo.",
                  "en": "What a relief! Actually, I often miss my stop too from leaving my earphones plugged in.",
                  "id": "Syukurlah! Eh, aku juga sering kebablasan stasiun gara-gara kelamaan pasang earphone lho.",
                  "fix": "ok",
                  "tip": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
                  "next": "Share a similar habit"
                },
                "nextNodeId": "n3_04_t3"
              }
            ]
          },
          "n3_04_t3": {
            "nodeId": "n3_04_t3",
            "turnIndex": 3,
            "promptCue_en": "Share a similar habit",
            "promptCue_id": "Ceritakan kebiasaan serupa",
            "options": [
              {
                "id": "n3_04_t3_polite",
                "userPrompt_ja": "私もつけっぱなしで乗り過ごしました。",
                "userPrompt_romaji": "Watashi mo tsukeppanashi de norisugoshimashita.",
                "userPrompt_en": "I missed my stop with my earphones in too.",
                "userPrompt_id": "Aku juga pernah kelewatan stasiun karena terus pakai earphone.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "お互い気をつけましょうね。",
                  "reading_kana": "おたがいきをつけましょうね。",
                  "romaji": "Otagai ki o tsukemashou ne.",
                  "en": "Let's both be careful next time.",
                  "id": "Lain kali kita sama-sama hati-hati, ya.",
                  "fix": "ok",
                  "tip": "っぱなし describes something left in the same state.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              },
              {
                "id": "n3_04_t3_casual",
                "userPrompt_ja": "私もつけっぱなしで乗り過ごしたよ。",
                "userPrompt_romaji": "Watashi mo tsukeppanashi de norisugoshita yo.",
                "userPrompt_en": "I missed my stop with my earphones in too.",
                "userPrompt_id": "Aku juga pernah kelewatan stasiun karena terus pakai earphone.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "お互い気をつけましょうね。",
                  "reading_kana": "おたがいきをつけましょうね。",
                  "romaji": "Otagai ki o tsukemashou ne.",
                  "en": "Let's both be careful next time.",
                  "id": "Lain kali kita sama-sama hati-hati, ya.",
                  "fix": "ok",
                  "tip": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              }
            ]
          }
        },
        "completionMessage_en": "You explained how a wrong turn became a shared story.",
        "completionMessage_id": "Kamu sudah menceritakan pengalaman salah naik kereta."
      }
    },
    "starterSrsPhrases": [
      {
        "id": "srs-n3-04-01",
        "lesson_id": "n3-04",
        "jlpt_level": "N3",
        "surface_ja": "〜つもりだったのに",
        "reading": "〜つもりだったのに",
        "romaji": "~tsumori datta no ni",
        "gloss_en": "I thought I had… but…",
        "gloss_id": "Kukira sudah… ternyata…",
        "register_note": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
        "example_ja": "昨日、急行に乗ったつもりだったのに、気がついたら逆方向の電車だったんです。",
        "example_id": "Kemarin kukira sudah naik kereta ekspres, eh pas sadar ternyata arahnya kebalik!"
      },
      {
        "id": "srs-n3-04-02",
        "lesson_id": "n3-04",
        "jlpt_level": "N3",
        "surface_ja": "〜たところ",
        "reading": "〜たところ",
        "romaji": "~ta tokoro",
        "gloss_en": "When I tried… I found…",
        "gloss_id": "Setelah dicoba ternyata…",
        "register_note": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
        "example_ja": "そうなんです。駅員さんに聞いたところ、次の駅で乗り換えれば間に合うと分かりました。",
        "example_id": "Iya bener. Pas kutanya petugas stasiun, ternyata masih keburu kalau pindah di stasiun berikutnya."
      },
      {
        "id": "srs-n3-04-03",
        "lesson_id": "n3-04",
        "jlpt_level": "N3",
        "surface_ja": "〜っぱなし",
        "reading": "〜っぱなし",
        "romaji": "~ppanashi",
        "gloss_en": "Leave something as it is",
        "gloss_id": "Membiarkan sesuatu terus begitu",
        "register_note": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
        "example_ja": "よかったですね！あ、私もよくイヤホンをつけっぱなしで乗り過ごすんですよ。",
        "example_id": "Syukurlah! Eh, aku juga sering kebablasan stasiun gara-gara kelamaan pasang earphone lho."
      }
    ]
  },
  {
    ...catalog['n3-05'],
    "speakers": [
      {
        "id": "A",
        "name_ja": "美咲",
        "name_romaji": "Misaki",
        "role_en": "Critic",
        "role_id": "Pengulas",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1.05,
          "pitch": 0.95
        }
      },
      {
        "id": "B",
        "name_ja": "ディマス",
        "name_romaji": "Dimas",
        "role_en": "Fan",
        "role_id": "Penggemar",
        "ttsHint": {
          "voiceGenderPref": "neutral",
          "rate": 1.05,
          "pitch": 1.05
        }
      }
    ],
    "turns": [
      {
        "turnNo": 1,
        "speakerId": "A",
        "en": "People say anime adaptations faithful to the source material are better—what do you think, Dimas?",
        "id": "Orang sering bilang adaptasi anime yang setia sama karya asli lebih bagus, menurut Dimas gimana?",
        "dualRegister": {
          "teineigo": {
            "text_ja": "原作に忠実なアニメ化のほうが良いと言われますが、ディマスさんはどう思いますか。",
            "reading_kana": "げんさくにちゅうじつなアニメかのほうがよいといわれますが、ディマスさんはどうおもいますか。",
            "ruby_segments": [
              { "base": "原作", "rt": "げんさく" },
              { "base": "に" },
              { "base": "忠実", "rt": "ちゅうじつ" },
              { "base": "なアニメ" },
              { "base": "化", "rt": "か" },
              { "base": "のほうが" },
              { "base": "良", "rt": "よ" },
              { "base": "いと" },
              { "base": "言", "rt": "い" },
              { "base": "われますが、ディマスさんはどう" },
              { "base": "思", "rt": "おも" },
              { "base": "いますか。" }
            ],
            "romaji": "Gensaku ni chuujitsu na animeka no hou ga yoi to iwaremasu ga, Dimasu-san wa dou omoimasu ka.",
            "tokens": [
              { "surface": "原作", "reading": "げんさく", "romaji": "gensaku", "dictId": null, "ruby": [ { "base": "原作", "rt": "げんさく" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "忠実", "reading": "ちゅうじつ", "romaji": "chuujitsu", "dictId": null, "ruby": [ { "base": "忠実", "rt": "ちゅうじつ" } ] },
              { "surface": "な", "reading": "な", "romaji": "na", "dictId": null },
              { "surface": "アニメ化", "reading": "あにめか", "romaji": "animeka", "dictId": null, "ruby": [ { "base": "アニメ" }, { "base": "化", "rt": "か" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "ほう", "reading": "ほう", "romaji": "hou", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "良い", "reading": "よい", "romaji": "yoi", "dictId": null, "ruby": [ { "base": "良", "rt": "よ" }, { "base": "い" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "言われます", "reading": "いわれます", "romaji": "iwaremasu", "dictId": null, "ruby": [ { "base": "言", "rt": "い" }, { "base": "われます" } ] },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ディマス", "reading": "でぃます", "romaji": "dimasu", "dictId": null },
              { "surface": "さん", "reading": "さん", "romaji": "san", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "どう", "reading": "どう", "romaji": "dou", "dictId": null },
              { "surface": "思います", "reading": "おもいます", "romaji": "omoimasu", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "います" } ] },
              { "surface": "か", "reading": "か", "romaji": "ka", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "原作に忠実なアニメ化のほうが良いって言うけど、ディマスはどう思う？",
            "reading_kana": "げんさくにちゅうじつなアニメかのほうがよいっていうけど、ディマスはどうおもう？",
            "ruby_segments": [
              { "base": "原作", "rt": "げんさく" },
              { "base": "に" },
              { "base": "忠実", "rt": "ちゅうじつ" },
              { "base": "なアニメ" },
              { "base": "化", "rt": "か" },
              { "base": "のほうが" },
              { "base": "良", "rt": "よ" },
              { "base": "いって" },
              { "base": "言", "rt": "い" },
              { "base": "うけど、ディマスはどう" },
              { "base": "思", "rt": "おも" },
              { "base": "う？" }
            ],
            "romaji": "Gensaku ni chuujitsu na animeka no hou ga yoi tte iu kedo, Dimasu wa dou omou?",
            "tokens": [
              { "surface": "原作", "reading": "げんさく", "romaji": "gensaku", "dictId": null, "ruby": [ { "base": "原作", "rt": "げんさく" } ] },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "忠実", "reading": "ちゅうじつ", "romaji": "chuujitsu", "dictId": null, "ruby": [ { "base": "忠実", "rt": "ちゅうじつ" } ] },
              { "surface": "な", "reading": "な", "romaji": "na", "dictId": null },
              { "surface": "アニメ化", "reading": "あにめか", "romaji": "animeka", "dictId": null, "ruby": [ { "base": "アニメ" }, { "base": "化", "rt": "か" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "ほう", "reading": "ほう", "romaji": "hou", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "良い", "reading": "よい", "romaji": "yoi", "dictId": null, "ruby": [ { "base": "良", "rt": "よ" }, { "base": "い" } ] },
              { "surface": "って", "reading": "って", "romaji": "tte", "dictId": null },
              { "surface": "言う", "reading": "いう", "romaji": "iu", "dictId": null, "ruby": [ { "base": "言", "rt": "い" }, { "base": "う" } ] },
              { "surface": "けど", "reading": "けど", "romaji": "kedo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ディマス", "reading": "でぃます", "romaji": "dimasu", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "どう", "reading": "どう", "romaji": "dou", "dictId": null },
              { "surface": "思う", "reading": "おもう", "romaji": "omou", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "う" } ] },
              { "surface": "？", "reading": "？", "romaji": "?", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "どう思いますか→どう思う"
          ],
          "animeBridgeNote_en": "Acknowledge a point with たしかに before challenging it with とは限らない.",
          "animeBridgeNote_id": "Pola debat dewasa Jepang selalu mulai dengan mengakui poin lawan (たしかに〜ですが) sebelum menyanggah (〜とは限らない). Di ragam kasual, その通りです berubah sangat natural jadi ほんとそれ！ (\"bener banget tuh!\")."
        }
      },
      {
        "turnNo": 2,
        "speakerId": "B",
        "en": "Preserving what makes the source great definitely matters, but being faithful doesn't necessarily guarantee a good show.",
        "id": "Memang penting sih menjaga keunggulan karya aslinya, tapi setia banget pun belum tentu otomatis seru menurutku.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "たしかに原作の良さを守るのは大切ですが、忠実であれば必ず面白いとは限らないと思います。",
            "reading_kana": "たしかにげんさくのよさをまもるのはたいせつですが、ちゅうじつであればかならずおもしろいとはかぎらないとおもいます。",
            "ruby_segments": [
              { "base": "たしかに" },
              { "base": "原作", "rt": "げんさく" },
              { "base": "の" },
              { "base": "良", "rt": "よ" },
              { "base": "さを" },
              { "base": "守", "rt": "まも" },
              { "base": "るのは" },
              { "base": "大切", "rt": "たいせつ" },
              { "base": "ですが、" },
              { "base": "忠実", "rt": "ちゅうじつ" },
              { "base": "であれば" },
              { "base": "必", "rt": "かなら" },
              { "base": "ず" },
              { "base": "面白", "rt": "おもしろ" },
              { "base": "いとは" },
              { "base": "限", "rt": "かぎ" },
              { "base": "らないと" },
              { "base": "思", "rt": "おも" },
              { "base": "います。" }
            ],
            "romaji": "Tashika ni gensaku no yosa o mamoru no wa taisetsu desu ga, chuujitsu de areba kanarazu omoshiroi to wa kagiranai to omoimasu.",
            "tokens": [
              { "surface": "たしか", "reading": "たしか", "romaji": "tashika", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "原作", "reading": "げんさく", "romaji": "gensaku", "dictId": null, "ruby": [ { "base": "原作", "rt": "げんさく" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "良さ", "reading": "よさ", "romaji": "yosa", "dictId": null, "ruby": [ { "base": "良", "rt": "よ" }, { "base": "さ" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "守る", "reading": "まもる", "romaji": "mamoru", "dictId": null, "ruby": [ { "base": "守", "rt": "まも" }, { "base": "る" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "大切", "reading": "たいせつ", "romaji": "taisetsu", "dictId": null, "ruby": [ { "base": "大切", "rt": "たいせつ" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "忠実", "reading": "ちゅうじつ", "romaji": "chuujitsu", "dictId": null, "ruby": [ { "base": "忠実", "rt": "ちゅうじつ" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "あれば", "reading": "あれば", "romaji": "areba", "dictId": null },
              { "surface": "必ず", "reading": "かならず", "romaji": "kanarazu", "dictId": null, "ruby": [ { "base": "必", "rt": "かなら" }, { "base": "ず" } ] },
              { "surface": "面白い", "reading": "おもしろい", "romaji": "omoshiroi", "dictId": null, "ruby": [ { "base": "面白", "rt": "おもしろ" }, { "base": "い" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "限らない", "reading": "かぎらない", "romaji": "kagiranai", "dictId": null, "ruby": [ { "base": "限", "rt": "かぎ" }, { "base": "らない" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "思います", "reading": "おもいます", "romaji": "omoimasu", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "います" } ] },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "たしかに原作の良さを守るのは大事だけど、忠実なら絶対面白いとは限らないと思うんだよね。",
            "reading_kana": "たしかにげんさくのよさをまもるのはだいじだけど、ちゅうじつならぜったいおもしろいとはかぎらないとおもうんだよね。",
            "ruby_segments": [
              { "base": "たしかに" },
              { "base": "原作", "rt": "げんさく" },
              { "base": "の" },
              { "base": "良", "rt": "よ" },
              { "base": "さを" },
              { "base": "守", "rt": "まも" },
              { "base": "るのは" },
              { "base": "大事", "rt": "だいじ" },
              { "base": "だけど、" },
              { "base": "忠実", "rt": "ちゅうじつ" },
              { "base": "なら" },
              { "base": "絶対", "rt": "ぜったい" },
              { "base": "面白", "rt": "おもしろ" },
              { "base": "いとは" },
              { "base": "限", "rt": "かぎ" },
              { "base": "らないと" },
              { "base": "思", "rt": "おも" },
              { "base": "うんだよね。" }
            ],
            "romaji": "Tashika ni gensaku no yosa o mamoru no wa daiji da kedo, chuujitsu nara zettai omoshiroi to wa kagiranai to omou nda yo ne.",
            "tokens": [
              { "surface": "たしか", "reading": "たしか", "romaji": "tashika", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "原作", "reading": "げんさく", "romaji": "gensaku", "dictId": null, "ruby": [ { "base": "原作", "rt": "げんさく" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "良さ", "reading": "よさ", "romaji": "yosa", "dictId": null, "ruby": [ { "base": "良", "rt": "よ" }, { "base": "さ" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "守る", "reading": "まもる", "romaji": "mamoru", "dictId": null, "ruby": [ { "base": "守", "rt": "まも" }, { "base": "る" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "大事", "reading": "だいじ", "romaji": "daiji", "dictId": null, "ruby": [ { "base": "大事", "rt": "だいじ" } ] },
              { "surface": "だ", "reading": "だ", "romaji": "da", "dictId": null },
              { "surface": "けど", "reading": "けど", "romaji": "kedo", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "忠実", "reading": "ちゅうじつ", "romaji": "chuujitsu", "dictId": null, "ruby": [ { "base": "忠実", "rt": "ちゅうじつ" } ] },
              { "surface": "なら", "reading": "なら", "romaji": "nara", "dictId": null },
              { "surface": "絶対", "reading": "ぜったい", "romaji": "zettai", "dictId": null, "ruby": [ { "base": "絶対", "rt": "ぜったい" } ] },
              { "surface": "面白い", "reading": "おもしろい", "romaji": "omoshiroi", "dictId": null, "ruby": [ { "base": "面白", "rt": "おもしろ" }, { "base": "い" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "限らない", "reading": "かぎらない", "romaji": "kagiranai", "dictId": null, "ruby": [ { "base": "限", "rt": "かぎ" }, { "base": "らない" } ] },
              { "surface": "と", "reading": "と", "romaji": "to", "dictId": null },
              { "surface": "思う", "reading": "おもう", "romaji": "omou", "dictId": null, "ruby": [ { "base": "思", "rt": "おも" }, { "base": "う" } ] },
              { "surface": "んだ", "reading": "んだ", "romaji": "nda", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "大切ですが→大事だけど"
          ],
          "animeBridgeNote_en": "Acknowledge a point with たしかに before challenging it with とは限らない.",
          "animeBridgeNote_id": "Pola debat dewasa Jepang selalu mulai dengan mengakui poin lawan (たしかに〜ですが) sebelum menyanggah (〜とは限らない). Di ragam kasual, その通りです berubah sangat natural jadi ほんとそれ！ (\"bener banget tuh!\")."
        }
      },
      {
        "turnNo": 3,
        "speakerId": "A",
        "en": "Good point. Whereas manga lets you read at your own pace, anime tells stories through sound and timing.",
        "id": "Masuk akal. Kalau manga bisa dibaca sesuai ritme sendiri, sebaliknya anime bercerita lewat suara dan jeda adegan (ma).",
        "dualRegister": {
          "teineigo": {
            "text_ja": "なるほど。マンガは自分のペースで読めるのに対して、アニメは音や間で表現しますからね。",
            "reading_kana": "なるほど。マンガはじぶんのペースでよめるのにたいして、アニメはおとやまでひょうげんしますからね。",
            "ruby_segments": [
              { "base": "なるほど。マンガは" },
              { "base": "自分", "rt": "じぶん" },
              { "base": "のペースで" },
              { "base": "読", "rt": "よ" },
              { "base": "めるのに" },
              { "base": "対", "rt": "たい" },
              { "base": "して、アニメは" },
              { "base": "音", "rt": "おと" },
              { "base": "や" },
              { "base": "間", "rt": "ま" },
              { "base": "で" },
              { "base": "表現", "rt": "ひょうげん" },
              { "base": "しますからね。" }
            ],
            "romaji": "Naruhodo. Manga wa jibun no peesu de yomeru no ni taishite, anime wa oto ya ma de hyougen shimasu kara ne.",
            "tokens": [
              { "surface": "なるほど", "reading": "なるほど", "romaji": "naruhodo", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "マンガ", "reading": "まんが", "romaji": "manga", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "自分", "reading": "じぶん", "romaji": "jibun", "dictId": null, "ruby": [ { "base": "自分", "rt": "じぶん" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "ペース", "reading": "ぺーす", "romaji": "peesu", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "読める", "reading": "よめる", "romaji": "yomeru", "dictId": null, "ruby": [ { "base": "読", "rt": "よ" }, { "base": "める" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "対して", "reading": "たいして", "romaji": "taishite", "dictId": null, "ruby": [ { "base": "対", "rt": "たい" }, { "base": "して" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "音", "reading": "おと", "romaji": "oto", "dictId": null, "ruby": [ { "base": "音", "rt": "おと" } ] },
              { "surface": "や", "reading": "や", "romaji": "ya", "dictId": null },
              { "surface": "間", "reading": "ま", "romaji": "ma", "dictId": null, "ruby": [ { "base": "間", "rt": "ま" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "表現", "reading": "ひょうげん", "romaji": "hyougen", "dictId": null, "ruby": [ { "base": "表現", "rt": "ひょうげん" } ] },
              { "surface": "します", "reading": "します", "romaji": "shimasu", "dictId": null },
              { "surface": "から", "reading": "から", "romaji": "kara", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "なるほどね。マンガは自分のペースで読めるのに対して、アニメは音とか間で見せるもんね。",
            "reading_kana": "なるほどね。マンガはじぶんのペースでよめるのにたいして、アニメはおととかまでみせるもんね。",
            "ruby_segments": [
              { "base": "なるほどね。マンガは" },
              { "base": "自分", "rt": "じぶん" },
              { "base": "のペースで" },
              { "base": "読", "rt": "よ" },
              { "base": "めるのに" },
              { "base": "対", "rt": "たい" },
              { "base": "して、アニメは" },
              { "base": "音", "rt": "おと" },
              { "base": "とか" },
              { "base": "間", "rt": "ま" },
              { "base": "で" },
              { "base": "見", "rt": "み" },
              { "base": "せるもんね。" }
            ],
            "romaji": "Naruhodo ne. Manga wa jibun no peesu de yomeru no ni taishite, anime wa oto toka ma de miseru mon ne.",
            "tokens": [
              { "surface": "なるほど", "reading": "なるほど", "romaji": "naruhodo", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "マンガ", "reading": "まんが", "romaji": "manga", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "自分", "reading": "じぶん", "romaji": "jibun", "dictId": null, "ruby": [ { "base": "自分", "rt": "じぶん" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "ペース", "reading": "ぺーす", "romaji": "peesu", "dictId": null },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "読める", "reading": "よめる", "romaji": "yomeru", "dictId": null, "ruby": [ { "base": "読", "rt": "よ" }, { "base": "める" } ] },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "に", "reading": "に", "romaji": "ni", "dictId": null },
              { "surface": "対して", "reading": "たいして", "romaji": "taishite", "dictId": null, "ruby": [ { "base": "対", "rt": "たい" }, { "base": "して" } ] },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "アニメ", "reading": "あにめ", "romaji": "anime", "dictId": null },
              { "surface": "は", "reading": "は", "romaji": "wa", "dictId": null },
              { "surface": "音", "reading": "おと", "romaji": "oto", "dictId": null, "ruby": [ { "base": "音", "rt": "おと" } ] },
              { "surface": "とか", "reading": "とか", "romaji": "toka", "dictId": "w_toka" },
              { "surface": "間", "reading": "ま", "romaji": "ma", "dictId": null, "ruby": [ { "base": "間", "rt": "ま" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "見せる", "reading": "みせる", "romaji": "miseru", "dictId": null, "ruby": [ { "base": "見", "rt": "み" }, { "base": "せる" } ] },
              { "surface": "もん", "reading": "もん", "romaji": "mon", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "や→とか"
          ],
          "animeBridgeNote_en": "Acknowledge a point with たしかに before challenging it with とは限らない.",
          "animeBridgeNote_id": "Pola debat dewasa Jepang selalu mulai dengan mengakui poin lawan (たしかに〜ですが) sebelum menyanggah (〜とは限らない). Di ragam kasual, その通りです berubah sangat natural jadi ほんとそれ！ (\"bener banget tuh!\")."
        }
      },
      {
        "turnNo": 4,
        "speakerId": "B",
        "en": "Exactly. While bold rewrites can earn praise, they also carry the risk of letting fans down.",
        "id": "Persis! Di satu sisi perubahan berani bisa dipuji, tapi di sisi lain ada risiko mengecewakan ekspektasi penggemar.",
        "dualRegister": {
          "teineigo": {
            "text_ja": "その通りです。大胆なアレンジが評価される一方で、ファンの期待を裏切るリスクもありますね。",
            "reading_kana": "そのとおりです。だいたんなアレンジがひょうかされるいっぽうで、ファンのきたいをうらぎるリスクもありますね。",
            "ruby_segments": [
              { "base": "その" },
              { "base": "通", "rt": "とお" },
              { "base": "りです。" },
              { "base": "大胆", "rt": "だいたん" },
              { "base": "なアレンジが" },
              { "base": "評価", "rt": "ひょうか" },
              { "base": "される" },
              { "base": "一方", "rt": "いっぽう" },
              { "base": "で、ファンの" },
              { "base": "期待", "rt": "きたい" },
              { "base": "を" },
              { "base": "裏切", "rt": "うらぎ" },
              { "base": "るリスクもありますね。" }
            ],
            "romaji": "Sono toori desu. Daitan na arenji ga hyouka sareru ippou de, fan no kitai o uragiru risuku mo arimasu ne.",
            "tokens": [
              { "surface": "その", "reading": "その", "romaji": "sono", "dictId": null },
              { "surface": "通り", "reading": "とおり", "romaji": "toori", "dictId": null, "ruby": [ { "base": "通", "rt": "とお" }, { "base": "り" } ] },
              { "surface": "です", "reading": "です", "romaji": "desu", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true },
              { "surface": "大胆", "reading": "だいたん", "romaji": "daitan", "dictId": null, "ruby": [ { "base": "大胆", "rt": "だいたん" } ] },
              { "surface": "な", "reading": "な", "romaji": "na", "dictId": null },
              { "surface": "アレンジ", "reading": "あれんじ", "romaji": "arenji", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "評価", "reading": "ひょうか", "romaji": "hyouka", "dictId": null, "ruby": [ { "base": "評価", "rt": "ひょうか" } ] },
              { "surface": "される", "reading": "される", "romaji": "sareru", "dictId": null },
              { "surface": "一方", "reading": "いっぽう", "romaji": "ippou", "dictId": null, "ruby": [ { "base": "一方", "rt": "いっぽう" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ファン", "reading": "ふぁん", "romaji": "fan", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "期待", "reading": "きたい", "romaji": "kitai", "dictId": null, "ruby": [ { "base": "期待", "rt": "きたい" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "裏切る", "reading": "うらぎる", "romaji": "uragiru", "dictId": null, "ruby": [ { "base": "裏切", "rt": "うらぎ" }, { "base": "る" } ] },
              { "surface": "リスク", "reading": "りすく", "romaji": "risuku", "dictId": null },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "あります", "reading": "あります", "romaji": "arimasu", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "futsuukei": {
            "text_ja": "ほんとそれ！大胆なアレンジが評価される一方で、ファンの期待を裏切るリスクもあるよね。",
            "reading_kana": "ほんとそれ！だいたんなアレンジがひょうかされるいっぽうで、ファンのきたいをうらぎるリスクもあるよね。",
            "ruby_segments": [
              { "base": "ほんとそれ！" },
              { "base": "大胆", "rt": "だいたん" },
              { "base": "なアレンジが" },
              { "base": "評価", "rt": "ひょうか" },
              { "base": "される" },
              { "base": "一方", "rt": "いっぽう" },
              { "base": "で、ファンの" },
              { "base": "期待", "rt": "きたい" },
              { "base": "を" },
              { "base": "裏切", "rt": "うらぎ" },
              { "base": "るリスクもあるよね。" }
            ],
            "romaji": "Honto sore! Daitan na arenji ga hyouka sareru ippou de, fan no kitai o uragiru risuku mo aru yo ne.",
            "tokens": [
              { "surface": "ほんと", "reading": "ほんと", "romaji": "honto", "dictId": null },
              { "surface": "それ", "reading": "それ", "romaji": "sore", "dictId": null },
              { "surface": "！", "reading": "！", "romaji": "!", "dictId": null, "isPunctuation": true },
              { "surface": "大胆", "reading": "だいたん", "romaji": "daitan", "dictId": null, "ruby": [ { "base": "大胆", "rt": "だいたん" } ] },
              { "surface": "な", "reading": "な", "romaji": "na", "dictId": null },
              { "surface": "アレンジ", "reading": "あれんじ", "romaji": "arenji", "dictId": null },
              { "surface": "が", "reading": "が", "romaji": "ga", "dictId": null },
              { "surface": "評価", "reading": "ひょうか", "romaji": "hyouka", "dictId": null, "ruby": [ { "base": "評価", "rt": "ひょうか" } ] },
              { "surface": "される", "reading": "される", "romaji": "sareru", "dictId": null },
              { "surface": "一方", "reading": "いっぽう", "romaji": "ippou", "dictId": null, "ruby": [ { "base": "一方", "rt": "いっぽう" } ] },
              { "surface": "で", "reading": "で", "romaji": "de", "dictId": null },
              { "surface": "、", "reading": "、", "romaji": ",", "dictId": null, "isPunctuation": true },
              { "surface": "ファン", "reading": "ふぁん", "romaji": "fan", "dictId": null },
              { "surface": "の", "reading": "の", "romaji": "no", "dictId": null },
              { "surface": "期待", "reading": "きたい", "romaji": "kitai", "dictId": null, "ruby": [ { "base": "期待", "rt": "きたい" } ] },
              { "surface": "を", "reading": "を", "romaji": "o", "dictId": null },
              { "surface": "裏切る", "reading": "うらぎる", "romaji": "uragiru", "dictId": null, "ruby": [ { "base": "裏切", "rt": "うらぎ" }, { "base": "る" } ] },
              { "surface": "リスク", "reading": "りすく", "romaji": "risuku", "dictId": null },
              { "surface": "も", "reading": "も", "romaji": "mo", "dictId": null },
              { "surface": "ある", "reading": "ある", "romaji": "aru", "dictId": null },
              { "surface": "よ", "reading": "よ", "romaji": "yo", "dictId": null },
              { "surface": "ね", "reading": "ね", "romaji": "ne", "dictId": null },
              { "surface": "。", "reading": "。", "romaji": ".", "dictId": null, "isPunctuation": true }
            ]
          },
          "safetyLevel": "safe-everywhere",
          "keyTransformations": [
            "その通りです→ほんとそれ"
          ],
          "animeBridgeNote_en": "Acknowledge a point with たしかに before challenging it with とは限らない.",
          "animeBridgeNote_id": "Pola debat dewasa Jepang selalu mulai dengan mengakui poin lawan (たしかに〜ですが) sebelum menyanggah (〜とは限らない). Di ragam kasual, その通りです berubah sangat natural jadi ほんとそれ！ (\"bener banget tuh!\")."
        }
      }
    ],
    "roleplay": {
      "scenarioId": "rp-n3-05",
      "recommendedRegister": "teineigo",
      "allowRegisterToggle": true,
      "maxTurns": 10,
      "mission_en": "Weigh the risks of changing a story for the screen.",
      "mission_id": "Pertimbangkan risiko mengubah cerita saat diadaptasi ke layar.",
      "checklist_en": [
        "Qualify the claim",
        "Contrast manga and anime",
        "Weigh the trade-offs"
      ],
      "checklist_id": [
        "Tanggapi tanpa menyamaratakan",
        "Bandingkan manga dan anime",
        "Pertimbangkan untung ruginya"
      ],
      "compressedSystemPrompt_en": "Role: Misaki (thoughtful Japanese anime/manga critic peer). Level: JLPT N3. Debate faithful adaptations vs original anime endings. Encourage learner to use tashika ni ~ga, ~to wa kagiranai, ~ni taishite, or ~ippou de. Keep JA <= 2 sentences. Strict pipe format.",
      "openingTurn": {
        "teineigo": {
          "ja": "原作に忠実なアニメ化のほうが良いと言われますが、ディマスさんはどう思いますか。",
          "reading_kana": "げんさくにちゅうじつなアニメかのほうがよいといわれますが、ディマスさんはどうおもいますか。",
          "romaji": "Gensaku ni chuujitsu na animeka no hou ga yoi to iwaremasu ga, Dimasu-san wa dou omoimasu ka.",
          "en": "People say anime adaptations faithful to the source material are better—what do you think, Dimas?",
          "id": "Orang sering bilang adaptasi anime yang setia sama karya asli lebih bagus, menurut Dimas gimana?",
          "fix": "ok",
          "tip": "Acknowledge a point with たしかに before challenging it with とは限らない.",
          "next": "Qualify the claim"
        },
        "futsuukei": {
          "ja": "原作に忠実なアニメ化のほうが良いって言うけど、ディマスはどう思う？",
          "reading_kana": "げんさくにちゅうじつなアニメかのほうがよいっていうけど、ディマスはどうおもう？",
          "romaji": "Gensaku ni chuujitsu na animeka no hou ga yoi tte iu kedo, Dimasu wa dou omou?",
          "en": "People say anime adaptations faithful to the source material are better—what do you think, Dimas?",
          "id": "Orang sering bilang adaptasi anime yang setia sama karya asli lebih bagus, menurut Dimas gimana?",
          "fix": "ok",
          "tip": "Acknowledge a point with たしかに before challenging it with とは限らない.",
          "next": "Qualify the claim"
        }
      },
      "fallbackTree": {
        "startNodeId": "n3_05_t1",
        "nodes": {
          "n3_05_t1": {
            "nodeId": "n3_05_t1",
            "turnIndex": 1,
            "promptCue_en": "Qualify the claim",
            "promptCue_id": "Tanggapi tanpa menyamaratakan",
            "options": [
              {
                "id": "n3_05_t1_polite",
                "userPrompt_ja": "たしかに原作の良さを守るのは大切ですが、忠実であれば必ず面白いとは限らないと思います。",
                "userPrompt_romaji": "Tashika ni gensaku no yosa o mamoru no wa taisetsu desu ga, chuujitsu de areba kanarazu omoshiroi to wa kagiranai to omoimasu.",
                "userPrompt_en": "Preserving what makes the source great definitely matters, but being faithful doesn't necessarily guarantee a good show.",
                "userPrompt_id": "Memang penting sih menjaga keunggulan karya aslinya, tapi setia banget pun belum tentu otomatis seru menurutku.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "どんな違いがありますか。",
                  "reading_kana": "どんなちがいがありますか。",
                  "romaji": "Donna chigai ga arimasu ka.",
                  "en": "What differences do you see?",
                  "id": "Menurutmu apa bedanya?",
                  "fix": "ok",
                  "tip": "たしかに acknowledges the other view before you qualify it.",
                  "next": "Contrast manga and anime"
                },
                "nextNodeId": "n3_05_t2"
              },
              {
                "id": "n3_05_t1_casual",
                "userPrompt_ja": "たしかに原作の良さを守るのは大事だけど、忠実なら絶対面白いとは限らないと思うんだよね。",
                "userPrompt_romaji": "Tashika ni gensaku no yosa o mamoru no wa daiji da kedo, chuujitsu nara zettai omoshiroi to wa kagiranai to omou nda yo ne.",
                "userPrompt_en": "Preserving what makes the source great definitely matters, but being faithful doesn't necessarily guarantee a good show.",
                "userPrompt_id": "Memang penting sih menjaga keunggulan karya aslinya, tapi setia banget pun belum tentu otomatis seru menurutku.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "どんな違いがありますか。",
                  "reading_kana": "どんなちがいがありますか。",
                  "romaji": "Donna chigai ga arimasu ka.",
                  "en": "What differences do you see?",
                  "id": "Menurutmu apa bedanya?",
                  "fix": "ok",
                  "tip": "Acknowledge a point with たしかに before challenging it with とは限らない.",
                  "next": "Contrast manga and anime"
                },
                "nextNodeId": "n3_05_t2"
              }
            ]
          },
          "n3_05_t2": {
            "nodeId": "n3_05_t2",
            "turnIndex": 2,
            "promptCue_en": "Contrast manga and anime",
            "promptCue_id": "Bandingkan manga dan anime",
            "options": [
              {
                "id": "n3_05_t2_polite",
                "userPrompt_ja": "なるほど。マンガは自分のペースで読めるのに対して、アニメは音や間で表現しますからね。",
                "userPrompt_romaji": "Naruhodo. Manga wa jibun no peesu de yomeru no ni taishite, anime wa oto ya ma de hyougen shimasu kara ne.",
                "userPrompt_en": "Good point. Whereas manga lets you read at your own pace, anime tells stories through sound and timing.",
                "userPrompt_id": "Masuk akal. Kalau manga bisa dibaca sesuai ritme sendiri, sebaliknya anime bercerita lewat suara dan jeda adegan (ma).",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "では、アレンジはどうですか。",
                  "reading_kana": "では、アレンジはどうですか。",
                  "romaji": "Dewa, arenji wa dou desu ka.",
                  "en": "How about changing the story?",
                  "id": "Bagaimana kalau ceritanya diubah?",
                  "fix": "ok",
                  "tip": "Use のに対して to contrast how each medium works.",
                  "next": "Weigh the trade-offs"
                },
                "nextNodeId": "n3_05_t3"
              },
              {
                "id": "n3_05_t2_casual",
                "userPrompt_ja": "なるほどね。マンガは自分のペースで読めるのに対して、アニメは音とか間で見せるもんね。",
                "userPrompt_romaji": "Naruhodo ne. Manga wa jibun no peesu de yomeru no ni taishite, anime wa oto toka ma de miseru mon ne.",
                "userPrompt_en": "Good point. Whereas manga lets you read at your own pace, anime tells stories through sound and timing.",
                "userPrompt_id": "Masuk akal. Kalau manga bisa dibaca sesuai ritme sendiri, sebaliknya anime bercerita lewat suara dan jeda adegan (ma).",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "では、アレンジはどうですか。",
                  "reading_kana": "では、アレンジはどうですか。",
                  "romaji": "Dewa, arenji wa dou desu ka.",
                  "en": "How about changing the story?",
                  "id": "Bagaimana kalau ceritanya diubah?",
                  "fix": "ok",
                  "tip": "Acknowledge a point with たしかに before challenging it with とは限らない.",
                  "next": "Weigh the trade-offs"
                },
                "nextNodeId": "n3_05_t3"
              }
            ]
          },
          "n3_05_t3": {
            "nodeId": "n3_05_t3",
            "turnIndex": 3,
            "promptCue_en": "Weigh the trade-offs",
            "promptCue_id": "Pertimbangkan untung ruginya",
            "options": [
              {
                "id": "n3_05_t3_polite",
                "userPrompt_ja": "その通りです。大胆なアレンジが評価される一方で、ファンの期待を裏切るリスクもありますね。",
                "userPrompt_romaji": "Sono toori desu. Daitan na arenji ga hyouka sareru ippou de, fan no kitai o uragiru risuku mo arimasu ne.",
                "userPrompt_en": "Exactly. While bold rewrites can earn praise, they also carry the risk of letting fans down.",
                "userPrompt_id": "Persis! Di satu sisi perubahan berani bisa dipuji, tapi di sisi lain ada risiko mengecewakan ekspektasi penggemar.",
                "styleTag": "polite",
                "assistantReply": {
                  "ja": "なるほど、両方の視点が大切ですね。",
                  "reading_kana": "なるほど、りょうほうのしてんがたいせつですね。",
                  "romaji": "Naruhodo, ryouhou no shiten ga taisetsu desu ne.",
                  "en": "Both perspectives matter, then.",
                  "id": "Berarti kedua sudut pandang itu penting, ya.",
                  "fix": "ok",
                  "tip": "一方で connects a benefit to a risk.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              },
              {
                "id": "n3_05_t3_casual",
                "userPrompt_ja": "ほんとそれ！大胆なアレンジが評価される一方で、ファンの期待を裏切るリスクもあるよね。",
                "userPrompt_romaji": "Honto sore! Daitan na arenji ga hyouka sareru ippou de, fan no kitai o uragiru risuku mo aru yo ne.",
                "userPrompt_en": "Exactly. While bold rewrites can earn praise, they also carry the risk of letting fans down.",
                "userPrompt_id": "Persis! Di satu sisi perubahan berani bisa dipuji, tapi di sisi lain ada risiko mengecewakan ekspektasi penggemar.",
                "styleTag": "casual",
                "assistantReply": {
                  "ja": "なるほど、両方の視点が大切ですね。",
                  "reading_kana": "なるほど、りょうほうのしてんがたいせつですね。",
                  "romaji": "Naruhodo, ryouhou no shiten ga taisetsu desu ne.",
                  "en": "Both perspectives matter, then.",
                  "id": "Berarti kedua sudut pandang itu penting, ya.",
                  "fix": "ok",
                  "tip": "Acknowledge a point with たしかに before challenging it with とは限らない.",
                  "next": "COMPLETE"
                },
                "nextNodeId": null
              }
            ]
          }
        },
        "completionMessage_en": "You weighed artistic freedom against the expectations of fans.",
        "completionMessage_id": "Kamu sudah mempertimbangkan kebebasan berkarya dan harapan penggemar."
      }
    },
    "starterSrsPhrases": [
      {
        "id": "srs-n3-05-01",
        "lesson_id": "n3-05",
        "jlpt_level": "N3",
        "surface_ja": "〜とは限らない",
        "reading": "〜とはかぎらない",
        "romaji": "~to wa kagiranai",
        "gloss_en": "Not necessarily…",
        "gloss_id": "Belum tentu…",
        "register_note": "Acknowledge a point with たしかに before challenging it with とは限らない.",
        "example_ja": "たしかに原作の良さを守るのは大切ですが、忠実であれば必ず面白いとは限らないと思います。",
        "example_id": "Memang penting sih menjaga keunggulan karya aslinya, tapi setia banget pun belum tentu otomatis seru menurutku."
      },
      {
        "id": "srs-n3-05-02",
        "lesson_id": "n3-05",
        "jlpt_level": "N3",
        "surface_ja": "〜に対して",
        "reading": "〜にたいして",
        "romaji": "~ni taishite",
        "gloss_en": "In contrast to…",
        "gloss_id": "Berbeda dengan…",
        "register_note": "Acknowledge a point with たしかに before challenging it with とは限らない.",
        "example_ja": "なるほど。マンガは自分のペースで読めるのに対して、アニメは音や間で表現しますからね。",
        "example_id": "Masuk akal. Kalau manga bisa dibaca sesuai ritme sendiri, sebaliknya anime bercerita lewat suara dan jeda adegan (ma)."
      },
      {
        "id": "srs-n3-05-03",
        "lesson_id": "n3-05",
        "jlpt_level": "N3",
        "surface_ja": "〜一方で",
        "reading": "〜いっぽうで",
        "romaji": "~ippou de",
        "gloss_en": "On the other hand…",
        "gloss_id": "Di sisi lain…",
        "register_note": "Acknowledge a point with たしかに before challenging it with とは限らない.",
        "example_ja": "その通りです。大胆なアレンジが評価される一方で、ファンの期待を裏切るリスクもありますね。",
        "example_id": "Persis! Di satu sisi perubahan berani bisa dipuji, tapi di sisi lain ada risiko mengecewakan ekspektasi penggemar."
      }
    ]
  }
]
