<script setup lang="ts">
// Sidebar selalu tampil, bisa di-collapse dari dalam (NavList)
</script>

<template>
  <aside class="w-full shrink-0 border-b-4 border-ink bg-surface md:w-64 md:border-b-0 md:border-r-4">
    <div class="border-b-4 border-ink bg-ink px-4 py-4">
      <p class="font-display text-lg font-black uppercase tracking-tight text-paper">
        🕹️ Kiosk Admin
      </p>
    </div>
    <DashboardNavList />
  </aside>
</template>