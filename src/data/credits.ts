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
    'All JapsEasy conversation dialogs (JLPT N5–N3), dual-register comparisons, anime-bridge cultural notes, roleplay scripts, and curated Indonesian glosses (including all 526 JLPT N5–N1 grammar explanations) are 100% original works authored independently for JapsEasy.',
  originalContentNotice_id:
    'Seluruh dialog percakapan JapsEasy (JLPT N5–N3), perbandingan ragam Teineigo vs Futsuukei, catatan budaya jembatan anime, skrip roleplay, serta glosa Bahasa Indonesia terkurasi (termasuk seluruh 526 pola tata bahasa JLPT N5–N1) ditulis 100% secara orisinal untuk JapsEasy.',
  japanFoundationNonAffiliation_en:
    'JapsEasy is an independent learning application and is not affiliated with, endorsed by, or sponsored by The Japan Foundation or JEES. JapsEasy does NOT re-host any IRODORI PDFs, MP3 audio files, official JLPT test items, scripts, or illustrations. Official Japan Foundation and JLPT portals are linked externally below.',
  japanFoundationNonAffiliation_id:
    'JapsEasy adalah aplikasi belajar independen dan tidak berafiliasi dengan, didukung oleh, maupun disponsori oleh The Japan Foundation maupun JEES. JapsEasy TIDAK meng-host ulang berkas PDF, audio MP3, soal resmi JLPT, naskah, maupun ilustrasi berhak cipta. Portal resmi Japan Foundation dan JLPT ditautkan langsung di bawah ini.',
  aiDisclaimer_en:
    'AI Roleplay outputs are generated automatically by third-party or edge language models. Always cross-check grammar and keigo nuances against JapsEasy curated dialogs.',
  aiDisclaimer_id:
    'Respons AI Roleplay dihasilkan secara otomatis oleh model bahasa pihak ketiga/edge. Selalu cocokkan nuansa tata bahasa dan keigo dengan dialog terkurasi JapsEasy.',
} as const;

