import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { pinia } from './stores'
import { useAuthStore } from './stores/auth'
import { configureAuthInterceptors } from './services/api'
import { setupAuthSession } from './router/setupAuthSession'

const app = createApp(App)
app.use(pinia)

const auth = useAuthStore(pinia)
configureAuthInterceptors(auth)

const disposeAuthSession = setupAuthSession(router, auth)
if (import.meta.hot) import.meta.hot.dispose(disposeAuthSession)

app.use(router).mount('#app')
