<script setup>
import moduleNames from '@/data/module-names.json'
import {PERMISSION} from "../../constants/permission.js";
import {usePermissionsStore} from "../../stores/permission.js";
import {useAuthStore} from "../../stores/auth.js";
import {SUPER_ADMIN_ROLE} from "../../constants/role.js";

const props = defineProps({
  // Selected role from GET /roles: { name, slug, isSystem, ... }
  role: {
    type: Object,
    default: null,
  },
})

const permissionsStore= usePermissionsStore()
const auth = useAuthStore()

// A super admin may edit every role except the ones they hold themselves;
// everyone else may edit only non-system roles.
function isPermissionDisabled() {
  if (!props.role) return true

  const adminRoles = auth.admin?.roles ?? []

  if (adminRoles.includes(SUPER_ADMIN_ROLE)) {
    return adminRoles.includes(props.role.name)
  }

  return props.role.isSystem === true
}

// Permissions come as "<subject>_<action>" ("roles_view", "products_view"),
// so a module has the action if any of its permissions ends with it.
function hasAction(permissions, action) {
  return permissions.some((permission) => permission === action || permission.endsWith('_' + action))
}

function handleChangePermissions(permission, module, event){
  const permissions = {...permissionsStore.permissions}
  const value = permissions[module];
  const index = value.indexOf(permission)
   if(index === -1) {
    value.push(permission)
  } else {
     value.splice(index, 1)
   }
  permissionStore.setPermissions(permissions)

}

</script>

<template>
  <div class="table-responsive">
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
        <tr v-for="(value,key) in permissionsStore.permissions">
          <th scope="row" class="fw-normal">
            <div class="d-flex align-items-center gap-2 py-2">
              <span class="module-icon text-bg-primary" aria-hidden="true">П</span>
              <div>
                <div class="fw-semibold">{{ moduleNames[key]?.name ?? key }}</div>
                <small class="text-body-secondary">{{ moduleNames[key]?.description ?? '' }}</small>
              </div>
            </div>
          </th>
          <td class="text-center">
            <input type="checkbox" :checked="hasAction(value, PERMISSION.VIEW)" @input="(e)=>handleChangePermissions(PERMISSION.VIEW, key, e)" :disabled="isPermissionDisabled()" class="form-check-input" aria-label="Продукты: Просмотр"  />
          </td>
          <td class="text-center">
            <input type="checkbox" :checked="hasAction(value, PERMISSION.CREATE)" @input="(e)=>handleChangePermissions(PERMISSION.CREATE, key, e)" :disabled="isPermissionDisabled()" class="form-check-input" aria-label="Продукты: Создание"  />
          </td>
          <td class="text-center">
            <input type="checkbox" :checked="hasAction(value, PERMISSION.UPDATE)" @input="(e)=>handleChangePermissions(PERMISSION.UPDATE, key, e)" :disabled="isPermissionDisabled()" class="form-check-input" aria-label="Продукты: Изменение"  />
          </td>
          <td class="text-center">
            <input type="checkbox" :checked="hasAction(value, PERMISSION.DELETE)" @input="(e)=>handleChangePermissions(PERMISSION.DELETE, key, e)" :disabled="isPermissionDisabled()" class="form-check-input" aria-label="Продукты: Удаление"  />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.permission-table { min-width: 620px; }
.permission-table td, .permission-table th { padding: 12px 8px; }
.permission-table th:first-child { min-width: 200px; }
.module-icon { display: grid; place-items: center; width: 34px; height: 34px; flex-shrink: 0; border-radius: 6px; font-weight: 600; }
.form-check-input { cursor: pointer; }
.form-check-input:disabled { cursor: default; }
</style>
