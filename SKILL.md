---
name: vidio-narasi
description: Buat paket lengkap video narasi (9:16, 16:9, 1:1, 4:5; 30 detik->2 menit) mulai dari niche/topik interaktif (random atau riset terkini), naskah & ide visual per segmen, opsi avatar host interaktif (avatar tersimpan `it-hud-host` / `bandana-flat-host` atau buat baru lewat `create-avatar`), 21 gaya ilustrasi (termasuk `manga-3d-komedi`) & Vidio Style Library (`chaos-brainrot-oled`, `cinematic-oneshot-astra`, `design-taste-frontend`, `recipe-cutaway-canvas`), audio VO, perakitan MP4, subtitle, hingga thumbnail dan caption. Gunakan saat memanggil skill ini, menyebut preset gaya di atas, "vidio style library", memakai avatar yang sudah ada, meminta naskah bersegmen, atau merakit video narasi ke MP4.
---
# Vidio Narasi

Skill ini mengubah ide atau topik menjadi paket produksi lengkap video narasi siap tayang (mendukung vertikal 9:16, landscape 16:9, persegi 1:1, maupun potret 4:5), mulai dari penentuan niche dan topik (acak atau hasil riset terkini berbasis web), naskah terstruktur, pemilihan gaya interaktif (21 gaya ilustrasi + 4 resep terintegrasi dari **Vidio Style Library** di folder `references/`), opsi interaktif **avatar host/narator** (`assets/it-hud-host/`, `assets/bandana-flat-host/`, atau membuat baru lewat skill `create-avatar`), audio voiceover, perakitan satu file MP4 utuh (Python + FFmpeg 2.5D/kinetic, HTML5 Canvas + Chromium, atau AI Video One-Shot), subtitle, hingga penawaran interaktif **thumbnail** dan **caption posting** di akhir produksi.

## When to Use

- Pengguna memanggil skill ini tanpa prompt atau tanpa menyebutkan topik maupun detail produksi.
- Pengguna memanggil salah satu preset gaya terkunci: **`manga-3d-komedi`**, **`chaos-brainrot-oled`**, **`cinematic-oneshot-astra`**, **`design-taste-frontend`**, atau **`recipe-cutaway-canvas`**.
- Pengguna menyebut **"vidio style library"**, **"style library"**, atau ingin menambahkan gaya baru ke library.
- Pengguna meminta video narasi dengan **avatar host/narator** (baik memakai avatar tersimpan maupun membuat baru).
- Pengguna meminta naskah video bersegmen (misalnya 90-120 detik dalam 15-20 segmen) beserta ide visual per segmen.
- Pengguna meminta pembuatan ilustrasi konsisten untuk tiap segmen, audio voiceover, penggabungan ke satu file MP4 dengan efek 2.5D partikel/motion graphics dan subtitle, serta thumbnail dan caption posting media sosial.

## Steps

### 0. Pemeriksaan Kelengkapan Tools & Opsi Fallback Praktis (Wajib di Awal Eksekusi)

Di **awal eksekusi** sebelum memulai intake atau produksi, periksa terlebih dahulu ketersediaan alat (tools) di sesi percakapan saat ini:

1. **Generator Gambar** (`image_generation_tool:generate_image` atau `image_gen:generate_image`) untuk ilustrasi tiap segmen dan thumbnail.
2. **Text-to-Speech** (`text_to_speech:generate_speech`, termasuk melalui skill `system:speech-generate` bila tersedia) untuk audio voiceover (VO).
3. **Lingkungan Render Video / Kode** (sandbox Python dengan OpenCV/NumPy/Pillow dan FFmpeg; serta `/usr/bin/chromium` bila memakai gaya `recipe-cutaway-canvas`).
4. **Generator Video AI** (`video_generation:generate_video_from_inputs`) khusus bila memakai gaya **`cinematic-oneshot-astra`**.

**Aturan pelaporan transparan & lanjut eksekusi:**

- Jika seluruh alat yang relevan dengan gaya terpilih tersedia, langsung lanjutkan alur intake interaktif dan produksi penuh sampai file MP4.
- Jika ada alat yang **kurang / tidak tersedia** di sesi ini:
  1. **Sampaikan terlebih dahulu kepada pengguna** secara ringkas dan jelas: **apa saja yang BISA dikerjakan** (mis. naskah, rencana visual, ilustrasi konsisten, skrip VO polos siap tempel, kode HTML/Python atau prompt AI video siap pakai, panduan animasi per segmen) dan **apa saja yang TIDAK BISA dikerjakan** di sesi ini (mis. generate audio VO langsung, render Chromium/MP4, atau generate video AI).
  2. **Setelah menyampaikan hal tersebut, langsung lanjutkan eksekusi sesuai perintah/input pengguna** menggunakan Opsi Fallback Praktis yang relevan (jangan berhenti menjanjikan file yang alatnya tidak aktif, dan jangan membuang giliran jika input pengguna sudah lengkap).

### 1. Intake Interaktif Wajib dengan `ask_question`

Jika pengguna memanggil skill tanpa prompt lengkap atau masih ada detail produksi yang belum disebutkan, **WAJIB meminta informasi input secara interaktif menggunakan tool `ask_question`** (jangan menggantinya dengan daftar teks panjang di chat selama `ask_question` tersedia).

**Pengecualian preset cepat:**

- Jika pengguna sudah menyebut topik spesifik di prompt awal, lewati tahap penawaran niche/sumber topik (1A) dan langsung lanjut ke pemilihan style (Tahap 1B).
- Jika pengguna sudah menyebut nama salah satu preset terkunci (`manga-3d-komedi`, `chaos-brainrot-oled`, `cinematic-oneshot-astra`, `design-taste-frontend`, atau `recipe-cutaway-canvas`), langsung kunci seluruh parameter gaya dari bagian preset/referensi terkait dan lewati pertanyaan pemilihan gaya.

**Aturan teknis `ask_question`:**

