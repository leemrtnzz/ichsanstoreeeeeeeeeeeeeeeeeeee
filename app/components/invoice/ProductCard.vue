<script setup lang="ts">
import type { InvoiceItem } from '~/data/invoiceDetail'

defineProps<{ invoice: InvoiceItem }>()
</script>

<template>
  <section class="ticket-notch border-4 border-ink bg-surface shadow-brut">
    <div class="flex gap-4 p-4">
      <img
        :src="invoice.productImage"
        :alt="invoice.product"
        class="h-20 w-20 flex-none border-2 border-ink object-cover"
      >
      <div class="min-w-0">
        <p class="font-mono text-xs uppercase tracking-widest text-ink-soft">Produk</p>
        <h3 class="truncate font-display text-lg font-black uppercase tracking-tight text-ink">
          {{ invoice.product }}
        </h3>
        <p class="text-sm text-ink-soft">{{ invoice.itemName }}</p>
      </div>
    </div>

    <dl class="border-t-4 border-ink">
      <div class="flex items-center justify-between px-4 py-3">
        <dt class="font-mono text-xs uppercase tracking-widest text-ink-soft">
          {{ invoice.accountLabel }}
        </dt>
        <dd class="font-display text-sm font-bold text-ink">{{ invoice.accountId }}</dd>
      </div>
    </dl>
  </section>
</template>