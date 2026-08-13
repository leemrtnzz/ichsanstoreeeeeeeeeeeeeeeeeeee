<script setup lang="ts">
const props = defineProps<{
  invoiceNumber: string
  pesan?: string
}>()
</script>

<template>
  <main class="mx-auto w-full max-w-4xl px-4 py-16 text-center">
    <div class="border-4 border-ink bg-surface p-8 shadow-brut">
      <p class="text-5xl">⏳</p>
      <h1 class="mt-4 font-display text-2xl font-black uppercase tracking-tight text-ink">
        Menunggu Proses Transaksi
      </h1>
      <p class="mt-2 text-sm text-ink-soft">
        Invoice <span class="font-mono font-bold text-ink">{{ invoiceNumber }}</span> sedang
        diproses server. Halaman akan refresh otomatis.
      </p>
      <p class="mt-2 font-mono text-xs text-ink-soft">
        {{ pesan ?? 'Mohon tunggu sebentar...' }}
      </p>

      <div class="mx-auto mt-6 flex max-w-xs items-center justify-between">
        <span class="h-3 w-3 animate-pulse border-2 border-ink bg-pop" />
        <span class="h-3 w-3 animate-pulse border-2 border-ink bg-volt [animation-delay:200ms]" />
        <span class="h-3 w-3 animate-pulse border-2 border-ink bg-signal [animation-delay:400ms]" />
        <span class="h-3 w-3 animate-pulse border-2 border-ink bg-volt [animation-delay:600ms]" />
      </div>
    </div>
  </main>
</template>
