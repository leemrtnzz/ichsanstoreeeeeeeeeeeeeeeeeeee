<script setup lang="ts">
const router = useRouter()

function handleCari(kode: string) {
  if (kode.trim()) {
    router.push(`/invoice/${kode.trim()}`)
  }
}

useHead({ title: 'Cek Invoice' })
</script>

<template>
  <div class="min-h-screen bg-paper text-ink font-body flex flex-col">
    <SiteHeader />

    <main class="mx-auto flex-1 w-full max-w-3xl px-4 py-8 md:py-12 flex flex-col justify-center">
      <InvoiceSearchForm @cari="handleCari" />
      <div class="mt-8 text-center">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 border-4 border-ink bg-signal px-6 py-3 font-display text-sm font-extrabold uppercase tracking-tight text-surface shadow-brut-signal transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          ⬅️ Kembali ke Beranda
        </NuxtLink>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>