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

const email = ref('')
const password = ref('')
const loading = ref(false)
const cekStatus = ref(false)
const status = ref<PreflixStatus | null>(null)
const pesan = ref('')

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

onMounted(() => loadStatus())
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
      </main>
    </div>
  </div>
</template>
