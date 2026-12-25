# Style: `recipe-cutaway-canvas`

Gaya video *explainer* resep langkah-demi-langkah (dari wadah kosong hingga sajian selesai) yang dirender menggunakan **HTML5 Canvas + JavaScript**, lalu diekspor deterministik ke MP4 melalui headless Chromium (CDP) + `ffmpeg` lengkap dengan *foley sound design*. Cocok untuk koktail, mocktail, minuman berlapis, kopi, hingga jajanan tradisional seperti kue putu.

## 1. Spesifikasi Teknis Default

- **Engine**: HTML5 Canvas 2D + Vanilla JavaScript (dengan fungsi `window.renderAtTime(t)` deterministik)

- **Format**: 9:16 (1080x1920), 30 fps, durasi standar 30 detik (900 frame)

- **Output ganda**:
  - Video MP4 (`libx264`, `-preset fast`, `-crf 18`, `-pix_fmt yuv420p`, AAC 192 kbps stereo, `-movflags +faststart`)
  - File HTML interaktif mandiri (dilengkapi tombol Play/Pause, Restart, dan scrubber timeline; disembunyikan otomatis saat `?render=1`)

## 2. Palet & Tata Letak Editorial

- **Latar belakang hangat**: Charcoal / off-black (`#12100e` hingga `#1e1915`) dengan radial glow lembut mengikuti warna bahan utama

- **Tipografi**: `Space Grotesk` (judul & angka takaran), `DM Sans` (label bahan, catatan langkah, dan subjudul)

- **Batas margin vertikal**: Garis tipis `rgba(244, 239, 230, 0.07)` pada `x = 84` dan `x = W - 84`

- **Header ringkas**: Judul kiri atas, indikator tahap kanan atas (`STEP X / N · NAMA`), hairline pemisah di `y = 272`

- **Permukaan meja**: Bidang bawah di bawah alas wadah dengan bayangan dan pantulan lembut (*caustic glow*)

- **Progress rail**: Garis tipis di `y = H - 56` dengan gradien warna yang mengikuti urutan bahan

## 3. Struktur Visual & Fisika Animasi (Wadah Cutaway)

1. **Prep / Empty Vessel (0.0-3.5s)**: Tampilkan wadah kosong berpotongan melintang (*cutaway* gelas, cetakan bambu, atau mangkuk) dengan kilau specular halus dan satu kalimat pembuka tenang.

2. **Sequential Build Steps (3.5-25.0s)**: Setiap bahan masuk berurutan dengan animasi fisika khas:
   - Bahan padat (es batu, tepung, gula merah): jatuh dengan `easeOutBounce` atau tumpukan butiran halus
   - Bahan cair: aliran tuang (*pour stream*) dengan ayunan gelombang sinus, permukaan naik bertahap, serta *submerged clipping*
   - Proses panas/kukus (khusus masakan): uap partikel naik lembut, kilau panci kukusan, serta perubahan warna adonan matang

3. **Callout Takaran Real-Time**: Garis penunjuk horizontal kiri/kanan bergantian menunjuk tepat ke ketinggian bahan di wadah, menampilkan angka yang menghitung naik (*counter*) dalam gram/ml/sdm + nama bahan + catatan singkat.

4. **Garnish / Finishing (25.0-28.0s)**: Sentuhan akhir (taburan kelapa, buah, daun pandan, atau tusuk garnish) masuk dengan `easeOutBack`.

5. **Hero Hold & Recipe Card (28.0-30.0s)**: Kartu resep ringkas muncul di bagian bawah merangkum seluruh bahan dan takaran dalam grid 2 kolom bersih.

## 4. Resep Foley Sound Design (Python NumPy/SciPy, 44.1 kHz Stereo)

- **Latar musik hangat**: Akor *lounge* Rhodes/marimba lembut yang tenang agar fokus tetap pada visual resep

- **SFX sinkron ke timestamp JS**:
  - Denting es/alat cetak (sine harmonik tinggi + klik bandpass pendek)
  - Suara tuang cairan / tabur bahan (bandpass noise termodulasi)
  - Desis uap kukusan (high-mid filtered noise lembut)
  - Chime penanda garnish & akor penutup saat kartu resep lengkap muncul

## 5. Pipeline Render Headless Chromium ke MP4

1. Buka file `*.html?render=1` di `/usr/bin/chromium --headless=new --remote-debugging-port=9229 --window-size=1080,1920`.

2. Kirim perintah CDP `Runtime.evaluate` untuk setiap frame `f = 0..899`:
   `window.renderAtTime(f / 30)` lalu `document.getElementById('scene').toDataURL('image/jpeg', 0.94)`.

3. Pipe byte MJPEG hasil decode langsung ke `stdin` `ffmpeg` (`-f image2pipe -vcodec mjpeg -r 30 -i - -i audio.wav ...`).

4. Ekstrak contact sheet `3x2` dari 6 tahap utama dan audit keseimbangan teks, garis penunjuk, serta kebersihan clipping di dalam wadah.

## 6. Checklist Kualitas

- Pastikan **seluruh takaran** di callout cocok 100% dengan kartu resep akhir.

- Pastikan garis penunjuk callout tidak pernah bertumpuk dengan teks label.

- Gunakan `clip()` di jalur interior wadah agar cairan, butiran tepung, atau lapisan isian tidak pernah bocor keluar dinding wadah.
