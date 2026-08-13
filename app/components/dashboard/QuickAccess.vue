<script setup lang="ts">
import { getDashboardNavGroups } from '~/data/dashboardNav'

const groups = getDashboardNavGroups()
</script>

<template>
  <section>
    <h2 class="font-display text-2xl md:text-3xl font-black uppercase tracking-tight text-ink">
      Akses Cepat
    </h2>
    <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <NuxtLink
        v-for="group in groups"
        :key="group.key"
        :to="group.items[0]?.to ?? '/dashboard'"
        class="ticket-notch border-4 border-ink bg-paper p-4 shadow-brut transition hover:-translate-x-0.5 hover:-translate-y-0.5"
      >
        <span class="text-2xl" aria-hidden="true">{{ group.icon }}</span>
        <p class="mt-2 font-display text-sm font-extrabold uppercase tracking-tight text-ink">
          {{ group.label }}
        </p>
        <p class="font-mono text-xs uppercase tracking-widest text-ink-soft">
          {{ group.items.length }} menu
        </p>
      </NuxtLink>
    </div>
  </section>
</template>