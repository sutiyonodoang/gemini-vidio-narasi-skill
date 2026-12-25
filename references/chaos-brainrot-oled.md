# Style: `chaos-brainrot-oled`

Gaya video vertikal berenergi tinggi dengan ritme cepat, tipografi kinetik agresif namun tetap terbaca jelas, latar OLED gelap beraksen neon, transisi whip-pan, dan sintesis musik elektronik 140 BPM yang tersinkronisasi per beat.

## 1. Spesifikasi Teknis Default

- **Resolusi**: 1080x1920 (rasio 9:16)

- **Frame rate**: 30 fps (bisa dinaikkan ke 60 fps jika durasi singkat)

- **Durasi ideal**: 18 sampai 30 detik (contoh pola: 24 detik = 720 frame = 56 beat pada 140 BPM)

- **Tempo**: 140 BPM (`BEAT = 60.0 / 140.0` atau ~0.4286 detik per beat)

- **Codec & output**: H.264 (`libx264`, `-preset fast`, `-crf 19`, `-pix_fmt yuv420p`), AAC 192 kbps stereo 44.1 kHz, `-movflags +faststart`

## 2. Palet Warna & Atmosfer

- **Canvas dasar**: OLED Deep Black `(5, 5, 10)` hingga `(14, 10, 18)`

- **Aksen primer**: Acid Lime `(205, 255, 0)`

- **Aksen sekunder**: Electric Cyan `(0, 245, 255)`

- **Aksen kontras / peringatan**: Hot Magenta `(255, 45, 149)`, Coral `(255, 130, 72)`, Warning Red `(220, 22, 56)`

- **Teks utama**: Pure White `(255, 255, 255)` dengan bayangan offset tajam `(6, 8)` atau `(8, 10)` menggunakan warna aksen

- **Aturan kontras**: Hindari strobo terang terus-menerus. Gunakan flash penuh (latar lime, teks hitam) maksimal 1 beat di momen puncak intro/drop.

## 3. Tipografi & Safe Zone

- **Headline impact**: `InterDisplay-Black.otf` (ukuran 84-230 px; turunkan skala ke ~84 px bila panjang judul >= 14 karakter)

- **Headline tinggi / angka**: `BebasNeue-Regular.ttf` (130-175 px)

- **Subheadline / label**: `SpaceGrotesk-Bold.ttf` (38-54 px)

- **HUD / kode / terminal**: `RobotoMono-Bold.ttf` (23-42 px)

- **Aksen komik opsional**: `Bangers-Regular.ttf`

- **Safe zone**: Jaga elemen utama di dalam `x: 70..1010`, `y: 180..1700`. Letakkan HUD pil di atas (`y: 62..128`) dan progress bar tipis (`14 px`) di paling bawah layar.

## 4. Struktur Timeline (Pola 6 Babak, 140 BPM)

1. **Hook / Chaos Intro (6 beat)**: Latar gelap + grid bergerak + wireframe berputar + strip kode berjalan. Teks menghantam kata per kata pada setiap beat dengan overshoot bounce dan camera shake.

2. **Info / Flex Drop (10 beat)**: Kartu counter angka cepat (ease-out expo) + objek 3D prosedural (misalnya DNA double helix terproyeksi) + daftar pil kartu masuk dari kiri. Tambahkan stempel plot-twist/peringatan merah pada beat 13.

3. **POV Flip (6 beat)**: Transisi whoosh + sub-drop setengah tempo + aura radial berdenyut mengikuti RMS audio + ikon bintang/logo geometris berputar.

4. **Rapid-Fire Montage (16 beat / 8 kartu x 2 beat)**: Setiap 2 beat ganti tema warna latar dan visual latar khusus (grid tabel, radar, blueprint, sunburst, mini IDE dengan animasi ketik, ledakan swatch warna, terminal log, orbit badge overload). Masuk dengan whip-pan horizontal bolak-balik.

5. **Confession / Euphoric Peak (10 beat)**: Starfield tunnel melengkung + kartu glassmorphic gelap + meteran bar progres naik + teks pengungkapan + live oscilloscope bar yang membaca langsung envelope RMS audio.

6. **Outro Punchline (8 beat)**: Border neon berdenyut + dua kotak perbandingan (atas vs bawah dengan badge `VS` di tengah tanpa menimpa stroke) + lockup ikon + fade-out 12 frame terakhir.

## 5. Easing, Motion & VFX Fingerprint

- **Easing utama**:
  - `ease_out_back(x, s=1.70158)` untuk pop teks dan kartu masuk
  - `ease_out_expo(x)` untuk whip-pan dan counter angka besar
  - `punch = (1.0 - (beat_f % 1.0)) ** 3.2` untuk denyut beat tajam

- **Camera shake**: Pergeseran `np.roll` sumbu X/Y berbasis `sin(f)` / `cos(f)` dikali `punch` pada beat impact.

- **RGB chromatic split**: Geser kanal merah ke kanan dan biru ke kiri (8-18 px) hanya saat impact, glitch, dan transisi awal kartu.

- **CRT scanline**: Turunkan kecerahan setiap baris ke-4 sebesar 12% (`arr[::4, :, :] *= 0.88`) di atas salinan array mutable (`.copy()`).

- **Audio reactivity**: Normalisasi RMS per frame (0.0-1.0) dari file audio akhir lalu simpan ke JSON. Gunakan nilai tersebut untuk memodulasi radius logo, ukuran aura, dan tinggi bar oscilloscope.

## 6. Resep Sound Design (Python NumPy/SciPy, 44.1 kHz Stereo)

- **Drum kit sintetis**:
  - Kick: sine sweep 155 Hz ke 38 Hz + burst noise klik pendek + soft clip `np.tanh`
  - Snare/clap: bandpass noise (900-7500 Hz) berlapis + body sine pendek
  - Hi-hat/open hat: highpass noise (> 7200 Hz) dengan decay cepat (78) atau sedang (18)

- **Bass & synth**:
  - Acid bass: campuran saw + square melewati lowpass 4-pole pada pola not 8th
  - Supersaw chord (babak euforis): 3 saw detuned (±0.008-0.011) di-lowpass ~2200-2800 Hz
  - Bell arpeggio: FM sine sederhana untuk kilau counter dan puncak emosi

- **SFX transisi terukur**:
  - Sub-drop (120-160 Hz ke 28-34 Hz) di awal setiap babak besar
  - Whoosh bandpass pan kiri-kanan di setiap whip-pan kartu montage
  - Glitch stutter (potongan square wave frekuensi acak) pada teks peringatan dan overload
  - SFX tematik per kartu: chime, radar ping, stamp thud, atau mechanical key clack

- **Mastering ringan**: `np.tanh(stereo * 0.92)` lalu normalisasi puncak ke `0.92`, fade-out 0.6 detik di akhir.

## 7. Pattern Pipe ffmpeg

```python
cmd = [
    "ffmpeg", "-y",
    "-f", "rawvideo", "-vcodec", "rawvideo",
    "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
    "-i", "-", "-i", wav_path,
    "-c:v", "libx264", "-preset", "fast", "-crf", "19",
    "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k",
    "-shortest", "-movflags", "+faststart",
    out_mp4,
]
```

## 8. Checklist Validasi Sebelum Selesai

- Pastikan `ffprobe` menampilkan 1080x1920, 30 fps, durasi sesuai target, dan stream audio stereo 44.1 kHz.

- Render contact sheet `3x2` dari 6 frame representatif (1 per babak) dan periksa margin teks, padding badge, dan kontras.

- Pastikan tidak ada elemen `VS` atau subtitle yang menimpa garis tepi kartu.
