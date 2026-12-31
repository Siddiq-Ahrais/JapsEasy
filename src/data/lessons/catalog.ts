import type { LessonModule } from '../../types/curriculum'

type LessonSummary = Omit<LessonModule, 'speakers' | 'turns' | 'roleplay' | 'starterSrsPhrases'>

// The map only needs summaries. Keep dialogue trees and roleplay prompts out of its bundle.
export const catalog = {
  "n5-01": {
    "id": "n5-01",
    "jlpt_level": "N5",
    "cefr": "A1",
    "order": 1,
    "status": "active",
    "title_en": "Greetings, Classroom & Self-Intro",
    "title_id": "Salam, Kelas & Perkenalan Diri",
    "subtitle_en": "Meet a new language partner and ask them to slow down.",
    "subtitle_id": "Kenalan dengan teman belajar dan minta dia bicara lebih pelan.",
    "estimatedMinutes": 8,
    "canDo_en": [
      "Introduce yourself",
      "Ask for a slower repeat",
      "Say where you live and close"
    ],
    "canDo_id": [
      "Perkenalkan diri",
      "Minta diulangi lebih pelan",
      "Sebutkan tempat tinggal dan akhiri"
    ],
    "grammarFocus": [
      "A wa B desu",
      "~kara kimashita",
      "~ni sunde imasu",
      "mou ichido",
      "yukkuri"
    ],
    "animeBridgeHighlight_en": "Use です and よろしくお願いします at a first meeting. Save だよ for friends.",
    "animeBridgeHighlight_id": "Saat baru kenal, pilih です dan よろしくお願いします. Simpan だよ untuk teman dekat."
  },
  "n5-02": {
    "id": "n5-02",
    "jlpt_level": "N5",
    "cefr": "A1",
    "order": 2,
    "status": "active",
    "title_en": "Daily Routines, Time & Schedules",
    "title_id": "Rutinitas Harian, Jam & Jadwal",
    "subtitle_en": "Compare class schedules and borrow a charger.",
    "subtitle_id": "Cocokkan jadwal kuliah dan pinjam pengisi daya.",
    "estimatedMinutes": 8,
    "canDo_en": [
      "Share your schedule",
      "Agree on a time",
      "Borrow a charger"
    ],
    "canDo_id": [
      "Ceritakan jadwalmu",
      "Sepakati jamnya",
      "Pinjam pengisi daya"
    ],
    "grammarFocus": [
      "~ji ~fun",
      "~kara ~made",
      "verb ~masu / ~masen",
      "~o kashite kudasai"
    ],
    "animeBridgeHighlight_en": "貸す means to lend. Ask the owner to lend you something with 貸してください.",
    "animeBridgeHighlight_id": "Pakai 貸してください untuk meminta teman meminjamkan barang. 借りる berarti meminjam."
  },
  "n5-03": {
    "id": "n5-03",
    "jlpt_level": "N5",
    "cefr": "A1",
    "order": 3,
    "status": "active",
    "title_en": "Food, Konbini & Ordering",
    "title_id": "Makanan, Konbini & Memesan",
    "subtitle_en": "Order lunch, decline a bag and pay by card.",
    "subtitle_id": "Pesan makan siang, tolak kantong plastik, lalu bayar dengan kartu.",
    "estimatedMinutes": 8,
    "canDo_en": [
      "Order food & drinks politely",
      "understand rapid clerk keigo prompts (heating, bags, payment)",
      "politely decline an offer using daijoubu desu",
      "catch yen totals with sound changes (650円)."
    ],
    "canDo_id": [
      "Memesan makanan & minuman secara sopan",
      "menangkap pertanyaan cepat kasir konbini",
      "menolak kantong plastik secara halus dengan daijoubu desu",
      "memahami harga ratusan yen (650円)."
    ],
    "grammarFocus": [
      "~o onegai shimasu",
      "~mo kudasai",
      "daijoubu desu (polite no)",
      "~de harau koto ga dekimasu ka",
      "hundreds/rendaku (650円)"
    ],
    "animeBridgeHighlight_en": "At a shop, お願いします sounds more considerate than ちょうだい.",
    "animeBridgeHighlight_id": "Saat memesan di kasir, pilih お願いします. ちょうだい terdengar terlalu akrab."
  },
  "n5-04": {
    "id": "n5-04",
    "jlpt_level": "N5",
    "cefr": "A1",
    "order": 4,
    "status": "active",
    "title_en": "Anime & Hobbies — Dual-Register Bridge",
    "title_id": "Hobi & Anime: Sopan vs Kasual",
    "subtitle_en": "Swap anime recommendations and talk about watching without subtitles.",
    "subtitle_id": "Tukar rekomendasi anime dan ceritakan latihan menonton tanpa subtitel.",
    "estimatedMinutes": 8,
    "canDo_en": [
      "Ask & share favorite anime genres",
      "talk about ongoing habits (~te imasu ↔ ~teru)",
      "ask for recommendations",
      "switch deliberately between polite teineigo and casual futsuukei."
    ],
    "canDo_id": [
      "Bertanya & bercerita genre anime favorit",
      "menjelaskan kebiasaan belajar (~te imasu ↔ ~teru)",
      "saling bertukar rekomendasi",
      "sadar membedakan teineigo vs futsuukei."
    ],
    "grammarFocus": [
      "donna ~ ga suki",
      "~te imasu → ~teru",
      "~ga nai desu ga",
      "~toka",
      "~nda"
    ],
    "animeBridgeHighlight_en": "Listen for 見てる in place of 見ています. Use 俺 only when it suits your relationship.",
    "animeBridgeHighlight_id": "Dengarkan perubahan 見ています jadi 見てる. Perhatikan dulu seberapa akrab kalian sebelum memakai 俺."
  },
  "n5-05": {
    "id": "n5-05",
    "jlpt_level": "N5",
    "cefr": "A1",
    "order": 5,
    "status": "active",
    "title_en": "Getting Around Town & Directions",
    "title_id": "Keliling Kota, Stasiun & Arah",
    "subtitle_en": "Find the east exit and check the train to Shibuya.",
    "subtitle_id": "Cari pintu timur dan pastikan kereta menuju Shibuya.",
    "estimatedMinutes": 8,
    "canDo_en": [
      "Find the east gate",
      "Check the Shibuya train",
      "Ask how long and thank them"
    ],
    "canDo_id": [
      "Cari gerbang timur",
      "Pastikan kereta ke Shibuya",
      "Tanyakan lama perjalanan dan ucapkan terima kasih"
    ],
    "grammarFocus": [
      "~wa doko desu ka",
      "~ni ikimasu ka",
      "arimasu / imasu",
      "~desu ne",
      "migi / hidari / massugu"
    ],
    "animeBridgeHighlight_en": "Open with すみません and ask どちらですか when approaching a stranger.",
    "animeBridgeHighlight_id": "Saat bertanya ke orang asing, awali dengan すみません dan pilih どちらですか."
  },
  "n5-06": {
    "id": "n5-06",
    "jlpt_level": "N5",
    "cefr": "A1",
    "order": 6,
    "status": "active",
    "title_en": "Weekend Plans & Invitations",
    "title_id": "Rencana Akhir Pekan & Ajakan",
    "subtitle_en": "Turn down a Saturday invitation and suggest Sunday.",
    "subtitle_id": "Tolak ajakan hari Sabtu dengan halus dan usulkan hari Minggu.",
    "estimatedMinutes": 8,
    "canDo_en": [
      "Describe last weekend",
      "Decline gently",
      "Suggest Sunday"
    ],
    "canDo_id": [
      "Ceritakan akhir pekan lalu",
      "Tolak dengan halus",
      "Usulkan hari Minggu"
    ],
    "grammarFocus": [
      "~mashita",
      "~tai desu",
      "issho ni ~masen ka",
      "chotto... (soft refusal)"
    ],
    "animeBridgeHighlight_en": "A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.",
    "animeBridgeHighlight_id": "Akhiri dengan ちょっと… lalu tawarkan hari lain supaya temanmu tahu kamu tetap ingin ikut."
  },
  "n4-01": {
    "id": "n4-01",
    "jlpt_level": "N4",
    "cefr": "A2",
    "order": 1,
    "status": "active",
    "title_en": "Work & Campus Requests & Te-Form Favors",
    "title_id": "Permintaan & Bantuan di Kampus/Kerja",
    "subtitle_en": "Ask a senior to review your slides before five.",
    "subtitle_id": "Minta senior memeriksa slide sebelum jam lima.",
    "estimatedMinutes": 10,
    "canDo_en": [
      "Open a polite interruption (ima sukoshi yoroshii deshou ka)",
      "request a review using ~te itadakemasu ka",
      "negotiate deadlines softly (dekireba ~made ni)",
      "ask permission (~te mo ii desu ka)",
      "recognize ~te oku → ~toku in casual speech."
    ],
    "canDo_id": [
      "Membuka permintaan izin bicara dengan sopan",
      "meminta tolong cek dokumen (~te itadakemasu ka)",
      "menyampaikan tenggat tanpa memaksa (dekireba)",
      "meminta izin mengirim file",
      "mengenali peluruhan ~te oku → ~toku."
    ],
    "grammarFocus": [
      "~te kudasaimasen ka",
      "~te itadakemasu ka",
      "~te mo ii desu ka",
      "~te kureru?",
      "~te ageru"
    ],
    "animeBridgeHighlight_en": "見てくれる works with friends. Give a senior room to decline with いただけますか.",
    "animeBridgeHighlight_id": "Ke teman dekat, 見てくれる cukup. Ke senior, pakai いただけますか supaya ia leluasa menjawab."
  },
  "n4-02": {
    "id": "n4-02",
    "jlpt_level": "N4",
    "cefr": "A2",
    "order": 2,
    "status": "active",
    "title_en": "Expressing Opinions & Comparing Anime/Media",
    "title_id": "Menyampaikan Opini & Membandingkan Anime",
    "subtitle_en": "Compare the pacing, artwork and music of an adaptation.",
    "subtitle_id": "Bandingkan alur, gambar, dan musik sebuah adaptasi.",
    "estimatedMinutes": 10,
    "canDo_en": [
      "Compare the two versions",
      "Give two reasons",
      "Acknowledge the pacing and recommend the manga"
    ],
    "canDo_id": [
      "Bandingkan kedua versi",
      "Sebutkan dua alasan",
      "Akui soal alur lalu sarankan manganya"
    ],
    "grammarFocus": [
      "~to omoimasu",
      "A yori B no hou ga",
      "~shi ~shi",
      "~n desu (explanatory)"
    ],
    "animeBridgeHighlight_en": "かも softens a criticism among friends. Use かもしれません in polite conversation.",
    "animeBridgeHighlight_id": "かも memperhalus kritik saat ngobrol dengan teman. Bentuk sopannya かもしれません."
  },
  "n4-03": {
    "id": "n4-03",
    "jlpt_level": "N4",
    "cefr": "A2",
    "order": 3,
    "status": "active",
    "title_en": "Health, Clinic & Minor Emergencies",
    "title_id": "Kesehatan, Klinik & Kondisi Darurat",
    "subtitle_en": "Describe symptoms and clarify instructions at the pharmacy.",
    "subtitle_id": "Jelaskan keluhan dan tanyakan petunjuk penggunaan obat di apotek.",
    "estimatedMinutes": 10,
    "canDo_en": [
      "Describe your symptoms",
      "Answer and ask when to take it",
      "Confirm the timing and say thanks"
    ],
    "canDo_id": [
      "Jelaskan keluhanmu",
      "Jawab dan tanyakan waktu minum obat",
      "Konfirmasi waktunya dan ucapkan terima kasih"
    ],
    "grammarFocus": [
      "~nakereba narimasen",
      "~hou ga ii",
      "~te kara",
      "~sugiru",
      "body and symptom vocabulary (netsu, nodo, zutsuu)"
    ],
    "animeBridgeHighlight_en": "Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.",
    "animeBridgeHighlight_id": "なきゃ sering muncul di obrolan santai. Kenali bentuk lengkap なければなりません saat mendengar petunjuk resmi."
  },
  "n4-04": {
    "id": "n4-04",
    "jlpt_level": "N4",
    "cefr": "A2",
    "order": 4,
    "status": "active",
    "title_en": "Travel, Hotel & Booking Problems",
    "title_id": "Perjalanan, Hotel & Masalah Reservasi",
    "subtitle_en": "Correct a room booking and leave bags at reception.",
    "subtitle_id": "Ubah pesanan kamar dan titipkan koper di resepsionis.",
    "estimatedMinutes": 10,
    "canDo_en": [
      "Explain the booking mistake",
      "Request a non-smoking room",
      "Ask to leave your bags"
    ],
    "canDo_id": [
      "Jelaskan kesalahan reservasi",
      "Minta kamar bebas rokok",
      "Tanyakan soal titip koper"
    ],
    "grammarFocus": [
      "~te shimaimashita (regret/completion)",
      "potential form (~rareru)",
      "~koto ni narimashita",
      "~you ni"
    ],
    "animeBridgeHighlight_en": "Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.",
    "animeBridgeHighlight_id": "Pakai てしまいました saat bicara dengan resepsionis. Saat cerita ke teman, cukup ちゃった."
  },
  "n4-05": {
    "id": "n4-05",
    "jlpt_level": "N4",
    "cefr": "A2",
    "order": 5,
    "status": "active",
    "title_en": "Casual vs Polite Transitions with Senpai & Friends",
    "title_id": "Transisi Sopan ke Kasual dengan Senpai",
    "subtitle_en": "Check when a senior is comfortable with casual speech.",
    "subtitle_id": "Cari tahu kapan kamu bisa bicara santai dengan senior.",
    "estimatedMinutes": 10,
    "canDo_en": [
      "Recognize when a senior invites you to drop stiff keigo (tameguchi)",
      "ask for confirmation before switching",
      "blend respectful titles (Misaki-senpai) with softer casual grammar without sounding disrespectful."
    ],
    "canDo_id": [
      "Menangkap sinyal senpai yang mempersilakan lepas keigo (tameguchi)",
      "meminta izin dulu sebelum beralih",
      "memadukan panggilan hormat (Misaki-senpai) dengan gaya santai tanpa terkesan kurang ajar."
    ],
    "grammarFocus": [
      "tameguchi",
      "~kedo",
      "~tte",
      "~janai desu ka",
      "~n da",
      "enryo shinai de"
    ],
    "animeBridgeHighlight_en": "Wait for an invitation to drop keigo. You can still keep 先輩 after a name.",
    "animeBridgeHighlight_id": "Tunggu senior mengajak bicara santai. Kamu tetap bisa menyapa dengan 先輩."
  },
  "n3-01": {
    "id": "n3-01",
    "jlpt_level": "N3",
    "cefr": "B1",
    "order": 1,
    "status": "active",
    "title_en": "Workplace Keigo vs Izakaya Casual",
    "title_id": "Keigo Kantor vs Santai di Izakaya",
    "subtitle_en": "Move from an office review to an after-work gathering.",
    "subtitle_id": "Beralih dari pembahasan dokumen ke obrolan selepas kerja.",
    "estimatedMinutes": 12,
    "canDo_en": [
      "Deliver crisp workplace keigo (gokakunin itadakemasu deshou ka, shouchi itashimashita, ~te orimasu) during office wrap-up, then pivot smoothly to relaxed izakaya (nomikai) conversation without sounding stiff or crossing social boundaries."
    ],
    "canDo_id": [
      "Memakai keigo kantor yang rapi saat merampungkan pekerjaan, lalu beralih mulus ke obrolan santai di izakaya sepulang kerja tanpa terdengar kaku maupun kelewat batas."
    ],
    "grammarFocus": [
      "otsukaresama desu",
      "go-kakunin itadakemasu deshou ka",
      "~te orimasu",
      "shouchi itashimashita ↔ ~jan",
      "~n da kedo",
      "honne"
    ],
    "animeBridgeHighlight_en": "An invitation out makes conversation warmer. Keep respectful endings with your team lead.",
    "animeBridgeHighlight_id": "Obrolan selepas kerja boleh lebih hangat. Tetap pilih akhiran sopan saat bicara dengan ketua tim."
  },
  "n3-02": {
    "id": "n3-02",
    "jlpt_level": "N3",
    "cefr": "B1",
    "order": 2,
    "status": "active",
    "title_en": "Explaining Reasons, News & Culture",
    "title_id": "Menjelaskan Alasan, Berita & Budaya",
    "subtitle_en": "Explain why people in Indonesia work from cafés.",
    "subtitle_id": "Jelaskan kenapa banyak orang di Indonesia bekerja dari kafe.",
    "estimatedMinutes": 12,
    "canDo_en": [
      "Explain the purpose",
      "Explain how the design helps",
      "Compare your local cafés"
    ],
    "canDo_id": [
      "Jelaskan tujuannya",
      "Jelaskan manfaat desainnya",
      "Bandingkan kafe di daerahmu"
    ],
    "grammarFocus": [
      "~wake da",
      "~you ni",
      "~tame ni",
      "~koto ni yotte",
      "~ni kurabete"
    ],
    "animeBridgeHighlight_en": "Use ために for an intentional goal and ように for a desired outcome.",
    "animeBridgeHighlight_id": "Pakai ために untuk tujuan yang disengaja dan ように untuk kondisi yang ingin dicapai."
  },
  "n3-03": {
    "id": "n3-03",
    "jlpt_level": "N3",
    "cefr": "B1",
    "order": 3,
    "status": "active",
    "title_en": "Resolving Misunderstandings & Negotiating Politely",
    "title_id": "Meluruskan Salah Paham & Negosiasi Sopan",
    "subtitle_en": "Clear up a deadline mix-up and agree on a draft date.",
    "subtitle_id": "Luruskan salah paham soal tenggat dan sepakati tanggal pengiriman draf.",
    "estimatedMinutes": 12,
    "canDo_en": [
      "Take partial ownership smoothly to de-escalate a schedule mix-up (~sei de gokai sasete shimatta)",
      "clarify intent without sounding defensive (~to iu wake de wa nai)",
      "express mild regret (~ba yokatta)",
      "negotiate a practical compromise with cushion phrases (osoreirimasu ga, ~te itadakeru to tasukarimasu)."
    ],
    "canDo_id": [
      "Meredakan salah paham jadwal tanpa saling menyalahkan",
      "meluruskan maksud dengan ~to iu wake de wa nai",
      "menyatakan penyesalan ringan (~ba yokatta)",
      "menegosiasikan kompromi secara sopan dengan kalimat bantalan (kushon kotoba)."
    ],
    "grammarFocus": [
      "~to iu wake de wa nai",
      "~ba yokatta",
      "osoreirimasu ga",
      "~ka dou ka",
      "~te itadakeru to tasukarimasu"
    ],
    "animeBridgeHighlight_en": "Take responsibility with 私の伝え方 before proposing a compromise.",
    "animeBridgeHighlight_id": "Awali dengan 私の伝え方 untuk mengakui bagianmu sebelum menawarkan jalan tengah."
  },
  "n3-04": {
    "id": "n3-04",
    "jlpt_level": "N3",
    "cefr": "B1",
    "order": 4,
    "status": "active",
    "title_en": "Storytelling Past Experiences & Nuances",
    "title_id": "Bercerita Pengalaman & Nuansa Percakapan",
    "subtitle_en": "Tell a friend about boarding the wrong train.",
    "subtitle_id": "Ceritakan pengalaman salah naik kereta.",
    "estimatedMinutes": 12,
    "canDo_en": [
      "Set up the mishap",
      "Explain the solution",
      "Share a similar habit"
    ],
    "canDo_id": [
      "Ceritakan awal masalahnya",
      "Jelaskan solusinya",
      "Ceritakan kebiasaan serupa"
    ],
    "grammarFocus": [
      "~ta tokoro",
      "~tsumori datta",
      "~ppanashi",
      "~kake",
      "~rashii",
      "naruhodo / sore wa taihen deshita ne"
    ],
    "animeBridgeHighlight_en": "たところ introduces a discovery. てみたら makes the same story sound conversational.",
    "animeBridgeHighlight_id": "たところ mengantar hasil yang baru diketahui. Ke teman, coba pakai てみたら."
  },
  "n3-05": {
    "id": "n3-05",
    "jlpt_level": "N3",
    "cefr": "B1",
    "order": 5,
    "status": "active",
    "title_en": "Debating Ideas & Anime/Manga Themes Naturally",
    "title_id": "Diskusi & Debat Tema Anime/Manga",
    "subtitle_en": "Weigh the risks of changing a story for the screen.",
    "subtitle_id": "Pertimbangkan risiko mengubah cerita saat diadaptasi ke layar.",
    "estimatedMinutes": 12,
    "canDo_en": [
      "Qualify the claim",
      "Contrast manga and anime",
      "Weigh the trade-offs"
    ],
    "canDo_id": [
      "Tanggapi tanpa menyamaratakan",
      "Bandingkan manga dan anime",
      "Pertimbangkan untung ruginya"
    ],
    "grammarFocus": [
      "~ni taishite",
      "~ippou de",
      "~to wa kagiranai",
      "~to iu ten de",
      "tashika ni ~ga"
    ],
    "animeBridgeHighlight_en": "Acknowledge a point with たしかに before challenging it with とは限らない.",
    "animeBridgeHighlight_id": "Akui dulu pendapat teman dengan たしかに sebelum menyanggahnya lewat とは限らない."
  }
} satisfies Record<string, LessonSummary>

export const lessonSummaries: LessonSummary[] = Object.values(catalog)

export function getNextLessonId(id: string): string | null {
  const index = lessonSummaries.findIndex(lesson => lesson.id === id)
  return index < 0 ? null : lessonSummaries[index + 1]?.id ?? null
}
