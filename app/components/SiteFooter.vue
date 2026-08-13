<script setup lang="ts">
const columns = [
  {
    title: 'Peta Situs',
    links: ['Beranda', 'Masuk', 'Daftar', 'Cek Transaksi', 'Hubungi Kami', 'Ulasan']
  },
  {
    title: 'Dukungan',
    links: ['Whatsapp Admin']
  },
  {
    title: 'Legalitas',
    links: ['Kebijakan Pribadi', 'Syarat & Ketentuan']
  }
]

const socials = [
  { label: 'WA', icon: '💬' },
  { label: 'IG', icon: '📸' },
  { label: 'FB', icon: '👍' }
]
</script>

<template>
  <footer class="border-t-4 border-ink bg-ink text-paper">
    <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div class="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <span class="inline-grid h-12 w-12 place-items-center rounded-xl border-4 border-paper bg-volt font-display text-lg font-black text-ink">
            IS
          </span>
          <p class="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">
            ICHSANSTORE.ID — tempat top up game aman, murah, dan terpercaya.
            Proses cepat, nol delay, buka 24 jam penuh.
          </p>
          <div class="mt-5 flex gap-3">
            <a
              v-for="s in socials"
              :key="s.label"
              href="#"
              class="grid h-10 w-10 place-items-center rounded-lg border-4 border-paper bg-ink text-base transition hover:-translate-y-0.5 hover:bg-volt hover:text-ink"
              :aria-label="s.label"
            >
              {{ s.icon }}
            </a>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div v-for="col in columns" :key="col.title">
            <h3 class="font-display text-sm font-bold uppercase tracking-widest text-volt">{{ col.title }}</h3>
            <ul class="mt-4 space-y-2.5">
              <li v-for="link in col.links" :key="link">
                <a href="#" class="text-sm text-paper/70 transition hover:text-paper">{{ link }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-12 flex flex-col items-start justify-between gap-4 border-t-4 border-paper/20 pt-6 sm:flex-row sm:items-center">
        <p class="text-xs text-paper/60">© 2026 ICHSANSTORE.ID. Semua hak dilindungi.</p>
        <p class="font-mono text-xs text-paper/40">dibangun ulang dengan Nuxt 4 + Tailwind CSS 4</p>
      </div>
    </div>
  </footer>
</template>
