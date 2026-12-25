# Style: `cinematic-oneshot-astra`

Gaya video introduksi sinematik berskala epik dalam **satu shot kontinu tanpa cut** (one continuous unbroken shot). Dirancang untuk peluncuran produk, perkenalan AI/brand, keynote opener, atau teaser visioner yang mengutamakan rasa kagum (awe), transisi ruang mulus, dan kesederhanaan teks ekstrem.

## 1. Spesifikasi Engine & Format

- **Engine**: Video Generatif AI (`video_generation:generate_video_from_inputs` atau model video sinematik setara)

- **Durasi default**: ~10 detik (single unbroken movement)

- **Estetika kamera**: IMAX 70mm anamorphic, fluid weightless tracking shot, zero cuts

- **Disiplin teks**: Tanpa teks apa pun di sepanjang video, **kecuali** satu judul singkat minimalis yang muncul lembut di **frame akhir saja**

## 2. Palet Warna & Pencahayaan

- **Gelap dasar**: Deep Obsidian Velvet (ruang hampa hangat, bukan abu-abu pudar)

- **Aksen energi**: Liquid Champagne Gold & Warm Amber Sunrise

- **Aksen atmosfer**: Celestial Sapphire Blue & Iridescent Pearl White

- **Pencahayaan**: Volumetric god-rays, anamorphic horizontal flare tipis, pantulan prisma realistis, film grain halus, shallow depth of field dengan lens breathing alami

## 3. Struktur Gerakan Kamera (One-Shot Arc 5 Fase)

1. **Ignition (Pembuka)**: Dimulai dari gelap obsidian total. Satu percikan emas cair menyala lembut dan memancarkan filamen cahaya emas & biru safir.

2. **Portal / Prism Weaving**: Filamen cahaya merajut objek transparan (misalnya prisma kristal melayang). Kamera meluncur lurus *menembus* objek itu tanpa putus sebagai portal transisi.

3. **Dawn World Sweep**: Keluar dari portal langsung menjadi sapuan udara (aerial sweep) di atas punggung gunung berkabut saat fajar keemasan, dihiasi struktur arsitektur kaca-kayu elegan atau cincin astrolabe kuningan-kaca yang mengorbit di atas awan.

4. **Orbital Ascent**: Kamera terus menanjak mulus menembus awan iridescent menuju lengkungan orbit Bumi yang memancarkan garis biru safir tersinari matahari terbit.

5. **Halo Convergence & Reveal**: Pita cahaya emas, putih mutiara, dan biru safir berkumpul menjadi satu halo minimalis bercahaya di tengah luar angkasa. Di frame terakhir, teks sans-serif perak-putih yang bersih dan halus memudar masuk di pusat halo.

## 4. Grammar Sound Design

- **Satu alur musik utuh tanpa patahan** (tanpa jeda atau beat EDM keras):
  - Awal: dengung sub-bass hangat + denting kristal tunggal
  - Tengah: string orkestra melambung lembut + warm analog synth pad saat keluar ke dunia fajar
  - Klimaks: progresi harmoni naik yang megah saat menembus awan ke orbit
  - Resolusi: satu akor murni, jernih, dan bergema panjang tepat saat judul final muncul

## 5. Template Prompt Siap Pakai

Ganti variabel dalam `<...>` sesuai kebutuhan proyek baru:

```text
One continuous unbroken cinematic IMAX 70mm anamorphic tracking shot with zero cuts. Opening in deep obsidian velvet darkness, a single warm liquid-gold spark ignites and pulses softly, sending out gossamer filaments of golden and sapphire light that weave into <OBJEK_PORTAL>. The camera glides forward effortlessly straight through <OBJEK_PORTAL>, emerging in one seamless motion into a breathtaking aerial sweep over <DUNIA_FAJAR>, where ethereal streams of light trace graceful <ELEMEN_ARSITEKTUR_ATAU_SIMBOL> suspended above the clouds. Continuing its majestic, uninterrupted upward ascent, the camera soars through luminous iridescent clouds into the quiet curve of low Earth orbit, revealing Earth's glowing sapphire horizon kissed by rising golden sunlight. At the climax, the delicate ribbons of champagne gold, pearl white, and celestial blue light converge smoothly into a radiant minimalist halo in deep space. Only in the final frame, clean, refined, glowing silver-white sans-serif text fades softly into the center of the halo reading exactly "<JUDUL_AKHIR>". Strictly no other text, letters, numbers, captions, UI elements, or watermarks anywhere in the entire video. Ultra-photorealistic volumetric lighting, subtle anamorphic flare, rich film grain, fluid weightless camera motion. Audio: a seamless, awe-inspiring cinematic score starting with a deep resonant hum and crystalline chime, swelling into lush soaring strings, warm analog synth pads, and a triumphant rising harmonic cadence that resolves into one pure luminous chord on the final frame.
```

## 6. Checklist Kualitas

- Pastikan hanya ada satu judul tepat seperti `<JUDUL_AKHIR>` di akhir video.

- Hindari menumpuk terlalu banyak adegan berbeda dalam 10 detik agar transisi tetap terasa berat, melayang, dan tidak terburu-buru.

- Pertahankan kata kunci `zero cuts`, `one seamless motion`, dan `strictly no other text` agar model video menjaga kontinuitas kamera serta kebersihan frame.
