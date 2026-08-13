<script setup lang="ts">
import type { Produk, ProdukVarian } from '~/data/produk'
import { useRouter } from 'vue-router'

const props = defineProps<{ product: Produk }>()

const varianTerpilih = ref<string | null>(null)
const metodeTerpilih = ref<string | null>(null)
const userId = ref('')
const zoneId = ref('')
const sedangCheckout = ref(false)
const showModal = ref(false)
const router = useRouter()

watchEffect(() => {
  if (!varianTerpilih.value) {
    const populer = props.product.varian.find((v) => v.populer)
    varianTerpilih.value = (populer ?? props.product.varian[0])?.id ?? null
  }
  if (!metodeTerpilih.value) {
    metodeTerpilih.value = props.product.metodeBayar[0]?.id ?? null
  }
})

const varianDipilih = computed(
  () => props.product.varian.find((v) => v.id === varianTerpilih.value) ?? null,
)

const diskonPersen = (v: ProdukVarian) => {
  if (!v.hargaCoret) return 0
  return Math.round(100 - (v.harga / v.hargaCoret) * 100)
}

const bisaCheckout = computed(
  () => Boolean(varianTerpilih.value && metodeTerpilih.value && userId.value.trim()),
)

const orderData = computed(() => {
  const m = props.product.metodeBayar.find(x => x.id === metodeTerpilih.value)
  return {
    accountLabel: 'ID Tujuan',
    accountValue: userId.value + (zoneId.value ? ` (${zoneId.value})` : ''),
    itemName: varianDipilih.value?.label ?? '',
    productName: props.product.nama,
    paymentMethod: m?.label ?? ''
  }
})

function prosesTopUp() {
  if (!bisaCheckout.value) return
  showModal.value = true
}

function confirmOrder() {
  if (sedangCheckout.value) return
  showModal.value = false
  sedangCheckout.value = true

  // TODO: ganti mock dengan fetch asli ke server, contoh:
  //   const { invoice } = await $fetch('/api/transactions', { method: 'POST', body: orderData })
  // Idempotency & anti-double-order dijaga SERVER-SIDE via Redis (lihat database/redis/schema.md).
  const invoiceNumber = createInvoiceMock({
    product: orderData.value.productName,
    productImage: '/images/products/ml.webp',
    itemName: orderData.value.itemName,
    accountLabel: orderData.value.accountLabel,
    accountId: orderData.value.accountValue,
    price: varianDipilih.value?.harga ?? 0,
    qty: 1,
    fee: 0,
    paymentMethod: orderData.value.paymentMethod,
  })

  setTimeout(() => {
    sedangCheckout.value = false
    router.push(`/invoice/${invoiceNumber}`)
  }, 600)
}
</script>

