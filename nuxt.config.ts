// https://nuxt.com/docs/api/configuration/nuxt-config
import runtimeConfigPublic from './config'

const { isProduction, yandexMetrikaId } = runtimeConfigPublic

if (isProduction !== 0 && isProduction !== 1) {
  throw new Error('Set isProduction to 0 (dev) or 1 (production) in config.ts')
}

if (isProduction && !yandexMetrikaId) {
  throw new Error('Yandex Metrika ID is missing')
}

export default defineNuxtConfig({
  experimental: {
    /** @ts-expect-error: Nuxt 3 пишет что такого типа нет, но он есть */
    inlineSSRStyles: false
  },
  runtimeConfig: {
    public: runtimeConfigPublic as unknown as any
  },
  nitro: {
    publicAssets: [{ dir: isProduction ? 'seo/prod' : 'seo/dev' }]
  },
  routeRules: isProduction ? {} : {
    '/**': { headers: { 'X-Robots-Tag': 'noindex' } }
  },
  app: {
    head: {
      title: 'Digital Dyatel — агентство управления репутацией | ORM и SERM',
      htmlAttrs: {
        lang: 'ru'
      },
      meta: [
        {
          name: 'description',
          content: 'Управление деловой репутацией в интернете для организации, компаний и бренда от репутационного агентства Digital Dyatel | Заказать услуги по выгодной цене в кратчайшие сроки! Конфиденциально'
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, user-scalable=0',
        }
      ]
    }
  },
  typescript: {
    typeCheck: true,
    strict: false
  },
  compatibilityDate: '2025-05-15',
  devtools: { enabled: false },
  css: ['~/assets/scss/app.scss'],
  modules: [
    'nuxt-svgo',
    'nuxt-swiper',
    'nuxt-toast',
    'v-gsap-nuxt',
    '@vue-final-modal/nuxt',
    isProduction ? ['nuxt-yandex-metrika', { id: yandexMetrikaId }] : false
  ],
  imports: {
    dirs: isProduction ? [] : ['stubs']
  },
  svgo: {
    global: false,
    autoImportPath: false
  },
  vgsap: {
    scroller: '.main-custom-scroll > div:first-child',
    breakpoint: 1024
  }
})
