<script setup lang="ts">
import { stats } from '~/data/games'
</script>

<template>
  <section class="relative overflow-hidden border-b-4 border-ink bg-paper-dim">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-20">
      <!-- Copy -->
      <div>
        <span class="inline-flex items-center gap-2 rounded-full border-4 border-ink bg-volt px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest shadow-brut-sm">
          ✦ Tercepat se-Indonesia
        </span>

        <h1 class="mt-6 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          Top up game
          <span class="relative inline-block">
            <span class="relative z-10">tanpa ribet.</span>
            <span class="absolute inset-x-0 bottom-2 z-0 h-4 bg-pop/70 sm:h-6" />
          </span>
        </h1>

        <p class="mt-6 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
          Diamond, UC, skin, sampai pulsa — masuk otomatis begitu bayar. Nggak
          pakai loading lama, nggak pakai drama admin bangun tidur.
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#topup"
            class="rounded-xl border-4 border-ink bg-ink px-7 py-4 font-display text-base font-bold uppercase text-volt shadow-brut transition hover:-translate-y-1 hover:shadow-brut-lg active:translate-y-0 active:shadow-brut-sm"
          >
            Mulai Top Up →
          </a>
          <a
            href="/check-transaction"
            class="rounded-xl border-4 border-ink bg-surface px-7 py-4 font-display text-base font-bold uppercase shadow-brut-sm transition hover:-translate-y-1 hover:shadow-brut"
          >
            Cek Transaksi
          </a>
        </div>

        <div class="mt-10 grid max-w-md grid-cols-3 gap-3">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="rounded-xl border-4 border-ink bg-surface px-3 py-3 text-center shadow-brut-sm"
          >
            <p class="font-display text-2xl font-black sm:text-3xl">{{ stat.value }}</p>
            <p class="mt-1 text-[10px] font-semibold uppercase tracking-wide text-ink-soft sm:text-xs">{{ stat.label }}</p>
          </div>
        </div>
      </div>

      <!-- Ticket stack illustration -->
      <div class="relative mx-auto w-full max-w-sm">
        <div class="absolute -inset-6 -z-10 rounded-[2rem] border-4 border-ink bg-signal/20 [transform:rotate(-3deg)]" />

        <div class="relative rotate-[-4deg] rounded-2xl border-4 border-ink bg-surface p-6 shadow-brut-lg transition duration-300 hover:rotate-0">
          <div class="flex items-center justify-between border-b-4 border-dashed border-ink pb-3">
            <span class="font-mono text-xs font-bold uppercase tracking-widest">e-Voucher</span>
            <span class="rounded-full border-2 border-ink bg-volt px-2 py-0.5 font-mono text-[10px] font-bold">LUNAS</span>
          </div>

          <div class="mt-4 flex items-center gap-4">
            <div class="grid h-14 w-14 shrink-0 place-items-center rounded-xl border-4 border-ink bg-pop text-2xl">
              💎
            </div>
            <div>
              <p class="font-display text-lg font-black uppercase leading-tight">505 Diamonds</p>
              <p class="text-xs text-ink-soft">Mobile Legends · ID 8812xxxx</p>
            </div>
          </div>

          <div class="mt-5 flex items-center justify-between border-t-4 border-dashed border-ink pt-4">
            <span class="font-mono text-xs text-ink-soft">TRX-7A29-BP</span>
            <span class="font-display text-xl font-black text-signal">Rp 129.500</span>
          </div>
        </div>

        <div class="absolute -bottom-6 -left-6 rotate-[6deg] rounded-xl border-4 border-ink bg-volt px-4 py-2 shadow-brut-sm">
          <p class="font-display text-xs font-black uppercase">Terkirim &lt; 1 menit ⚡</p>
        </div>
      </div>
    </div>
  </section>
</template>
