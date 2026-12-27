<script setup>
import {ref} from "vue";
import ucFirst from "../../libs/uc-first.js";

defineEmits(['create', 'update:query', 'update:active-role'])

const props = defineProps({
  query: {
    type: String,
    default: ''
  },
  roles: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  },
  activeRole: {
    type: String
  }
});

</script>

<template>
  <section class="card card-outline card-primary">
    <div class="card-header d-flex align-items-center justify-content-between">
      <h2 class="card-title">Роли</h2>
      <button v-if="$can('create', 'roles')" type="button" class="btn btn-primary btn-sm ms-auto" @click="$emit('create')">+ Новая роль</button>
    </div>
    <div class="card-body p-2">
      <label for="role-search" class="visually-hidden">Поиск роли</label>
      <input
        id="role-search"
        :value="props.query"
        type="search"
        class="form-control form-control-sm mb-2"
        placeholder="Поиск роли"
        maxlength="255"
        @input="$emit('update:query', $event.target.value)"
      />
      <div v-if="props.loading" class="d-flex align-items-center justify-content-center gap-2 py-5" role="status">
        <span class="spinner-border spinner-border-sm text-primary" aria-hidden="true"></span>
        <span class="text-body-secondary">Загрузка ролей…</span>
      </div>
      <p v-else-if="props.error" class="alert alert-danger mb-0" role="alert">{{ props.error }}</p>
      <p v-else-if="!props.roles.length" class="text-body-secondary text-center py-4 mb-0">{{ props.query ? 'Ничего не найдено' : 'Ролей пока нет' }}</p>
      <ul v-else class="list-group list-group-flush">
        <li :key="role.id" v-for="role in props.roles" class="list-group-item p-0 border-0">
          <button type="button" class="list-group-item list-group-item-action d-flex align-items-center rounded role-item" :class="{active:activeRole === role.slug}" :aria-current="activeRole === role.slug ? 'true' : undefined" @click="$emit('update:active-role', role.slug)">
            <span class="flex-grow-1 d-flex align-items-center flex-wrap gap-2 text-start">
              <span class="fw-semibold">{{ role.name }}</span>
              <span class="badge rounded-pill text-bg-light border fw-normal" title="Guard">{{ ucFirst(role.guard) }}</span>
            </span>
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.role-item { min-height: 56px; border: 0; }
@media (min-width: 992px) { .role-item { min-height: 64px; } }
.role-description { color: var(--bs-secondary-color); }
.role-item.active .role-description { color: rgb(255 255 255 / 80%); }
</style>
