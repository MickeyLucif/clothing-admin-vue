<script setup>
import { ref } from 'vue'

const dialog = ref(null)

function open() {
  dialog.value.showModal()
}

defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="role-dialog" aria-labelledby="create-role-title">
    <div class="modal-content">
      <div class="modal-header">
        <h2 id="create-role-title" class="modal-title fs-5">Новая роль</h2>
        <button type="button" class="btn-close" aria-label="Закрыть" @click="dialog.close()"></button>
      </div>
      <div class="modal-body">
        <div class="mb-3">
          <label for="new-role-name" class="form-label">Название</label>
          <input id="new-role-name" class="form-control" placeholder="Менеджер магазина" required maxlength="255" autofocus />
        </div>
        <div class="mb-3">
          <label for="new-role-description" class="form-label">Описание</label>
          <textarea id="new-role-description" class="form-control" rows="2" maxlength="500"></textarea>
        </div>
      </div>
      <div class="modal-footer justify-content-between">
        <button type="button" class="btn btn-outline-secondary" @click="dialog.close()">Отмена</button>
        <button type="button" class="btn btn-primary">Создать</button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
/* Bootstrap sets these on .modal, which a <dialog> does not use. */
.role-dialog { --bs-modal-padding: 1rem; --bs-modal-header-padding: 1rem 1rem; --bs-modal-footer-gap: 0.5rem; padding: 0; border: 0; border-radius: 8px; width: min(500px, calc(100% - 32px)); max-height: calc(100dvh - 48px); }
.role-dialog::backdrop { background: rgb(0 0 0 / 50%); }
</style>
