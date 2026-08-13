<script setup lang="ts">
const props = defineProps<{
  label: string
  tone: 'success' | 'warning' | 'danger'
}>()

const toneClass = {
  success: 'bg-volt text-ink',
  warning: 'bg-paper-dim text-ink',
  danger: 'bg-pop text-surface',
}[props.tone]
</script>

<template>
  <span
    class="inline-flex border-2 border-ink px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest"
    :class="toneClass"
  >
    {{ label }}
  </span>
</template>