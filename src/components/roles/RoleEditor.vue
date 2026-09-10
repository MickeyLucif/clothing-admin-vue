<script setup>
import PermissionsMatrix from './PermissionsMatrix.vue'
</script>

<template>
  <section class="card card-outline card-primary">
    <div class="card-header d-flex flex-wrap gap-2 align-items-center justify-content-between">
      <h2 class="card-title">
        Администратор
        <span class="badge text-bg-info ms-1">Системная роль</span>
      </h2>
      <button type="button" class="btn btn-outline-secondary btn-sm">Дублировать</button>
    </div>
    <div class="card-body">
      <div class="row g-3 mb-3">
        <div class="col-md-5">
          <label for="role-name" class="form-label">Название</label>
          <input id="role-name" value="Администратор" class="form-control" disabled required maxlength="255" />
        </div>
        <div class="col-md-7">
          <label for="role-description" class="form-label">Описание</label>
          <input id="role-description" value="Полный доступ ко всем разделам" class="form-control" disabled maxlength="500" />
        </div>
      </div>
      <div class="callout callout-warning py-2 mb-3">
        <small>Системная роль защищена от изменений. Создайте копию, чтобы настроить права.</small>
      </div>
      <PermissionsMatrix />
    </div>
    <div class="card-footer d-flex flex-wrap gap-2 align-items-center">
      <small class="text-body-secondary me-auto" aria-live="polite">Нет несохраненных изменений</small>
      <button type="button" class="btn btn-outline-secondary btn-sm" disabled>Отменить</button>
      <button type="button" class="btn btn-primary btn-sm" disabled>Сохранить изменения</button>
    </div>
  </section>
</template>
