import { ref } from 'vue'
import { defineStore } from 'pinia'
import { api } from '../services/api'

export const useAuthStore = defineStore('auth', () => {
    const token = ref(null)
    const admin = ref(null)
    const loading = ref(false)
    const checkingSession = ref(false)
    const loggingOut = ref(false)
    let sessionRequest = null
    let refreshRequest = null

    function isAuthenticated() {
        return Boolean(token.value)
    }

    function clearSession() {
        admin.value = null
        token.value = null
    }

    async function fetchAdmin() {
        const { data, config } = await api.get('/auth/admin')
        if (token.value && config.headers.Authorization === 'Bearer ' + token.value) {
            admin.value = data
        }
    }

    function saveToken(data) {
        if (data.tokenType?.toLowerCase() !== 'bearer' || typeof data.accessToken !== 'string' || !data.accessToken.trim()) {
            throw new Error('Сервер вернул некорректный ответ авторизации.')
        }
        token.value = data.accessToken
    }

    function refreshToken() {
        if (refreshRequest) return refreshRequest
        if (!token.value) return Promise.reject(new Error('Сессия завершена. Войдите снова.'))

        const previousToken = token.value
        refreshRequest = (async () => {
            try {
                const { data } = await api.post('/auth/refresh', null, {
                    skipAuth: true,
                    headers: { Authorization: 'Bearer ' + previousToken },
                })
                if (token.value !== previousToken) throw new Error('Сессия была изменена.')
                saveToken(data)
                return token.value
            } catch (error) {
                if (token.value === previousToken) {
                    const status = error.response?.status
                    if (status === 401 || status === 403) {
                        clearSession()
                    }
                }
                throw error
            }
        })().finally(() => { refreshRequest = null })

        return refreshRequest
    }

    async function ensureAccessToken() {
        if (refreshRequest) await refreshRequest
        if (!token.value) throw new Error('Сессия завершена. Войдите снова.')
        return token.value
    }

    function ensureSession() {
        if (sessionRequest) return sessionRequest

        checkingSession.value = true
        sessionRequest = (async () => {
            if (!token.value) return false

            try {
                await ensureAccessToken()
                if (!admin.value) await fetchAdmin()
                return isAuthenticated() && Boolean(admin.value)
            } catch {
                return token.value ? null : false
            }
        })().finally(() => {
            checkingSession.value = false
            sessionRequest = null
        })

        return sessionRequest
    }

    async function login(credentials) {
        if (loading.value) return
        loading.value = true
        clearSession()
        try {
            if (refreshRequest) await refreshRequest.catch(() => {})
            const { data } = await api.post('/auth/login', credentials, { skipAuth: true })
            saveToken(data)
            await fetchAdmin()
            if (!isAuthenticated()) throw new Error('Сессия истекла. Войдите снова.')
        } catch (error) {
            if (!token.value) clearSession()
            throw error
        } finally {
            loading.value = false
        }
    }

    async function logout() {
        if (loggingOut.value) return
        loggingOut.value = true
        let reason = 'logout'
        try {
            if (token.value) await api.post('/auth/logout', null, { skipRefresh: true })
        } catch (error) {
            if (error.response?.status !== 401) reason = 'logout-failed'
        } finally {
            clearSession()
            loggingOut.value = false
        }
        return reason
    }

    return {
        token, admin, loading, checkingSession, loggingOut,
        isAuthenticated, clearSession, ensureSession,
        fetchAdmin, login, logout, refreshToken, ensureAccessToken,
    }
}, {
    persist: {
        key: 'clothing-store-admin-auth',
        storage: localStorage,
        pick: ['token'],
    },
})
