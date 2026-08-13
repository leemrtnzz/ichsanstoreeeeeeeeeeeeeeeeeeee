<script setup lang="ts">
import { getInvoiceMock } from '~/data/invoiceDetail'

const route = useRoute()
const invoiceNumber = computed(() => route.params.invoice as string)

// TODO: ganti mock dengan fetch asli, contoh: $fetch(`/api/invoices/${invoiceNumber}`)
// getInvoiceMock return null selama invoice masih "diproses server" → tampilkan InvoiceProcessing
const { data: invoice, pending, error, refresh } = await useAsyncData(
  () => `invoice-${invoiceNumber.value}`,
  () => getInvoiceMock(invoiceNumber.value),
)

// Auto-refresh: terus polling sampai transaksi selesai (atau error), supaya
// fase "proses server" → "menunggu bayar" → "selesai" ter-update di UI.
let pollTimer: ReturnType<typeof setInterval> | null = null
const selesai = () =>
  error.value || invoice.value?.status.transaction === 'completed'
onMounted(() => {
  pollTimer = setInterval(async () => {
    if (selesai()) {
      if (pollTimer) clearInterval(pollTimer)
      return
    }
    await refresh()
  }, 2000)
})
onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer)
})

const currentStep = computed(() => {
  if (!invoice.value) return 1
  if (invoice.value.status.transaction === 'completed') return 4
  if (invoice.value.status.transaction === 'process') return 3
  if (invoice.value.status.payment === 'paid') return 3
  return 2
})

useHead(() => ({
  title: invoice.value ? `Invoice ${invoice.value.invoiceNumber}` : 'Invoice',
}))
</script>

<template>
  <div class="min-h-screen bg-paper text-ink font-body">
    <SiteHeader />

    <InvoiceLoading v-if="pending" />
    <InvoiceProcessing
      v-else-if="!error && !invoice"
      :invoice-number="invoiceNumber"
    />
    <InvoiceNotFound v-else-if="error || !invoice" />

    <template v-else>
      <main class="mx-auto max-w-5xl px-4 py-8 md:py-12">
        <div class="flex flex-col items-center gap-2 text-center">
          <p class="text-4xl">⏳</p>
          <h1 class="font-display text-2xl md:text-3xl font-black uppercase tracking-tight">
            Menunggu Pembayaran
          </h1>
          <p class="text-sm text-ink-soft">
            Silahkan lakukan pembayaran sesuai metode yang kamu pilih.
          </p>
          <InvoiceCountdown v-if="invoice.status.payment === 'unpaid'" :expired-at="invoice.expiredAt" />
        </div>

        <div class="mt-8">
          <InvoiceProgressSteps :current="currentStep" />
        </div>

        <div class="mt-8 grid gap-6 md:grid-cols-2">
          <div class="space-y-6">
            <InvoiceProductCard :invoice="invoice" />
            <InvoicePaymentSummary :invoice="invoice" />
          </div>
          <div>
            <InvoiceStatusPanel :invoice="invoice" />
          </div>
        </div>
      </main>
    </template>

    <SiteFooter />
  </div>
</template>
