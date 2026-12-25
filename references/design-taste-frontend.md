# Style / Art Direction: `design-taste-frontend`

Disarikan dari skill open-source **`Leonxlnx/taste-skill`** (Taste Skill 2.6, lisensi MIT). Berfungsi sebagai **gaya desain editorial/produk yang bersih** sekaligus **filter anti-slop** untuk video motion graphics, demo UI/software, portofolio, landing page interaktif, dan presentasi visual.

## 1. Filosofi Utama (3-Second Clarity)

- **Pembuka langsung jelas**: Dalam 3 detik pertama, penonton langsung paham *apa* yang ditawarkan/ditampilkan dan *ke mana* langkah selanjutnya.

- **Satu fokus dominan**: Biarkan satu subjek visual kuat atau satu ide tipografi utama memimpin frame. Jangan berebut perhatian.

- **Bahasa lugas**: Kelompokkan kata dengan rapi, gunakan bahasa sederhana, maksimal 1 paragraf pendek per tampilan/adegan.

- **Kejujuran konten**: Jangan mengarang klaim, angka, fitur, testimoni, atau logo palsu. Tandai dengan jelas jika elemen hanya berupa contoh/proposal.

## 2. Tiga Dial Konfigurasi Cepat (Baseline Klasik v1/v2)

Gunakan ketiga dial ini (skala 1-10) untuk menyetel rasa visual sesuai brief:

- **`DESIGN_VARIANCE`: 8** (1 = simetris kaku, 10 = asimetris artistik/berani)

- **`MOTION_INTENSITY`: 6** (1 = statis, 10 = fisika sinematik penuh)

- **`VISUAL_DENSITY`: 4** (1 = lapang seperti galeri seni, 10 = padat seperti kokpit)

## 3. Aturan Anti-Slop (Hindari Secara Default)

Kecuali brief atau gaya eksplisit lain (seperti `chaos-brainrot-oled`) memintanya:

- **Hindari ornamen template**: Jangan gunakan garis pemisah dekoratif berlebihan, tanda `01 / 02` atau eyebrow meta-label (`SECTION 01`, `ABOUT US`), label uppercase monospace tanpa fungsi, panah rutin, nama brand raksasa yang diulang-ulang, huruf miring aksen berlebihan, atau badge dekoratif.

- **Hindari tata letak generik**: Jangan gunakan baris 3 kartu sama besar (generic 3-column card trio). Pakai grid asimetris, split zig-zag 2 kolom, atau alur horizontal/berurutan.

- **Hindari warna preset AI**: Jangan pakai ungu-biru neon bawaan, glow luar kotak (`box-shadow` neon), atau teks gradient raksasa. Ambil warna langsung dari **material, foto subjek, atau pencahayaan nyata**.

- **Hitam yang bernapas**: Untuk tampilan editorial elegan, gunakan off-black/charcoal/zinc gelap, bukan `#000000` datar (kecuali gaya OLED kontras ekstrem secara khusus memintanya).

## 4. Tipografi & Ruang Negatif

- **Susun kata asli**: Atur lebar baris dan pemenggalan kata (line breaks) sebelum mengutak-atik letter-spacing. Beri napas antar-elemen dan margin yang konsisten.

- **Hierarki lewat bobot & warna**: Judul pembuka tidak harus selalu berteriak dengan ukuran raksasa; kendalikan hierarki lewat berat font, kontras, dan ruang kosong.

- **Batasan Serif**: Gunakan font Serif hanya bila identitas brand menyediakannya atau pengguna memintanya (jangan asal pakai di dashboard/UI produk bersih).

- **Rekomendasi font alternatif**: Ketika ingin menghindari tampilan default `Inter`, pertimbangkan `Geist`, `Satoshi`, `Cabinet Grotesk`, atau `Outfit`.

- **Batas baris Hero**: Usahakan headline pembuka tetap ringkas (idealnya 2-3 baris).

## 5. Komposisi Media, Gerak & Transisi

- **Jaga subjek tetap di dalam frame**: Saat melakukan crop untuk 16:9, 9:16, atau thumbnail, beri ruang napas di sekeliling subjek utama.

- **Selaraskan pencahayaan foto**: Pastikan foto/ilustrasi yang berdampingan punya arah dan suhu cahaya konsisten. Pisahkan foto dokumenter dari ilustrasi grafis. Gunakan ikon satu warna (one-color icons).

- **Ubah skala di tengah alur**: Variasikan jarak dan skala antar-adegan/bagian (wide -> close-up -> detail) agar ritme tidak monoton.

- **Kontinuitas subjek & fisika**: Bawa satu subjek antar-bagian (shared-element / match cut). Animasikan objek yang benar-benar berubah dengan spring physics yang natural (`stiffness: 100, damping: 20`), bukan easing linear kaku.

- **Interaksi & aksesibilitas**: Pada demo web/app, mulai dengan contoh yang sudah bekerja, taruh kontrol dekat hasilnya, jaga navigasi keyboard/scroll/touch alami, dan sediakan fallback `reduced motion`.

## 6. Checklist Audit Visual (Ala Taste Skill 2.6)

Sebelum menyatakan video atau antarmuka selesai, periksa pada **ukuran seperempat (thumbnail/contact sheet)** dan **ukuran penuh**:

- **Thumbnail / contact sheet**: Apakah teks yang tercecer sudah berkelompok rapi? Apakah ada ruang kosong janggal (`blank-gap`)?

- **Ukuran penuh**: Apakah margin kiri-kanan seimbang? Apakah ada teks menempel ke tepi layar (`edge-text`) atau terpotong?

- **Titik terlemah**: Bandingkan frame/section paling lemah dengan standar terbaik, lalu perbaiki bagian itu lebih dulu.

- **Kontras**: Pastikan teks di atas tombol, foto, atau kartu selalu terbaca tajam tanpa ragu.

## 7. Sumber Referensi

- Repositori: `https://github.com/Leonxlnx/taste-skill` (`--skill design-taste-frontend`)

- Dokumentasi proyek: `https://www.tasteskill.dev/`

- Lisensi: MIT