<template>
  <div class="lg:sticky lg:top-6 lg:self-start">
    <div class="border-4 border-ink bg-surface p-5 shadow-brut-lg md:p-6">
      <p class="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">{{ product.kategori }}</p>
      <h1 class="mt-1 font-display text-2xl font-black uppercase leading-tight md:text-3xl">
        {{ product.nama }}
      </h1>

      <!-- Input akun -->
      <div class="mt-6 space-y-3">
        <p class="font-display text-xs font-extrabold uppercase tracking-wide text-ink-soft">1. Data Akun</p>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label for="user-id" class="mb-1 block font-mono text-[11px] uppercase text-ink-soft">User ID</label>
            <input
              id="user-id"
              v-model="userId"
              type="text"
              inputmode="numeric"
              placeholder="123456789"
              class="w-full border-4 border-ink bg-paper px-3 py-2 font-mono text-sm outline-none placeholder:text-ink-soft/60 focus-visible:outline-3 focus-visible:outline-signal"
            />
          </div>
          <div>
            <label for="zone-id" class="mb-1 block font-mono text-[11px] uppercase text-ink-soft">Zone ID</label>
            <input
              id="zone-id"
              v-model="zoneId"
              type="text"
              inputmode="numeric"
              placeholder="1234"
              class="w-full border-4 border-ink bg-paper px-3 py-2 font-mono text-sm outline-none placeholder:text-ink-soft/60 focus-visible:outline-3 focus-visible:outline-signal"
            />
          </div>
        </div>
      </div>

      <!-- Pilih nominal -->
      <div class="mt-6 space-y-3">
        <p class="font-display text-xs font-extrabold uppercase tracking-wide text-ink-soft">2. Pilih Nominal</p>
        <div class="grid grid-cols-2 gap-3">
          <button
            v-for="v in product.varian"
            :key="v.id"
            type="button"
            class="relative border-4 border-ink px-3 py-2.5 text-left transition-transform hover:-translate-y-0.5"
            :class="varianTerpilih === v.id ? 'bg-volt shadow-brut-sm' : 'bg-paper-dim shadow-brut-sm hover:bg-paper'"
            @click="varianTerpilih = v.id"
          >
            <span v-if="v.populer" class="absolute -top-2 -right-2 border-2 border-ink bg-signal px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-paper">
              Populer
            </span>
            <span v-else-if="v.hemat" class="absolute -top-2 -right-2 border-2 border-ink bg-pop px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-paper">
              Hemat
            </span>
            <p class="font-display text-sm font-extrabold leading-tight">{{ v.label }}</p>
            <p class="mt-1 font-mono text-xs font-semibold">{{ formatRupiah(v.harga) }}</p>
            <p v-if="v.hargaCoret" class="font-mono text-[10px] text-ink-soft line-through">
              {{ formatRupiah(v.hargaCoret) }}
            </p>
          </button>
        </div>
      </div>

      <!-- Metode pembayaran -->
      <div class="mt-6 space-y-3">
        <p class="font-display text-xs font-extrabold uppercase tracking-wide text-ink-soft">3. Metode Pembayaran</p>
        <div class="grid grid-cols-2 gap-3">
          <button
            v-for="m in product.metodeBayar"
            :key="m.id"
            type="button"
            class="border-4 border-ink px-3 py-2 text-left transition-transform hover:-translate-y-0.5"
            :class="metodeTerpilih === m.id ? 'bg-signal text-paper shadow-brut-sm' : 'bg-paper-dim shadow-brut-sm hover:bg-paper'"
            @click="metodeTerpilih = m.id"
          >
            <p class="font-display text-xs font-extrabold uppercase">{{ m.label }}</p>
            <p class="font-mono text-[10px]" :class="metodeTerpilih === m.id ? 'text-paper/80' : 'text-ink-soft'">
              {{ m.ket }}
            </p>
          </button>
        </div>
      </div>

      <!-- Ringkasan total -->
      <div class="mt-6 border-t-4 border-dashed border-ink pt-4">
        <div class="flex items-center justify-between font-mono text-xs uppercase text-ink-soft">
          <span>Total bayar</span>
          <span v-if="varianDipilih && diskonPersen(varianDipilih) > 0" class="text-pop">
            Hemat {{ diskonPersen(varianDipilih) }}%
          </span>
        </div>
        <p class="font-display text-3xl font-black">
          {{ formatRupiah(varianDipilih?.harga ?? 0) }}
        </p>
      </div>

      <button
        type="button"
        :disabled="!bisaCheckout || sedangCheckout"
        class="mt-4 w-full border-4 border-ink bg-pop py-3.5 font-display text-base font-extrabold uppercase tracking-tight text-paper shadow-brut transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:translate-y-0"
        @click="prosesTopUp"
      >
        {{ sedangCheckout ? 'Memproses…' : 'Top Up Sekarang' }}
      </button>
      <p v-if="!userId.trim()" class="mt-2 text-center font-mono text-[11px] text-ink-soft">
        Isi User ID dulu untuk lanjut checkout
      </p>

      <OrderConfirmModal
        v-model="showModal"
        :data="orderData"
        @confirm="confirmOrder"
      />
    </div>
  </div>
</template>
