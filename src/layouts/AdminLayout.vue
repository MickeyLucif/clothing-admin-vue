<script setup>
import AppSidebar from '../components/AppSidebar.vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { loginLocation } from '../router/authRedirect'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

async function logout() {
  if (auth.loggingOut) return
  const reason = await auth.logout()
  await router.replace(loginLocation(route, reason))
}
</script>

<template>
  <div class="admin-shell sidebar-expand-lg bg-body-tertiary">
    <div class="app-wrapper">
      <header class="app-header navbar navbar-expand bg-body border-bottom">
        <div class="container-fluid">
          <span class="navbar-text">Панель управления</span>
          <button type="button" class="btn btn-outline-secondary btn-sm ms-auto" :disabled="auth.loggingOut" @click="logout">{{ auth.loggingOut ? 'Выход…' : 'Выйти' }}</button>
        </div>
      </header>
      <AppSidebar />
      <main class="app-main">
        <div class="app-content-header">
          <div class="container-fluid py-2">
            <p class="text-body-secondary mb-0">Управление вашим магазином одежды</p>
          </div>
        </div>
        <div class="app-content">
          <div class="container-fluid">
            <div v-if="!auth.admin" class="alert alert-warning" role="alert">
              <p class="mb-2">Не удалось загрузить профиль. Попробуйте еще раз. Сессия сохранена.</p>
              <button class="btn btn-outline-secondary btn-sm" @click="router.go(0)">Повторить проверку</button>
            </div>
            <RouterView v-if="auth.admin" />
          </div>
        </div>
      </main>
      <footer class="app-footer">
        <strong>Clothing Store</strong>
        <span class="float-end text-body-secondary">Администрирование магазина</span>
      </footer>
    </div>
  </div>
</template>
