import { requiresAuth } from './restrictedRoute'

export function loginLocation(route, reason = null) {
    const query = {}

    if (reason) query.reason = reason
    if (reason !== 'logout' && reason !== 'logout-failed') {
        const target = requiresAuth(route) ? route.fullPath : route.query.redirect
        if (typeof target === 'string' && target.startsWith('/') && !target.startsWith('//')) {
            query.redirect = target
        }
    }

    if (reason === 'logout') delete query.reason
    return { name: 'login', query, replace: true }
}

export function authenticatedLocation(router, target) {
    if (typeof target === 'string' && target.startsWith('/') && !target.startsWith('//')) {
        const resolved = router.resolve(target)
        if (requiresAuth(resolved) && !resolved.meta.guestOnly) return target
    }

    return { name: 'dashboard' }
}
