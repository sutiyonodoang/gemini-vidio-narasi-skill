# Vidio Narasi — Agent Skill

Skill terpadu untuk menghasilkan paket produksi **video narasi siap tayang** (rasio `9:16`, `16:9`, `1:1`, dan `4:5`; durasi 10 detik hingga 2+ menit) lengkap dengan alur kerja interaktif, 21 gaya ilustrasi narasi, 4 resep **Vidio Style Library**, avatar host *lip-sync* (`it-hud-host` & `bandana-flat-host`), audio voiceover, perakitan MP4, subtitle, thumbnail, dan caption posting.

> **Panduan Pemula Lengkap (PDF):** Baca buku panduan bergambar di [`docs/vidio-narasi-guidebook.pdf`](docs/vidio-narasi-guidebook.pdf).

## Struktur Repositori

```text
vidio-narasi-skill/
├── README.md                          # Ringkasan & panduan cepat
├── LICENSE                            # Lisensi MIT
├── .gitignore                         # File sementara yang diabaikan Git
├── SKILL.md                           # Definisi & instruksi utama skill
├── docs/
│   └── vidio-narasi-guidebook.pdf     # Manual/guide book lengkap (13 halaman)
├── references/                        # 4 resep Vidio Style Library
│   ├── chaos-brainrot-oled.md
│   ├── cinematic-oneshot-astra.md
│   ├── design-taste-frontend.md
│   └── recipe-cutaway-canvas.md
└── assets/
    ├── it-hud-host/                   # Sprite lip-sync + QlcHostCharacter.tsx
    ├── bandana-flat-host/             # Sprite lip-sync + BandanaHostCharacter.tsx
    └── style-examples/                # 8 contoh gambar gaya visual resolusi penuh
```

## Contoh Gaya Visual

| Kategori / Preset | Contoh Gambar |
| --- | --- |
| Editorial Gouache Hangat | `assets/style-examples/01_editorial_gouache.jpg` |
| Sinematik Semi-Realistis Hangat | `assets/style-examples/02_sinematik_semi_realistis.jpg` |
| Flat-Vector Minimalis | `assets/style-examples/03_flat_vector_minimalis.jpg` |
| Manga 3D Komedi (`manga-3d-komedi`) | `assets/style-examples/04_manga_3d_komedi.jpg` |
| Paper-Cutout Diorama | `assets/style-examples/05_paper_cutout_diorama.jpg` |
| `chaos-brainrot-oled` | `assets/style-examples/06_chaos_brainrot_oled.jpg` |
| `cinematic-oneshot-astra` | `assets/style-examples/07_cinematic_oneshot_astra.jpg` |
| `recipe-cutaway-canvas` | `assets/style-examples/08_recipe_cutaway_canvas.jpg` |

## Avatar Host Bawaan

- **`it-hud-host`** (`assets/it-hud-host/`): Pria semi-realistis dengan bingkai HUD sirkuit cyan-biru-ungu, komponen `QlcHostCharacter.tsx`, serta 4 sprite (`idle.jpg`, `talk_mid.jpg`, `talk_wide.jpg`, `blink.jpg`).
- **`bandana-flat-host`** (`assets/bandana-flat-host/`): Pria flat-vector minimalis dengan ikat kepala biru royal, komponen `BandanaHostCharacter.tsx`, serta 4 sprite (`idle.jpg`, `talk_mid.jpg`, `talk_wide.jpg`, `blink.jpg`).

## Instalasi & Penggunaan Cepat

1. Unggah folder skill (`SKILL.md`, `references/`, dan `assets/`) ke **Skills Manager** pada platform agen AI Anda.
2. Ketik `@vidio-narasi` untuk memulai alur tanya-jawab interaktif (Niche → Topik → Style → Bahasa/Durasi/Rasio → Avatar Host → Naskah → Render MP4 → Thumbnail & Caption).
3. Atau gunakan preset cepat:
   - `@vidio-narasi gunakan preset recipe-cutaway-canvas untuk resep es kopi susu gula aren`
   - `@vidio-narasi gaya manga-3d-komedi, 30 detik, tentang kucing kampung latihan silat`

## Lisensi & Atribusi

Dirilis di bawah lisensi **MIT** (lihat `LICENSE`). Resep `references/design-taste-frontend.md` disarikan dari proyek open-source [`Leonxlnx/taste-skill`](https://github.com/Leonxlnx/taste-skill) (Taste Skill 2.6, lisensi MIT).
