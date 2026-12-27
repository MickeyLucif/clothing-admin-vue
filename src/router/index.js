import { createRouter, createWebHistory } from 'vue-router'
import { authGuard } from './guards/authGuard'
import { abilityGuard } from './guards/abilityGuard'
import { restrictedRoute } from './restrictedRoute'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      meta: { guestOnly: true },
      component: () => import('../pages/LoginPage.vue'),
    },
    restrictedRoute({
      path: '/',
      component: () => import('../layouts/AdminLayout.vue'),
      children: [
        { path: '', redirect: '/dashboard' },
        { path: 'dashboard', name: 'dashboard', component: () => import('../pages/DashboardPage.vue') },
        { path: 'roles', name: 'roles', meta: { can: ['view', 'roles'] }, component: () => import('../pages/RolesPage.vue') },
        { path: 'products', name: 'products', meta: { can: ['view', 'products'] }, component: () => import('../pages/ProductsPage.vue') },
        { path: 'categories', name: 'categories', component: () => import('../pages/CategoriesPage.vue') },
        { path: 'users', name: 'users', component: () => import('../pages/UsersPage.vue') },
        { path: 'managers', name: 'managers', meta: { can: ['view', 'managers'] }, component: () => import('../modules/managers').then((module) => module.ManagersPage) },
        { path: ':pathMatch(.*)*', component: () => import('../pages/NotFoundPage.vue') },
      ],
    }),
  ],
})

router.beforeEach(authGuard)
router.beforeEach(abilityGuard)

export default router
