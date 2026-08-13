<script setup lang="ts">
import type { LeaderboardEntry } from '~/data/leaderboard'

const props = defineProps<{ entry: LeaderboardEntry }>()

const badgeClass = computed(() => {
  if (props.entry.rank === 1) return 'bg-pop text-surface border-ink'
  if (props.entry.rank === 2) return 'bg-signal text-surface border-ink'
  if (props.entry.rank === 3) return 'bg-volt text-ink border-ink'
  return 'bg-paper-dim text-ink border-ink'
})
</script>

<template>
  <li
    class="flex items-center gap-3 md:gap-4 border-2 border-ink bg-surface shadow-brut-sm px-3 py-3 md:px-4 md:py-4"
  >
    <span
      class="shrink-0 flex items-center justify-center w-9 h-9 md:w-10 md:h-10 border-2 font-display font-black text-sm md:text-base"
      :class="badgeClass"
    >
      #{{ entry.rank }}
    </span>

    <span class="text-xl md:text-2xl shrink-0" aria-hidden="true">{{ entry.avatar }}</span>

    <div class="min-w-0 flex-1">
      <p class="font-display text-sm md:text-base font-extrabold uppercase tracking-tight truncate">
        {{ entry.nama }}
      </p>
      <p class="font-mono text-xs uppercase tracking-widest text-ink-soft truncate">
        {{ entry.produk }}
      </p>
    </div>

    <div class="text-right shrink-0">
      <p class="font-display text-sm md:text-base font-black text-pop">
        {{ formatRupiah(entry.totalBelanja) }}
      </p>
      <p class="font-mono text-xs text-ink-soft">
        {{ entry.totalTransaksi }}x transaksi
      </p>
    </div>
  </li>
</template>