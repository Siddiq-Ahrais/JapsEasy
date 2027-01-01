# NOTICE — Open Data Attribution & Licensing

JapsEasy source code is licensed under GNU AGPL-3.0 (`AGPL-3.0-only`, see `LICENSE`). The static JLPT N5–N1 lexical, kanji, grammar, stroke-order, pitch-accent, and synonym datasets shipped under `public/data/` (`dictionary.json`, `dictionary-n2-n1.json`, `kanji.json`, `kanji-n2-n1.json`, `grammar.json`, `grammar-n2-n1.json`, `strokes.json`, `strokes-n2-n1.json`, `synonyms.json`) incorporate commercial-safe open linguistic data under **CC BY-SA 4.0** and compatible licenses. Derivative datasets in `public/data/` are distributed under **CC BY-SA 4.0** (ShareAlike).

## Upstream Data Sources

1. **OpenJLPT v0.3.0** — `https://github.com/evanclan/OpenJLPT` (CC BY-SA 4.0)
   - JLPT N5–N1 vocabulary (7,775 OpenJLPT entries across N5–N3 base + lazy N2–N1, paired with 61 JapsEasy curated dialog words = 7,836 entries), kanji (2,383 entries: 640 N5–N3 + 1,743 N2–N1), and grammar (526 patterns: 280 N5–N3 + 246 N2–N1).
   - Built on **Jonathan Waller's JLPT Resources** (`https://www.tanos.co.uk/jlpt/`, CC BY).
2. **JMdict, KANJIDIC2 & KRADFILE/RADKFILE** — Electronic Dictionary Research and Development Group (EDRDG)
   - *"This publication has included material from the JMdict, KANJIDIC2, and KRADFILE/RADKFILE dictionary files, the property of the Electronic Dictionary Research and Development Group (EDRDG), and are used in conformance with the Group's licence (CC BY-SA 4.0): https://www.edrdg.org/edrdg/licence.html"*
   - Only Japanese and English EDRDG components are used.
3. **orme-jp/jlpt-kanji** — `https://github.com/orme-jp/jlpt-kanji` (CC BY-SA 4.0)
   - Indonesian kanji and supplemental vocabulary glosses across N5–N1 cross-checked against English KANJIDIC2/OpenJLPT meanings.
4. **Open Multilingual Wordnet 1.4** — `https://omwn.org/`
   - Japanese WordNet (NICT, WordNet License) and Wordnet Bahasa Indonesia (Nurril Hirfana, Suerya Sapuan, & Francis Bond, MIT License), used for disambiguated JP–EN–ID lexical bridges and 2,796 *ruigigo* synonym clusters (`public/data/synonyms.json`).
5. **Kanjium Pitch Accent Database** — `https://github.com/mifunetoshiro/kanjium` (CC BY-SA 4.0)
   - Tokyo Japanese pitch-accent downstep positions attributed to Uros O. (Kanjium Project), enriching JLPT N5–N1 dictionary entries.
6. **Tatoeba Project** — `https://tatoeba.org/en/downloads` (CC BY 2.0 FR)
   - Supplemental example sentences preserve `tatoeba_id` per record.
7. **KanjiVG r20260714** — `https://kanjivg.tagaini.net/` (CC BY-SA 3.0)
   - Stroke-order SVG path data (`public/data/strokes.json` & `public/data/strokes-n2-n1.json`) for 2,525 characters (Hiragana, Katakana, and all 2,383 JLPT N5–N1 kanji), Copyright (C) 2009–2026 Ulrich Apel and KanjiVG contributors.

## License Hygiene & Non-Affiliation Disclaimer

Non-commercial or incompatible-license corpora (such as JIDict CC BY-NC 4.0, JEV, Hagoromo, BCCWJ/NLT, and GPL-only packages) are excluded from `public/data/`.

JapsEasy is an independent project and is not affiliated with, endorsed by, or sponsored by The Japan Foundation or Japan Educational Exchanges and Services (JEES). JLPT N5–N1 level lists are community estimates; official JLPT–CEFR (Dec 2025) specifications are linked externally.
