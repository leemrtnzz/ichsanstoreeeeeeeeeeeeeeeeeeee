<script setup lang="ts">
import { popularGames } from '~/data/games'
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6" id="topup">
    <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <span class="font-mono text-xs font-bold uppercase tracking-widest text-pop">🔥 Populer sekarang</span>
        <h2 class="mt-2 font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
          Yang lagi diburu pemain
        </h2>
      </div>
      <p class="max-w-sm text-sm text-ink-soft">
        Enam judul dengan transaksi terbanyak minggu ini — diurutkan otomatis, bukan bayaran.
      </p>
    </div>

    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      <VoucherCard
        v-for="(game, i) in popularGames"
        :key="game.name"
        :game="game"
        :index="i"
      />
    </div>
  </section>
</template>
