import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
  // 1. Nuxt 3 표준 사양으로 설정 (안정적)
  compatibilityDate: '2024-04-03',
  
  devtools: { enabled: true },

  // 2. 사용할 모듈 등록
  modules: [
    '@nuxtjs/tailwindcss',
    '@primevue/nuxt-module'
  ],

  // 3. PrimeVue 상세 설정
    primevue: {
        options: {
            theme: {
                preset: Aura
            }
        }
    }
})