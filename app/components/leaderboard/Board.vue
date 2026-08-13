<script setup lang="ts">
import { DAFTAR_PERIODE, getLeaderboardMock, type PeriodeLeaderboard } from '~/data/leaderboard'

const periodeAktif = ref<PeriodeLeaderboard>('harian')

const daftarEntry = computed(() => getLeaderboardMock(periodeAktif.value))

function pilihPeriode(key: PeriodeLeaderboard) {
  periodeAktif.value = key
}
</script>

<template>
  <section class="border-4 border-ink bg-paper-dim shadow-brut px-4 py-6 md:px-6 md:py-8">
    <!-- Tab pemilih periode -->
    <div class="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Pilih periode leaderboard">
      <button
        v-for="periode in DAFTAR_PERIODE"
        :key="periode.key"
        type="button"
        role="tab"
        :aria-selected="periodeAktif === periode.key"
        class="border-4 border-ink font-display text-xs md:text-sm font-extrabold uppercase tracking-tight px-3 py-2 md:px-4 md:py-2.5 transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
        :class="periodeAktif === periode.key
          ? 'bg-volt text-ink shadow-brut'
          : 'bg-surface text-ink-soft shadow-brut-sm'"
        @click="pilihPeriode(periode.key)"
      >
        {{ periode.label }}
      </button>
    </div>

    <!-- Daftar peringkat -->
    <ol class="flex flex-col gap-2 md:gap-3 list-none">
      <LeaderboardRow
        v-for="entry in daftarEntry"
        :key="`${periodeAktif}-${entry.rank}`"
        :entry="entry"
      />
    </ol>
  </section>
</template>