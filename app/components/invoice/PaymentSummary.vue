<script setup lang="ts">
import type { InvoiceItem } from '~/data/invoiceDetail'

const props = defineProps<{ invoice: InvoiceItem }>()

const subtotal = computed(() => props.invoice.price * props.invoice.qty)
const total = computed(() => subtotal.value + props.invoice.fee)
</script>

<template>
  <section class="border-4 border-ink bg-surface shadow-brut">
    <div class="border-b-4 border-ink bg-paper-dim px-4 py-3">
      <h3 class="font-display text-sm font-black uppercase tracking-tight text-ink">
        Rincian Pembayaran
      </h3>
    </div>

    <dl class="space-y-2 px-4 py-4 text-sm">
      <div class="flex justify-between">
        <dt class="text-ink-soft">Harga</dt>
        <dd class="font-bold text-ink">{{ formatRupiah(invoice.price) }}</dd>
      </div>
      <div class="flex justify-between">
        <dt class="text-ink-soft">Jumlah</dt>
        <dd class="font-bold text-ink">{{ invoice.qty }}x</dd>
      </div>
      <div class="flex justify-between">
        <dt class="text-ink-soft">Subtotal</dt>
        <dd class="font-bold text-ink">{{ formatRupiah(subtotal) }}</dd>
      </div>
      <div class="flex justify-between">
        <dt class="text-ink-soft">Biaya</dt>
        <dd class="font-bold text-ink">{{ formatRupiah(invoice.fee) }}</dd>
      </div>
    </dl>

    <div class="flex items-center justify-between border-t-4 border-ink bg-volt px-4 py-4">
      <p class="font-display text-sm font-black uppercase tracking-tight text-ink">
        Total Pembayaran
      </p>
      <p class="font-display text-lg font-black text-ink">{{ formatRupiah(total) }}</p>
    </div>
  </section>
</template>