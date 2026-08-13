<script setup lang="ts">
import type { Produk } from '~/data/produk'

const props = defineProps<{ product: Produk }>()

const tabAktif = ref('deskripsi')

const tabs = [
  { id: 'deskripsi', label: 'Deskripsi' },
  { id: 'cara', label: 'Cara Top Up' },
  { id: 'ulasan', label: 'Ulasan' },
]

const hargaMulai = computed(() => {
  if (!props.product.varian.length) return 0
  return Math.min(...props.product.varian.map((v) => v.harga))
})
</script>

<template>
  <div>
    <!-- Rating strip -->
    <div class="flex flex-wrap items-center gap-3 border-4 border-ink bg-surface px-4 py-3 shadow-brut-sm">
      <span class="font-display text-lg font-extrabold">★ {{ product.rating }}</span>
      <span class="font-mono text-xs uppercase text-ink-soft">
        ({{ product.jumlahUlasan.toLocaleString('id-ID') }} ulasan)
      </span>
      <span class="ml-auto border-2 border-ink bg-volt px-2 py-0.5 font-mono text-[11px] font-semibold uppercase">
        Mulai {{ formatRupiah(hargaMulai) }}
      </span>
    </div>

    <!-- Tabs: deskripsi / cara top up / ulasan -->
    <div class="mt-6 border-4 border-ink bg-surface shadow-brut">
      <div class="flex border-b-4 border-ink">
        <button
          v-for="t in tabs"
          :key="t.id"
          type="button"
          class="flex-1 border-r-4 border-ink px-3 py-3 font-display text-sm font-extrabold uppercase tracking-tight transition-colors last:border-r-0"
          :class="tabAktif === t.id ? 'bg-volt text-ink' : 'bg-paper-dim text-ink-soft hover:bg-paper'"
          @click="tabAktif = t.id"
        >
          {{ t.label }}
        </button>
      </div>

      <div class="p-5">
        <p v-if="tabAktif === 'deskripsi'" class="text-sm leading-relaxed text-ink">
          {{ product.deskripsi }}
        </p>

        <ol v-else-if="tabAktif === 'cara'" class="space-y-4">
          <li
            v-for="(langkah, i) in product.caraTopUp"
            :key="langkah.judul"
            class="flex gap-3"
          >
            <span class="flex h-8 w-8 shrink-0 items-center justify-center border-4 border-ink bg-signal font-display text-sm font-extrabold text-paper">
              {{ i + 1 }}
            </span>
            <div>
              <p class="font-display text-sm font-extrabold uppercase">{{ langkah.judul }}</p>
              <p class="text-sm text-ink-soft">{{ langkah.detail }}</p>
            </div>
          </li>
        </ol>

        <ul v-else class="space-y-3">
          <li
            v-for="u in product.ulasan"
            :key="u.nama"
            class="border-2 border-ink bg-paper-dim p-3"
          >
            <div class="flex items-center justify-between">
              <span class="font-display text-sm font-extrabold uppercase">{{ u.nama }}</span>
              <span class="font-mono text-xs text-pop">{{ '★'.repeat(u.bintang) }}{{ '☆'.repeat(5 - u.bintang) }}</span>
            </div>
            <p class="mt-1 text-sm text-ink-soft">{{ u.komentar }}</p>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
