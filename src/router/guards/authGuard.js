import { pinia } from '../../stores'
import { useAuthStore } from '../../stores/auth'
import { loginLocation } from '../authRedirect'
import { requiresAuth } from '../restrictedRoute'

export async function authGuard(to) {
    const protectedRoute = requiresAuth(to)
    if (!protectedRoute && !to.meta.guestOnly) return

    const auth = useAuthStore(pinia)
    const authenticated = await auth.ensureSession()

    if (protectedRoute && authenticated === false) return loginLocation(to)

    if (to.meta.guestOnly && auth.isAuthenticated()) {
        return { name: 'dashboard' }
    }
}
