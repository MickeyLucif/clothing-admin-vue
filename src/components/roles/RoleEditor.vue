<script setup>
import PermissionsMatrix from './PermissionsMatrix.vue'
import {usePermissionsStore} from "../../stores/permission.js";
import {computed, ref, watch} from "vue";
import {updateRole} from "../../services/roles.js";

const props = defineProps({
  roles: {
    type: Array,
    required: true
  },
  activeRole: {
    type: String,
    required: true
  }
})

const selectedRole = computed(()=> {
 const res =  props.roles.find(element=>element.slug === props.activeRole)
  return res
})

const adminName = ref('')

watch(selectedRole, (role) => {
  adminName.value = role?.name ?? ''
}, { immediate: true })

const permissionStore = usePermissionsStore()
const handleUpdate = async ()=>{
  const data = await updateRole(props.activeRole, adminName.value, permissionStore.permissions)
  console.log(data)
}

</script>

<template>
  <section class="card card-outline card-primary">
    <div class="card-header d-flex flex-wrap gap-2 align-items-center justify-content-between">
      <h2 class="card-title">
        {{ selectedRole?.name ?? 'Роль не выбрана' }}
        <span v-if="selectedRole?.isSystem" class="badge text-bg-info ms-1">Системная роль</span>
      </h2>
    </div>
    <div class="card-body">
      <div class="row g-3 mb-3">
        <div class="col-md-5">
          <label for="role-name" class="form-label">Название</label>
          <input id="role-name" v-model="adminName" class="form-control"  required maxlength="255" />
        </div>
      </div>
      <PermissionsMatrix :role="selectedRole" />
    </div>
    <div class="card-footer d-flex flex-wrap gap-2 align-items-center">
      <small class="text-body-secondary me-auto" aria-live="polite">Нет несохраненных изменений</small>
      <button type="button" class="btn btn-outline-secondary btn-sm">Отменить</button>
      <button type="button" @click="handleUpdate" class="btn btn-primary btn-sm" >Сохранить изменения</button>
    </div>
  </section>
</template>