export const OPEN_DATA_CREDITS: CreditEntry[] = [
  {
    id: 'openjlpt',
    name: 'OpenJLPT v0.3.0 (JLPT N5–N1 Vocabulary, Kanji & Grammar)',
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
      'Contains full JLPT N5–N1 vocabulary (7,836 entries: 61 curated dialog words + 7,775 OpenJLPT entries across N5–N3 base and lazy-loaded N2–N1), kanji (2,383 entries), and grammar (526 patterns) from OpenJLPT v0.3.0 (CC BY-SA 4.0), built upon Jonathan Waller’s JLPT lists (tanos.co.uk, CC BY), JMdict, KANJIDIC2, and Tatoeba. JLPT level assignments are community estimates and not affiliated with The Japan Foundation or JEES.',
    attribution_id:
      'Memuat paket penuh kosakata JLPT N5–N1 (7.836 entri: 61 kata dialog terkurasi + 7.775 entri OpenJLPT terpisah antara dasar N5–N3 dan paket lazy N2–N1), kanji (2.383 entri), dan tata bahasa (526 pola) dari OpenJLPT v0.3.0 (CC BY-SA 4.0) yang dibangun di atas daftar JLPT Jonathan Waller (tanos.co.uk, CC BY), JMdict, KANJIDIC2, dan Tatoeba. Pengelompokan level JLPT bersifat estimasi komunitas dan tidak berafiliasi dengan The Japan Foundation maupun JEES.',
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
      'Indonesian kanji glosses across all 2,383 JLPT N5–N1 kanji and supplemental vocabulary glosses draw from orme-jp/jlpt-kanji (CC BY-SA 4.0), cross-checked against English KANJIDIC2/OpenJLPT meanings.',
    attribution_id:
      'Glosa Bahasa Indonesia untuk seluruh 2.383 kanji N5–N1 dan kosakata pelengkap merujuk pada orme-jp/jlpt-kanji (CC BY-SA 4.0) yang diselaraskan dengan makna Inggris KANJIDIC2/OpenJLPT.',
  },
  {
    id: 'omw-wordnet',
    name: 'Open Multilingual Wordnet 1.4 (JP–ID Bridges & Synonym Clusters)',
    authorOrOrg: 'NICT (Japanese WordNet) & Nurril Hirfana, Suerya Sapuan, Francis Bond (Wordnet Bahasa)',
    phase: 'MVP (Active)',
    licenseName: 'WordNet License & MIT License',
    licenseUrl: 'https://omwn.org/omw1.html',
    projectUrl: 'https://omwn.org/',
    attribution_en:
      'Disambiguated Japanese–English–Indonesian lexical bridges and 2,796 ruigigo synonym clusters linking 3,828 JLPT N5–N1 words use Japanese WordNet (NICT, WordNet License) and Wordnet Bahasa Indonesia (MIT License) via Open Multilingual Wordnet 1.4.',
    attribution_id:
      'Jembatan leksikal Jepang–Inggris–Indonesia terdisambiguasi serta 2.796 klaster sinonim (ruigigo) yang menghubungkan 3.828 kosakata JLPT N5–N1 menggunakan Japanese WordNet (NICT, Lisensi WordNet) dan Wordnet Bahasa Indonesia (Lisensi MIT) melalui Open Multilingual Wordnet 1.4.',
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
      'This application uses curated Japanese–English lexical data derived from the JMdict/EDICT dictionary files, which are the property of the Electronic Dictionary Research and Development Group (EDRDG) and are used in conformance with the Group’s licence (CC BY-SA 4.0). Only Japanese and English EDRDG components are used.',
    attribution_id:
      'Aplikasi ini menggunakan data leksikal Jepang–Inggris terkurasi yang diturunkan dari berkas kamus JMdict/EDICT milik Electronic Dictionary Research and Development Group (EDRDG) sesuai ketentuan lisensi CC BY-SA 4.0. Hanya komponen Jepang dan Inggris dari EDRDG yang digunakan.',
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
      'Interactive stroke-order animations and writing practice guides for Hiragana, Katakana, and all 2,383 JLPT N5–N1 kanji (2,525 characters total, split into N5–N3 base and lazy N2–N1 pack) are based on KanjiVG r20260714 data, copyright © Ulrich Apel, released under CC BY-SA 3.0.',
    attribution_id:
      'Animasi urutan goresan interaktif dan panduan latihan menulis untuk Hiragana, Katakana, serta seluruh 2.383 kanji JLPT N5–N1 (total 2.525 aksara, dipisah antara dasar N5–N3 dan paket lazy N2–N1) berbasis data KanjiVG r20260714 hak cipta © Ulrich Apel di bawah lisensi CC BY-SA 3.0.',
  },
  {
    id: 'kanjium',
    name: 'Kanjium Pitch Accent Database',
    authorOrOrg: 'Uros O. (Kanjium Project)',
    phase: 'MVP (Active)',
    licenseName: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    projectUrl: 'https://github.com/mifunetoshiro/kanjium',
    attribution_en:
      'Tokyo Japanese pitch-accent contours and downstep classifications (Heiban, Atamadaka, Nakadaka, Odaka) across JLPT N5–N1 dictionary entries use pitch-accent data from the Kanjium project by Uros O., licensed under CC BY-SA 4.0.',
    attribution_id:
      'Kontur aksen nada Tokyo dan klasifikasi pola nada (Heiban, Atamadaka, Nakadaka, Odaka) pada entri kamus JLPT N5–N1 menggunakan data aksen nada dari proyek Kanjium karya Uros O. di bawah lisensi CC BY-SA 4.0.',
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
      'Supplemental community example sentences (preserving tatoeba_id per record) are sourced from Tatoeba contributors under CC BY 2.0 FR, and supplemental community audio under CC0 1.0.',
    attribution_id:
      'Contoh kalimat komunitas tambahan (menyertakan tatoeba_id per entri) bersumber dari para kontributor Tatoeba di bawah lisensi CC BY 2.0 FR, sedangkan audio komunitas berlisensi CC0 1.0.',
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
  {
    id: 'jlpt-official-cefr',
    name: 'JLPT Official Guidelines & CEFR Reference Mapping (Dec 2025)',
    authorOrOrg: 'The Japan Foundation & JEES',
    phase: 'Official Outbound Reference',
    licenseName: 'All Rights Reserved (External Official Reference Only)',
    licenseUrl: 'https://www.jlpt.jp/e/about/levelsummary.html',
    projectUrl: 'https://www.jlpt.jp/e/',
    extraLinks: [
      {
        label_en: 'JLPT–CEFR Reference News (Japan Foundation)',
        label_id: 'Pengumuman Acuan JLPT–CEFR Resmi (Japan Foundation)',
        url: 'https://www.jpf.go.jp/e/project/japanese/teach/tsushin/news/202601.html',
      },
      {
        label_en: 'Minna no Can-do Site (JF Standard)',
        label_id: 'Minna no Can-do Site (JF Standard)',
        url: 'https://jfstandard.jp/cando/',
      },
    ],
    attribution_en:
      'Official JLPT exam specifications, Can-do lists, and the December 2025 JLPT–CEFR score-band mapping (N2: 90–111 B1 / ≥112 B2; N1: 100–141 B2 / ≥142 C1) are referenced externally from The Japan Foundation and JEES without reproducing copyrighted test materials.',
    attribution_id:
      'Spesifikasi ujian resmi JLPT, daftar Can-do, serta pemetaan pita skor JLPT–CEFR Desember 2025 (N2: 90–111 B1 / ≥112 B2; N1: 100–141 B2 / ≥142 C1) dirujuk secara eksternal ke The Japan Foundation dan JEES tanpa menyalin materi soal berhak cipta.',
  },
];
