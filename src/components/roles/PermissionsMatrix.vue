<script setup>
import moduleNames from '@/data/module-names.json'
import {PERMISSION, PERMISSION_SUBJECTS} from "../../constants/permission.js";
import {usePermissionsStore} from "../../stores/permission.js";
import {useAuthStore} from "../../stores/auth.js";
import {canEditRole} from "../../libs/role-access.js";

const props = defineProps({
  // Selected role from GET /roles: { name, slug, isSystem, ... }
  role: {
    type: Object,
    default: null,
  },
})

const permissionsStore= usePermissionsStore()
const auth = useAuthStore()

function isPermissionDisabled() {
  return !canEditRole(auth.admin, props.role)
}

// One row per subject: { module: 'auth', subject: 'roles' }, ...
const rows = Object.entries(PERMISSION_SUBJECTS).flatMap(([module, subjects]) =>
  subjects.map((subject) => ({ module, subject })),
)

const ACTIONS = [
  { action: PERMISSION.VIEW, label: 'Просмотр' },
  { action: PERMISSION.CREATE, label: 'Создание' },
  { action: PERMISSION.UPDATE, label: 'Изменение' },
  { action: PERMISSION.DELETE, label: 'Удаление' },
]

// Full permission name inside its module, e.g. "roles_view".
function permissionName(subject, action) {
  return subject + '_' + action
}

function isGranted(module, subject, action) {
  return (permissionsStore.granted[module] ?? []).includes(permissionName(subject, action))
}

function handleToggle(module, subject, action) {
  permissionsStore.togglePermission(module, permissionName(subject, action))
}

</script>

<template>
  <!-- Phones: one block per section, the four actions in a 2×2 grid -->
  <ul class="list-unstyled mb-0 d-md-none permission-list">
    <li v-for="row in rows" :key="row.module + '.' + row.subject" class="border rounded p-3 mb-2">
      <div class="d-flex align-items-center gap-2 mb-2">
        <span class="module-icon text-bg-primary" aria-hidden="true">{{ (moduleNames[row.subject]?.name ?? row.subject).charAt(0) }}</span>
        <div class="min-w-0">
          <div class="fw-semibold">{{ moduleNames[row.subject]?.name ?? row.subject }}</div>
          <small class="text-body-secondary">{{ moduleNames[row.subject]?.description ?? '' }}</small>
        </div>
      </div>
      <div class="row g-2">
        <div v-for="item in ACTIONS" :key="item.action" class="col-6">
          <label class="form-check mb-0 d-flex align-items-center gap-2">
            <input
              type="checkbox"
              class="form-check-input m-0"
              :checked="isGranted(row.module, row.subject, item.action)"
              :disabled="isPermissionDisabled()"
              @change="handleToggle(row.module, row.subject, item.action)"
            />
            <span class="form-check-label">{{ item.label }}</span>
          </label>
        </div>
      </div>
    </li>
  </ul>
  <div class="table-responsive d-none d-md-block">
    <table class="table table-hover table-sm align-middle permission-table mb-0">
      <caption class="visually-hidden">Права роли по разделам магазина</caption>
      <thead>
        <tr>
          <th scope="col">Раздел</th>
          <th scope="col" class="text-center">Просмотр</th>
          <th scope="col" class="text-center">Создание</th>
          <th scope="col" class="text-center">Изменение</th>
          <th scope="col" class="text-center">Удаление</th>
        </tr>
        <tr class="table-light">
          <th scope="row" class="fw-normal text-body-secondary"><small>Выбрать все</small></th>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Просмотр: выбрать все"  disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Создание: выбрать все"  disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Изменение: выбрать все"  disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Удаление: выбрать все"  disabled />
          </td>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.module + '.' + row.subject">
          <th scope="row" class="fw-normal">
            <div class="d-flex align-items-center gap-2 py-2">
              <span class="module-icon text-bg-primary" aria-hidden="true">{{ (moduleNames[row.subject]?.name ?? row.subject).charAt(0) }}</span>
              <div>
                <div class="fw-semibold">{{ moduleNames[row.subject]?.name ?? row.subject }}</div>
                <small class="text-body-secondary">{{ moduleNames[row.subject]?.description ?? '' }}</small>
              </div>
            </div>
          </th>
          <td v-for="item in ACTIONS" :key="item.action" class="text-center">
            <input
              type="checkbox"
              class="form-check-input"
              :checked="isGranted(row.module, row.subject, item.action)"
              :disabled="isPermissionDisabled()"
              :aria-label="(moduleNames[row.subject]?.name ?? row.subject) + ': ' + item.label"
              @change="handleToggle(row.module, row.subject, item.action)"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.permission-table { min-width: 620px; }
/* overflow-x: auto turns overflow-y into auto too: avoid a stray vertical scrollbar */
.table-responsive { overflow-y: hidden; }
.min-w-0 { min-width: 0; }
.permission-table td, .permission-table th { padding: 12px 8px; }
.permission-table th:first-child { min-width: 200px; }
.module-icon { display: grid; place-items: center; width: 34px; height: 34px; flex-shrink: 0; border-radius: 6px; font-weight: 600; }
.form-check-input { cursor: pointer; }
.form-check-input:disabled { cursor: default; }
</style>
