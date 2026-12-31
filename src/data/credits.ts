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
    id: 'openjlpt',
    name: 'OpenJLPT v0.3.0 (JLPT N5–N3 Vocabulary, Kanji & Grammar)',
    authorOrOrg: 'OpenJLPT Contributors & Jonathan Waller (tanos.co.uk)',
    phase: 'MVP (Active)',
    licenseName: 'CC BY-SA 4.0 (OpenJLPT) / CC BY (Waller)',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    projectUrl: 'https://github.com/evanclan/OpenJLPT',
    extraLinks: [
      {
        label_en: 'Jonathan Waller JLPT Lists (CC BY)',
        label_id: 'Daftar JLPT Jonathan Waller (CC BY)',
        url: 'https://www.tanos.co.uk/jlpt/',
      },
    ],
    attribution_en:
      'Contains full JLPT N5–N3 vocabulary (2,962 entries), kanji (640 entries), and grammar (280 patterns) data from OpenJLPT v0.3.0 (CC BY-SA 4.0), built upon Jonathan Waller’s JLPT level lists (tanos.co.uk, CC BY), JMdict, KANJIDIC2, and Tatoeba. JLPT level assignments are community estimates and not affiliated with The Japan Foundation or JEES.',
    attribution_id:
      'Memuat paket penuh kosakata (2.962 entri), kanji (640 entri), dan tata bahasa (280 pola) JLPT N5–N3 dari OpenJLPT v0.3.0 (CC BY-SA 4.0), yang dibangun di atas daftar level JLPT Jonathan Waller (tanos.co.uk, CC BY), JMdict, KANJIDIC2, dan Tatoeba. Pengelompokan level JLPT bersifat estimasi komunitas dan tidak berafiliasi dengan The Japan Foundation maupun JEES.',
  },
  {
    id: 'orme-jp-kanji',
    name: 'orme-jp/jlpt-kanji Multilingual Kanji Glosses (ID)',
    authorOrOrg: 'orme-jp Contributors',
    phase: 'MVP (Active)',
    licenseName: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    projectUrl: 'https://github.com/orme-jp/jlpt-kanji',
    attribution_en:
      'Indonesian kanji glosses and supplemental vocabulary glosses draw from orme-jp/jlpt-kanji (CC BY-SA 4.0), cross-checked against English KANJIDIC2/OpenJLPT meanings.',
    attribution_id:
      'Glosa Bahasa Indonesia untuk 640 kanji N5–N3 dan kosakata pelengkap merujuk pada orme-jp/jlpt-kanji (CC BY-SA 4.0) yang diselaraskan dengan makna Inggris KANJIDIC2/OpenJLPT.',
  },
  {
    id: 'omw-wordnet',
    name: 'Open Multilingual Wordnet 1.4 (Japanese WordNet & Wordnet Bahasa Indonesia)',
    authorOrOrg: 'NICT (Japanese WordNet) & Nurril Hirfana, Suerya Sapuan, Francis Bond (Wordnet Bahasa)',
    phase: 'MVP (Active)',
    licenseName: 'WordNet License & MIT License',
    licenseUrl: 'https://omwn.org/omw1.html',
    projectUrl: 'https://omwn.org/',
    attribution_en:
      'Disambiguated Japanese–English–Indonesian lexical bridges use Japanese WordNet (NICT, WordNet License) and Wordnet Bahasa Indonesia (MIT License) via Open Multilingual Wordnet 1.4.',
    attribution_id:
      'Jembatan leksikal Jepang–Inggris–Indonesia terdisambiguasi menggunakan Japanese WordNet (NICT, Lisensi WordNet) dan Wordnet Bahasa Indonesia (Lisensi MIT) melalui Open Multilingual Wordnet 1.4.',
  },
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
      'This application uses curated Japanese–English lexical data derived from the JMdict/EDICT dictionary files, which are the property of the Electronic Dictionary Research and Development Group (EDRDG) and are used in conformance with the Group’s licence (CC BY-SA 4.0). Indonesian glosses for the 61 dialog entries and 280 N5–N3 grammar patterns are authored for JapsEasy.',
    attribution_id:
      'Aplikasi ini menggunakan data leksikal Jepang–Inggris terkurasi yang diturunkan dari berkas kamus JMdict/EDICT milik Electronic Dictionary Research and Development Group (EDRDG) sesuai ketentuan lisensi CC BY-SA 4.0. Glosa Bahasa Indonesia untuk 61 entri dialog dan 280 pola tata bahasa N5–N3 disusun untuk JapsEasy.',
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
    name: 'KanjiVG Stroke Order SVG Data (r20260714)',
    authorOrOrg: 'Ulrich Apel & KanjiVG Contributors',
    phase: 'MVP (Active)',
    licenseName: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    projectUrl: 'https://kanjivg.tagaini.net/',
    attribution_en:
      'Interactive stroke-order animations and writing practice guides for Hiragana, Katakana, and all 640 JLPT N5–N3 kanji are based on KanjiVG r20260714 data, copyright © Ulrich Apel, released under the Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0) licence.',
    attribution_id:
      'Animasi urutan goresan interaktif dan panduan latihan menulis untuk Hiragana, Katakana, serta seluruh 640 kanji JLPT N5–N3 berbasis data KanjiVG r20260714 hak cipta © Ulrich Apel di bawah lisensi Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0).',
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
