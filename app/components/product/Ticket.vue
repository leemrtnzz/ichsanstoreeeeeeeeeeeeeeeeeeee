<script setup lang="ts">
import type { Produk } from '~/data/produk'

defineProps<{ product: Produk }>()
</script>

<template>
  <div class="relative mx-2">
    <div class="ticket-notch relative overflow-hidden border-4 border-ink bg-ink shadow-brut-lg">
      <div class="flex aspect-[4/3] flex-col items-center justify-center gap-3 bg-[radial-gradient(circle,rgba(198,255,61,0.18)_1.5px,transparent_1.5px)] bg-[length:16px_16px] p-8 text-center">
        <span class="font-display text-4xl font-black uppercase leading-none text-volt md:text-5xl">
          {{ product.penerbit }}
        </span>
        <span class="font-display text-2xl font-extrabold uppercase text-paper md:text-3xl">
          {{ product.nama.split('—')[1] ?? product.nama }}
        </span>
        <span class="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
          #{{ product.slug }}
        </span>
      </div>
      <!-- perforasi garis putus di bawah header, khas tiket -->
      <div class="border-t-4 border-dashed border-paper/40"></div>
      <div class="flex items-center justify-between gap-4 bg-ink px-6 py-3 font-mono text-xs uppercase text-paper">
        <span>Instan • Resmi • 24/7</span>
        <span class="text-volt">{{ product.terjualLabel }}</span>
      </div>
    </div>
    <span
      v-if="product.badge"
      class="absolute -top-3 left-6 rotate-[-3deg] border-4 border-ink bg-pop px-3 py-1 font-display text-xs font-extrabold uppercase text-paper shadow-brut-sm"
    >
      {{ product.badge }}
    </span>
  </div>
</template>
