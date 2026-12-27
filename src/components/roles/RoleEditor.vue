<script setup>
import PermissionsMatrix from './PermissionsMatrix.vue'
import {usePermissionsStore} from "../../stores/permission.js";
import {useAuthStore} from "../../stores/auth.js";
import {canEditRole} from "../../libs/role-access.js";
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
  },
  // Error of GET /roles/{slug}, shown instead of the matrix
  loadError: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['saved'])

const permissionStore = usePermissionsStore()
const auth = useAuthStore()

// Only a role present in the (filtered) list is edited.
const selectedRole = computed(() => props.roles.find((element) => element.slug === props.activeRole))

const roleName = ref('')
const saving = ref(false)
const error = ref('')
const nameError = ref('')
const notice = ref('')

watch(selectedRole, (role, previous) => {
  // Same role refreshed in the list (e.g. renamed by a save): keep messages.
  if (role && role.slug === previous?.slug) return
  roleName.value = role?.name ?? ''
  error.value = ''
  nameError.value = ''
  notice.value = ''
}, { immediate: true })

const canEdit = computed(() => canEditRole(auth.admin, selectedRole.value))

const readOnlyReason = computed(() => {
  const role = selectedRole.value
  if (!role || canEdit.value) return ''
  if ((auth.admin?.roles ?? []).includes(role.name)) return 'Это ваша роль: изменить её может другой администратор.'
  if (role.isSystem) return 'Системную роль может изменить только суперадмин.'
  return 'У вас нет прав на изменение ролей.'
})
// System roles cannot be renamed by anyone.
const canRename = computed(() => canEdit.value && !selectedRole.value?.isSystem)

const isNameDirty = computed(() => selectedRole.value !== undefined && roleName.value.trim() !== selectedRole.value.name)
const isDirty = computed(() => isNameDirty.value || permissionStore.isDirty)

defineExpose({ isDirty })

function handleCancel() {
  roleName.value = selectedRole.value?.name ?? ''
  permissionStore.reset()
  error.value = ''
  nameError.value = ''
}

const FORBIDDEN_MESSAGES = {
  OWN_ROLE_MODIFICATION: 'Нельзя изменить роль, которая назначена вам.',
  SYSTEM_ROLE_MODIFICATION: 'Системную роль может изменить только суперадмин, переименовать её нельзя.',
  PERMISSION_ESCALATION: 'Нельзя выдать права, которых нет у вас самих.',
}

async function handleUpdate() {
  if (saving.value || !canEdit.value || !selectedRole.value || !isDirty.value) return

  saving.value = true
  error.value = ''
  nameError.value = ''
  notice.value = ''
  try {
    const name = canRename.value ? roleName.value.trim() : selectedRole.value.name
    const role = await updateRole(selectedRole.value.slug, name, permissionStore.granted)
    permissionStore.setPermissions(role.permissions)
    roleName.value = role.name
    notice.value = 'Изменения сохранены.'
    emit('saved', role)
  } catch (exception) {
    const response = exception.response
    if (response?.status === 422) {
      const errors = response.data?.errors ?? {}
      nameError.value = errors.name?.includes('The name has already been taken.')
        ? 'Роль с таким названием уже существует.'
        : (errors.name ? 'Введите название роли (до 255 символов).' : '')
      error.value = errors.permissions ? 'Некоторые права не существуют. Обновите страницу.' : 'Проверьте введённые данные.'
    } else if (response?.status === 403) {
      error.value = FORBIDDEN_MESSAGES[response.data?.domainError] ?? 'Недостаточно прав для изменения роли.'
    } else if (response?.status === 404) {
      error.value = 'Роль не найдена. Обновите страницу.'
    } else {
      error.value = 'Не удалось сохранить роль. Попробуйте снова.'
    }
  } finally {
    saving.value = false
  }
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
    <div v-if="!selectedRole" class="card-body text-body-secondary text-center py-5">
      Выберите роль в списке слева.
    </div>
    <div v-else class="card-body">
      <p v-if="loadError" class="alert alert-danger" role="alert">{{ loadError }}</p>
      <template v-else>
        <div class="row g-3 mb-3">
          <div class="col-md-5">
            <label for="role-name" class="form-label">Название</label>
            <input
              id="role-name"
              v-model="roleName"
              class="form-control"
              :class="{ 'is-invalid': nameError }"
              :disabled="!canRename || saving"
              required
              maxlength="255"
              aria-describedby="role-name-error"
            />
            <div id="role-name-error" class="invalid-feedback">{{ nameError }}</div>
          </div>
        </div>
        <p v-if="readOnlyReason" class="alert alert-light border small py-2 mb-3">{{ readOnlyReason }}</p>
        <PermissionsMatrix :role="selectedRole" />
      </template>
    </div>
    <div v-if="selectedRole && !loadError && canEdit" class="card-footer d-flex flex-wrap gap-2 align-items-center">
      <small class="me-auto" :class="error ? 'text-danger' : (notice && !isDirty ? 'text-success' : 'text-body-secondary')" aria-live="polite">
        {{ error || (isDirty ? 'Есть несохранённые изменения' : (notice || 'Нет несохранённых изменений')) }}
      </small>
      <button type="button" class="btn btn-outline-secondary btn-sm" :disabled="!isDirty || saving" @click="handleCancel">Отменить</button>
      <button type="button" class="btn btn-primary btn-sm" :disabled="!isDirty || saving" @click="handleUpdate">
        {{ saving ? 'Сохранение…' : 'Сохранить изменения' }}
      </button>
    </div>
  </section>
</template>
