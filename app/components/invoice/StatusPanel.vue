<script setup lang="ts">
import type { InvoiceItem } from '~/data/invoiceDetail'

const props = defineProps<{ invoice: InvoiceItem }>()

const paymentTone = computed(() =>
  props.invoice.status.payment === 'paid' ? 'success'
    : props.invoice.status.payment === 'expired' ? 'danger' : 'warning',
)
const transactionTone = computed(() =>
  props.invoice.status.transaction === 'completed' ? 'success'
    : props.invoice.status.transaction === 'cancelled' ? 'danger' : 'warning',
)

const copied = ref(false)
async function copyInvoice() {
  await navigator.clipboard.writeText(props.invoice.invoiceNumber)
  copied.value = true
  setTimeout(() => { copied.value = false }, 1500)
}
</script>

<template>
  <section class="border-4 border-ink bg-surface shadow-brut">
    <div class="border-b-4 border-ink bg-signal px-4 py-3">
      <h3 class="font-display text-sm font-black uppercase tracking-tight text-surface">
        Status Transaksi
      </h3>
    </div>

    <div class="space-y-4 px-4 py-4">
      <div class="flex items-center justify-between gap-2">
        <span class="font-mono text-xs uppercase tracking-widest text-ink-soft">No. Invoice</span>
        <button type="button" class="flex items-center gap-2 font-display text-sm font-bold text-ink" @click="copyInvoice">
          {{ invoice.invoiceNumber }}
          <span>{{ copied ? '✅' : '📋' }}</span>
        </button>
      </div>

      <div class="flex items-center justify-between gap-2">
        <span class="font-mono text-xs uppercase tracking-widest text-ink-soft">Pembayaran</span>
        <InvoiceStatusBadge :label="invoice.status.payment" :tone="paymentTone" />
      </div>

      <div class="flex items-center justify-between gap-2">
        <span class="font-mono text-xs uppercase tracking-widest text-ink-soft">Transaksi</span>
        <InvoiceStatusBadge :label="invoice.status.transaction" :tone="transactionTone" />
      </div>

      <p class="border-2 border-ink bg-paper-dim px-3 py-2 text-xs text-ink-soft">
        {{ invoice.message }}
      </p>

      
    <a
        v-if="invoice.status.payment === 'unpaid'"
        :href="invoice.paymentUrl"
        class="block w-full border-4 border-ink bg-pop py-3 text-center font-display text-sm font-extrabold uppercase tracking-tight text-surface shadow-brut-pop transition hover:-translate-x-0.5 hover:-translate-y-0.5"
      >
        Bayar Sekarang 🚀
      </a>
    </div>
  </section>
</template>