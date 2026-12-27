import { computed, ref } from 'vue'
import { deleteManager } from '../api/managers-api.js'
import { confirmManagerDeletion } from '../lib/confirm.js'
import { deleteErrorFor } from '../lib/messages.js'

/**
 * Deleting one manager after a confirmation.
 * @param {() => object} getManager
 * @param {(event: 'deleted'|'failed', ...args: any[]) => void} emit
 */
export function useDeleteManager(getManager, emit) {
  const deleting = ref(false)

  const label = computed(() => (deleting.value ? 'Удаление…' : 'Удалить'))

  async function remove() {
    const manager = getManager()
    if (deleting.value || !confirmManagerDeletion(manager)) return

    deleting.value = true
    try {
      await deleteManager(manager.id)
      emit('deleted', manager)
    } catch (exception) {
      emit('failed', deleteErrorFor(exception, manager))
    } finally {
      deleting.value = false
    }
  }

  return { deleting, label, remove }
}
