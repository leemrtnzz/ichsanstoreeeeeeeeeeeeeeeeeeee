<script setup lang="ts">
defineProps<{
  teks: string
  labelLink: string
  ke: string
}>()
</script>

<template>
  <p class="mt-6 text-center font-body text-sm text-ink-soft">
    {{ teks }}
    <NuxtLink
      :to="ke"
      class="font-display font-extrabold text-signal underline underline-offset-4 hover:text-pop"
    >
      {{ labelLink }}
    </NuxtLink>
  </p>
</template>