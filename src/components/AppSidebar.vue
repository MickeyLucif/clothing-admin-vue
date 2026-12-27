<template>
  <aside id="admin-sidebar" class="app-sidebar bg-body-secondary shadow" data-bs-theme="dark">
    <div class="sidebar-brand">
      <RouterLink to="/dashboard" class="brand-link">
        <span class="brand-mark">CS</span><span class="brand-text fw-light">Clothing Store</span>
      </RouterLink>
    </div>
    <div class="sidebar-wrapper">
      <nav aria-label="Основная навигация">
        <ul class="nav sidebar-menu flex-column">
          <li class="nav-header">УПРАВЛЕНИЕ МАГАЗИНОМ</li>
          <li class="nav-item">
            <RouterLink to="/dashboard" class="nav-link" exact-active-class="active">
              <span>Дашборд</span>
            </RouterLink>
          </li>
          <li v-if="$can('view', 'roles')" class="nav-item">
            <RouterLink to="/roles" class="nav-link" exact-active-class="active">
              <span>Роли</span>
            </RouterLink>
          </li>
          <li v-if="$can('view', 'managers')" class="nav-item">
            <RouterLink to="/managers" class="nav-link" exact-active-class="active">
              <span>Менеджеры</span>
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </aside>
</template>
