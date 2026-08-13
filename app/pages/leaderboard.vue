<script setup lang="ts">

useHead({
  title: 'Leaderboard Penjualan · ICHSANSTORE.id',
})
</script>

<template>
  <div class="min-h-screen bg-paper text-ink font-body">
    <SiteHeader />
    <main class="mx-auto max-w-6xl px-4 py-8 md:py-12 flex flex-col gap-6 md:gap-8">
      <LeaderboardHero />
      <LeaderboardBoard />
    </main>
    <SiteFooter />
  </div>
</template>