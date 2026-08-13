<script setup lang="ts">
const items = [
  'PROSES OTOMATIS',
  'BUKA 24 JAM',
  'NOL DELAY',
  '500+ GAME & VOUCHER',
  'PAYMENT TERLENGKAP',
  'ADMIN SIAP SIAGA'
]
</script>

<template>
  <div class="overflow-hidden border-b-4 border-ink bg-ink py-2">
    <div class="marquee-track">
      <div v-for="n in 2" :key="n" class="flex shrink-0 items-center">
        <span
          v-for="(item, i) in items"
          :key="`${n}-${i}`"
          class="mx-4 flex items-center gap-4 whitespace-nowrap font-mono text-xs font-medium tracking-widest text-paper sm:text-sm"
        >
          {{ item }}
          <span class="text-volt">✦</span>
        </span>
      </div>
    </div>
  </div>
</template>
