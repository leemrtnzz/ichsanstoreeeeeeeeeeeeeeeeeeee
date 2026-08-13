<script setup lang="ts">
import { getDashboardNavGroups } from '~/data/dashboardNav'

const route = useRoute()
const groups = getDashboardNavGroups()

const openGroups = ref<Record<string, boolean>>(
  Object.fromEntries(
    groups.map((g) => [g.key, g.items.some((item) => route.path.startsWith(item.to))]),
  ),
)

function toggleGroup(key: string) {
  openGroups.value[key] = !openGroups.value[key]
}

function isActive(to: string) {
  return route.path === to
}
</script>
<template>
  <nav class="flex flex-col gap-2 overflow-y-auto p-3">
    <div v-for="group in groups" :key="group.key" class="border-2 border-ink bg-paper shadow-brut-sm">
      <button
        type="button"
        class="flex w-full items-center justify-between px-3 py-2 font-display text-sm font-extrabold uppercase tracking-tight text-ink"
        :aria-expanded="openGroups[group.key]"
        @click="toggleGroup(group.key)"
      >
        <span class="flex items-center gap-2">
          <span aria-hidden="true">{{ group.icon }}</span>
          {{ group.label }}
        </span>
        <span aria-hidden="true">{{ openGroups[group.key] ? '▲' : '▼' }}</span>
      </button>

      <ul v-if="openGroups[group.key]" class="border-t-2 border-ink bg-surface">
        <li v-for="item in group.items" :key="item.to">
          <NuxtLink
            :to="item.to"
            class="flex items-center gap-2 border-b-2 border-ink px-3 py-2 font-mono text-xs uppercase tracking-widest last:border-b-0"
            :class="isActive(item.to) ? 'bg-volt text-ink' : 'text-ink-soft hover:bg-paper-dim'"
          >
            <span aria-hidden="true">{{ item.icon }}</span>
            {{ item.label }}
          </NuxtLink>
        </li>
      </ul>
    </div>

    <NuxtLink
      to="/"
      class="mt-auto flex items-center gap-2 border-2 border-ink bg-paper px-3 py-2 font-display text-sm font-extrabold uppercase tracking-tight text-ink shadow-brut-sm hover:-translate-x-0.5 hover:-translate-y-0.5"
      :class="isActive('/') ? 'bg-volt' : ''"
    >
      <span aria-hidden="true">🏠</span>
      Kembali ke Beranda
    </NuxtLink>
  </nav>
</template>