- Setiap panggilan `ask_question` menampung maksimal **3 pertanyaan**, dan setiap pertanyaan menampung **2 sampai 5 opsi** (jangan pernah menambahkan opsi `"Other"` atau `"Lainnya"` karena UI sudah menyediakan kolom isian bebas secara otomatis).
- Lewati pertanyaan yang jawabannya sudah jelas disebutkan pengguna di prompt awal.
- Jika `ask_question` benar-benar tidak tersedia di sesi tersebut, baru gunakan pertanyaan bernomor singkat di teks chat.

#### Tahap 1A - Penentuan Niche & Sumber Topik (jika topik belum ditentukan pengguna)

1. **Tawarkan Niche Topik** (`ask_question`, 1 pertanyaan, 5 opsi):
   - Sesuaikan 1-2 opsi teratas jika ada foto lampiran atau konteks pengguna, lalu lengkapi dengan pilihan niche umum, misalnya:
     - `Teknologi, AI & Dunia Digital`
     - `Edukasi, Sains & Fakta Menarik`
     - `Sejarah, Budaya & Cerita Inspiratif`
     - `Kuliner, Lifestyle & Tips Harian`
     - `Bisnis, Keuangan & Produktivitas`
2. **Setelah pengguna memilih niche, tanyakan Sumber Topik** (`ask_question`, 1 pertanyaan, 2 opsi):
   - `Topik random (buatkan ide acak kreatif di niche ini)`
   - `Topik hasil riset terkini (cari tren/berita terbaru)`
