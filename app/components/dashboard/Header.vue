<script setup lang="ts">
defineProps<{ title?: string }>()
</script>

<template>
  <header
    class="sticky top-0 z-30 flex items-center justify-between border-b-4 border-ink bg-paper px-4 py-3 shadow-brut-sm md:px-6"
  >
    <div class="flex items-center gap-3">
      <div>
        <p class="font-mono text-xs uppercase tracking-widest text-ink-soft">Dashboard</p>
        <h1 class="font-display text-lg font-black uppercase tracking-tight text-ink md:text-xl">
          {{ title ?? 'Panel Admin' }}
        </h1>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <span class="hidden font-mono text-xs uppercase tracking-widest text-ink-soft md:inline">
        🟢 Online
      </span>
      <div class="flex items-center gap-2 border-2 border-ink bg-surface px-3 py-1.5 shadow-brut-sm">
        <span aria-hidden="true">🧑‍💻</span>
        <span class="font-mono text-xs uppercase tracking-widest text-ink">Admin</span>
      </div>
    </div>
  </header>
</template>