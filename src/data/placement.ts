import type { ActiveJlptLevel, PlacementQuestion } from '../types/curriculum'

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    "id": "placement-1",
    "jlpt_level": "N5",
    "prompt_en": "Konbini clerk asks: 「レジ袋はご利用ですか。」 You don't need a bag. Most natural polite reply?",
    "prompt_id": "Kasir konbini bertanya 「レジ袋はご利用ですか。」 Kamu tidak perlu kantong. Jawaban sopan mana yang paling alami?",
    "options": [
      {
        "id": "お願いします。",
        "en": "お願いします。"
      },
      {
        "id": "大丈夫です。",
        "en": "大丈夫です。"
      },
      {
        "id": "いらないよ。",
        "en": "いらないよ。"
      }
    ],
    "correctIndex": 1,
    "explanation_id": "Saat menolak tawaran, 大丈夫です berarti “tidak usah, terima kasih”.",
    "explanation_en": "大丈夫です politely declines an offer in this context."
  },
  {
    "id": "placement-2",
    "jlpt_level": "N5",
    "prompt_en": "Which casual anime phrase means 「新作のアニメを見ています」?",
    "prompt_id": "Mana bentuk santai ala anime dari 「新作のアニメを見ています」?",
    "options": [
      {
        "id": "新作のアニメ、見てるんだ。",
        "en": "新作のアニメ、見てるんだ。"
      },
      {
        "id": "新作のアニメ、見なかった。",
        "en": "新作のアニメ、見なかった。"
      },
      {
        "id": "新作のアニメ、見たいな。",
        "en": "新作のアニメ、見たいな。"
      }
    ],
    "correctIndex": 0,
    "explanation_id": "見ています dipendekkan jadi 見てる. Akhiran んだ memberi nuansa menjelaskan.",
    "explanation_en": "見てる contracts 見ています. The ending んだ adds an explanatory tone."
  },
  {
    "id": "placement-3",
    "jlpt_level": "N4",
    "prompt_en": "Politely ask a senpai to check your slides: 「スライドを＿＿＿。」",
    "prompt_id": "Minta senior memeriksa slide dengan sopan. Lengkapi 「スライドを＿＿＿。」",
    "options": [
      {
        "id": "確認してくれ。",
        "en": "確認してくれ。"
      },
      {
        "id": "確認してあげます。",
        "en": "確認してあげます。"
      },
      {
        "id": "確認していただけますか。",
        "en": "確認していただけますか。"
      }
    ],
    "correctIndex": 2,
    "explanation_id": "いただけますか meminta bantuan dengan memberi ruang bagi senior untuk menjawab.",
    "explanation_en": "いただけますか makes a polite request and gives your senior room to respond."
  },
  {
    "id": "placement-4",
    "jlpt_level": "N4",
    "prompt_en": "Your friendly senpai says: 「敬語じゃなくていいよ、タメ口で話そう。」 What are they inviting you to do?",
    "prompt_id": "Senior yang akrab berkata 「敬語じゃなくていいよ、タメ口で話そう。」 Kamu diajak melakukan apa?",
    "options": [
      {
        "id": "Bicara lebih formal",
        "en": "Use more formal speech"
      },
      {
        "id": "Bicara santai dengan bentuk biasa (futsuukei)",
        "en": "Speak in casual plain form (futsuukei) instead of stiff keigo."
      },
      {
        "id": "Berhenti bicara",
        "en": "Stop talking"
      }
    ],
    "correctIndex": 1,
    "explanation_id": "タメ口 berarti cara bicara santai antarteman. Senior tadi mengizinkanmu memakainya.",
    "explanation_en": "タメ口 is casual speech between peers. Here the senior invites you to use it."
  },
  {
    "id": "placement-5",
    "jlpt_level": "N3",
    "prompt_en": "Clarify a schedule misunderstanding without blaming: 「私が反対している＿＿＿。」",
    "prompt_id": "Luruskan salah paham soal jadwal tanpa menyalahkan siapa pun. Lengkapi 「私が反対している＿＿＿。」",
    "options": [
      {
        "id": "というわけではないんですが…",
        "en": "というわけではないんですが…"
      },
      {
        "id": "に決まっています。",
        "en": "に決まっています。"
      },
      {
        "id": "から悪いんです。",
        "en": "から悪いんです。"
      }
    ],
    "correctIndex": 0,
    "explanation_id": "というわけではない menepis anggapan dengan halus. Pembicara belum tentu menentang.",
    "explanation_en": "というわけではない gently corrects the assumption that the speaker objects."
  },
  {
    "id": "placement-6",
    "jlpt_level": "N3",
    "prompt_en": "In an office wrap-up before going to an izakaya, which is natural to your team lead?",
    "prompt_id": "Sebelum tim berangkat ke izakaya, kalimat mana yang wajar disampaikan ke ketua tim di kantor?",
    "options": [
      {
        "id": "さっきの資料、見た？",
        "en": "さっきの資料、見た？"
      },
      {
        "id": "先ほどの資料、確認しろ。",
        "en": "先ほどの資料、確認しろ。"
      },
      {
        "id": "先ほどの資料、ご確認いただけますでしょうか。",
        "en": "先ほどの資料、ご確認いただけますでしょうか。"
      }
    ],
    "correctIndex": 2,
    "explanation_id": "先ほど dan ご確認いただけますでしょうか cocok untuk meminta atasan memeriksa dokumen.",
    "explanation_en": "先ほど and ご確認いただけますでしょうか suit a respectful request to a team lead."
  }
]

export function recommendLevel(score: number): ActiveJlptLevel {
  return score >= 5 ? 'N3' : score >= 3 ? 'N4' : 'N5'
}
