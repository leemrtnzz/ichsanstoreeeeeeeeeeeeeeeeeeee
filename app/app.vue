<script setup lang="ts">
useSeoMeta({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - ICHSANSTORE.ID` : 'ICHSANSTORE.ID — Top Up Teraman & Terkilat';
  },
  description: 'Top up game favoritmu tanpa ribet. Proses instan, harga jujur, buka 24 jam.',
  ogTitle: 'ICHSANSTORE.ID — Top Up Game Instan',
  ogDescription: 'Pusat top up diamond Mobile Legends, Free Fire, dan voucher game lainnya paling murah dan cepat se-Indonesia.',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div class="min-h-screen bg-paper font-body text-ink antialiased">
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>
