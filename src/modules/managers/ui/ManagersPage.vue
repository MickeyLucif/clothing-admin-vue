<script setup>
import { useManagersPage } from '../model/use-managers-page.js'
import ManagerFormModal from './ManagerFormModal.vue'
import ManagersTable from './ManagersTable.vue'

const {
  query, managers, listState, listError, emptyText,
  notice, actionError, canCreate,
  isFormOpen, editingManager, openCreate, openEdit, closeForm,
  handleSaved, handleDeleted, handleDeleteFailed,
} = useManagersPage()
</script>

<template>
  <h1 class="fs-3 mb-3">Менеджеры</h1>
  <section class="card card-outline card-primary">
    <div class="card-header d-flex flex-wrap gap-2 align-items-center justify-content-between">
      <h2 class="card-title">Сотрудники админки</h2>
      <button v-if="canCreate" type="button" class="btn btn-primary btn-sm ms-auto text-nowrap" @click="openCreate">+ Новый сотрудник</button>
    </div>
    <div class="card-body">
      <label for="manager-search" class="visually-hidden">Поиск сотрудника</label>
      <input id="manager-search" v-model="query" type="search" maxlength="255" class="form-control form-control-sm mb-3 manager-search" placeholder="Поиск по имени или email" />
      <p v-if="notice" class="alert alert-success py-2" role="status">{{ notice }}</p>
      <p v-if="actionError" class="alert alert-danger py-2" role="alert">{{ actionError }}</p>

      <div v-if="listState === 'loading'" class="d-flex align-items-center justify-content-center gap-2 py-5" role="status">
        <span class="spinner-border spinner-border-sm text-primary" aria-hidden="true"></span>
        <span class="text-body-secondary">Загрузка сотрудников…</span>
      </div>
      <p v-else-if="listState === 'error'" class="alert alert-danger mb-0" role="alert">{{ listError }}</p>
      <p v-else-if="listState === 'empty'" class="text-body-secondary text-center py-4 mb-0">{{ emptyText }}</p>
      <ManagersTable v-else :managers="managers" @edit="openEdit" @deleted="handleDeleted" @delete-failed="handleDeleteFailed" />
    </div>
  </section>
  <ManagerFormModal v-if="isFormOpen" :manager="editingManager" @close="closeForm" @saved="handleSaved" />
</template>

<style scoped>
.manager-search { max-width: 320px; }
</style>
