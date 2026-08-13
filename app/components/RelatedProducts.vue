<script setup lang="ts">
import type { ProdukTerkait } from '~/data/produk'

defineProps<{ items: ProdukTerkait[] }>()
</script>

<template>
  <section class="mt-14">
    <h2 class="font-display text-xl font-black uppercase tracking-tight md:text-2xl">
      Produk Lain yang Mungkin Kamu Suka
    </h2>
    <div class="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
      <NuxtLink
        v-for="t in items"
        :key="t.slug"
        :to="`/produk/${t.slug}`"
        class="block border-4 border-ink bg-surface p-4 shadow-brut-sm transition-transform hover:-translate-y-1 hover:shadow-brut"
      >
        <div class="mb-3 flex aspect-square items-center justify-center border-2 border-ink bg-paper-dim">
          <span class="font-display text-3xl font-black text-ink-soft">
            {{ t.nama.charAt(0) }}
          </span>
        </div>
        <p class="font-display text-sm font-extrabold uppercase leading-tight">{{ t.nama }}</p>
        <p class="mt-1 font-mono text-xs text-ink-soft">Mulai {{ formatRupiah(t.hargaMulai) }}</p>
      </NuxtLink>
    </div>
  </section>
</template>
