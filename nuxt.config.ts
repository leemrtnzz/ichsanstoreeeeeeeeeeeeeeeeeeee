import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()]
  },

  modules: [
    '@nuxtjs/sitemap'
  ],

  site: {
    url: 'https://ichsanstore.id',
    name: 'ICHSANSTORE.ID'
  },

  app: {
    head: {
      title: 'ICHSANSTORE.ID — Top Up Teraman & Terkilat',
      meta: [
        { name: 'description', content: 'Top up game favoritmu tanpa ribet. Proses instan, harga jujur, buka 24 jam.' }
      ],
      link: []
    }
  }
})
