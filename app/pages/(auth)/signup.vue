<script setup lang="ts">
useHead({ title: 'Daftar Akun — ICHSANSTORE.id' })
</script>

<template>
  <div class="min-h-screen bg-paper font-body text-ink">
    <SiteHeader />
    <main class="mx-auto max-w-md px-4 py-8 md:py-12">
      <AuthCard title="Buat Akun Baru" subtitle="Gabung, top-up, gaspol" stamp="NEW PLAYER">
        <AuthSignupForm />
        <AuthSwitchLink teks="Sudah punya akun?" label-link="Masuk di sini" ke="/login" />
      </AuthCard>
    </main>
    <SiteFooter />
  </div>
</template>