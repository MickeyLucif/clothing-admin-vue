import axios from 'axios'

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || '/api/admin',
    timeout: 15000,
    headers: { Accept: 'application/json' },
})

export function configureAuthInterceptors(auth) {
    api.interceptors.request.use(async (config) => {
        if (!config.skipAuth) {
            const token = await auth.ensureAccessToken()
            config.headers.Authorization = 'Bearer ' + token
        }
        return config
    })

    api.interceptors.response.use(
        (response) => response,
        async (error) => {
            if (error.response?.status !== 401) throw error

            const request = error.config
            if (request.skipAuth || request.skipRefresh) throw error

            const currentToken = 'Bearer ' + auth.token
            if (!auth.token || request.headers.Authorization !== currentToken) throw error

            if (request.authRetried) {
                auth.clearSession()
                throw error
            }

            request.authRetried = true
            await auth.refreshToken()
            return api(request)
        },
    )
}
