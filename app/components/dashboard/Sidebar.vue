<script setup lang="ts">
// Sidebar: static di desktop (md+), drawer overlay di mobile.
// State buka/tutup dibagi via useState agar DashboardHeader bisa memicu tombol "buka".
const route = useRoute()
const isOpen = useState('dashboard-sidebar-open', () => false)

// Auto-tutup saat pindah halaman (klik menu di mobile)
watch(
  () => route.path,
  () => {
    isOpen.value = false
  },
)

// Kunci scroll body saat drawer terbuka di mobile
watch(isOpen, (open) => {
  if (!import.meta.client) return
  document.body.style.overflow = open ? 'hidden' : ''
})

function closeSidebar() {
  isOpen.value = false
}
</script>

<template>
  <!-- Overlay gelap, hanya mobile -->
  <div
    v-if="isOpen"
    class="fixed inset-0 z-40 bg-ink/60 md:hidden"
    aria-hidden="true"
    @click="closeSidebar"
  />

  <aside
    class="fixed inset-y-0 left-0 z-50 flex h-full w-72 max-w-[85vw] -translate-x-full flex-col border-r-4 border-ink bg-surface transition-transform duration-200 ease-out md:static md:z-auto md:h-auto md:w-64 md:max-w-none md:translate-x-0 md:shrink-0 md:shadow-none"
    :class="isOpen ? 'translate-x-0' : ''"
  >
    <div class="flex items-center justify-between border-b-4 border-ink bg-ink px-4 py-4">
      <p class="font-display text-lg font-black uppercase tracking-tight text-paper">
        🕹️ Kiosk Admin
      </p>
      <button
        type="button"
        class="border-2 border-paper bg-ink px-2 py-1 font-mono text-xs font-extrabold uppercase text-paper md:hidden"
        aria-label="Tutup menu"
        @click="closeSidebar"
      >
        ✕
      </button>
    </div>
    <DashboardNavList />
  </aside>
</template>