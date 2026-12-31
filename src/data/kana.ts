export type KanaScript = 'hiragana' | 'katakana'
export type KanaGroup = 'basic' | 'dakuten'

export interface KanaEntry {
  char: string
  romaji: string
  script: KanaScript
  group: KanaGroup
  row: string
  col: number
  tip_id?: string
  tip_en?: string
}

const BASIC_GRID: Array<[string, Array<[string, string, string] | null>]> = [
  ['a', [['あ', 'ア', 'a'], ['い', 'イ', 'i'], ['う', 'ウ', 'u'], ['え', 'エ', 'e'], ['お', 'オ', 'o']]],
  ['k', [['か', 'カ', 'ka'], ['き', 'キ', 'ki'], ['く', 'ク', 'ku'], ['け', 'ケ', 'ke'], ['こ', 'コ', 'ko']]],
  ['s', [['さ', 'サ', 'sa'], ['し', 'シ', 'shi'], ['す', 'ス', 'su'], ['せ', 'セ', 'se'], ['そ', 'ソ', 'so']]],
  ['t', [['た', 'タ', 'ta'], ['ち', 'チ', 'chi'], ['つ', 'ツ', 'tsu'], ['て', 'テ', 'te'], ['と', 'ト', 'to']]],
  ['n', [['な', 'ナ', 'na'], ['に', 'ニ', 'ni'], ['ぬ', 'ヌ', 'nu'], ['ね', 'ネ', 'ne'], ['の', 'ノ', 'no']]],
  ['h', [['は', 'ハ', 'ha'], ['ひ', 'ヒ', 'hi'], ['ふ', 'フ', 'fu'], ['へ', 'ヘ', 'he'], ['ほ', 'ホ', 'ho']]],
  ['m', [['ま', 'マ', 'ma'], ['み', 'ミ', 'mi'], ['む', 'ム', 'mu'], ['め', 'メ', 'me'], ['も', 'モ', 'mo']]],
  ['y', [['や', 'ヤ', 'ya'], null, ['ゆ', 'ユ', 'yu'], null, ['よ', 'ヨ', 'yo']]],
  ['r', [['ら', 'ラ', 'ra'], ['り', 'リ', 'ri'], ['る', 'ル', 'ru'], ['れ', 'レ', 're'], ['ろ', 'ロ', 'ro']]],
  ['w', [['わ', 'ワ', 'wa'], null, null, null, ['を', 'ヲ', 'wo']]],
  ['n*', [['ん', 'ン', 'n'], null, null, null, null]],
]

const DAKUTEN_GRID: Array<[string, Array<[string, string, string]>]> = [
  ['g', [['が', 'ガ', 'ga'], ['ぎ', 'ギ', 'gi'], ['ぐ', 'グ', 'gu'], ['げ', 'ゲ', 'ge'], ['ご', 'ゴ', 'go']]],
  ['z', [['ざ', 'ザ', 'za'], ['じ', 'ジ', 'ji'], ['ず', 'ズ', 'zu'], ['ぜ', 'ゼ', 'ze'], ['ぞ', 'ゾ', 'zo']]],
  ['d', [['だ', 'ダ', 'da'], ['ぢ', 'ヂ', 'ji'], ['づ', 'ヅ', 'zu'], ['で', 'デ', 'de'], ['ど', 'ド', 'do']]],
  ['b', [['ば', 'バ', 'ba'], ['び', 'ビ', 'bi'], ['ぶ', 'ブ', 'bu'], ['べ', 'ベ', 'be'], ['ぼ', 'ボ', 'bo']]],
  ['p', [['ぱ', 'パ', 'pa'], ['ぴ', 'ピ', 'pi'], ['ぷ', 'プ', 'pu'], ['ぺ', 'ペ', 'pe'], ['ぽ', 'ポ', 'po']]],
]

