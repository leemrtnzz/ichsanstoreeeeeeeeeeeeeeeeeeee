<script setup lang="ts">
useHead({ title: 'Masuk — ICHSANSTORE.id' })
</script>

<template>
  <div class="min-h-screen bg-paper font-body text-ink">
    <SiteHeader />
    <main class="mx-auto max-w-md px-4 py-8 md:py-12">
      <AuthCard title="Masuk Kios" subtitle="Lanjut top-up favoritmu" stamp="MEMBER PASS">
        <AuthLoginForm />
        <AuthSwitchLink teks="Belum punya akun?" label-link="Daftar di sini" ke="/signup" />
      </AuthCard>
    </main>
    <SiteFooter />
  </div>
</template>