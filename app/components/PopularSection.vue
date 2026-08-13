<script setup lang="ts">
const { data: brands } = await useFetch('/api/brands')

const popularBrands = computed(() => {
  if (!brands.value) return []
  // Ambil brand dengan hargaMulai terkecil (paling ramai) — sementara tanpa rating.
  return [...brands.value].sort((a, b) => (a.hargaMulai ?? 0) - (b.hargaMulai ?? 0)).slice(0, 6)
})
</script>

<template>
  <section class="bg-signal py-14">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <div class="mb-10 flex items-center justify-between">
        <h2 class="font-display text-3xl font-black uppercase tracking-tight text-surface">
          🔥 Sedang Populer
        </h2>
        <NuxtLink to="/" class="font-mono text-sm uppercase tracking-widest text-surface hover:underline">
          Lihat Semua →
        </NuxtLink>
      </div>

      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        <VoucherCard
          v-for="(game, i) in popularBrands"
          :key="game.slug"
          :game="game"
          :index="i"
        />
      </div>
    </div>
  </section>
</template>
