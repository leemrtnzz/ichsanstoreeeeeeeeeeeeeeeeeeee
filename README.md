# ICHSANSTORE.ID — Neobrutalism Redesign

Redesain landing page top-up game bergaya **neobrutalism**: border tebal, hard
shadow (offset, tanpa blur), warna kontras tinggi, dan tipografi chunky —
dibungkus dalam kartu "voucher/tiket" bergerigi sebagai elemen khas yang
mengingatkan ke voucher top-up fisik.

## Stack

- [Nuxt 4](https://nuxt.com) (`^4.5`)
- [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite` (config lewat `@theme` di CSS, bukan `tailwind.config.js`)
- Font self-hosted lewat `@fontsource` (Archivo, IBM Plex Sans, IBM Plex Mono) — tidak bergantung pada Google Fonts CDN saat runtime

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
```

Build produksi:

```bash
npm run build
node .output/server/index.mjs
```

## Struktur

```
app/
  assets/css/main.css     # design tokens (@theme): warna, font, shadow
  components/
    SiteHeader.vue         # header sticky + marquee ticker
    MarqueeBar.vue         # ticker berjalan
    HeroSection.vue        # headline + ilustrasi kartu e-voucher
    VoucherCard.vue        # kartu produk bergaya tiket (elemen khas)
    PopularSection.vue     # grid game populer
    CatalogSection.vue     # tab kategori + grid katalog
    StepsSection.vue       # 3 langkah transaksi
    SiteFooter.vue
  data/games.ts             # data game/statistik (ganti dengan API kamu)
  pages/index.vue
```

## Kustomisasi warna & font

Semua token warna, font, dan shadow neobrutalism ada di satu tempat:
`app/assets/css/main.css`, blok `@theme { ... }`. Ubah nilai `--color-*` untuk
palet lain, atau `--font-*` untuk mengganti tipografi.
