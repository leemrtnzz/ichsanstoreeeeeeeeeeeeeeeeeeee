<script setup lang="ts">
import type { DashboardStat } from '~/data/dashboardStats'

const props = defineProps<{ stat: DashboardStat }>()

const accentClass = computed(
  () =>
    ({
      volt: 'shadow-brut',
      pop: 'shadow-brut-pop',
      signal: 'shadow-brut-signal',
    })[props.stat.accent],
)
</script>

<template>
  <div class="border-4 border-ink bg-surface p-4" :class="accentClass">
    <p class="font-mono text-xs uppercase tracking-widest text-ink-soft">{{ stat.label }}</p>
    <p class="mt-2 flex items-center gap-2 font-display text-2xl font-black text-ink">
      <span aria-hidden="true">{{ stat.icon }}</span>
      {{ stat.value }}
    </p>
  </div>
</template>