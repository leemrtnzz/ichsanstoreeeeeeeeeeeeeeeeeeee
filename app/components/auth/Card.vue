<script setup lang="ts">
defineProps<{
  title: string
  subtitle: string
  stamp: string
}>()
</script>

<template>
  <div class="ticket-notch relative border-4 border-ink bg-surface p-6 shadow-brut-lg md:p-8">
    <span
      class="absolute -right-4 -top-3 rotate-6 border-2 border-ink bg-volt px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest shadow-brut-sm"
    >
      {{ stamp }}
    </span>

    <header class="mb-6 text-center">
      <p class="font-mono text-xs uppercase tracking-widest text-ink-soft">ICHSANSTORE.id</p>
      <h1 class="font-display text-2xl font-black uppercase tracking-tight md:text-3xl">
        {{ title }}
      </h1>
      <p class="mt-1 font-body text-sm text-ink-soft">{{ subtitle }}</p>
    </header>

    <slot />
  </div>
</template>