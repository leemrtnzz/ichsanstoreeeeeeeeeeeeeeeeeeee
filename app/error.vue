<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps({
  error: Object as () => NuxtError
})

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="min-h-screen bg-paper font-body text-ink flex flex-col">
    <SiteHeader />

    <main class="flex-1 flex items-center justify-center p-4 py-12">
      <div class="max-w-md w-full border-4 border-ink bg-surface p-8 shadow-brut text-center relative overflow-hidden ticket-notch">
        <!-- Error Code -->
        <h1 class="font-display text-8xl font-black text-pop mb-2 tracking-tighter drop-shadow-[4px_4px_0_rgba(15,23,42,1)]">
          {{ error?.statusCode || 404 }}
        </h1>
        
        <!-- Error Message -->
        <h2 class="font-mono text-xl font-bold uppercase tracking-widest text-ink mb-4">
          {{ error?.statusCode === 404 ? 'Page Not Found' : 'An Error Occurred' }}
        </h2>
        
        <div class="bg-paper-dim border-2 border-dashed border-ink p-4 mb-8">
          <p class="font-mono text-sm text-ink-soft">
            {{ error?.message || 'Halaman yang kamu cari tidak ditemukan atau telah dipindahkan.' }}
          </p>
        </div>

        <button 
          @click="handleError"
          class="w-full border-4 border-ink bg-volt px-6 py-3 font-display text-sm font-extrabold uppercase shadow-brut-sm transition hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          🎮 Kembali ke Beranda
        </button>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.ticket-notch {
  mask-image: radial-gradient(circle at top right, transparent 12px, black 13px),
    radial-gradient(circle at bottom right, transparent 12px, black 13px),
    radial-gradient(circle at bottom left, transparent 12px, black 13px),
    radial-gradient(circle at top left, transparent 12px, black 13px);
  mask-position: top right, bottom right, bottom left, top left;
  mask-size: 51% 51%;
  mask-repeat: no-repeat;
}
</style>
