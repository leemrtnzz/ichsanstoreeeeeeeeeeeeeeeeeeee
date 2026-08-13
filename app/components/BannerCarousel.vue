<script setup lang="ts">
import { getBannersMock } from '~/data/banner'

const { data: banners, pending } = await useAsyncData(
  'banners',
  () => getBannersMock()
)

const carousel = ref<HTMLElement | null>(null)
let scrollInterval: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  scrollInterval = setInterval(() => {
    if (!carousel.value) return
    const el = carousel.value
    // Auto reset ke awal jika sudah mentok di ujung, kalau belum geser ke kanan
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
      el.scrollTo({ left: 0, behavior: 'smooth' })
    } else {
      el.scrollBy({ left: el.clientWidth, behavior: 'smooth' })
    }
  }, 2000)
})

onUnmounted(() => {
  if (scrollInterval) clearInterval(scrollInterval)
})
</script>

<template>
  <section v-if="!pending && banners?.length" class="mx-auto max-w-6xl px-4 py-8">
    <div class="group relative">
      <div class="border-4 border-ink shadow-brut bg-surface relative overflow-hidden ticket-notch">
        <div 
          ref="carousel"
          class="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar scroll-smooth"
        >
          <div 
            v-for="(banner, index) in banners" 
            :key="banner.id"
            class="min-w-full shrink-0 snap-center relative"
          >
            <img 
              :src="banner.image_url" 
              :alt="banner.name"
              class="h-40 sm:h-56 md:h-72 lg:h-[340px] w-full object-cover"
              loading="lazy"
            />
            <div class="absolute bottom-0 left-0 w-full border-t-4 border-ink bg-ink/90 p-3">
              <h2 class="font-display text-sm md:text-xl font-black uppercase tracking-tight text-volt">
                {{ banner.name }}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
