<script setup lang="ts">
import { formatRupiah } from '~/utils/format'

useHead({ title: 'Provider Preflix — App Config' })

interface PreflixStatus {
  connected: boolean
  idUser?: string
  saldo?: number | null
  message?: string
  error?: string
}

interface Kategori {
  id_kategori: number
  nama_kategori: string
  total_produk: number
  deskripsi: string
}

interface Produk {
  id_produk: number
  nama_produk: string
  id_kategori: number
  harga: number
  deskripsi: string
  icon: string
  form_email: number
  form_durasi: number
  form_catatan: number
  form_otp: number
  stok: number
  nama_kategori: string
}

const email = ref('')
const password = ref('')
const loading = ref(false)
const cekStatus = ref(false)
const status = ref<PreflixStatus | null>(null)
const pesan = ref('')

const categories = ref<Kategori[]>([])
const products = ref<Produk[]>([])
const activeCategory = ref<number | null>(null)
const isLoadingCategories = ref(true)
const isLoadingProducts = ref(false)

async function handleLogin() {
  if (!email.value.trim() || !password.value) return
  loading.value = true
  pesan.value = ''
  try {
    const res = await $fetch<{ status: string; message?: string }>('/api/providers/preflix/login', {
      method: 'POST',
      body: { email: email.value, password: password.value },
    })
    pesan.value = res.message || 'Token preflix berhasil diperbarui'
    password.value = ''
    await loadStatus()
  } catch (e: any) {
    pesan.value = e?.data?.statusMessage || 'Login gagal'
  } finally {
    loading.value = false
  }
}

async function loadStatus() {
  cekStatus.value = true
  try {
    status.value = await $fetch<PreflixStatus>('/api/providers/preflix/status')
  } catch {
    status.value = null
  } finally {
    cekStatus.value = false
  }
}

async function loadCategories() {
  isLoadingCategories.value = true
  try {
    const data = await $fetch<Kategori[]>('/api/providers/preflix/get_kategori', { method: 'POST' })
    categories.value = data
    if (data.length > 0) {
      selectCategory(data[0].id_kategori)
    }
  } catch (error) {
    console.error('Gagal memuat kategori', error)
  } finally {
    isLoadingCategories.value = false
  }
}

async function selectCategory(id: number) {
  activeCategory.value = id
  isLoadingProducts.value = true
  products.value = []
  try {
    const data = await $fetch<Produk[]>('/api/providers/preflix/get_produk', {
      method: 'POST',
      body: { id_kategori: id },
    })
    products.value = data
  } catch (error) {
    console.error('Gagal memuat produk', error)
  } finally {
    isLoadingProducts.value = false
  }
}

// Untuk sementara order via Preflix secara langsung dari halaman ini dibatasi, namun tampilannya sudah disiapkan
function handleOrder(produk: Produk) {
  alert('Fitur pemesanan langsung dari dashboard akan segera hadir. Produk: ' + produk.nama_produk)
}

onMounted(() => {
  loadStatus()
  loadCategories()
})
</script>

