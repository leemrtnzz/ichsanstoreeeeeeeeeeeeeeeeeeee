<script setup lang="ts">
import type { Produk, ProdukVarian } from '~/data/produk'
import { useRouter } from 'vue-router'

const props = defineProps<{ product: Produk }>()

const varianTerpilih = ref<string | null>(null)
const metodeTerpilih = ref<string | null>(null)
const formValues = ref<Record<string, string>>({})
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

// Reset form saat varian berganti (setiap varian bisa beda field).
watch(varianDipilih, () => {
  formValues.value = {}
})

const fields = computed<{ id: string; label: string; placeholder?: string; type: string }[]>(
  () => (varianDipilih.value as any)?.requiredFields ?? [],
)

const diskonPersen = (v: ProdukVarian) => {
  if (!v.hargaCoret) return 0
  return Math.round(100 - (v.harga / v.hargaCoret) * 100)
}

const semuaFieldTerisi = computed(() =>
  fields.value.every(f => (formValues.value[f.id] ?? '').trim().length > 0),
)

const bisaCheckout = computed(
  () => Boolean(varianTerpilih.value && metodeTerpilih.value && semuaFieldTerisi.value),
)

const orderData = computed(() => {
  const m = props.product.metodeBayar.find(x => x.id === metodeTerpilih.value)
  const account = fields.value.map(f => `${f.label}: ${formValues.value[f.id] ?? ''}`).join(' | ')
  return {
    accountLabel: 'Data Akun',
    accountValue: account || '—',
    itemName: varianDipilih.value?.label ?? '',
    productName: props.product.nama,
    paymentMethod: m?.label ?? ''
  }
})

function prosesTopUp() {
  if (!bisaCheckout.value) return
  showModal.value = true
}

async function confirmOrder() {
  if (sedangCheckout.value) return
  showModal.value = false
  sedangCheckout.value = true

  try {
    // Server-side: produk auto → order ke provider; manual → simpan transaksi.
    const res = await $fetch<{ status: string; invoice: string }>('/api/orders', {
      method: 'POST',
      body: {
        productId: varianDipilih.value?.id,
        fields: formValues.value,
        amount: varianDipilih.value?.harga ?? 0,
      },
    })
    router.push(`/invoice/${res.invoice}`)
  } catch (e: any) {
    sedangCheckout.value = false
    showModal.value = false
    alert(e?.data?.statusMessage || 'Order gagal. Coba lagi.')
  }
}
</script>

<template>
  <div class="lg:sticky lg:top-6 lg:self-start">
    <div class="border-4 border-ink bg-surface p-5 shadow-brut-lg md:p-6">
      <p class="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">{{ product.kategori }}</p>
      <h1 class="mt-1 font-display text-2xl font-black uppercase leading-tight md:text-3xl">
        {{ product.nama }}
      </h1>

      <!-- Field input dinamis sesuai varian -->
      <div v-if="fields.length > 0" class="mt-6 space-y-3">
        <p class="font-display text-xs font-extrabold uppercase tracking-wide text-ink-soft">1. Data Akun</p>
        <div class="grid grid-cols-1 gap-3" :class="fields.length > 2 ? 'md:grid-cols-2' : ''">
          <div v-for="f in fields" :key="f.id">
            <label :for="`field-${f.id}`" class="mb-1 block font-mono text-[11px] uppercase text-ink-soft">
              {{ f.label }}
            </label>
            <input
              :id="`field-${f.id}`"
              v-model="formValues[f.id]"
              :type="f.type === 'number' ? 'text' : f.type"
              inputmode="numeric"
              :placeholder="f.placeholder"
              class="w-full border-4 border-ink bg-paper px-3 py-2 font-mono text-sm outline-none placeholder:text-ink-soft/60 focus-visible:outline-3 focus-visible:outline-signal"
            />
          </div>
        </div>
      </div>

      <!-- Pilih produk (varian brand) -->
      <div class="mt-6 space-y-3">
        <p class="font-display text-xs font-extrabold uppercase tracking-wide text-ink-soft">
          {{ fields.length > 0 ? '2. Pilih Produk' : '1. Pilih Produk' }}
        </p>
        <div class="grid grid-cols-1 gap-3">
          <button
            v-for="v in product.varian"
            :key="v.id"
            type="button"
            class="relative flex items-center justify-between border-4 border-ink px-3 py-2.5 text-left transition-transform hover:-translate-y-0.5"
            :class="varianTerpilih === v.id ? 'bg-volt shadow-brut-sm' : 'bg-paper-dim shadow-brut-sm hover:bg-paper'"
            @click="varianTerpilih = v.id"
          >
            <span>
              <p class="font-display text-sm font-extrabold leading-tight">{{ v.label }}</p>
              <p v-if="(v as any).imageUrl" class="mt-1 font-mono text-[10px] text-ink-soft">
                {{ (v as any).provider }} • SKU {{ (v as any).providerProductId }}
              </p>
            </span>
            <p class="font-mono text-xs font-semibold">{{ formatRupiah(v.harga) }}</p>
          </button>
        </div>
      </div>

      <!-- Metode pembayaran -->
      <div v-if="product.metodeBayar.length > 0" class="mt-6 space-y-3">
        <p class="font-display text-xs font-extrabold uppercase tracking-wide text-ink-soft">
          {{ fields.length > 0 ? '3. Metode Pembayaran' : '2. Metode Pembayaran' }}
        </p>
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
      <p v-if="!semuaFieldTerisi" class="mt-2 text-center font-mono text-[11px] text-ink-soft">
        Lengkapi data akun dulu untuk lanjut checkout
      </p>

      <OrderConfirmModal
        v-model="showModal"
        :data="orderData"
        @confirm="confirmOrder"
      />
    </div>
  </div>
</template>
