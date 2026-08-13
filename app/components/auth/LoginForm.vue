<script setup lang="ts">
import { loginMock } from '~/data/auth'
import type { LoginPayload } from '~/data/auth'

const email = ref('')
const password = ref('')
const ingatSaya = ref(false)
const showPassword = ref(false)

const isSubmitting = ref(false)
const feedback = ref<{ sukses: boolean; pesan: string } | null>(null)

const emailValid = computed(() => email.value === '' || isEmailValid(email.value))

async function handleSubmit() {
  feedback.value = null

  if (!isEmailValid(email.value) || password.value.length < 6) {
    feedback.value = { sukses: false, pesan: 'Cek lagi email & password (min. 6 karakter).' }
    return
  }

  const payload: LoginPayload = { email: email.value, password: password.value, ingatSaya: ingatSaya.value }

  isSubmitting.value = true
  feedback.value = await loginMock(payload)
  isSubmitting.value = false
  
  if (feedback.value.sukses) {
    const router = useRouter()
    setTimeout(() => {
      router.push('/dashboard')
    }, 1000)
  }
}
</script>

<template>
  <form class="space-y-4" @submit.prevent="handleSubmit">
    <div>
      <label for="login-email" class="font-mono text-xs uppercase tracking-widest text-ink-soft">Email</label>
      <input
        id="login-email"
        v-model="email"
        type="email"
        placeholder="kamu@email.com"
        class="mt-1 w-full border-2 border-ink bg-paper px-3 py-2 font-body text-sm text-ink outline-none focus-visible:shadow-brut-signal"
      >
      <p v-if="!emailValid" class="mt-1 font-mono text-xs text-pop">⚠️ Format email belum valid.</p>
    </div>

    <div>
      <label for="login-password" class="font-mono text-xs uppercase tracking-widest text-ink-soft">Password</label>
      <div class="mt-1 flex border-2 border-ink bg-paper">
        <input
          id="login-password"
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Minimal 6 karakter"
          class="w-full bg-transparent px-3 py-2 font-body text-sm text-ink outline-none"
        >
        <button
          type="button"
          class="border-l-2 border-ink px-3 font-mono text-xs uppercase text-ink-soft hover:bg-paper-dim"
          @click="showPassword = !showPassword"
        >
          {{ showPassword ? '🙈 Sembunyi' : '👁️ Lihat' }}
        </button>
      </div>
    </div>

    <div class="flex items-center justify-between">
      <label for="login-ingat" class="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-soft">
        <input id="login-ingat" v-model="ingatSaya" type="checkbox" class="h-4 w-4 border-2 border-ink accent-volt">
        Ingat saya
      </label>
      <NuxtLink to="/" class="font-mono text-xs uppercase tracking-widest text-signal hover:text-pop">
        Lupa password?
      </NuxtLink>
    </div>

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
      class="w-full border-4 border-ink bg-signal px-4 py-3 font-display text-sm font-extrabold uppercase tracking-tight text-surface shadow-brut transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:opacity-60"
    >
      {{ isSubmitting ? 'Memproses…' : '🎮 Masuk Sekarang' }}
    </button>
  </form>
</template>