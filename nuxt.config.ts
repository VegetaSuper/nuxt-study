// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/styles/global.css'],
  app: {
    head: {
      link: [
        { rel: 'stylesheet', href: 'https://s1.hdslb.com/bfs/static/jinkela/long/font/regular.css' },
        { rel: 'stylesheet', href: 'https://s1.hdslb.com/bfs/static/jinkela/long/font/medium.css' }
      ]
    }
  },
  modules: ['@nuxtjs/supabase', '@element-plus/nuxt']
});

