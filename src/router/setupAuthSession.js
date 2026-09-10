import { watch } from 'vue'
import { loginLocation } from './authRedirect'
import { requiresAuth } from './restrictedRoute'

export function setupAuthSession(router, auth) {
    return watch(() => auth.token, (token) => {
        if (!token && !auth.checkingSession && !auth.loggingOut && requiresAuth(router.currentRoute.value)) {
            void router.replace(loginLocation(router.currentRoute.value))
        }
    }, { flush: 'sync' })
}
