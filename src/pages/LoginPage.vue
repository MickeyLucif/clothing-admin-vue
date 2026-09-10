<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { authenticatedLocation } from '../router/authRedirect'

const auth = useAuthStore()
const email = ref('')
const password = ref('')
const error = ref('')
const fieldErrors = ref({})
const route = useRoute()
const router = useRouter()

async function login() {
  if (auth.loading) return
  error.value = ''
  fieldErrors.value = {}
  try {
    await auth.login({ email: email.value.trim(), password: password.value })
    password.value = ''
    await router.replace(authenticatedLocation(router, route.query.redirect))
  } catch (exception) {
    const status = exception.response?.status
    if (status === 422) {
      fieldErrors.value = exception.response.data.errors || {}
      error.value = 'Проверьте введенные данные.'
    } else if (status === 401) {
      error.value = 'Неверный email или пароль либо сессия недействительна.'
    } else if (status === 429) {
      error.value = 'Слишком много попыток входа. Попробуйте позже.'
    } else if (status === 403) {
      error.value = 'Доступ к панели администратора запрещен.'
    } else if (status >= 500) {
      error.value = 'Ошибка сервера. Попробуйте позже.'
    } else if (exception.isAxiosError) {
      error.value = 'Не удалось подключиться к серверу. Проверьте соединение.'
    } else if (exception.name === 'SecurityError' || exception.name === 'QuotaExceededError') {
      error.value = 'Не удалось сохранить сессию. Разрешите хранилище сайта в браузере.'
    } else {
      error.value = exception.message || 'Не удалось войти. Попробуйте снова.'
    }
  }
}
</script>

<template>
  <main class="login-page bg-body-tertiary">
    <div class="login-box">
      <div class="login-logo"><b>Clothing</b> Store</div>
      <div class="card card-outline card-primary shadow-sm">
        <div class="card-body login-card-body rounded">
          <h1 class="h4 text-center mb-2">Вход в админ-панель</h1>
          <p class="login-box-msg text-body-secondary">Введите email и пароль для входа</p>
          <p v-if="route.query.reason === 'expired'" class="alert alert-warning" role="status">Сессия истекла или недействительна. Войдите снова.</p>
          <p v-if="route.query.reason === 'unavailable'" class="alert alert-warning" role="status">Не удалось проверить сессию на сервере. Попробуйте войти снова.</p>
          <p v-if="route.query.reason === 'logout-failed'" class="alert alert-warning" role="status">Локальная сессия завершена. Сервер не подтвердил выход.</p>
          <form @submit.prevent="login">
            <div class="mb-3">
              <label for="email" class="form-label">Email</label>
              <input id="email" v-model="email" :disabled="auth.loading" :class="{ 'is-invalid': fieldErrors.email }" :aria-invalid="Boolean(fieldErrors.email)" aria-describedby="email-error" type="email" class="form-control" autocomplete="username" placeholder="admin@example.com" required />
              <div id="email-error" class="invalid-feedback">{{ fieldErrors.email?.join(' ') }}</div>
            </div>
            <div class="mb-4">
              <label for="password" class="form-label">Пароль</label>
              <input id="password" v-model="password" :disabled="auth.loading" :class="{ 'is-invalid': fieldErrors.password }" :aria-invalid="Boolean(fieldErrors.password)" aria-describedby="password-error" type="password" class="form-control" autocomplete="current-password" required />
              <div id="password-error" class="invalid-feedback">{{ fieldErrors.password?.join(' ') }}</div>
            </div>
            <p v-if="error" class="alert alert-danger" role="alert">{{ error }}</p>
            <button type="submit" class="btn btn-primary w-100" :disabled="auth.loading">{{ auth.loading ? 'Вход…' : 'Войти' }}</button>
          </form>
        </div>
      </div>
    </div>
  </main>
</template>
