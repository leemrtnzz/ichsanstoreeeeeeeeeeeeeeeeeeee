<script setup lang="ts">
import { getProdukMock } from '~/data/produk'

const route = useRoute()
const slug = computed(() => route.params.slug)
// TODO: ganti mock dengan fetch asli, contoh: $fetch(`/api/produk/${slug.value}`)
const { data: product, pending, error } = await useAsyncData(
 () => `produk-${slug.value}`,
 () => getProdukMock(slug.value),
)

useHead(() => ({
 title: product.value ? `${product.value.nama} — Top Up Instan` : 'Produk',
}))
</script>

<template>
  <div class="min-h-screen bg-paper text-ink font-body">
    <SiteHeader />

    <ProductLoading v-if="pending" />
    <ProductNotFound v-else-if="error || !product" />

     <template v-else>
      <ProductBreadcrumb :product="product" />

      <main class="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div class="space-y-6">
            <ProductTicket :product="product" />
            <ProductInfo :product="product" />
          </div>

    <PurchasePanel :product="product" />
       </div>

         <RelatedProducts :items="product.terkait" />
      </main>
    </template>

    <SiteFooter />
    </div>
</template>