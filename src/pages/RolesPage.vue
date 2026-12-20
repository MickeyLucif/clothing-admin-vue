<script setup>
import {onMounted, ref, watch} from 'vue'
import RolesList from '../components/roles/RolesList.vue'
import RoleEditor from '../components/roles/RoleEditor.vue'
import CreateRoleModal from '../components/roles/CreateRoleModal.vue'
import {getPermissions, getRoles} from "../services/roles.js";
import {usePermissionsStore} from "../stores/permission.js";

const createRoleModal = ref(null)
const roles = ref([])
const activeRole = ref('catalog-manager')
const query = ref('')
const loading = ref(false)
const error = ref('')
const permissionStore = usePermissionsStore()

watch(query, async (value, previousValue, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })

  loading.value = true
  error.value = ''
  try {
    const data = await getRoles(value)
    if (active) roles.value = data
  } catch {
    if (active) error.value = 'Не удалось загрузить роли. Попробуйте обновить страницу.'
  } finally {
    if (active) loading.value = false
  }
}, { immediate: true })


watch(activeRole, async (value)=>{
  const data = await getPermissions(value)
  permissionStore.setPermissions(data)
})

onMounted(async ()=>{
  const data = await getPermissions(activeRole.value)
  permissionStore.setPermissions(data)
})
const handleClickRole = (role) => {
  activeRole.value = role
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
      <RoleEditor :roles="roles" :activeRole="activeRole"/>
    </div>
  </div>
  <CreateRoleModal ref="createRoleModal" />
</template>
