<script setup lang="ts">
const navLinks = [
  { label: 'Topup', href: '/#topup', icon: '🎮' },
  { label: 'Cek Transaksi', href: '/check-transaction', icon: '🧾' },
  { label: 'Leaderboard', href: '/leaderboard', icon: '🏆' }
]

const searchQuery = ref('')

const isLoggedIn = ref(false)

onMounted(async () => {
  try {
    await $fetch('/api/auth/me')
    isLoggedIn.value = true
  } catch {
    isLoggedIn.value = false
  }
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b-4 border-ink bg-paper">
    <MarqueeBar />

    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2 shrink-0">
        <span class="grid h-11 w-11 place-items-center rounded-xl border-4 border-ink bg-volt text-lg font-black shadow-brut-sm">
          IS
        </span>
        <span class="hidden font-display text-xl font-black uppercase tracking-tight sm:block">
          ICHSANSTORE<span class="text-pop">.id</span>
        </span>
      </a>

      <!-- Search -->
      <div class="relative hidden max-w-md flex-1 md:block">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari game atau voucher..."
          class="w-full rounded-xl border-4 border-ink bg-surface px-4 py-2.5 font-medium placeholder:text-ink-soft focus:outline-none"
        >
        <span class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg">🔍</span>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-2 sm:gap-3">
        <button class="rounded-xl border-4 border-ink bg-surface p-2.5 shadow-brut-sm transition hover:-translate-y-0.5 hover:shadow-brut md:hidden">
          🔍
        </button>

        <template v-if="isLoggedIn">
          <a
            href="/dashboard"
            class="hidden rounded-xl border-4 border-ink bg-pop text-white px-4 py-2.5 font-display text-sm font-bold uppercase shadow-brut-sm transition hover:-translate-y-0.5 hover:shadow-brut sm:block"
          >
            🧑‍💻 Dashboard
          </a>
        </template>
        <template v-else>
        <a  
            href="/login"
            class="hidden rounded-xl border-4 border-ink bg-surface px-4 py-2.5 font-display text-sm font-bold uppercase shadow-brut-sm transition hover:-translate-y-0.5 hover:shadow-brut sm:block"
          >
            Masuk
          </a>
          <a
            href="/signup"
            class="hidden rounded-xl border-4 border-ink bg-pop text-white px-4 py-2.5 font-display text-sm font-bold uppercase shadow-brut-sm transition hover:-translate-y-0.5 hover:shadow-brut sm:block"
          >
            Daftar
          </a>
        </template>
      </div>
    </div>

    <!-- Secondary nav -->
    <nav class="hidden border-t-4 border-ink bg-paper-dim md:block">
      <div class="mx-auto flex max-w-7xl gap-6 px-6 text-sm font-bold uppercase tracking-wide">
        <a
          v-for="link in navLinks"
          :key="link.label"
          :href="link.href"
          class="flex items-center gap-2 border-b-4 border-transparent py-3 transition hover:border-pop hover:text-pop"
        >
          <span>{{ link.icon }}</span>{{ link.label }}
        </a>
      </div>
    </nav>
  </header>
</template>