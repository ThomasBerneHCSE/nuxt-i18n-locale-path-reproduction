// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  experimental: {
    viteEnvironmentApi: true,
    serverAppConfig: false,
    typedPages: true
  },
  
  modules: ['@nuxtjs/i18n'],

  i18n: {  
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'en', language: 'en', file: 'en.json' },
    ],
  },

  ssr: false,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
