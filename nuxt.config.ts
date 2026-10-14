// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['nuxt-auth-utils', '@vueuse/nuxt', '@nuxt/icon'],
  css: ['@picocss/pico', '@/styles/styles.css'],
  typescript: {
    typeCheck: process.env.NODE_ENV === 'production',
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
});
