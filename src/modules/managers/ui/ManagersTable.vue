<script setup>
import { useManagerRows } from '../model/use-manager-rows.js'
import DeleteManagerButton from './DeleteManagerButton.vue'
import ManagerAvatar from './ManagerAvatar.vue'
import ManagerRoleBadge from './ManagerRoleBadge.vue'

const props = defineProps({
  managers: {
    type: Array,
    required: true,
  },
})

// edit(manager) | deleted(manager) | delete-failed({ message, reload })
const emit = defineEmits(['edit', 'deleted', 'delete-failed'])

const rows = useManagerRows(() => props.managers)
</script>

<template>
  <div class="table-responsive">
    <table class="table table-hover align-middle mb-0">
      <caption class="visually-hidden">Учётные записи админки</caption>
      <thead>
        <tr>
          <th scope="col">Имя</th>
          <th scope="col" class="d-none d-md-table-cell">Email</th>
          <th scope="col" class="d-none d-sm-table-cell">Роль</th>
          <th scope="col" class="text-end">Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.manager.id">
          <td class="manager-name-cell">
            <div class="d-flex align-items-center gap-2 min-w-0">
              <ManagerAvatar :name="row.manager.name" />
              <div class="min-w-0">
                <div class="d-flex flex-wrap align-items-center gap-1">
                  <span class="fw-semibold text-break">{{ row.manager.name }}</span>
                  <span v-if="row.isOwn" class="badge text-bg-light border fw-normal">Вы</span>
                </div>
                <!-- Smaller screens: email and role under the name -->
                <small class="d-md-none text-body-secondary d-block text-truncate" :title="row.manager.email">{{ row.manager.email }}</small>
                <ManagerRoleBadge class="d-sm-none mt-1" :role="row.manager.role" :is-super-admin="row.manager.isSuperAdmin" />
              </div>
            </div>
          </td>
          <td class="text-body-secondary d-none d-md-table-cell">{{ row.manager.email }}</td>
          <td class="d-none d-sm-table-cell">
            <ManagerRoleBadge :role="row.manager.role" :is-super-admin="row.manager.isSuperAdmin" placeholder="—" />
          </td>
          <td class="text-end">
            <div class="d-flex flex-column flex-sm-row justify-content-end gap-2">
              <button v-if="row.canEdit" type="button" class="btn btn-outline-secondary btn-sm text-nowrap" @click="emit('edit', row.manager)">Изменить</button>
              <DeleteManagerButton v-if="row.canDelete" :manager="row.manager" @deleted="emit('deleted', $event)" @failed="emit('delete-failed', $event)" />
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
/* overflow-x: auto turns overflow-y into auto too: avoid a stray vertical scrollbar */
.table-responsive { overflow-y: hidden; }
.min-w-0 { min-width: 0; }
/* Lets the email truncate instead of stretching the name column */
.manager-name-cell { max-width: 0; width: 100%; }
@media (min-width: 768px) { .manager-name-cell { max-width: none; width: auto; } }
</style>
