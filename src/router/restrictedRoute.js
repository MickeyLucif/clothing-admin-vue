export function restrictedRoute(route) {
    return {
        ...route,
        meta: { ...route.meta, requiresAuth: true },
    }
}

export function requiresAuth(route) {
    return route.matched.some((record) => record.meta.requiresAuth)
}