3. **Cabang sesuai jawaban:**
   - **Jika memilih `Topik random`**: langsung usulkan 3-5 ide topik acak yang menarik & siap viral di niche tersebut (atau kunci 1 pilihan bila pengguna meminta langsung jalan), lalu lanjutkan ke Tahap 1B.
   - **Jika memilih `Topik hasil riset terkini`**:
     1. **Tanyakan rentang waktu / durasi riset** (`ask_question`, 1 pertanyaan, 4 opsi):
        - `24 jam terakhir`
        - `7 hari terakhir (seminggu)`
        - `30 hari terakhir (sebulan)`
        - `3-6 bulan terakhir`
     2. **Lakukan riset web aktif (`google:search`)** dengan menambatkan pencarian pada tanggal saat ini (`current_datetime`) dan rentang waktu yang dipilih pengguna.
     3. **Sajikan daftar topik riset terkini** (3-5 topik paling relevan & kuat untuk dijadikan video narasi, masing-masing dengan sudut pandang/*hook* singkat dan sitasi sumber).
     4. **Minta pengguna memilih 1 topik** lewat `ask_question` (maks 5 opsi) sebelum lanjut ke Tahap 1B.

#### Tahap 1B - Pemilihan Style Visual (Interaktif 3 Pilihan), Bahasa, Durasi & Orientasi

**Putaran Gaya 1 - Mode Pemilihan Style & Bahasa (`ask_question`, 2 pertanyaan):**

Saat masuk ke tahap pemilihan style video, **WAJIB langsung munculkan 3 pilihan interaktif**:

1. **Cara memilih style video** (3 opsi):
   - `Rekomendasi paling cocok (langsung dipilihkan 1 style terbaik)`
   - `Rekomendasi beberapa pilihan (tampilkan beberapa style yang cocok)`
   - `Pilih sendiri (tampilkan semua list style vidio)`
2. **Bahasa voiceover dan subtitle** (4 opsi):
   - `VO Indonesia + subtitle Indonesia`
   - `VO Indonesia + subtitle Inggris`
   - `VO Indonesia tanpa subtitle`
   - `VO Inggris + subtitle Indonesia`

---

**Cabang 1 - Jika memilih `Rekomendasi paling cocok`:**

1. Berdasarkan topik, niche, dan audiens yang dipilih, **langsung kunci 1 style terbaik** (dari 21 gaya ilustrasi atau 4 gaya `Vidio Style Library`, beserta paduan Filter Anti-Slop `design-taste-frontend` bila cocok).
2. Sampaikan singkat di chat **style mana yang dikunci** dan alasannya (1-2 kalimat).
3. **Langsung ke langkah berikutnya tanpa bertanya memilih style lagi** — panggil `ask_question` (2 pertanyaan):
   - **Durasi target video** (4 opsi):
     - `10-30 detik (teaser / explainer cepat)` *(atau `30-60 detik` bila bukan preset cepat Library)*
     - `30-60 detik (6-10 segmen)`
     - `60-90 detik (10-15 segmen)`
     - `90-120 detik (15-20 segmen)`
   - **Orientasi dan rasio video** (4 opsi):
     - `9:16 Vertikal (Reels/TikTok/Shorts)`
     - `16:9 Landscape (YouTube/Presentasi)`
     - `1:1 Persegi (Feed)`
     - `4:5 Potret (Instagram Feed)`
4. Setelah durasi dan orientasi dipilih, langsung lanjut ke **Tahap 1C (Avatar Host/Narator)**.

---

**Cabang 2 - Jika memilih `Rekomendasi beberapa pilihan`:**

1. Berdasarkan topik dan niche, siapkan **3-4 style pilihan yang paling direkomendasikan** (bisa gabungan dari 21 gaya ilustrasi dan/atau 4 gaya `Vidio Style Library`) lengkap dengan alasan/nuansa singkat tiap opsi.
2. **Sajikan seluruh opsi secara interaktif dengan `ask_question` (3 pertanyaan):**
   - **Pilih style dari rekomendasi** (4-5 opsi):
     - `[Style Rekomendasi 1] — [nuansa singkat]` *(paling disarankan)*
     - `[Style Rekomendasi 2] — [nuansa singkat]`
     - `[Style Rekomendasi 3] — [nuansa singkat]`
     - `[Style Rekomendasi 4] — [nuansa singkat]` *(opsional)*
     - `Lihat semua list style (pilih sendiri)` *(bila dipilih, alihkan ke Cabang 3)*
   - **Durasi target video** (4 opsi):
     - `30-60 detik (6-10 segmen)` *(atau `10-30 detik` bila relevan dengan preset cepat Library)*
     - `60-90 detik (10-15 segmen)`
     - `90-120 detik (15-20 segmen)`
     - `Lebih dari 2 menit (20+ segmen)`
   - **Orientasi dan rasio video** (4 opsi):
     - `9:16 Vertikal (Reels/TikTok/Shorts)`
     - `16:9 Landscape (YouTube/Presentasi)`
     - `1:1 Persegi (Feed)`
     - `4:5 Potret (Instagram Feed)`
3. Kunci style yang dipilih pengguna lalu lanjut ke **Tahap 1C (Avatar Host/Narator)**.

---

**Cabang 3 - Jika memilih `Pilih sendiri`:**

1. **Tampilkan semua list style video** di chat secara rapi dan bernomor agar seluruh opsi terlihat jelas:
   - **21 Gaya Katalog Ilustrasi Narasi** (5 kategori lengkap dengan deskripsi singkat 1 baris tiap gaya) — lihat bagian **Katalog Style Visual Narasi**.
   - **4 Gaya Vidio Style Library** (`chaos-brainrot-oled`, `cinematic-oneshot-astra`, `recipe-cutaway-canvas`, `design-taste-frontend`) beserta catatan bahwa `design-taste-frontend` juga bisa dipakai sebagai filter anti-slop.
   - Beri catatan singkat bahwa pengguna dapat memilih lewat menu interaktif di bawah **atau** langsung mengetik nomor/nama style di kolom isian bebas.
2. **Putaran Gaya 2C — `ask_question` (3 pertanyaan):**
   - **Kelompok / Jalur style video** (3 opsi):
     - `Katalog Ilustrasi Narasi (21 gaya gambar + VO + 2.5D MP4)`
     - `Vidio Style Library (Motion Python, Canvas, AI One-Shot, Anti-Slop)`
     - `Katalog Ilustrasi + Filter Anti-Slop (design-taste-frontend)`
   - **Durasi target video** (4 opsi):
     - `10-30 detik (teaser / explainer cepat)`
     - `30-60 detik (6-10 segmen)`
     - `60-90 detik (10-15 segmen)`
     - `90-120 detik (15-20 segmen)`
   - **Orientasi dan rasio video** (4 opsi):
     - `9:16 Vertikal (Reels/TikTok/Shorts)`
     - `16:9 Landscape (YouTube/Presentasi)`
     - `1:1 Persegi (Feed)`
     - `4:5 Potret (Instagram Feed)`
3. **Putaran Gaya 3C — `ask_question` (1 pertanyaan, sesuai jalur Putaran 2C):**
   - **Jika memilih `Vidio Style Library`** (4 opsi):
     - `chaos-brainrot-oled (Python + ffmpeg, 140 BPM kinetic typography, OLED neon)`
     - `cinematic-oneshot-astra (AI video sinematik 10s+ one continuous shot)`
     - `recipe-cutaway-canvas (HTML5 Canvas cutaway + counter takaran live)`
     - `design-taste-frontend (Editorial tenang, anti-slop, ruang lega)`
   - **Jika memilih `Katalog Ilustrasi Narasi` atau `Katalog Ilustrasi + Filter Anti-Slop`** (5 opsi):
     - `Ilustrasi Editorial & Seni` (Gouache, Watercolor, Linocut, Ink & Wash)
     - `Sinematik & Realistis` (Semi-Realistis, Documentary, Noir, Pastel Film 35mm)
     - `2D, Vektor & Budaya` (Ukiyo-e, Flat-Vector, Anime Sinematik, Silhouette)
     - `3D & Modern Digital` (Isometrik 2.5D/3D, 3D Clay/Pixar-like, Low-Poly 3D, Cyberpunk, Manga 3D Komedi)
     - `Kolase & Edukasi Viral` (Kolase Zine, Infografis Sains, Whiteboard Sketch, Paper-Cutout)
     *(Lalu lanjut **Putaran Gaya 4C** dengan 1 pertanyaan `ask_question`: pilih **Gaya visual spesifik** — seluruh 4 gaya dari kategori terpilih, atau 5 gaya khusus untuk `3D & Modern Digital` termasuk `Manga 3D Komedi (manga-3d-komedi)`.)*
4. Setelah style terkunci, lanjut ke **Tahap 1C (Avatar Host/Narator)**.

#### Tahap 1C - Pilihan Penggunaan Avatar Host/Narator (Interaktif Wajib)

Tepat setelah parameter gaya, durasi, dan orientasi terkunci (lewati hanya jika pengguna sudah menyebut avatar secara spesifik di prompt awal), **WAJIB tanyakan penggunaan avatar host/narator secara interaktif** via `ask_question`:

1. **Pertanyaan 1 (gunakan avatar atau tidak):**
   - `Ya, gunakan avatar host/narator di video`
   - `Tidak perlu avatar host`

2. **Jika pengguna memilih `Ya, gunakan avatar host/narator di video`, tanyakan sumber avatar via `ask_question`:**
   - `Gunakan avatar yang sudah ada (tersimpan di vidio-narasi)`
   - `Buat avatar baru sendiri (jalankan skill create-avatar)`

3. **Cabang sesuai pilihan sumber avatar:**
   - **Jika memilih `Gunakan avatar yang sudah ada`:**
     Tampilkan pilihan preset avatar tersimpan beserta mode geraknya via `ask_question` (2 pertanyaan):
     - **Pilih avatar tersimpan** (2 opsi):
       - `it-hud-host (pria kemeja putih + kaus marun, kacamata bertali, bingkai HUD cyan-ungu)`
       - `bandana-flat-host (pria ikat kepala biru + kaus hitam arang, flat-vector minimalis)`
     - **Mode animasi avatar di video** (3 opsi):
       - `Lip-sync 4 ekspresi + lompat kiri-kanan menunjuk fokus objek`
       - `Lip-sync 4 ekspresi + pantul mengikuti ritme suara (posisi tetap)`
       - `Avatar diam dengan bingkai/equalizer audio berputar halus`
     Muat file aset avatar terpilih dari `assets/<slug>/` (lihat tabel **Avatar Host Tersimpan** di bawah) sebelum masuk ke tahap render MP4.

   - **Jika memilih `Buat avatar baru sendiri`:**
     1. **Panggil skill `user:create-avatar`** dengan `lookup_skills`.
     2. **Jalankan seluruh alur `create-avatar` hingga selesai** (panduan rekomendasi gambar -> upload gambar interaktif -> restyle -> pembuatan 4 sprite ekspresi *lip-sync* `idle`, `talk_mid`, `talk_wide`, `blink` dan/atau file `.tsx`).
     3. Setelah avatar baru selesai dibuat dan disetujui pengguna, **lanjutkan kembali alur `vidio-narasi` ke Tahap 2** menggunakan avatar yang baru dibuat tersebut (serta tanyakan singkat mode animasi avatar bila belum dipilih).

Setelah seluruh jawaban diterima, lanjutkan dengan default masuk akal untuk detail teknis minor (24-30 fps, efek Ken Burns + partikel cahaya 2.5D, progress bar tipis di atas, badge pembuka/penutup).

## Avatar Host Tersimpan (`assets/`)

Kedua avatar host tersimpan langsung di dalam folder `assets/` skill ini, lengkap dengan 4 sprite ekspresi *lip-sync* (`idle.jpg`, `talk_mid.jpg`, `talk_wide.jpg`, `blink.jpg`) yang sudah terkunci secara visual dan komponen React/Remotion `.tsx`:

| Slug Avatar | Gaya & Ciri Visual | Komponen TSX | File Sprite Lip-Sync |
| --- | --- | --- | --- |
| `it-hud-host` | Pria Indonesia semi-realistis, rambut hitam pendek, janggut dagu, kemeja putih di atas kaus marun, kacamata bertali di leher, bingkai lingkaran HUD sirkuit cyan-biru-ungu (`{}`, `</>`,`01`,`10`, microchip). | `assets/it-hud-host/QlcHostCharacter.tsx` | `assets/it-hud-host/idle.jpg`, `talk_mid.jpg`, `talk_wide.jpg`, `blink.jpg` |
| `bandana-flat-host` | Pria Indonesia ceria gaya flat-vector minimalis bersih, ikat kepala/bandana biru royal, rambut hitam pendek, pipi hangat kemerahan, janggut dagu rapi, kaus hitam arang, bingkai lingkaran biru minimalis. | `assets/bandana-flat-host/BandanaHostCharacter.tsx` | `assets/bandana-flat-host/idle.jpg`, `talk_mid.jpg`, `talk_wide.jpg`, `blink.jpg` |

**Aturan sinkronisasi 4 sprite lip-sync ke audio VO (RMS energy per frame):**

- `idle.jpg`: saat energi suara RMS `< 0.15` (diam / jeda / konsonan tertutup).
- `talk_mid.jpg`: saat energi suara RMS `0.15` sampai `0.45` (bicara normal).
- `talk_wide.jpg`: saat energi suara RMS `>= 0.46` (intonasi kuat / vokal terbuka).
- `blink.jpg`: selipkan sekitar `0.13` detik setiap `~3.5` detik saat tidak di puncak intonasi tinggi.
- Gunakan modulasi suku kata halus (mis. `sin(t * 17.5)`) agar mulut tetap bergerak alami selama vokal panjang.

## Vidio Style Library Terintegrasi (`references/`)

Gaya-gaya terprogram, AI one-shot, dan lapisan anti-slop dari **Vidio Style Library** tersimpan di folder `references/`. Kapan pun salah satu gaya di bawah ini dipilih atau dipanggil langsung oleh pengguna, **wajib baca file `references/<style-slug>.md` terkait** sebelum menyusun naskah, visual, audio, atau kode render:

| Style Slug | Engine / Peran | Ritme / Karakter | Ringkasan Visual & Aturan Utama | File Referensi |
| --- | --- | --- | --- | --- |
| `chaos-brainrot-oled` | Python + ffmpeg, 9:16 (1080x1920, 30 fps) | 140 BPM, whip-pan cepat | Kinetic typography ultra-cepat di atas kanvas gelap OLED, aksen neon lime/cyan/magenta, RGB chromatic split, scanline tipis, kamera shake per beat, primitif prosedural (DNA 3D, starfield, grid, mini IDE), serta audio stereo sintetis + envelope RMS reaktif. | `references/chaos-brainrot-oled.md` |
| `cinematic-oneshot-astra` | Video Generatif AI, sinematik 10s+ | One continuous unbroken tracking shot | IMAX 70mm anamorphic tanpa cut dari gelap obsidian & percikan emas, menembus prisma kristal ke lanskap fajar di atas awan, menanjak ke orbit Bumi saat matahari terbit, hingga halo cahaya di frame akhir dengan teks tunggal minimalis. Skor orkestra-elektronik mengalir mulus. | `references/cinematic-oneshot-astra.md` |
| `design-taste-frontend` | Editorial / Anti-Slop Layer (UI & Motion) | Tenang, tajam, berruang lega | Disarikan dari `Leonxlnx/taste-skill` (Taste Skill 2.6): pembuka jelas dalam 3 detik, satu subjek dominan, warna diambil dari material/cahaya nyata, anti-slop (tanpa eyebrow `01/02`, card trio generik, glow/ungu preset), perubahan skala antar-bagian, serta audit visual quarter-size & full-size. | `references/design-taste-frontend.md` |
| `recipe-cutaway-canvas` | HTML5 Canvas/JS + Chromium + ffmpeg, 9:16 (1080x1920, 30 fps, ~30s) | Explainer halus, fisika & takaran live | Visual cutaway wadah kosong hingga sajian selesai di atas latar hangat `#12100e` dan permukaan meja, fisika tuang/jatuh/uap/gradien, callout garis penunjuk kiri-kanan dengan counter takaran real-time, kartu ringkasan resep akhir, sound design foley sintetis, serta mode interaktif play/pause/scrub. | `references/recipe-cutaway-canvas.md` |

**Panduan Eksekusi Gaya Library:**

- **Sesuaikan konten:** Ganti seluruh teks, takaran, judul akhir, objek, durasi, warna aksen opsional, dan skenario adegan agar cocok dengan topik baru pengguna.
- **`chaos-brainrot-oled` (Python + ffmpeg):** Sintesis audio WAV stereo 44.1 kHz + envelope RMS JSON, render frame RGB24 langsung ke pipe `ffmpeg` (`libx264`, `yuv420p`, `-movflags +faststart`, AAC 192k), lalu audit contact sheet frame kunci `3x2`.
- **`recipe-cutaway-canvas` (HTML5 Canvas/JS + Chromium):** Buat file HTML interaktif dengan `window.renderAtTime(t)` deterministik dan mode `?render=1`, tangkap frame via CDP ke `ffmpeg` beserta audio foley sintetis, lalu serahkan MP4 dan HTML interaktifnya.
- **`cinematic-oneshot-astra` (Video Generatif AI):** Susun prompt noun-phrase lengkap mengikuti struktur one-shot & aturan teks ketat pada file referensi, lalu jalankan `video_generation:generate_video_from_inputs`.
- **`design-taste-frontend` (Filter Anti-Slop):** Dapat dipakai berdiri sendiri maupun dipadukan di atas salah satu dari 21 gaya ilustrasi narasi untuk mengunci kebersihan komposisi, tipografi, kontras, dan perubahan skala. *(Catatan: jika gaya eksplisit seperti `chaos-brainrot-oled` meminta neon atau OLED hitam pekat, utamakan spesifikasi gaya yang diminta pengguna.)*

## Preset Gaya Terkunci: `manga-3d-komedi`

Kapan pun pengguna memanggil nama **`manga-3d-komedi`** (langsung lewat prompt atau memilih **`Manga 3D Komedi`** dari kategori `3D & Modern Digital`), terapkan seluruh paket gaya berikut secara konsisten di naskah, visual, kamera, VFX, pencahayaan, dan audio:

- **Visual & Rendering (Hyper-detailed Stylized 3D CGI):** Render 3D bertekstur realistis ala film animasi layar lebar (detail pori kulit, keringat, kain, debu, lumpur, percikan air/logam, pencahayaan sinematik), dipadukan proporsi dan ekspresi wajah bergaya manga/anime.
- **Fisika & Ekspresi (Extreme Squash-and-Stretch / Slapstick):** Fisika kartun/manga ekstrem - pipi menggembung, wajah penyok elastis seperti karet saat *slow-motion impact*, anggota tubuh memanjang/memantul, serta bekas lekukan pukulan beruntun di tubuh.
- **Kamera Kinetik (Anime-Style Camera):** Perpindahan cepat antara *extreme close-up* wajah terdistorsi, *side-scrolling whip-pan*, *low-angle tracking*, dan *overhead aerial impact shot* tepat saat benturan klimaks.
- **VFX & Tipografi Komik (Comic-Book Onomatopoeia):** Garis kecepatan radial (*speed lines*), semburan debu/lumpur/uap tebal, percikan energi, dan tipografi onomatopoeia 3D metalik seperti **"CRACK!"** dan **"BOOM!"** yang meledak di tengah frame saat benturan puncak.
- **Arc Pencahayaan 3 Babak:**
  1. *Pembuka:* Cahaya *golden hour* hangat dengan backlight keemasan.
  2. *Klimaks:* Berubah dramatis menjadi langit awan badai gelap, angin kencang, atau gerimis tipis saat serangan pamungkas.
  3. *Penutup:* Kembali ke cahaya senja hangat yang tenang untuk kontras komedi.
- **Ritme, Sound Design & Deadpan Punchline:** Tempo aksi cepat dengan efek suara pukulan *crunchy*, *whoosh* karet elastis, benturan keras, lalu ditutup dengan *standoff* sunyi dan *punchline* komedi konyol yang kontras (misalnya kemunculan benda/hewan kecil tak terduga seperti bebek karet kuning dengan satu bunyi *cit* pelan dan reaksi melongo).
- **Template Kata Kunci Prompt (siap tempel/adaptasi):**
  `hyper-detailed stylized 3D CGI martial arts action-comedy animation, realistic textures and cinematic lighting, extreme squash-and-stretch cartoon physics, exaggerated anime/manga facial expressions, radial speed lines, kinetic whip-pan and extreme close-up camera, overhead impact shot, weathered metallic 3D comic-book onomatopoeia text ("CRACK!", "BOOM!"), dramatic lighting shift from golden hour to dark storm clouds to peaceful sunset, visceral crunchy impact SFX and deadpan comedy punchline ending`

## Katalog Style Visual Narasi (5 Kategori = 21 Gaya)

Gunakan satu gaya yang dipilih secara terkunci di seluruh prompt gambar (art style, tekstur, pencahayaan, dan palet 4-5 warna harmonis):

1. **Ilustrasi Editorial & Seni**:
   - Editorial Gouache Hangat - sapuan kuas bertekstur kertas, warna hangat; cocok untuk cerita komunitas, budaya, atau edukasi lokal.
   - Watercolor Storybook - cat air lembut, transparan, dan puitis; pas untuk kisah anak, sejarah, atau refleksi spiritual.
   - Linocut / Woodblock Print - cetak grafis tegas dengan tekstur ukir klasik dan palet terbatas.
   - Ink & Wash (Tinta & Sapuan) - garis tinta halus berpadu bayangan lembut untuk kisah klasik atau filosofis.

2. **Sinematik & Realistis**:
   - Sinematik Semi-Realistis Hangat - detail kulit, air, dan pencahayaan golden hour ala film dokumenter animasi.
   - Photorealistic Documentary - menyerupai rekaman kamera nyata dengan depth of field dangkal.
   - Cinematic Noir / Moody - kontras cahaya-bayangan kuat untuk misteri, fakta mendalam, atau kisah dramatis.
   - Pastel Film / Analog 35mm - nuansa film lawas dengan grain halus dan warna hangat estetik.

3. **2D, Vektor & Budaya**:
   - Ukiyo-e / Ilustrasi Klasik Timur - komposisi dekoratif datar dengan garis kontur rapi dan warna earthy.
   - Flat-Vector Minimalis - bentuk geometris bersih dan warna solid modern untuk explainer cepat, IT, atau kampus.
   - Anime / Manga Sinematik - gaya animasi Jepang dengan langit detail dan pencahayaan ekspresif.
   - Golden Hour Silhouette - dominasi siluet hangat dengan backlight dramatis dan partikel cahaya kuat.

4. **3D & Modern Digital**:
   - Motion Graphics 2.5D/3D (Isometrik) - objek bertumpuk dengan kedalaman ruang untuk diagram sistem, bisnis, atau GIS.
   - 3D Stylized Clay / Pixar-like - karakter dan objek membulat dengan pencahayaan studio lembut.
   - Low-Poly 3D - dunia faset geometris minimalis yang rapi.
   - Cyberpunk / Neon Dark OLED - latar gelap pekat dengan aksen neon biru/ungu/cyan untuk tema teknologi atau coding.
   - Manga 3D Komedi (`manga-3d-komedi`) - CGI 3D hiper-detail + fisika *squash-and-stretch* slapstick + kamera kinetik + tipografi 3D `"CRACK!"`/`"BOOM!"` + arc pencahayaan 3 babak + *punchline* komedi.

5. **Kolase & Edukasi Viral**:
   - Kolase Editorial / Zine (Kliping) - potongan kertas sobek, tekstur foto, dan aksen tipografi tegas.
   - Infografis Sains / Medis Bersih - ilustrasi anatomi atau diagram rapi dengan latar bersih.
   - Whiteboard / Hand-Drawn Sketch - sketsa spidol atau pensil di atas kertas bergaris untuk tutorial.
   - Paper-Cutout Diorama - lapisan kertas bertumpuk dengan bayangan lembut berkesan 3D alami.

### 2. Susun Naskah dan Rencana Visual

Sesuaikan jumlah segmen dan panjang kata dengan durasi pilihan (ritme bicara santai sekitar 120-135 kata per menit, atau tempo agak cepat 145-155 kata per menit):

- 10-30 detik (khusus preset Library cepat): 1 shot one-shot atau 4-6 beat/langkah ringkas.
- 30-60 detik: 6-10 segmen (sekitar 65-130 kata).
- 60-90 detik: 10-15 segmen (sekitar 130-195 kata).
- 90-120 detik: 15-20 segmen (sekitar 195-265 kata).
- Lebih dari 2 menit: 20+ segmen (menyesuaikan durasi target).

Struktur alur: Hook kuat, Konteks/Alasan penting, Poin inti bertahap, Contoh/Penerapan, lalu Penutup + CTA.

Sajikan dalam tabel 4 kolom yang ringkas: Segmen, Durasi, Naskah Narasi (VO), dan Ide Visual (Shot, B-roll, Teks Kinetik, dan sisi posisi avatar bila avatar aktif). Jika topik memuat fakta spesifik, ayat, hadis, atau data, verifikasi sumbernya terlebih dahulu dan cantumkan ringkasan sumber di bawah tabel.

Jika pengguna belum meminta render langsung, tawarkan konfirmasi singkat (bisa menggunakan `ask_question` Ya/Revisi) untuk melanjutkan ke produksi penuh (ilustrasi, voiceover, perakitan MP4). Jika pengguna sudah meminta video utuh sejak awal, lanjutkan langsung ke tahap 3 (sesuai hasil pengecekan tools pada langkah 0).

### 3. Buat Ilustrasi Konsisten untuk Setiap Segmen (atau Siapkan Aset Library)

- **Jika memakai gaya dari `Vidio Style Library`:** Ikuti alur produksi di file `references/<style-slug>.md` terkait (Python + ffmpeg, HTML5 Canvas + Chromium, atau prompt video AI one-shot) dan lewati pembuatan batch ilustrasi segmen kecuali pengguna meminta hybrid.
- **Jika memakai salah satu dari 21 gaya ilustrasi narasi:**
  - Sesuaikan `aspect_ratio` pada `image_generation_tool:generate_image` / `image_gen:generate_image` dengan orientasi pilihan (`9:16`, `16:9`, `1:1`, atau `4:5`).
  - Kunci blok arahan gaya visual (nama style dari katalog atau preset `manga-3d-komedi`, tekstur, pencahayaan, palet 4-5 warna) pada setiap segmen. Jika `design-taste-frontend` aktif sebagai filter, terapkan prinsip anti-slop (satu fokus dominan, ruang lega, warna material alami, perubahan skala antar-segmen).
  - Larang teks, watermark, dan caption di dalam gambar agar subtitle, teks kinetik, dan badge tetap bersih saat dirender (kecuali pada preset `manga-3d-komedi` bila pengguna memang meminta teks onomatopoeia 3D seperti `"CRACK!"` / `"BOOM!"` tertanam di adegan).
  - Buat batch paralel bertahap (4-7 gambar per giliran).
  - Setelah gambar jangkar (lingkungan utama dan karakter narator) selesai dibuat, sertakan `image_references` pada segmen berikutnya yang memakai karakter atau lokasi yang sama supaya wajah, pakaian, dan latar tetap konsisten.
  - Jika pengguna melampirkan foto referensi karakter/objek, gunakan foto tersebut sebagai `image_references` sejak segmen pertama yang menampilkannya.
  - Periksa hasil tiap batch dan regenerasi segmen yang pakaian, karakter, atau gayanya melenceng.

### 4. Buat Audio Voiceover dan Deteksi Timing

- *Catatan Library:* Untuk `chaos-brainrot-oled` dan `recipe-cutaway-canvas`, gunakan resep audio/foley sintetis dari file `references/` terkait (atau gabungkan dengan VO jika pengguna meminta narasi). Untuk `cinematic-oneshot-astra`, audio terintegrasi langsung di prompt video AI.
- *Opsi Fallback Praktis (jika `text_to_speech:generate_speech` tidak tersedia)*: sajikan naskah VO polos siap tempel (tanpa Markdown) beserta penanda jeda dan estimasi durasi per segmen agar pengguna bisa memprosesnya di alat TTS eksternal.
- *Jika tersedia*: gunakan `text_to_speech:generate_speech` dalam satu panggilan utuh agar warna suara, tempo, dan intonasi seragam.
- Tulis skrip sebagai prosa polos sesuai narasi tanpa Markdown. Eja angka dan singkatan sebagaimana harus dibaca.
- Sisipkan `<short pause>` di antara setiap segmen untuk memudahkan pemetaan waktu.
- Setel `language_code` (misalnya `id-ID` untuk bahasa Indonesia) dan `style` sesuai suasana video.
- Jalankan `ffmpeg -af silencedetect` di sandbox untuk mendeteksi jeda antar segmen dan cocokkan dengan batas waktu tiap segmen.

### 5. Rangkai Menjadi Satu File MP4 Utuh

*Opsi Fallback Praktis (jika sandbox Python/FFmpeg tidak tersedia)*: berikan panduan praktis pengaturan gerak/animasi per segmen (Ken Burns, zoom, pan, transisi, dan durasi) untuk editor eksternal seperti CapCut atau VN.

*Jika memakai `chaos-brainrot-oled`, `recipe-cutaway-canvas`, atau `cinematic-oneshot-astra`*: ikuti spesifikasi pipeline render dan validasi di file `references/<style-slug>.md` masing-masing.

*Jika memakai jalur 21 gaya ilustrasi narasi (Python + OpenCV/NumPy/Pillow + FFmpeg)*: bangun skrip yang mengalirkan frame mentah RGB24 langsung ke `ffmpeg`:

- Resolusi sesuai orientasi:
  - `9:16`: 1080x1920
  - `16:9`: 1920x1080
  - `1:1`: 1080x1080
  - `4:5`: 1080x1350
- Pengaturan codec: 24 fps (cepat dan sinematik) atau 30 fps, `libx264` (`-preset veryfast -crf 20-21 -pix_fmt yuv420p`), audio AAC 192k, `-movflags +faststart`.
- Optimasi kecepatan render: pre-bake sprite partikel glow sebagai array `uint8` (tanpa resize di dalam loop frame) dan lakukan alpha blending subtitle/badge/avatar hanya pada bounding box (ROI) patch agar video panjang cepat selesai dirender.
- Gerak 2.5D Ken Burns: variasikan `zoom_in`, `zoom_in_soft`, `zoom_out`, `pan_left`, `pan_right`, dan `tilt_up` dengan kurva ease-in-out. Skalakan gambar awal sekitar 1.15x-1.16x agar tidak muncul tepi hitam.
- Transisi halus: cross-dissolve sekitar 0.4-0.5 detik antar segmen.
- Partikel cahaya 2.5D: sistem partikel 3 lapis kedalaman dengan gerak naik perlahan, ayunan sinusoidal, dan kedip halus sesuai nuansa cahaya gambar.
- Vignette halus dan gradien bawah tipis agar teks/avatar terbaca jelas.
- Subtitle burned-in (kecuali pengguna memilih tanpa subtitle): font sans-serif tebal (misalnya Noto Sans Bold / DejaVu Sans Bold) dalam kotak membulat semi-transparan di zona aman bawah (sekitar 82% tinggi frame untuk 9:16, 86% untuk 16:9/1:1/4:5), maksimal 2-3 baris rapi, dengan fade-in/fade-out per segmen.
- **Komposit Avatar Host (jika diaktifkan pada Tahap 1C):**
  - Crop melingkar bersih pada avatar terpilih (jangan membalik teks/simbol HUD secara horizontal).
  - Tambahkan cincin HUD berputar + *equalizer* bar melingkar reaktif mengikuti amplitudo RMS suara.
  - Terapkan pergantian 4 sprite ekspresi (`idle`, `talk_mid`, `talk_wide`, `blink`) sesuai aturan di bagian **Avatar Host Tersimpan**.
  - Jika mode **lompat kiri-kanan menunjuk objek** dipilih: letakkan avatar di sisi berlawanan dari objek fokus tiap segmen (kanan objek -> avatar kiri, kiri objek -> avatar kanan), animasikan lompatan parabolik dengan *squash-and-stretch*, miringkan avatar ke arah objek, tampilkan panah/garis penunjuk dari avatar ke titik fokus, dan geser kartu teks kinetik ke sisi berlawanan agar tidak bertabrakan.
- Tambahkan progress bar tipis di tepi atas serta badge judul singkat pada pembuka, penutup, dan segmen yang memuat rujukan sumber/dalil.
- Tambahkan ekor audio pendek (`apad`) sekitar 0.8-1.0 detik dengan `afade` keluar serta fade-in/fade-out gambar di awal dan akhir video.

Simpan file akhir ke `artifacts/file_generation/ttl=63d/output/<nama_file>.mp4`.

### 6. Verifikasi dan Presentasikan Hasil

- Periksa durasi, resolusi, frame rate, dan ukuran file dengan `ffprobe`.
- Ekstrak 3 cuplikan frame (awal, tengah, akhir) atau contact sheet `3x2` (untuk preset Library) dengan `ffmpeg` lalu periksa dengan `view_file` untuk memastikan posisi avatar, pointer, teks kinetik/subtitle, badge, partikel, dan proporsi gambar rapi.
- Tampilkan file MP4 akhir (serta file HTML interaktif bila memakai `recipe-cutaway-canvas`) kepada pengguna menggunakan `google:show_file`.

### 7. Pertanyaan Interaktif Pasca-Produksi (Thumbnail & Caption Posting)

Tepat setelah file MP4 selesai dipresentasikan, **tanyakan secara interaktif menggunakan `ask_question`** apakah pengguna membutuhkan aset pelengkap untuk publikasi (maksimal 3 pertanyaan, tanpa opsi `"Other"`/`"Lainnya"`):

1. **Paket pelengkap pasca-produksi** (4 opsi):
   - `Buat thumbnail + caption posting siap pakai`
   - `Buat thumbnail saja`
   - `Buat caption posting + hashtag saja`
   - `Cukup, tidak perlu thumbnail maupun caption`
2. **Rasio thumbnail** (jika relevan dengan pilihan, 3 opsi):
   - `Potret 9:16 (Reels/TikTok/Shorts)`
   - `Landscape 16:9 (YouTube)`
   - `Ikuti rasio video yang baru dibuat`

**Jika pengguna memilih membuat thumbnail:**

- Gunakan `image_gen:generate_image` dengan `image_references` dari frame karakter/jangkar terbaik video (serta avatar host bila aktif) agar visual tetap 100% konsisten.
- Terapkan kontras tinggi, headline pendek yang *scroll-stopping* (3-5 kata tegas dengan outline gelap), dan komposisi aman tanpa teks terpotong.

**Jika pengguna memilih membuat caption posting:**

- Tulis narasi singkat **kisaran 50-80 kata** (di luar hashtag) yang langsung siap salin-tempel dengan struktur wajib berikut:
  - **Hook** tajam di baris pertama untuk menghentikan *scroll*.
  - **Hero resume** (ringkasan inti paling menarik/utama dari video secara padat dan menggugah).
  - **CTA** jelas (ajak komentar, simpan, atau bagikan).
  - **Hashtag** (5-8 hashtag tertarget di baris akhir).

**Aturan pengiriman paket akhir (Wajib):**

- Saat mengirim thumbnail dan/atau caption posting pada Step 7, **WAJIB sertakan kembali file MP4** (`google:show_file` dengan `[file-tag: <nama_file>.mp4]` bila dikembalikan) **bersamaan dalam satu respons yang sama** bersama thumbnail dan caption siap salin-tempel agar pengguna menerima paket publikasi lengkap sekaligus.

## Alur Menambahkan Gaya Baru ke Vidio Style Library

1. Rumuskan nama slug kebab-case yang unik dan deskriptif.
2. Buat file `references/<style-slug>.md` yang memuat: metadata format/engine, palet warna, tipografi atau lensa kamera, struktur timeline/kamera, komponen visual/VFX, resep sound design, serta parameter teknis atau prompt template.
3. Tambahkan satu baris ringkas ke tabel **Vidio Style Library Terintegrasi** di `SKILL.md` ini.
4. Simpan pembaruan menggunakan `skills:update_skill` dengan `skill_dir` agar seluruh file referensi dan aset avatar tetap utuh.

## Gotchas

- Jangan menjanjikan hasil akhir berupa audio VO, video AI, atau file MP4 sebelum memeriksa ketersediaan alat pada langkah 0.
- Saat ada tools yang kurang di awal eksekusi, sampaikan dulu secara jujur **apa yang bisa** dan **apa yang tidak bisa**, lalu langsung lanjutkan eksekusi sesuai perintah input dengan Opsi Fallback Praktis.
- Jangan langsung menebak topik jika pengguna memanggil skill tanpa prompt. Selalu mulai dari intake interaktif Tahap 1A (niche -> random vs riset -> rentang waktu riset bila riset) dengan `ask_question`.
- Jangan melewati Tahap 1C (opsi penggunaan avatar host) kecuali pengguna sudah menentukan pilihan avatar secara eksplisit di prompt awal. Jika pengguna memilih buat avatar sendiri, wajib jalankan skill `create-avatar` sampai selesai sebelum kembali melanjutkan `vidio-narasi`.
- Pada pemilihan style (Tahap 1B), **selalu sajikan secara interaktif** lewat `ask_question` dengan 3 opsi awal: `Rekomendasi paling cocok` (langsung kunci 1 style terbaik & lanjut ke durasi/orientasi -> Tahap 1C), `Rekomendasi beberapa pilihan` (tampilkan 3-4 style rekomendasi via `ask_question` + opsi balik ke semua list), dan `Pilih sendiri` (tampilkan semua 25 list style di chat lalu navigasi interaktif bertahap lewat `ask_question`, tanpa menumpuk 25 gaya dalam 1 pertanyaan).
- Jangan menambahkan opsi `"Other"` atau `"Lainnya"` pada `ask_question` karena UI sudah menyediakan kolom isian bebas secara otomatis.
- Jangan membalik sprite avatar secara horizontal jika terdapat teks/simbol di dalam bingkai HUD; gunakan kemiringan (*tilt*) dan panah penunjuk arah (*pointer chevron*).
- **Read-only NumPy view** (Python): Saat mengonversi `PIL.Image` dengan `np.asarray(img)` lalu memodifikasi pixel, selalu lakukan `.copy()` terlebih dahulu agar tidak terkena `ValueError: assignment destination is read-only`.
- **Teks keluar batas layar & emoji kotak kosong** (Python): Hitung ukuran font secara adaptif berdasarkan panjang karakter (terutama judul 14+ karakter di layar 1080px), dan ganti emoji dengan ikon vektor prosedural.
- **Teks bocor di video AI**: Untuk gaya minimalis seperti `cinematic-oneshot-astra`, tegaskan larangan eksplisit (tanpa teks lain, angka, UI, logo, atau watermark) di luar judul final yang diminta.
- Hindari menulis nama merek mesin render pihak ketiga di prompt gambar agar tidak tertahan filter hak kekayaan intelektual.
- Hindari membuat suara per segmen secara terpisah bila tidak perlu karena bisa menimbulkan perbedaan intonasi antar klip; satu panggilan utuh dengan `<short pause>` jauh lebih mulus.
- Pastikan tidak ada path internal sandbox atau nama file mentah yang bocor ke respons pengguna.
