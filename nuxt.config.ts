import Aura from '@openvue/themes/aura';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@openvue/nuxt-module', 'nuxt-auth-utils', '@vueuse/nuxt'],
  css: ['@/styles/styles.css', '@openvue/openicons/openicons.css'],
  typescript: {
    typeCheck: process.env.NODE_ENV === 'production',
    appTsConfig: {
      include: ['../.vitepress/**/*'],
    },
    nodeTsConfig: {
      include: ['../cleanup/**/*'],
    },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  routeRules: {
    '/_db': { redirect: `https://${process.env.PROJECT_DRIZZLE_URL_PROD}` },
  },

  primevue: {
    options: {
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '[data-theme="dark"]',
        },
      },
    },
  },

  runtimeConfig: {
    public: {
      landingPageUrl: '',
    },
  },

  app: {
    head: {
      title: 'HTWK Pages',
      htmlAttrs: {
        lang: 'de',
      },
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [{ name: 'apple-mobile-web-app-title', content: "Mic's Out" }],
    },
  },
});