<template>
  <div class="min-h-screen bg-paper text-ink font-body flex flex-col md:flex-row">
    <DashboardSidebar />

    <div class="flex min-h-screen flex-1 flex-col">
      <DashboardHeader title="Provider Preflix" />

      <main class="flex-1 space-y-8 px-4 py-6 md:px-8 md:py-10">
        <!-- Status koneksi -->
        <section class="border-4 border-ink bg-surface p-5 shadow-brut md:p-6">
          <p class="font-mono text-xs uppercase tracking-widest text-ink-soft">
            Status Koneksi
          </p>
          <div class="mt-3 flex flex-wrap items-center gap-3">
            <span
              class="inline-flex border-2 border-ink px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest"
              :class="status?.connected ? 'bg-volt text-ink' : 'bg-paper-dim text-ink-soft'"
            >
              {{ status?.connected ? '● Terhubung' : '○ Belum Terhubung' }}
            </span>
            <span v-if="status?.idUser" class="font-mono text-xs text-ink-soft">
              ID User: {{ status.idUser }}
            </span>
            <span v-if="status?.saldo != null" class="font-mono text-xs font-bold">
              Saldo: {{ formatRupiah(status.saldo) }}
            </span>
            <button
              type="button"
              :disabled="cekStatus"
              class="ml-auto border-2 border-ink bg-signal px-3 py-1.5 font-display text-xs font-extrabold uppercase tracking-tight text-surface shadow-brut-sm transition hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:opacity-40"
              @click="loadStatus"
            >
              {{ cekStatus ? 'Mengecek…' : '🔄 Cek Ulang' }}
            </button>
          </div>
          <p v-if="status?.message" class="mt-2 text-sm text-ink-soft">{{ status.message }}</p>
          <p v-if="status?.error" class="mt-2 text-sm text-pop">{{ status.error }}</p>
        </section>

        <!-- Login / refresh token -->
        <section class="border-4 border-ink bg-surface p-5 shadow-brut md:p-6">
          <p class="font-mono text-xs uppercase tracking-widest text-ink-soft">
            Login &amp; Simpan Token
          </p>
          <h2 class="mt-1 font-display text-2xl font-black uppercase tracking-tight">
            🔑 Hubungkan Preflix
          </h2>
          <p class="mt-2 text-sm text-ink-soft">
            Masukkan email &amp; password akun preflix. Token akan disimpan aman di
            <code class="font-mono text-xs">app_config</code> (password tidak disimpan).
          </p>

          <form class="mt-5 grid max-w-lg gap-4" @submit.prevent="handleLogin">
            <div>
              <label for="preflix-email" class="font-mono text-xs uppercase tracking-widest text-ink-soft">
                Email
              </label>
              <input
                id="preflix-email"
                v-model="email"
                type="email"
                autocomplete="email"
                placeholder="nama@email.com"
                class="mt-1 w-full border-4 border-ink bg-paper px-4 py-3 font-mono text-sm text-ink placeholder:text-ink-soft focus-visible:outline-none focus:border-signal"
              >
            </div>

            <div>
              <label for="preflix-password" class="font-mono text-xs uppercase tracking-widest text-ink-soft">
                Password
              </label>
              <input
                id="preflix-password"
                v-model="password"
                type="password"
                autocomplete="current-password"
                placeholder="••••••••"
                class="mt-1 w-full border-4 border-ink bg-paper px-4 py-3 font-mono text-sm text-ink placeholder:text-ink-soft focus-visible:outline-none focus:border-signal"
              >
            </div>

            <button
              type="submit"
              :disabled="loading || !email.trim() || !password"
              class="border-4 border-ink bg-pop px-6 py-3 font-display text-sm font-extrabold uppercase tracking-tight text-surface shadow-brut-pop transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:translate-y-0"
            >
              {{ loading ? 'Menghubungkan…' : 'Login & Simpan Token' }}
            </button>
          </form>

          <p
            v-if="pesan"
            class="mt-4 border-2 border-ink bg-paper-dim px-3 py-2 text-sm"
            :class="pesan.includes('gagal') || pesan.includes('salah') ? 'text-pop' : 'text-ink'"
          >
            {{ pesan }}
          </p>
        </section>

        <!-- Katalog Produk Preflix -->
        <section class="border-4 border-ink bg-surface p-5 shadow-brut md:p-6 mt-8">
          <p class="font-mono text-xs uppercase tracking-widest text-ink-soft mb-1">
            Katalog Produk Eksternal
          </p>
          <h2 class="font-display text-2xl font-black uppercase tracking-tight mb-4">
            📦 Produk Preflix
          </h2>
          
          <div v-if="isLoadingCategories" class="animate-pulse h-12 bg-paper-dim border-2 border-ink w-full mb-6"></div>
          <div v-else class="flex gap-2 overflow-x-auto pb-4 hide-scrollbar mb-6">
            <button
              v-for="kategori in categories"
              :key="kategori.id_kategori"
              class="whitespace-nowrap border-2 border-ink px-4 py-2 font-display text-sm font-bold uppercase transition-transform shadow-brut-sm hover:-translate-y-0.5"
              :class="activeCategory === kategori.id_kategori ? 'bg-signal text-surface' : 'bg-paper text-ink'"
              @click="selectCategory(kategori.id_kategori)"
            >
              {{ kategori.nama_kategori }}
            </button>
          </div>

          <div v-if="isLoadingProducts" class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="i in 4" :key="i" class="animate-pulse h-32 bg-paper-dim border-4 border-ink w-full"></div>
          </div>
          <div v-else-if="products.length === 0" class="border-4 border-ink border-dashed p-8 text-center bg-paper-dim">
            <p class="font-mono text-ink-soft">Belum ada produk di kategori ini.</p>
          </div>
          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div 
              v-for="produk in products" 
              :key="produk.id_produk"
              class="ticket-notch relative overflow-hidden border-4 border-ink bg-surface p-4 shadow-brut transition-transform hover:-translate-y-1 flex gap-4"
            >
              <div class="h-16 w-16 shrink-0 border-2 border-ink overflow-hidden bg-paper-dim">
                <img :src="produk.icon" :alt="produk.nama_produk" class="h-full w-full object-cover">
              </div>
              <div class="flex-1 flex flex-col justify-between">
                <div>
                  <h3 class="font-display text-sm font-black leading-tight tracking-tight uppercase line-clamp-2">
                    {{ produk.nama_produk }}
                  </h3>
                  <p class="text-xs text-ink-soft mt-1 line-clamp-2 font-mono">
                    {{ produk.deskripsi }}
                  </p>
                </div>
                <div class="mt-3 flex items-center justify-between">
                  <span class="font-display text-lg font-black text-pop">
                    {{ formatRupiah(produk.harga) }}
                  </span>
                  <button 
                    class="border-2 border-ink px-3 py-1 font-display text-xs font-bold uppercase tracking-widest shadow-brut-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                    :class="produk.stok > 0 ? 'bg-volt text-ink' : 'bg-paper-dim text-ink-soft cursor-not-allowed opacity-50'"
                    :disabled="produk.stok === 0"
                    @click="produk.stok > 0 ? handleOrder(produk) : null"
                  >
                    {{ produk.stok > 0 ? 'Order' : 'Habis' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
