<script setup>
import BaseModal from '@/shared/ui/BaseModal.vue'
import { useManagerForm } from '../model/use-manager-form.js'

// Rendered with v-if by the parent: every opening mounts a fresh form.
const props = defineProps({
  // null while creating, the manager being edited otherwise
  manager: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'saved'])

const {
  title, submitLabel, saving, canSubmit, formError,
  name, nameError,
  email, emailError,
  role, roleError, roleHint, roleSelectDisabled, roleOptions, rolePlaceholder, rolesFailed, reloadRoles,
  password, passwordError, passwordHint,
  close, submit,
} = useManagerForm(props, emit)
</script>

<template>
  <BaseModal tag="form" :title="title" :close-disabled="saving" novalidate @submit="submit" @close="close">
    <div class="mb-3">
      <label for="manager-name" class="form-label">Имя</label>
      <input id="manager-name" v-model="name" data-autofocus :disabled="saving" :class="{ 'is-invalid': nameError }" :aria-invalid="Boolean(nameError)" aria-describedby="manager-name-error" class="form-control" placeholder="Анна Иванова" maxlength="255" autocomplete="off" />
      <div id="manager-name-error" class="invalid-feedback">{{ nameError }}</div>
    </div>
    <div class="mb-3">
      <label for="manager-email" class="form-label">Email</label>
      <input id="manager-email" v-model="email" :disabled="saving" :class="{ 'is-invalid': emailError }" :aria-invalid="Boolean(emailError)" aria-describedby="manager-email-error" type="email" class="form-control" placeholder="manager@example.com" maxlength="255" autocomplete="off" />
      <div id="manager-email-error" class="invalid-feedback">{{ emailError }}</div>
    </div>
    <div class="mb-3">
      <label for="manager-role" class="form-label">Роль</label>
      <select id="manager-role" v-model="role" :disabled="roleSelectDisabled" :class="{ 'is-invalid': roleError }" :aria-invalid="Boolean(roleError)" aria-describedby="manager-role-help manager-role-error" class="form-select">
        <option value="" disabled>{{ rolePlaceholder }}</option>
        <option v-for="item in roleOptions" :key="item.slug" :value="item.slug">{{ item.name }}</option>
      </select>
      <div id="manager-role-error" class="invalid-feedback">{{ roleError }}</div>
      <div v-if="rolesFailed" id="manager-role-help" class="form-text text-danger d-flex flex-wrap align-items-center gap-2">
        Не удалось загрузить роли.
        <button type="button" class="btn btn-link btn-sm p-0" @click="reloadRoles()">Повторить</button>
      </div>
      <small v-else-if="roleHint" id="manager-role-help" class="form-text">{{ roleHint }}</small>
    </div>
    <div class="mb-3">
      <label for="manager-password" class="form-label">Пароль</label>
      <input id="manager-password" v-model="password" :disabled="saving" :class="{ 'is-invalid': passwordError }" :aria-invalid="Boolean(passwordError)" aria-describedby="manager-password-help manager-password-error" type="password" class="form-control" maxlength="255" autocomplete="new-password" />
      <div id="manager-password-error" class="invalid-feedback">{{ passwordError }}</div>
      <small id="manager-password-help" class="form-text">{{ passwordHint }}</small>
    </div>
    <p v-if="formError" class="alert alert-danger mb-0" role="alert">{{ formError }}</p>

    <template #footer>
      <button type="button" class="btn btn-outline-secondary" :disabled="saving" @click="close">Отмена</button>
      <button type="submit" class="btn btn-primary" :disabled="!canSubmit">{{ submitLabel }}</button>
    </template>
  </BaseModal>
</template>
