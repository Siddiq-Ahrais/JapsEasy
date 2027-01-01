<p align="center">
  <a href="https://japseasy.pages.dev"><img src="./public/mark.svg" width="104" height="104" alt="JapsEasy — 易"></a>
</p>

# JapsEasy

[![Live App](https://img.shields.io/badge/Live-japseasy.pages.dev-243B6B?style=flat-square&logo=cloudflarepages&logoColor=white)](https://japseasy.pages.dev)
[![Release](https://img.shields.io/github/v/release/Siddiq-Ahrais/JapsEasy?style=flat-square&color=2A6B4B)](https://github.com/Siddiq-Ahrais/JapsEasy/releases)
[![License](https://img.shields.io/badge/License-AGPL_3.0-A86812?style=flat-square)](./LICENSE)
[![Stack](https://img.shields.io/badge/Cloudflare-Pages_%2B_D1_%2B_Workers_AI-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/pages/)

**Belajar percakapan bahasa Jepang dari mendengar hingga berani menjawab.** Dengarkan dialog, tirukan satu baris, lalu coba jawab lawan bicara dengan suaramu sendiri. Simpan kalimat yang ingin kamu ingat untuk diulas lagi.

[**Buka JapsEasy**](https://japseasy.pages.dev) · [Coba pelajaran N5 pertama](https://japseasy.pages.dev/lessons/n5-01?step=listen) · [Uji mikrofon](https://japseasy.pages.dev/settings) · [Catatan rilis](https://github.com/Siddiq-Ahrais/JapsEasy/releases)

> **English** · JapsEasy is an installable Japanese conversation app with Indonesian and English interfaces. Practice 16 lessons across JLPT N5–N3, dictate a reply, check the transcript and save corrections for spaced review. N2 and N1 are previews. Switch to **EN** in the app.

**Panduan** · [Mulai belajar](#mulai-belajar) · [Alur pengguna](#alur-pengguna) · [Latihan suara](#latihan-suara) · [Privasi dan kuota](#privasi-dan-kuota)

**Teknis** · [Arsitektur](#arsitektur) · [Pola desain](#pola-desain) · [Diagram UML](#diagram-uml) · [AI percakapan](#ai-percakapan) · [Penyimpanan](#penyimpanan) · [API](#api) · [Pengembangan lokal](#pengembangan-lokal) · [Rilis](#rilis) · [Lisensi](#lisensi)

## Mulai belajar

1. [Masuk atau daftar](https://japseasy.pages.dev/login) dengan nama pengguna, kata sandi dan verifikasi Turnstile. Kamu bisa berlatih tanpa alamat email.
2. Pilih level atau ikuti [tes penempatan enam soal](https://japseasy.pages.dev/placement). Ada 6 pelajaran N5, 5 pelajaran N4 dan 5 pelajaran N3. N2 dan N1 masing-masing menampilkan empat pratinjau.
3. Buka **N5 · Salam, Kelas & Perkenalan Diri**. Coba satu kalimat seperti **はじめまして。** (*Salam kenal.*). Dengarkan dulu, lalu buka teks jika perlu.
4. Setelah latihan, pilih satu koreksi yang berguna untuk percakapan berikutnya. Buka [SRS](https://japseasy.pages.dev/srs) untuk mengulasnya saat jatuh tempo.

| Tahap | Yang kamu lakukan | Hasil |
| --- | --- | --- |
| 1 · Dengar | Putar dialog, tampilkan furigana, romaji atau terjemahan, lalu ketuk kata yang belum dikenal. | Kamu bisa mengikuti kalimat sambil melihat sorotan bacaan. |
| 2 · Tirukan (*shadowing*) | Bandingkan ragam sopan (*teineigo*) dan santai (*futsūkei*). Ulang satu baris atau ambil peran A/B saat suaranya dijeda. | Mikrofon opsional menampilkan teks yang terdengar dan kecocokannya dengan baris aktif. |
| 3 · Roleplay | Pilih contoh jawaban, ketik atau diktekan jawabanmu. Periksa draf sebelum menekan **Kirim**. | Lawan bicara merespons. Kamu bisa memilih koreksi untuk disimpan. |
| 4 · Kartu | Pilih hingga tiga frasa atau koreksi. Beri nilai saat mengulasnya. | Jadwal ulasan mengikuti seberapa mudah kamu mengingatnya. |

## Alur pengguna

```mermaid
flowchart TD
    visit["Buka JapsEasy"] --> signed{"Sesi aktif?"}
    signed -->|Belum| login["Masuk atau daftar"]
    login --> home["Beranda"]
    signed -->|Ya| home
    home --> pick["Pilih level"]
    home --> test["Tes penempatan"] --> pick
    pick -->|N2 dan N1| preview["Pratinjau kurikulum"]
    pick -->|N5 sampai N3| listen["1. Dengarkan dialog"]
    listen --> shadow["2. Tirukan kalimat"]
    shadow --> role["3. Jawab dalam percakapan"]
    role --> cards["4. Simpan frasa pilihan"]
    cards --> review["Ulas kartu yang jatuh tempo"]
    home --> review
    home --> tools["Kamus, latihan menulis dan latihan harian"]
```

| Halaman | Kegunaan |
| --- | --- |
| [Level](https://japseasy.pages.dev/levels) · `/levels/:jlpt` | Peta belajar, materi per level dan progres. |
| [Pelajaran](https://japseasy.pages.dev/lessons/n5-01?step=shadow) · `/lessons/:lessonId` | Tautan langsung ke `?step=listen`, `shadow`, `roleplay` atau `cards`. |
| [Kamus](https://japseasy.pages.dev/dictionary) | Cari 7.836 kosakata N5–N1, aksen nada Kanjium, klaster sinonim (*ruigigo*), 2.383 kanji, dan 526 pola tata bahasa (paket N2–N1 dimuat *lazy*). |
| [Latihan menulis](https://japseasy.pages.dev/writing) | Lihat urutan goresan dan coba tulis hiragana, katakana atau kanji N5–N1. Panduan mencakup 2.525 karakter. |
| [Latihan harian](https://japseasy.pages.dev/daily-drill) | Hari pertama berlatih kata per paket hingga 50 entri. Hari kedua membuat kalimat dengan kata itu, lewat ketikan atau suara. |
| [Pengaturan](https://japseasy.pages.dev/settings) | Uji mikrofon, atur suara dan tempo, ubah tema, kelola kunci AI pribadi dan ekspor kartu ke JSON. |
| [Kredit](https://japseasy.pages.dev/credits) | Sumber data, lisensi dan rujukan resmi. Bisa diakses tanpa akun. |

## Latihan suara

JapsEasy v1.1.0 memakai satu kontrol suara untuk **Tirukan**, **Roleplay**, **Hari 2** dan **Uji mikrofon** di Pengaturan. Input suara dan pemutaran dialog memakai dua jalur terpisah. Kamu tetap bisa mengetik ketika layanan suara sedang bermasalah.

### Suara menjadi teks

**Jalur utama.** Tekan tombol mikrofon dan izinkan akses. JapsEasy menggunakan [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition) atau `webkitSpeechRecognition` dengan bahasa `ja-JP`. Teks sementara muncul ketika browser menyediakannya. Hasil akhir masuk ke latihan tanpa memakai detik transkripsi JapsEasy. Layanan browser bisa memproses suara di server penyedia browser.

**Cadangan.** Jika pengenalan browser tidak tersedia atau layanannya gagal terhubung, pilih **Rekam hingga 15 detik**. Batasnya lebih pendek jika sisa kuota kurang dari 15 detik. Hentikan rekaman atau tunggu hitung mundur selesai. Putar ulang rekaman di perangkat, lalu pilih tindakan berikut.

- **Batal** membuang pratinjau. JapsEasy belum mengunggah audio.
- **Kirim ke Cloudflare** mengirim satu klip ke [Whisper Large v3 Turbo](https://developers.cloudflare.com/workers-ai/models/whisper-large-v3-turbo/) melalui API aplikasi. Hasilnya berupa teks Jepang. Dalam Roleplay, kamu masih bisa memperbaiki draf atau menghapusnya sebelum mengirim pesan ke lawan bicara.

Contoh saat latihan mengucapkan **お箸もください。** (*Tolong beri sumpit juga.*) Jika transkrip berbunyi **お橋もください**, kamus lokal dapat mengenali bacaan **はし**. Penilai mempertimbangkan tulisan asli, bacaan kana dan alternatif yang disediakan browser. Transkrip asli tetap ditampilkan agar kamu bisa memeriksanya.

**Cara membaca skor.** [Penilai lokal](./src/lib/stt.ts) menormalkan bentuk Unicode dan kana, mengabaikan spasi serta tanda baca, lalu membandingkan teks dengan jarak Levenshtein. Nilai terbaik minimal 80% masuk kategori sangat cocok, 50–79% hampir cocok dan di bawah 50% perlu diulang. Skor ini mengukur kemiripan teks. Aksen nada, intonasi dan ketepatan bunyi tiap mora tidak dinilai. Kata di luar kamus dan kanji dengan banyak bacaan masih bisa menghasilkan selisih skor.

### Teks menjadi suara

[Pemutar dialog](./src/lib/tts.ts) memakai `speechSynthesis` dan suara Jepang yang tersedia di perangkat. Pilihan tempo berkisar dari **0,3×** hingga **1,15×**. Saat browser memberikan posisi kata lewat `onboundary`, sorotan mengikuti posisi tersebut. Di antara dua posisi, [penghitung mora](./src/lib/japaneseScript.ts) memperkirakan durasi bacaan dari kana dan furigana. Misalnya, `しゃ` menempati satu ketukan, sedangkan `っ` dan `ー` masing-masing mendapatkan ketukan tersendiri.

Warna aksara membedakan kanji, furigana, hiragana dasar, dakuten dan handakuten, katakana, kana kecil dan tanda panjang, partikel, serta tanda baca. Matikan **Warna huruf** di Pengaturan jika ingin membaca teks polos.

## Privasi dan kuota

| Tindakan | Yang diproses | Yang disimpan JapsEasy |
| --- | --- | --- |
| Pengenalan browser | Browser menangani audio dan memberikan teks ke halaman. | Hasil latihan atau draf di halaman. API transkripsi JapsEasy tidak dipanggil. |
| Rekam atau putar pratinjau | Klip WAV tersedia sementara di memori tab. | Tidak ada audio di D1, penyimpanan lokal, cache PWA atau antrean sinkronisasi. |
| Kirim ke Cloudflare | Fungsi Pages memvalidasi audio dan meneruskannya ke Whisper. | D1 menyimpan jumlah detik per akun dan tanggal UTC. Endpoint suara mengembalikan teks tanpa menyimpan rekaman atau transkrip. |
| Kirim pesan Roleplay | Teks yang sudah dipilih atau diedit bisa diproses penyedia percakapan. | Percakapan daring menyimpan teks dan umpan balik di D1. |
| Simpan kartu | Frasa pilihan masuk ke dek pengguna. | D1 menyimpan isi kartu dan jadwal ulasan. |

Kuota bawaan per akun adalah **180 detik transkripsi** dan **20 giliran AI bersama** per hari. Keduanya direset pukul **00.00 UTC** atau **07.00 WIB**. Rekaman 2,2 detik memakai 3 detik. Transkripsi yang berhasil tetapi tidak mendeteksi ujaran juga memakai kuota. Jika panggilan ke penyedia gagal, server mengembalikan detik yang dicadangkan. Menutup permintaan setelah pengiriman tidak dapat menarik kembali audio yang sudah diterima server.

Kuota aplikasi terpisah dari [alokasi Workers AI satu akun Cloudflare](https://developers.cloudflare.com/workers-ai/platform/pricing/). Whisper dan model percakapan di Workers AI berbagi alokasi itu. Kunci AI pribadi (*bring your own key*, BYOK) hanya berlaku untuk percakapan.

| Jika terjadi | Langkah yang bisa dicoba |
| --- | --- |
| Izin mikrofon ditolak | Buka pengaturan izin situs. JapsEasy menghentikan upaya tersebut dan tidak merekam ulang secara otomatis. |
| Tombol rekam tidak tersedia | Gunakan HTTPS atau localhost dan browser dengan `getUserMedia`, `MediaRecorder` dan `OfflineAudioContext`. |
| Transkripsi gagal | Periksa jaringan dan sesi. Coba kirim ulang dari pratinjau atau batalkan. |
| Kuota habis | Lanjutkan dengan ketikan, pilihan jawaban, atau pengenalan browser jika tersedia. |
| Suara Jepang tidak terdengar | Cek suara Jepang di perangkat melalui Pengaturan. Teks dan terjemahan tetap tersedia. |

## Arsitektur

JapsEasy adalah **PWA React dengan API serverless satu origin**. Cloudflare Pages menyajikan berkas statis. Hanya permintaan `/api/*` yang diarahkan ke Pages Functions melalui [aturan rute](./public/_routes.json). Di dalam satu aplikasi Hono, setiap modul menangani operasi yang berbeda. Materi belajar dapat dibaca dari berkas statis sehingga membuka kamus atau dialog tidak membutuhkan kueri D1.

```mermaid
flowchart TD
    learner["Pelajar"] --> ui
    subgraph client["Browser"]
        ui["React 19 dan React Router"]
        ui --> speech["Web Speech atau perekam"]
        ui --> store["Preferensi dan antrean lokal"]
        ui --> sw["Service worker"]
    end
    subgraph edge["Cloudflare"]
        static["Pages · aset Vite dan data JSON"]
        api["Pages Functions · Hono"]
        api --> auth["Sesi dan Turnstile"]
        api --> lessons["Progres, kuota dan SRS"]
        api --> stt["Transkripsi"]
        api --> chat["Router percakapan"]
        auth --> db[("D1")]
        lessons --> db
        stt -->|Detik| db
        chat -->|Teks| db
        stt --> whisper["Workers AI · Whisper"]
        chat --> llm["Workers AI · model percakapan"]
    end
    sw -->|GET aset| static
    ui -->|JSON| api
    speech -->|WAV setelah persetujuan| api
    chat --> providers["Penyedia teks eksternal"]
```

| Lapisan | Teknologi dan berkas utama | Tanggung jawab |
| --- | --- | --- |
| Antarmuka | [React Router](./src/App.tsx), [halaman](./src/pages), [komponen](./src/components), Tailwind CSS 4, Lucide | Navigasi, pilihan bahasa ID/EN, tema Washi dan Sumi, kontrol belajar. |
| Sesi dan data | [SessionProvider](./src/state/SessionContext.tsx), [klien API](./src/lib/api.ts), [kamus](./src/lib/dictionary.ts) | Menggabungkan profil, progres, preferensi, kuota dan indeks pencarian lokal. |
| Kontrak | [Tipe bersama](./shared/api.ts), [skema Zod](./server/schemas/api.ts), [format audio](./shared/speech.ts) | Kontrak TypeScript untuk klien dan server. Validasi data masuk berjalan di server. |
| API | [Pintu masuk Pages](./functions/api/%5B%5Broute%5D%5D.ts), [aplikasi Hono](./server/app.ts), [rute](./server/routes) | Memeriksa asal permintaan, sesi, ukuran dan format. Menjalankan logika fitur dan mengembalikan JSON. |
| Penyimpanan | [Migrasi SQLite](./migrations), binding `DB` dan [data statis](./public/data) | D1 menyimpan data akun. JSON berisi kamus, kanji, tata bahasa dan goresan. |
| Integrasi | [Whisper](./server/routes/stt.ts), [router AI](./server/ai/router.ts), [adapter penyedia](./server/ai/providers.ts) | Memisahkan pengenalan ucapan dari pemrosesan teks percakapan. |
| Distribusi | [Vite 8](./vite.config.ts), [service worker](./public/sw.js), [manifest](./public/manifest.webmanifest), [Wrangler](./wrangler.jsonc) | Memecah bundel per level, mengisi cache PWA dan menghubungkan Pages dengan D1 serta Workers AI. |

## Pola desain

| Pola | Contoh konkret | Alasan |
| --- | --- | --- |
| Komposisi komponen dan *custom hook* | Empat layar memakai [useSpeechInput](./src/lib/useSpeechInput.ts) dengan [MicButton dan MicFeedback](./src/components/ui/SpeechInput.tsx). | Halaman menentukan penggunaan hasil. Izin, siklus mikrofon dan pembatalan tetap konsisten. |
| *Strategy* dan *fallback* | [Web Speech](./src/lib/stt.ts) dan [perekam lokal](./src/lib/recording.ts) sama-sama menyediakan `stop()` dan `abort()`. | Utamakan kemampuan browser. Tawarkan perekaman secara eksplisit ketika jalur utama tidak tersedia. |
| *Adapter* | Klien mengubah rekaman native ke WAV. Adapter percakapan mengubah jawaban penyedia ke bentuk yang bisa diurai. | Format khusus browser atau penyedia tidak tersebar ke komponen latihan. |
| *Chain of Responsibility* | [Router teks](./server/ai/router.ts) memilih target sesuai konfigurasi, waktu tunggu, kuota dan ketersediaan. | Gangguan satu penyedia masih memungkinkan latihan terpandu. |
| *Middleware* | Hono memberi ID permintaan, memeriksa origin dan membatasi ukuran. Rute privat memakai [authenticated](./server/auth/session.ts). | Pemeriksaan umum berlaku di satu tempat. Rute audio menangani sendiri batas data binernya. |
| *Optimistic update* dan antrean lokal | [Progres](./src/lib/offlineQueue.ts) dan [ulasan](./src/lib/reviewBuffer.ts) dipisah berdasarkan akun. | Pengguna bisa melanjutkan latihan ketika koneksi terputus. Rekaman tidak masuk antrean. |
| Pembaruan atomik | `INSERT ... ON CONFLICT ... WHERE ... RETURNING` pada `daily_quota`. | Dua tab yang berebut sisa kuota terakhir tidak bisa sama-sama membelanjakannya. |

## Diagram UML

### Model domain

Diagram kelas berikut memetakan konsep dan relasi di aplikasi. `LessonModule` berasal dari kurikulum TypeScript. Kelas lain mewakili data yang tersimpan di D1. Garis putus-putus menunjukkan referensi ke materi statis berdasarkan `lesson_id` atau `id`.

```mermaid
classDiagram
    direction TB
    class User {
        string id
        string username
        string lang_ui
        string current_jlpt
    }
    class Session {
        string token_hash
        number expires_at
    }
    class LessonModule {
        string id
        string jlpt_level
        DialogueTurn[] turns
    }
    class LessonProgress {
        string lesson_id
        boolean listening_done
        boolean shadowing_done
        boolean roleplay_done
        number best_score
    }
    class ChatSession {
        string id
        string lesson_id
        string register
        number turns_used
    }
    class ChatTurn {
        number turn_no
        string role
        string text_ja
        string fix_note
    }
    class ReviewCard {
        string surface_ja
        number due_at
        number interval_d
        number ease
    }
    class DailyQuota {
        string day_utc
        number ai_turns
        number stt_sec
    }
    User "1" --> "0..*" Session : membuka
    User "1" --> "0..*" LessonProgress : memiliki
    User "1" --> "0..*" ChatSession : memulai
    User "1" --> "0..*" ReviewCard : menyimpan
    User "1" --> "0..*" DailyQuota : memakai
    ChatSession "1" *-- "0..*" ChatTurn : berisi
    LessonProgress ..> LessonModule : materi
    ChatSession ..> LessonModule : skenario
```

### Urutan transkripsi

```mermaid
sequenceDiagram
    autonumber
    actor U as Pelajar
    participant UI as JapsEasy
    participant B as Browser
    participant API as Hono
    participant DB as D1
    participant W as Whisper
    U->>UI: Pilih input suara
    alt Pengenalan browser tersedia
        UI->>B: Mulai pengenalan ja-JP
        B-->>UI: Teks akhir dan alternatif
    else Layanan tidak tersedia atau gagal terhubung
        UI-->>U: Tawarkan rekaman pendek
        U->>B: Izinkan mikrofon dan rekam
        B-->>UI: WAV sementara di perangkat
        UI-->>U: Pratinjau dan pemakaian kuota
        alt Pelajar membatalkan
            UI->>UI: Lepas URL dan buang klip
        else Pelajar memilih kirim
            UI->>API: POST /api/stt
            API->>API: Periksa sesi, format dan jumlah sampel
            API->>DB: Cadangkan detik untuk akun dan hari UTC
            alt Kuota tidak cukup
                DB-->>API: Tidak ada baris berubah
                API-->>UI: 429
            else Kuota cukup
                API->>W: Audio base64, transkripsi ja
                alt Berhasil
                    W-->>API: Teks Jepang
                    API-->>UI: Teks dan kuota
                else Penyedia gagal
                    API->>DB: Kembalikan detik permintaan ini
                    API-->>UI: 503
                end
            end
        end
    end
    opt Ada teks
        UI-->>U: Skor, draf atau hasil uji mikrofon
    end
```

### Siklus kontrol mikrofon

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> starting : Pelajar memilih mikrofon
    starting --> browser : Web Speech aktif
    starting --> recording : Pelajar memilih perekam
    starting --> idle : Izin ditolak atau batal
    browser --> idle : Hasil akhir atau kesalahan
    recording --> processing : Berhenti atau waktu habis
    processing --> review : WAV siap diputar
    processing --> idle : Klip kosong atau gagal
    review --> sending : Setujui pengiriman
    sending --> review : Permintaan gagal
    sending --> idle : Hasil diterima
    recording --> idle : Batal
    review --> idle : Buang klip
    sending --> idle : Tutup
```

Saat pelajar berpindah layar, sesi aktif dihentikan, trek mikrofon dilepas dan URL pratinjau dicabut. Di latihan harian hanya satu kartu yang bisa merekam pada saat yang sama. Memutar contoh suara juga menghentikan sesi mikrofon aktif.

## AI percakapan

Whisper hanya mengubah audio menjadi teks. [Roleplay](./src/components/lesson/Step3Roleplay.tsx) memakai teks yang dikirim pelajar untuk membangun giliran berikutnya. Server memuat prompt materi, rangkuman dan hingga delapan entri riwayat terakhir. Batas per sesi mengikuti materi dengan maksimum 10 giliran.

```mermaid
flowchart TD
    draft["Draf dari ketikan atau suara"] --> submit["Pelajar mengirim pesan"]
    submit --> online{"Sesi daring tersedia?"}
    online -->|Tidak| local["Dialog terpandu di browser"]
    online -->|Ya| key{"Ada kunci pribadi?"}
    key -->|Ya| own["0 · Penyedia yang dipilih"]
    key -->|Tidak| quota{"Kuota AI cukup?"}
    quota -->|Tidak| guide["5 · Balasan terpandu"]
    quota -->|Ya| pool["1 · Cerebras dan Gemini"]
    pool -->|Gagal| groq["2 · Groq"]
    groq -->|Gagal| cf["3 · Workers AI"]
    cf -->|Gagal| router["4 · OpenRouter"]
    router -->|Gagal| guide
    own -->|Berhasil| parse["Urai jawaban terstruktur"]
    pool -->|Berhasil| parse
    groq -->|Berhasil| parse
    cf -->|Berhasil| parse
    router -->|Berhasil| parse
    parse --> save["Simpan giliran di D1"]
    guide --> save
    save --> show["Tampilkan balasan dan koreksi"]
    local --> show
```

Target tanpa konfigurasi dilewati. Jika kunci pribadi ditolak, jalur BYOK dapat mengembalikan kesalahan atau memakai dialog terpandu sesuai opsi permintaan. Kunci disimpan di browser dan dikirim hanya untuk `/api/chat/turn`. Permintaan kuota hanya menyampaikan nama penyedia serta status aktif.

[Parser](./server/ai/parser.ts) membaca lima bidang dari jawaban penyedia. Bila bentuk respons berubah, parser juga mencoba JSON dan melengkapi bidang yang hilang dari skenario pelajaran.

```text
JA: お名前は何ですか。 | EN: What is your name? | FIX: ok | TIP: Answer with です. | NEXT: Introduce yourself.
```

## Penyimpanan

### Sesi dan autentikasi

Hanya `/login` dan `/credits` yang terbuka tanpa sesi di antarmuka. [Login dan pendaftaran](./server/routes/auth.ts) memeriksa hasil Turnstile, nama host dan aksi yang diminta. [Modul kata sandi](./server/auth/password.ts) memakai PBKDF2-SHA256 dengan 100.000 iterasi, salt acak 16 byte per pengguna dan `SESSION_PEPPER` di server.

```mermaid
sequenceDiagram
    actor U as Pelajar
    participant UI as Halaman masuk
    participant H as Hono
    participant T as Turnstile
    participant DB as D1
    UI->>H: GET /api/auth/config
    H-->>UI: Kunci situs publik
    U->>UI: Isi nama pengguna dan kata sandi
    UI->>T: Selesaikan tantangan
    T-->>UI: Token sekali pakai
    UI->>H: POST /api/auth/login
    H->>T: Verifikasi token, aksi dan host
    alt Tantangan lolos
        H->>DB: Cari akun berdasarkan username_lower
        H->>H: Verifikasi kata sandi
        alt Cocok
            H->>DB: Simpan hash token sesi dan kedaluwarsa
            H-->>UI: Cookie sesi dan profil
            UI->>H: Ambil profil, progres dan kuota
        else Tidak cocok
            H-->>UI: Tolak login
        end
    else Tantangan gagal
        H-->>UI: 403
    end
```

Token sesi acak 32 byte disampaikan melalui cookie `japseasy_sid` dengan `HttpOnly`, `SameSite=Lax` dan `Secure` di HTTPS. D1 menyimpan hash SHA-256 token. Masa berlaku 30 hari diperpanjang ketika tersisa kurang dari tujuh hari. Jika cookie tidak bertahan, klien dapat memakai token cadangan dari sesi melalui header `Authorization`. Lihat [implementasi sesi](./server/auth/session.ts) dan [klien HTTP](./src/lib/api.ts).

### Tujuh tabel D1

```mermaid
erDiagram
    users ||--o{ sessions : membuka
    users ||--o{ lesson_progress : mempelajari
    users ||--o{ srs_items : mengulas
    users ||--o{ daily_quota : menggunakan
    users ||--o{ chat_sessions : memulai
    chat_sessions ||--o{ chat_turns : berisi
```

| Tabel | Kunci utama | Isi dan batas penting |
| --- | --- | --- |
| `users` | `id` | Nama pengguna unik berdasarkan `username_lower`, profil, preferensi dan hash kata sandi. |
| `sessions` | `token_hash` | Pemilik dan waktu kedaluwarsa dalam milidetik Unix. |
| `lesson_progress` | `user_id, lesson_id` | Tiga status tahap belajar, nilai terbaik dan waktu selesai. Menyimpan kartu bersifat opsional. |
| `srs_items` | `id` | Kartu unik per pengguna, pelajaran dan teks Jepang. Indeks `user_id, due_at` mempercepat pencarian kartu jatuh tempo. |
| `chat_sessions` | `id` | Pelajaran, ragam bahasa, jumlah giliran, rangkuman dan penyedia terakhir. |
| `chat_turns` | `session_id, turn_no` | Teks pengguna dan asisten, terjemahan, koreksi, tips dan petunjuk berikutnya. |
| `daily_quota` | `user_id, day_utc` | `ai_turns` dan `stt_sec` diperbarui secara terpisah pada baris yang sama. |

### Ulasan dan mode luring

[Penjadwal SM-2](./shared/sm2.ts) dipakai bersama oleh klien dan server. Nilai **Ulang** menjadwalkan kartu kembali dalam 10 menit. **Sulit** mempertahankan jarak pendek atau mengalikannya dengan 1,2. **Baik** dimulai dengan 1 lalu 6 hari dan dibatasi 180 hari. **Mudah** dimulai dengan 4 lalu 10 hari dan dibatasi 365 hari.

- Saat build, Vite memasukkan daftar aset termasuk bundel N5–N3 ke `sw.js`. Setelah instalasi cache berhasil, halaman, ikon dan empat katalog JSON dapat dibuka kembali secara luring.
- Snapshot akun membantu memulihkan tampilan. Progres pelajaran dan penilaian kartu tertunda tersimpan per akun. Klien mengirim ulasan dalam kelompok hingga lima kartu saat sambungan kembali.
- Preferensi perangkat, catatan latihan menulis dan progres paket harian menggunakan penyimpanan browser. Menghapus data situs dapat menghapus progres lokal yang belum tersinkron.
- Service worker melewati `/api/*`, permintaan selain GET dan permintaan dengan kredensial di header. Login baru, Whisper dan percakapan AI daring memerlukan jaringan. Dialog terpandu tetap tersedia dari materi yang sudah dimuat.

## API

Semua rute berada di bawah `/api`. Respons memakai `Cache-Control: no-store` dan `X-Request-Id`. Pada operasi tulis, server menolak header `Origin` dari situs lain. Payload JSON dibatasi **16 KiB**. Rute `POST /api/stt` secara khusus membaca data biner setelah pemeriksaan sesi.

| Metode dan rute | Akses | Fungsi |
| --- | --- | --- |
| `GET /api/health` | Publik | [Versi aktif](https://japseasy.pages.dev/api/health), status koneksi D1 dan ketersediaan binding AI. |
| `GET /api/auth/config` | Publik | Ambil kunci publik Turnstile. |
| `POST /api/auth/register` · `POST /api/auth/login` | Turnstile | Buat akun atau masuk, lalu terbitkan sesi. |
| `POST /api/auth/logout` | Cookie atau Bearer | Cabut sesi yang dikirim dan bersihkan cookie. |
| `POST /api/session/bootstrap` · `GET /api/me` | Sesi | Pulihkan sesi atau ambil profil serta statistik. |
| `PATCH /api/me/preferences` | Sesi | Ubah preferensi dan profil. |
| `GET /api/progress` · `POST /api/progress` | Sesi | Baca atau perbarui progres. Status selesai dan nilai terbaik dipertahankan. |
| `GET /api/quota` | Sesi | Lihat batas dan penggunaan suara, giliran AI, waktu reset serta status BYOK. |
| `POST /api/stt` | Sesi | Transkripsikan satu klip bahasa Jepang. |
| `POST /api/chat/start` · `POST /api/chat/turn` | Sesi | Mulai skenario lalu kirim giliran pengguna, maksimal 320 karakter per jawaban. |
| `GET /api/srs/due` · `GET /api/srs/items` | Sesi | Baca kartu jatuh tempo atau seluruh koleksi dengan filter level dan batas hasil. |
| `POST /api/srs/items` · `POST /api/srs/review` | Sesi | Simpan hingga tiga kartu atau kirim sekumpulan penilaian. |
| `DELETE /api/srs/items/:id` | Sesi | Hapus satu kartu milik akun aktif. |

### Kontrak transkripsi

Kirim badan permintaan berupa **WAV PCM 16-bit little-endian, mono, 16.000 Hz** dengan `Content-Type: audio/wav`. Formatnya memakai header RIFF 44 byte dan satu blok data, tanpa chunk tambahan. [Perekam](./src/lib/recording.ts) menggunakan `MediaRecorder` lalu mendekode rekaman ke 16 kHz dengan `OfflineAudioContext`. Ukuran maksimum **480.044 byte** berasal dari `44 + 15 × 16.000 × 2`. [Server](./server/routes/stt.ts) memeriksa panjang aktual, seluruh header dan jumlah sampel sebelum mencadangkan detik.

Contoh respons ketika pemakaian hari itu mencapai lima detik.

```json
{
  "ok": true,
  "data": {
    "text": "おはようございます。",
    "quota": { "day_utc": "2027-01-01", "stt_sec_used": 5, "stt_sec_limit": 180 }
  },
  "request_id": "1f3bd453-ac41-4038-a9da-30ee32b76492"
}
```

Teks kosong berarti tidak ada ujaran yang dikenali. Kesalahan mengembalikan `ok: false`, `error.code`, `error.message` dan `request_id`.

| Status | Arti |
| --- | --- |
| `400` · `415` | WAV rusak atau kosong, tipe media salah atau encoding tidak didukung. |
| `401` · `403` | Sesi tidak berlaku atau origin ditolak. |
| `413` | Ukuran melebihi batas rute. |
| `429` | Sisa detik kurang dari durasi klip. Whisper tidak dipanggil. |
| `503` | Workers AI tidak aktif, konfigurasi belum lengkap atau layanan gagal. |

## Pengembangan lokal

Gunakan **Node.js 24** dan npm. Pengujian integrasi menggunakan `node:sqlite` di memori. Suite otomatis menggunakan pengganti layanan AI dan mikrofon. Menjalankan inferensi melalui binding pengembangan yang terhubung ke Cloudflare [tetap memakai kuota akun](https://developers.cloudflare.com/pages/functions/bindings/#workers-ai).

```bash
git clone https://github.com/Siddiq-Ahrais/JapsEasy.git
cd JapsEasy
npm ci
```

Salin [`.dev.vars.example`](./.dev.vars.example) menjadi `.dev.vars` untuk konfigurasi lokal. Biarkan berkas itu di luar Git. Gunakan nilai lokal untuk `SESSION_PEPPER` dan pasangan [kunci pengujian Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) untuk `TURNSTILE_SITEKEY` serta `TURNSTILE_SECRET`. Sesuaikan `TURNSTILE_HOSTNAMES` dengan hostname pengujian yang dikembalikan oleh Siteverify. Kunci penyedia percakapan bersifat opsional.

```bash
npm run db:migrate:local
npm run build
npm run pages:dev
```

Buka alamat yang ditampilkan Wrangler, umumnya `http://localhost:8788`. Untuk penyuntingan antarmuka dengan Vite, biarkan Pages berjalan dan jalankan `npm run dev` di terminal kedua. Proksi Vite meneruskan `/api` ke `127.0.0.1:8788`.

| Pemeriksaan | Perintah | Cakupan |
| --- | --- | --- |
| Tipe | `npm run typecheck` | Aplikasi, kontrak bersama, fungsi server dan tes. |
| Lint | `npm run lint` | TypeScript, aturan React Hooks dan service worker. |
| Tes | `npm test` | [Suite Vitest](./tests) mencakup autentikasi, materi, goresan, TTS, STT, parser dan SM-2. |
| Build | `npm run build` | Hasil produksi di `dist/` beserta daftar aset pramuat. |
| Tipe Cloudflare | `npm run cf:types` | Perbarui `worker-configuration.d.ts` setelah konfigurasi binding berubah. |

Untuk memeriksa jalur suara, mulai dari [tes perekam](./tests/recording.test.ts), [tes pengenalan browser](./tests/stt.test.ts) dan [tes API dengan SQLite](./tests/speech-api.test.ts). Saat menguji di perangkat, periksa izin ditolak, pembatalan sebelum kirim, pengiriman klip pendek, pergantian kartu dan kondisi kuota habis. Pada Roleplay, pastikan draf masih dapat disunting.

## Rilis

**[v1.1.0](https://github.com/Siddiq-Ahrais/JapsEasy/releases/tag/v1.1.0)** menambahkan jalur Whisper di empat layar, pratinjau lokal dan kuota detik. Versi ini menggunakan kolom `daily_quota.stt_sec` yang sudah tersedia. Tidak ada migrasi baru untuk instalasi yang sudah memakai tiga migrasi awal.

1. Untuk instalasi baru, hubungkan proyek Pages ke D1 melalui `DB` dan Workers AI melalui `AI`. Sesuaikan [konfigurasi Wrangler](./wrangler.jsonc) dengan proyek, basis data dan host milikmu. Atur rahasia `SESSION_PEPPER` dan `TURNSTILE_SECRET` di Cloudflare. Terapkan migrasi ke database tujuan jika diperlukan.
2. Selaraskan versi di `package.json`, `package-lock.json` dan `APP_VERSION`. Perbarui tipe Wrangler dan versi cache saat aset berubah.
3. Setelah pemeriksaan lulus, deploy `dist/` bersama [Pages Functions](./functions) menggunakan `npm run pages:deploy` untuk proyek yang sudah dikonfigurasi. Periksa `/api/health`, versi service worker, tampilan seluler dan rute privat sebelum menandai commit sebagai rilis.
4. Tautkan catatan perubahan ke commit yang telah diverifikasi di [GitHub Releases](https://github.com/Siddiq-Ahrais/JapsEasy/releases).

Dokumen rancangan awal mencakup [cakupan](./docs/00-MASTER-CONTRACT.md), [alur belajar](./docs/01-architecture-userflow-n5-n1.md), [kurikulum](./docs/02-curriculum-dialogs-n5-n3-roadmap-n2-n1.md) dan [API awal](./docs/03-cloudflare-pages-d1-api-contract.md). Untuk perilaku versi ini, periksa rute dan kontrak yang ditautkan di atas.

## Lisensi

© 2026 Ahmad Raisul Siddiq. Kode aplikasi dan materi percakapan orisinal tersedia di bawah [GNU Affero General Public License v3.0 (AGPL-3.0)](./LICENSE).

Data pihak ketiga mengikuti lisensi masing-masing. [NOTICE.md](./NOTICE.md) dan [halaman kredit](https://japseasy.pages.dev/credits) memuat atribusi OpenJLPT, JMdict, KANJIDIC2, KRADFILE/RADKFILE, orme-jp, Open Multilingual Wordnet, Kanjium, Tatoeba dan KanjiVG. Data leksikal turunan memakai CC BY-SA 4.0, contoh Tatoeba mempertahankan ID sumber dan data goresan KanjiVG memakai CC BY-SA 3.0.

JapsEasy merupakan proyek independen. Pengelompokan JLPT berdasarkan perkiraan komunitas. Rujukan IRODORI mengarah langsung ke situs resmi The Japan Foundation.
