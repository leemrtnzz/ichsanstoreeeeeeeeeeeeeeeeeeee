<script setup lang="ts">
import { getDashboardStatsMock } from '~/data/dashboardStats'

const stats = getDashboardStatsMock()

useHead({ title: 'Dashboard Admin — ICHSANSTORE.id' })
</script>

<template>
  <div class="min-h-screen bg-paper text-ink font-body flex flex-col md:flex-row">
    <DashboardSidebar />

    <div class="flex min-h-screen flex-1 flex-col">
      <DashboardHeader title="Ringkasan" />

      <main class="flex-1 space-y-8 px-4 py-6 md:px-8 md:py-10">
        <section>
          <h2 class="font-display text-2xl md:text-3xl font-black uppercase tracking-tight text-ink">
            Ringkasan Hari Ini
          </h2>
          <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <DashboardStatCard v-for="stat in stats" :key="stat.label" :stat="stat" />
          </div>
        </section>

        <DashboardQuickAccess />
      </main>

    </div>
  </div>
</template>