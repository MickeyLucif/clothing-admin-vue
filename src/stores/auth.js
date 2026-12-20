import { ref } from 'vue'
import { defineStore } from 'pinia'
import { api } from '../services/api'
import { resetAbility, updateAbility } from '../libs/ability'

export const useAuthStore = defineStore('auth', () => {
    const token = ref(null)
    const expiresAt = ref(null)
    const admin = ref(null)
    const loading = ref(false)
    const checkingSession = ref(false)
    const loggingOut = ref(false)
    let sessionRequest = null

    function isExpired() {
        return typeof expiresAt.value === 'number' && Date.now() >= expiresAt.value
    }

    function isAuthenticated() {
        return Boolean(token.value) && !isExpired()
    }

    function clearSession() {
        admin.value = null
        resetAbility()
        expiresAt.value = null
        token.value = null
    }

    async function fetchAdmin() {
        const { data, config } = await api.get('/auth/admin')
        if (token.value && config.headers.Authorization === 'Bearer ' + token.value) {
            admin.value = data
            updateAbility(data.permissions)
        }
    }

    function saveToken(data) {
        if (data.tokenType?.toLowerCase() !== 'bearer' || typeof data.accessToken !== 'string' || !data.accessToken.trim()) {
            throw new Error('Сервер вернул некорректный ответ авторизации.')
        }
        expiresAt.value = Number.isFinite(data.expiresIn) && data.expiresIn > 0
            ? Date.now() + data.expiresIn * 1000
            : null
        token.value = data.accessToken
    }

    // There is no refresh endpoint: an expired token ends the session and
    // the router sends the admin back to the login page.
    async function ensureAccessToken() {
        if (token.value && isExpired()) clearSession()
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
            if (isAuthenticated()) await api.post('/auth/logout')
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
        expiresAt, fetchAdmin, login, logout, ensureAccessToken,
    }
}, {
    persist: {
        key: 'clothing-store-admin-auth',
        storage: localStorage,
        pick: ['token', 'expiresAt'],
    },
})
