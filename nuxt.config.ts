export default defineNuxtConfig({
  compatibilityDate: '2026-07-10',
  srcDir: 'app/',
  devtools: { enabled: true },
  css: ['~/assets/css/extracted.css'],
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      title: 'BAROBET Migration Scaffold',
      meta: [
        { name: 'description', content: 'Nuxt development scaffold generated from the public BAROBET frontend structure.' },
        { name: 'robots', content: 'noindex, nofollow' }
      ]
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/']
    }
  },
  routeRules: {
    '/': { prerender: true }
  },
  typescript: {
    strict: true
  }
})
