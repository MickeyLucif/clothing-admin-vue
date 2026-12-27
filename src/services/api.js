import axios from 'axios'

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1/admin',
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

    // A 401 on a request sent with the current token means it expired or was
    // revoked; there is no refresh endpoint, so the session simply ends.
    api.interceptors.response.use(
        (response) => response,
        (error) => {
            const request = error.config
            if (
                error.response?.status === 401
                && request
                && !request.skipAuth
                && auth.token
                && request.headers?.Authorization === 'Bearer ' + auth.token
            ) {
                auth.clearSession()
            }
            throw error
        },
    )
}
