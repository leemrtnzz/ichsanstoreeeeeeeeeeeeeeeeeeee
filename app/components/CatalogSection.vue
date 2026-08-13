<script setup lang="ts">
import { categories, gameGrid } from '~/data/games'

const active = ref<(typeof categories)[number]>('Top Up')
const visibleCount = ref(8)

const visibleGames = computed(() => gameGrid.slice(0, visibleCount.value))

function showMore() {
  visibleCount.value = Math.min(visibleCount.value + 4, gameGrid.length)
}
</script>

<template>
  <section class="border-y-4 border-ink bg-paper-dim">
    <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <!-- Tabs -->
      <div class="mb-8 flex flex-wrap gap-3">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="rounded-xl border-4 border-ink px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wide transition"
          :class="active === cat
            ? 'bg-ink text-volt shadow-brut-sm'
            : 'bg-surface text-ink shadow-brut-sm hover:-translate-y-0.5 hover:shadow-brut'"
          @click="active = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
        <VoucherCard
          v-for="(game, i) in visibleGames"
          :key="game.name"
          :game="game"
          :index="i"
        />
      </div>

      <div v-if="visibleCount < gameGrid.length" class="mt-10 text-center">
        <button
          type="button"
          class="rounded-xl border-4 border-ink bg-surface px-6 py-3 font-display text-sm font-bold uppercase shadow-brut-sm transition hover:-translate-y-0.5 hover:shadow-brut"
          @click="showMore"
        >
          Tampilkan lainnya ↓
        </button>
      </div>
    </div>
  </section>
</template>
