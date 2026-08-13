<script setup lang="ts">
defineProps<{ title?: string }>()

const username = ref('Admin')
const router = useRouter()

onMounted(async () => {
  try {
    const res = await $fetch<{ user: { username: string } }>('/api/auth/me')
    username.value = res.user.username
  } catch {
    // biarkan default
  }
})

const isOpen = useState('dashboard-sidebar-open', () => false)
const isAccountOpen = useState('dashboard-account-open', () => false)

const accountRef = ref<HTMLElement | null>(null)

function openSidebar() {
  isOpen.value = true
}

function toggleAccount() {
  isAccountOpen.value = !isAccountOpen.value
}

function closeAccount() {
  isAccountOpen.value = false
}

function handleClickOutside(e: MouseEvent) {
  if (accountRef.value && !accountRef.value.contains(e.target as Node)) {
    closeAccount()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

async function handleLogout() {
  try {
    await $fetch('/api/auth/logout', { method: 'POST' })
  } catch {
    // tetap redirect
  }
  router.push('/login')
}
</script>

<template>
  <header
    class="sticky top-0 z-30 flex items-center justify-between border-b-4 border-ink bg-paper px-4 py-3 shadow-brut-sm md:px-6"
  >
    <div class="flex items-center gap-3">
      <button
        type="button"
        class="border-2 border-ink bg-paper px-2 py-2 font-mono text-xs font-extrabold uppercase shadow-brut-sm hover:-translate-x-0.5 hover:-translate-y-0.5 md:hidden"
        aria-label="Buka menu"
        @click="openSidebar"
      >
        ☰
      </button>
      <div>
        <p class="font-mono text-xs uppercase tracking-widest text-ink-soft">Dashboard</p>
        <h1 class="font-display text-lg font-black uppercase tracking-tight text-ink md:text-xl">
          {{ title ?? 'Panel Admin' }}
        </h1>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <span class="hidden font-mono text-xs uppercase tracking-widest text-ink-soft md:inline">
        🟢 Online
      </span>

      <div ref="accountRef" class="relative">
        <button
          type="button"
          class="flex items-center gap-2 border-2 border-ink bg-surface px-3 py-1.5 shadow-brut-sm transition hover:-translate-x-0.5 hover:-translate-y-0.5"
          :aria-expanded="isAccountOpen"
          aria-haspopup="true"
          @click.stop="toggleAccount"
        >
          <span aria-hidden="true">🧑‍💻</span>
          <span class="font-mono text-xs uppercase tracking-widest text-ink">{{ username }}</span>
          <span
            class="font-mono text-[10px] transition-transform"
            :class="{ 'rotate-180': isAccountOpen }"
            aria-hidden="true"
          >▼</span>
        </button>

        <div
          v-if="isAccountOpen"
          class="absolute right-0 z-40 mt-2 w-48 border-2 border-ink bg-paper shadow-brut-sm"
        >
          <NuxtLink
            to="/dashboard/settings"
            class="flex items-center gap-2 border-b-2 border-ink px-3 py-2 font-mono text-xs font-extrabold uppercase tracking-widest text-ink hover:bg-surface"
            @click="closeAccount"
          >
            ⚙️ Settings
          </NuxtLink>
          <button
            type="button"
            class="flex w-full items-center gap-2 px-3 py-2 text-left font-mono text-xs font-extrabold uppercase tracking-widest text-pop hover:bg-surface"
            @click="handleLogout"
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  </header>
</template>