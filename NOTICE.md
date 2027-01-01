# NOTICE — Open Data Attribution & Licensing

JapsEasy source code is licensed under GNU AGPL-3.0 (`AGPL-3.0-only`, see `LICENSE`). The static JLPT N5–N3 lexical, kanji, and grammar datasets shipped under `public/data/` (`dictionary.json`, `kanji.json`, `grammar.json`) incorporate open linguistic data under **CC BY-SA 4.0** and compatible licenses. Derivative datasets in `public/data/` are distributed under **CC BY-SA 4.0** (ShareAlike).

## Upstream Data Sources

1. **OpenJLPT v0.3.0** — `https://github.com/evanclan/OpenJLPT` (CC BY-SA 4.0)
   - JLPT N5–N3 vocabulary (2,962 entries), kanji (640 entries), and grammar (280 patterns).
   - Built on **Jonathan Waller's JLPT Resources** (`https://www.tanos.co.uk/jlpt/`, CC BY).
2. **JMdict, KANJIDIC2 & KRADFILE/RADKFILE** — Electronic Dictionary Research and Development Group (EDRDG)
   - *"This publication has included material from the JMdict, KANJIDIC2, and KRADFILE/RADKFILE dictionary files, the property of the Electronic Dictionary Research and Development Group (EDRDG), and are used in conformance with the Group's licence (CC BY-SA 4.0): https://www.edrdg.org/edrdg/licence.html"*
   - Only Japanese and English EDRDG components are used.
3. **orme-jp/jlpt-kanji** — `https://github.com/orme-jp/jlpt-kanji` (CC BY-SA 4.0)
   - Indonesian kanji and supplemental vocabulary glosses cross-checked against English KANJIDIC2/OpenJLPT meanings.
4. **Open Multilingual Wordnet 1.4** — `https://omwn.org/`
   - Japanese WordNet (NICT, WordNet License) and Wordnet Bahasa Indonesia (Nurril Hirfana, Suerya Sapuan, & Francis Bond, MIT License).
5. **Tatoeba Project** — `https://tatoeba.org/en/downloads` (CC BY 2.0 FR)
   - Supplemental example sentences preserve `tatoeba_id` per record.
6. **KanjiVG r20260714** — `https://kanjivg.tagaini.net/` (CC BY-SA 3.0)
   - Stroke-order SVG path data (`public/data/strokes.json`) for 782 characters (Hiragana, Katakana, and all 640 JLPT N5–N3 kanji), Copyright (C) 2009–2026 Ulrich Apel and KanjiVG contributors.

## Non-Affiliation Disclaimer

JapsEasy is an independent project and is not affiliated with, endorsed by, or sponsored by The Japan Foundation or Japan Educational Exchanges and Services (JEES). JLPT N5–N3 level lists are community estimates.
