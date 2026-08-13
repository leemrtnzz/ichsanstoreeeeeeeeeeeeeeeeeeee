<script setup lang="ts">
defineProps<{ game: any; index?: number }>()

const accents = ['bg-volt', 'bg-pop', 'bg-signal'] as const
</script>

<template>
  <a
    :href="`/product/${game.slug}`"
    class="group ticket-notch relative flex flex-col overflow-hidden rounded-2xl border-4 border-ink bg-surface shadow-brut transition-all duration-150 hover:-translate-y-1 hover:shadow-brut-lg"
  >
    <!-- top strip -->
    <div
      class="flex items-center justify-between border-b-4 border-dashed border-ink px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-soft"
      :class="accents[(index ?? 0) % accents.length]"
    >
      <span class="text-ink">BRAND</span>
      <span v-if="game.badge" class="rounded-full border-2 border-ink bg-ink px-2 py-0.5 text-paper">{{ game.badge }}</span>
      <span v-else class="text-ink">#{{ String((index ?? 0) + 1).padStart(2, '0') }}</span>
    </div>

    <!-- body -->
    <div class="flex flex-1 flex-col items-center gap-2 px-4 py-6 text-center">
      <div class="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl border-4 border-ink bg-paper shadow-brut-sm transition group-hover:rotate-6">
        <img v-if="game.iconUrl" :src="game.iconUrl" :alt="game.name" class="h-full w-full object-cover" />
        <span v-else class="text-3xl">🎮</span>
      </div>
      <h3 class="font-display text-base font-black uppercase leading-tight">{{ game.name }}</h3>
      <p v-if="game.hargaMulai != null" class="text-xs text-ink-soft">
        Mulai {{ formatRupiah(game.hargaMulai) }}
      </p>
      <p v-else-if="game.productCount != null" class="text-xs text-ink-soft">
        {{ game.productCount }} produk
      </p>
    </div>

    <!-- bottom perforation -->
    <div class="flex items-center justify-center gap-1 border-t-4 border-dashed border-ink py-2">
      <span
        v-for="d in 8"
        :key="d"
        class="h-1.5 w-1.5 rounded-full bg-ink/20"
      />
    </div>
  </a>
</template>
