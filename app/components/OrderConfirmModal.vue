<script setup lang="ts">
interface OrderConfirmData {
  accountLabel: string
  accountValue: string
  itemName: string
  productName: string
  paymentMethod: string
}

const props = defineProps<{
  modelValue: boolean
  data: OrderConfirmData
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm'): void
}>()

const close = () => emit('update:modelValue', false)
const confirm = () => emit('confirm')
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-ink/40" @click="close" />

      <div class="ticket-notch relative w-full max-w-sm border-4 border-ink bg-paper shadow-brut-lg">
        <div class="border-b-4 border-ink bg-volt px-5 py-4">
          <p class="font-mono text-xs uppercase tracking-widest text-ink-soft">Konfirmasi</p>
          <h2 class="font-display text-2xl font-black uppercase tracking-tight text-ink">
            Buat Pesanan
          </h2>
        </div>

        <div class="space-y-4 px-5 py-5">
          <p class="text-sm text-ink-soft">
            Pastikan data akun Kamu dan produk yang Kamu pilih valid dan sesuai.
          </p>

          <dl class="divide-y-2 divide-ink/10 border-2 border-ink bg-surface">
            <div class="flex items-center justify-between gap-4 px-4 py-3">
              <dt class="font-mono text-xs uppercase tracking-widest text-ink-soft">
                {{ data.accountLabel }}
              </dt>
              <dd class="font-display text-sm font-bold text-ink">{{ data.accountValue }}</dd>
            </div>
            <div class="flex items-center justify-between gap-4 px-4 py-3">
              <dt class="font-mono text-xs uppercase tracking-widest text-ink-soft">Item</dt>
              <dd class="font-display text-sm font-bold text-ink">{{ data.itemName }}</dd>
            </div>
            <div class="flex items-center justify-between gap-4 px-4 py-3">
              <dt class="font-mono text-xs uppercase tracking-widest text-ink-soft">Product</dt>
              <dd class="font-display text-sm font-bold text-ink">{{ data.productName }}</dd>
            </div>
            <div class="flex items-center justify-between gap-4 px-4 py-3">
              <dt class="font-mono text-xs uppercase tracking-widest text-ink-soft">Payment</dt>
              <dd class="font-display text-sm font-bold text-ink">{{ data.paymentMethod }}</dd>
            </div>
          </dl>

          <p class="text-xs text-ink-soft">
            Dengan mengklik <span class="font-bold text-ink">Pesan Sekarang</span>, kamu sudah
            menyetujui Syarat &amp; Ketentuan yang berlaku
          </p>
        </div>

        <div class="flex flex-col gap-3 border-t-4 border-ink px-5 py-4">
          <button
            type="button"
            class="w-full border-4 border-ink bg-pop py-3 font-display text-sm font-extrabold uppercase tracking-tight text-surface shadow-brut-pop transition hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-none"
            @click="confirm"
          >
            Pesan Sekarang!
          </button>
          <button
            type="button"
            class="w-full border-2 border-ink bg-surface py-3 font-display text-sm font-extrabold uppercase tracking-tight text-ink transition hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-none"
            @click="close"
          >
            Batalkan
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>