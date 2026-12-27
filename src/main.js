import { createApp } from 'vue'
import { abilitiesPlugin } from '@casl/vue'
import { PiniaColada } from '@pinia/colada'
import './style.css'
import App from './App.vue'
import router from './router'
import { pinia } from './stores'
import { useAuthStore } from './stores/auth'
import { configureAuthInterceptors } from './services/api'
import { setupAuthSession } from './router/setupAuthSession'
import { ability } from './libs/ability'

const app = createApp(App)
app.use(pinia)
app.use(PiniaColada)
app.use(abilitiesPlugin, ability, { useGlobalProperties: true })

const auth = useAuthStore(pinia)
configureAuthInterceptors(auth)

const disposeAuthSession = setupAuthSession(router, auth)
if (import.meta.hot) import.meta.hot.dispose(disposeAuthSession)

app.use(router).mount('#app')