const KANA_TIPS: Record<string, { id: string, en: string }> = {
  'あ': { id: '3 goresan: garis datar, lengkung vertikal, lalu lingkaran.', en: '3 strokes: horizontal bar, curved vertical, then loop.' },
  'は': { id: 'Dibaca "wa" saat menjadi partikel topik. Bedakan dari ほ (punya 2 garis datar kanan).', en: 'Read "wa" as topic particle. Distinguish from ほ (two right bars).' },
  'ぬ': { id: 'Punya simpul kecil di ujung seperti "mie" — bedakan dari め yang tanpa simpul.', en: 'Ends with a small loop — unlike め which has no loop.' },
  'め': { id: 'Mirip ぬ tetapi tanpa simpul di akhir.', en: 'Similar to ぬ but without the trailing loop.' },
  'わ': { id: 'Sisi kanan melengkung mulus ke dalam (bedakan dari れ dan ね).', en: 'Right side curves inward smoothly (compare with れ and ね).' },
  'れ': { id: 'Sisi kanan mencuat keluar di ujung bawah.', en: 'Right side flares outward at the bottom.' },
  'ね': { id: 'Sisi kanan diakhiri simpul kecil di bawah.', en: 'Right side finishes with a small loop at the bottom.' },
  'る': { id: 'Diakhiri lingkaran kecil di bawah — bedakan dari ろ yang terbuka.', en: 'Ends with a small loop — unlike ろ which stays open.' },
  'ろ': { id: 'Mirip る tetapi tanpa lingkaran di akhir.', en: 'Like る without the ending loop.' },
  'を': { id: 'Dipakai khusus sebagai partikel objek langsung (dibaca "o").', en: 'Used as the direct-object particle (pronounced "o").' },
  'シ': { id: 'Dua titik miring vertikal, garis ketiga ditarik dari BAWAH ke ATAS (bedakan dari ツ!).', en: 'Two stacked dashes, third stroke sweeps UPWARD (contrast with ツ!).' },
  'ツ': { id: 'Dua titik sejajar di atas, garis ketiga ditarik dari ATAS ke BAWAH (bedakan dari シ!).', en: 'Two side-by-side dashes, third stroke sweeps DOWNWARD (contrast with シ!).' },
  'ソ': { id: 'Satu titik atas + tarikan dari ATAS ke BAWAH (bedakan dari ン!).', en: 'One upper dash + stroke sweeping DOWNWARD (contrast with ン!).' },
  'ン': { id: 'Satu titik kiri + tarikan dari BAWAH ke ATAS (bedakan dari ソ!).', en: 'One side dash + stroke sweeping UPWARD (contrast with ソ!).' },
  'ク': { id: 'Hanya 2 goresan seperti paruh — bedakan dari ケ yang punya garis datar atas.', en: 'Only 2 strokes — unlike ケ which has a horizontal top bar.' },
  'ア': { id: 'Goresan pertama menyudut kanan lalu turun lurus — bedakan dari マ.', en: 'Top bar hooks down, second curves downward — contrast with マ.' },
}

function buildList(script: KanaScript): KanaEntry[] {
  const idx = script === 'hiragana' ? 0 : 1
  const out: KanaEntry[] = []
  for (const [row, cells] of BASIC_GRID) {
    cells.forEach((cell, col) => {
      if (!cell) return
      const char = cell[idx]
      const tip = KANA_TIPS[char]
      out.push({
        char,
        romaji: cell[2],
        script,
        group: 'basic',
        row,
        col,
        tip_id: tip?.id,
        tip_en: tip?.en,
      })
    })
  }
  for (const [row, cells] of DAKUTEN_GRID) {
    cells.forEach((cell, col) => {
      const char = cell[idx]
      const tip = KANA_TIPS[char]
      out.push({
        char,
        romaji: cell[2],
        script,
        group: 'dakuten',
        row,
        col,
        tip_id: tip?.id,
        tip_en: tip?.en,
      })
    })
  }
  return out
}

export const HIRAGANA_ENTRIES: KanaEntry[] = buildList('hiragana')
export const KATAKANA_ENTRIES: KanaEntry[] = buildList('katakana')
export const ALL_KANA_ENTRIES: KanaEntry[] = [...HIRAGANA_ENTRIES, ...KATAKANA_ENTRIES]

export const HIRAGANA_BASIC_ROWS = BASIC_GRID.map(([row, cells]) => ({
  row,
  cells: cells.map(c => (c ? { char: c[0], romaji: c[2] } : null)),
}))

export const KATAKANA_BASIC_ROWS = BASIC_GRID.map(([row, cells]) => ({
  row,
  cells: cells.map(c => (c ? { char: c[1], romaji: c[2] } : null)),
}))

export const HIRAGANA_DAKUTEN_ROWS = DAKUTEN_GRID.map(([row, cells]) => ({
  row,
  cells: cells.map(c => ({ char: c[0], romaji: c[2] })),
}))

export const KATAKANA_DAKUTEN_ROWS = DAKUTEN_GRID.map(([row, cells]) => ({
  row,
  cells: cells.map(c => ({ char: c[1], romaji: c[2] })),
}))
