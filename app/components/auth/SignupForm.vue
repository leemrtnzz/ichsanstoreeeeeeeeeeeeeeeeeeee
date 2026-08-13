<script setup lang="ts">
import { signupMock } from '~/data/auth'
import type { SignupPayload } from '~/data/auth'

const nama = ref('')
const email = ref('')
const password = ref('')
const konfirmasiPassword = ref('')
const setujuSyarat = ref(false)

const isSubmitting = ref(false)
const feedback = ref<{ sukses: boolean; pesan: string } | null>(null)

const kekuatanPassword = computed(() => passwordStrengthLabel(password.value))
const emailValid = computed(() => email.value === '' || isEmailValid(email.value))
const passwordCocok = computed(
  () => konfirmasiPassword.value === '' || konfirmasiPassword.value === password.value,
)

async function handleSubmit() {
  feedback.value = null

  if (!nama.value || !isEmailValid(email.value) || password.value.length < 6) {
    feedback.value = { sukses: false, pesan: 'Lengkapi semua kolom dengan benar dulu, ya.' }
    return
  }
  if (!setujuSyarat.value) {
    feedback.value = { sukses: false, pesan: 'Setujui syarat & ketentuan untuk lanjut.' }
    return
  }

  const payload: SignupPayload = {
    nama: nama.value,
    email: email.value,
    password: password.value,
    konfirmasiPassword: konfirmasiPassword.value,
    setujuSyarat: setujuSyarat.value,
  }

  isSubmitting.value = true
  feedback.value = await signupMock(payload)
  isSubmitting.value = false
}
</script>

<template>
  <form class="space-y-4" @submit.prevent="handleSubmit">
    <div>
      <label for="signup-nama" class="font-mono text-xs uppercase tracking-widest text-ink-soft">Nama Lengkap</label>
      <input
        id="signup-nama"
        v-model="nama"
        type="text"
        placeholder="Nama kamu"
        class="mt-1 w-full border-2 border-ink bg-paper px-3 py-2 font-body text-sm text-ink outline-none focus-visible:shadow-brut-signal"
      >
    </div>

    <div>
      <label for="signup-email" class="font-mono text-xs uppercase tracking-widest text-ink-soft">Email</label>
      <input
        id="signup-email"
        v-model="email"
        type="email"
        placeholder="kamu@email.com"
        class="mt-1 w-full border-2 border-ink bg-paper px-3 py-2 font-body text-sm text-ink outline-none focus-visible:shadow-brut-signal"
      >
      <p v-if="!emailValid" class="mt-1 font-mono text-xs text-pop">⚠️ Format email belum valid.</p>
    </div>

    <div>
      <label for="signup-password" class="font-mono text-xs uppercase tracking-widest text-ink-soft">Password</label>
      <input
        id="signup-password"
        v-model="password"
        type="password"
        placeholder="Minimal 6 karakter"
        class="mt-1 w-full border-2 border-ink bg-paper px-3 py-2 font-body text-sm text-ink outline-none focus-visible:shadow-brut-signal"
      >
      <p v-if="kekuatanPassword" class="mt-1 font-mono text-xs uppercase tracking-widest text-ink-soft">
        Kekuatan: <span class="text-signal">{{ kekuatanPassword }}</span>
      </p>
    </div>

    <div>
      <label for="signup-konfirmasi" class="font-mono text-xs uppercase tracking-widest text-ink-soft">Konfirmasi Password</label>
      <input
        id="signup-konfirmasi"
        v-model="konfirmasiPassword"
        type="password"
        placeholder="Ulangi password"
        class="mt-1 w-full border-2 border-ink bg-paper px-3 py-2 font-body text-sm text-ink outline-none focus-visible:shadow-brut-signal"
      >
      <p v-if="!passwordCocok" class="mt-1 font-mono text-xs text-pop">⚠️ Password tidak cocok.</p>
    </div>

    <label for="signup-setuju" class="flex items-start gap-2 font-body text-sm text-ink-soft">
      <input id="signup-setuju" v-model="setujuSyarat" type="checkbox" class="mt-0.5 h-4 w-4 border-2 border-ink accent-volt">
      Saya setuju dengan
      <NuxtLink to="/" class="font-extrabold text-signal underline underline-offset-4">Syarat & Ketentuan</NuxtLink>
    </label>

    <p
      v-if="feedback"
      class="border-2 border-ink px-3 py-2 font-mono text-xs uppercase tracking-widest"
      :class="feedback.sukses ? 'bg-volt text-ink' : 'bg-pop text-surface'"
    >
      {{ feedback.sukses ? '✅' : '⚠️' }} {{ feedback.pesan }}
    </p>

    <button
      type="submit"
      :disabled="isSubmitting"
      class="w-full border-4 border-ink bg-pop px-4 py-3 font-display text-sm font-extrabold uppercase tracking-tight text-surface shadow-brut transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:opacity-60"
    >
      {{ isSubmitting ? 'Memproses…' : '🎟️ Daftar Sekarang' }}
    </button>
  </form>
</template>