<template>
  <h1 class="fs-3 mb-3">Дашборд</h1>
  <div class="row g-4">
    <div class="col-12 col-md-6 col-xl-4" v-if="$can('view', 'products')">
      <div class="small-box text-bg-primary">
        <div class="inner py-4">
          <h2 class="h3 fw-bold">Продукты</h2>
          <p class="mb-0">Ассортимент магазина</p>
        </div>
        <span class="dashboard-symbol" aria-hidden="true">◇</span>
        <RouterLink to="/products" class="small-box-footer link-underline-opacity-0">
          Открыть раздел <span aria-hidden="true">→</span>
          <span class="visually-hidden">: Продукты</span>
        </RouterLink>
      </div>
    </div>
    <div class="col-12 col-md-6 col-xl-4">
      <div class="small-box text-bg-success">
        <div class="inner py-4">
          <h2 class="h3 fw-bold">Категории</h2>
          <p class="mb-0">Структура каталога</p>
        </div>
        <span class="dashboard-symbol" aria-hidden="true">▦</span>
        <RouterLink to="/categories" class="small-box-footer link-underline-opacity-0">
          Открыть раздел <span aria-hidden="true">→</span>
          <span class="visually-hidden">: Категории</span>
        </RouterLink>
      </div>
    </div>
    <div class="col-12 col-md-6 col-xl-4">
      <div class="small-box text-bg-warning">
        <div class="inner py-4">
          <h2 class="h3 fw-bold">Пользователи</h2>
          <p class="mb-0">Учетные записи</p>
        </div>
        <span class="dashboard-symbol" aria-hidden="true">♙</span>
        <RouterLink to="/users" class="small-box-footer link-underline-opacity-0">
          Открыть раздел <span aria-hidden="true">→</span>
          <span class="visually-hidden">: Пользователи</span>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
