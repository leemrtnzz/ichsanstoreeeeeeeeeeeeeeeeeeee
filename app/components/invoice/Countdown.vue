<script setup lang="ts">
import { formatCountdown } from '~/utils/countdown'

const props = defineProps<{ expiredAt: string }>()

const now = ref(Date.now())
let timer: ReturnType<typeof setInterval>

onMounted(() => {
  timer = setInterval(() => { now.value = Date.now() }, 1000)
})
onUnmounted(() => clearInterval(timer))

const countdown = computed(() => formatCountdown(props.expiredAt, now.value))
</script>

<template>
  <div class="inline-flex items-center gap-2 border-2 border-ink bg-pop px-4 py-2 text-surface">
    <span class="font-mono text-xs uppercase tracking-widest">Bayar sebelum</span>
    <span class="font-display text-sm font-black">
      {{ countdown.hours }}:{{ countdown.minutes }}:{{ countdown.seconds }}
    </span>
  </div>
</template>