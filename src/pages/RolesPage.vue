<script setup>
import {ref, watch} from 'vue'
import RolesList from '../components/roles/RolesList.vue'
import RoleEditor from '../components/roles/RoleEditor.vue'
import CreateRoleModal from '../components/roles/CreateRoleModal.vue'
import {getRole, getRoles} from "../services/roles.js";
import {usePermissionsStore} from "../stores/permission.js";

const createRoleModal = ref(null)
const roleEditor = ref(null)
const roles = ref([])
const activeRole = ref('')
const query = ref('')
const loading = ref(false)
const error = ref('')
const roleError = ref('')
const permissionStore = usePermissionsStore()

watch(query, async (value, previousValue, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })

  loading.value = true
  error.value = ''
  try {
    const data = await getRoles(value)
    if (active) {
      roles.value = data
      // Select the first role until the admin picks one.
      if (!activeRole.value && data.length) activeRole.value = data[0].slug
    }
  } catch {
    if (active) error.value = 'Не удалось загрузить роли. Попробуйте обновить страницу.'
  } finally {
    if (active) loading.value = false
  }
}, { immediate: true })

// Load the selected role and put its permissions into the store.
watch(activeRole, async (slug, previousSlug, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })

  permissionStore.setPermissions({})
  roleError.value = ''
  if (!slug) return

  try {
    const role = await getRole(slug)
    if (active) permissionStore.setPermissions(role.permissions)
  } catch (exception) {
    if (!active) return
    roleError.value = exception.response?.status === 404
      ? 'Роль не найдена: возможно, её удалили. Обновите страницу.'
      : 'Не удалось загрузить права роли. Попробуйте снова.'
  }
}, { immediate: true }) // immediate: clear permissions left from a previous visit

function handleClickRole(slug) {
  if (slug === activeRole.value) return
  if (roleEditor.value?.isDirty && !window.confirm('Есть несохранённые изменения. Перейти к другой роли без сохранения?')) return
  activeRole.value = slug
}

// Keep the list in step with the saved role (its name may have changed).
function handleSaved(role) {
  roles.value = roles.value.map((item) => (item.slug === role.slug ? { ...item, ...role } : item))
}
</script>

<template>
  <h1 class="fs-3 mb-3">Роли и права доступа</h1>
  <div class="row g-4">
    <div class="col-lg-4">
      <RolesList
        v-model:query="query"
        :roles="roles"
        :activeRole="activeRole"
        :loading="loading"
        :error="error"
        @create="createRoleModal.open()"
        @update:active-role="handleClickRole"
      />
    </div>
    <div class="col-lg-8">
      <RoleEditor ref="roleEditor" :roles="roles" :activeRole="activeRole" :load-error="roleError" @saved="handleSaved"/>
    </div>
  </div>
  <CreateRoleModal ref="createRoleModal" />
</template>
