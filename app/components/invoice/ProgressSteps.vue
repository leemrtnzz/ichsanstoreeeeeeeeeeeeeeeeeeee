<script setup lang="ts">
const props = defineProps<{ current: 1 | 2 | 3 | 4 }>()

const steps = [
  { step: 1, icon: '📝', title: 'Transaksi Dibuat', desc: 'Transaksi telah berhasil dibuat' },
  { step: 2, icon: '💳', title: 'Pembayaran', desc: 'Silakan melakukan pembayaran' },
  { step: 3, icon: '⏳', title: 'Sedang Diproses', desc: 'Pembelian sedang dalam proses' },
  { step: 4, icon: '✅', title: 'Transaksi Selesai', desc: 'Transaksi telah berhasil dilakukan' },
]
</script>

<template>
  <ol class="grid grid-cols-2 gap-4 md:grid-cols-4">
    <li
      v-for="s in steps"
      :key="s.step"
      class="border-4 border-ink p-3 shadow-brut-sm"
      :class="s.step <= props.current ? 'bg-volt' : 'bg-paper-dim opacity-60'"
    >
      <p class="text-2xl">{{ s.icon }}</p>
      <p class="mt-2 font-display text-xs font-black uppercase tracking-tight text-ink">
        {{ s.title }}
      </p>
      <p class="mt-1 text-[11px] text-ink-soft">{{ s.desc }}</p>
    </li>
  </ol>
</template>