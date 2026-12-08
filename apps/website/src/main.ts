import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@fontsource-variable/inter'
import '@/styles/main.css'
import App from './App.vue'
import router from './router'
import { i18n } from './i18n'
import { motionPlugin } from './directives'
import { usePreferencesStore } from './stores/preferences'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(i18n)
app.use(motionPlugin)

usePreferencesStore(pinia).hydrate()

app.mount('#app')
