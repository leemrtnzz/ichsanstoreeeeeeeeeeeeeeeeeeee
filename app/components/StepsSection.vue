<script setup lang="ts">
const steps = [
  { n: '01', title: 'Pilih game & nominal', desc: 'Cari judulnya, pilih paket diamond, UC, atau pulsa yang kamu mau.', icon: '🎮' },
  { n: '02', title: 'Isi ID & bayar', desc: 'Masukkan User ID, pilih metode bayar — QRIS, e-wallet, sampai transfer bank.', icon: '💳' },
  { n: '03', title: 'Saldo langsung masuk', desc: 'Sistem jalan otomatis, biasanya kurang dari satu menit sudah nongol di akun.', icon: '⚡' }
]
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6">
    <h2 class="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
      Tiga langkah, selesai
    </h2>
    <p class="mt-2 max-w-lg text-sm text-ink-soft">
      Urutan ini memang persis alur transaksinya — nggak ada langkah tersembunyi.
    </p>

    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <div
        v-for="step in steps"
        :key="step.n"
        class="relative rounded-2xl border-4 border-ink bg-surface p-6 shadow-brut transition hover:-translate-y-1 hover:shadow-brut-lg"
      >
        <span class="font-mono text-4xl font-black text-ink/10">{{ step.n }}</span>
        <div class="mt-1 grid h-12 w-12 place-items-center rounded-xl border-4 border-ink bg-volt text-xl">
          {{ step.icon }}
        </div>
        <h3 class="mt-4 font-display text-lg font-black uppercase">{{ step.title }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-ink-soft">{{ step.desc }}</p>
      </div>
    </div>
  </section>
</template>
