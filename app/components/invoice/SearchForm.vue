<script setup lang="ts">
const emit = defineEmits<{ cari: [kode: string] }>()

const kodeInput = ref('')

function handleSubmit() {
  if (!kodeInput.value.trim()) return
  emit('cari', kodeInput.value)
}
</script>

<template>
  <form
    class="border-4 border-ink bg-surface p-5 shadow-brut md:p-6"
    @submit.prevent="handleSubmit"
  >
    <p class="font-mono text-xs uppercase tracking-widest text-ink-soft">
      Lacak Transaksi
    </p>
    <h1 class="mt-1 font-display text-2xl font-black uppercase tracking-tight md:text-3xl">
      🎫 Cek Status Invoice
    </h1>

    <div class="mt-5 flex flex-col gap-3 md:flex-row">
      <div class="flex-1">
        <label for="kode-invoice" class="font-mono text-xs uppercase tracking-widest text-ink-soft">
          Kode Transaksi
        </label>
        <input
          id="kode-invoice"
          v-model="kodeInput"
          type="text"
          placeholder="cth. INV-SUKSES"
          class="mt-1 w-full border-4 border-ink bg-paper px-4 py-3 font-mono text-sm uppercase text-ink placeholder:text-ink-soft focus-visible:outline-none"
        >
      </div>

      <button
        type="submit"
        class="border-4 border-ink bg-pop px-6 py-3 font-display text-sm font-extrabold uppercase tracking-tight text-surface shadow-brut-pop transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 md:self-end"
      >
        🔍 Cek Sekarang
      </button>
    </div>
  </form>
</template>