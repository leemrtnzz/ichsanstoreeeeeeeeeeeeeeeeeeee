<script setup lang="ts">
import type { Produk } from '~/data/produk'

defineProps<{ product: Produk }>()
</script>

<template>
  <div class="border-b-4 border-ink bg-paper-dim">
    <nav class="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 font-mono text-xs uppercase tracking-wide text-ink-soft">
      <NuxtLink to="/" class="hover:text-signal">Beranda</NuxtLink>
      <span>/</span>
      <NuxtLink to="/#topup" class="hover:text-signal">{{ product.kategori }}</NuxtLink>
      <span>/</span>
      <span class="text-ink">{{ product.nama }}</span>
    </nav>
  </div>
</template>
