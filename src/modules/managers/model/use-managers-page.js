import { computed, ref } from 'vue'
import { useAbility } from '@casl/vue'
import { useManagersList } from './use-managers-list.js'

// State of the managers page: list, messages, the employee form.
export function useManagersPage() {
  const ability = useAbility()
  const list = useManagersList()

  const notice = ref('')
  const actionError = ref('')

  // The form is shown while open; editingManager is null when creating
  const isFormOpen = ref(false)
  const editingManager = ref(null)

  const canCreate = computed(() => ability.can('create', 'managers'))

  function openCreate() {
    editingManager.value = null
    isFormOpen.value = true
  }

  function openEdit(manager) {
    editingManager.value = manager
    isFormOpen.value = true
  }

  function closeForm() {
    isFormOpen.value = false
    editingManager.value = null
  }

  function showNotice(message) {
    actionError.value = ''
    notice.value = message
  }

  function handleSaved(manager) {
    closeForm()
    showNotice(`Сотрудник «${manager.name}» сохранён.`)
    list.load()
  }

  function handleDeleted(manager) {
    showNotice(`Сотрудник «${manager.name}» удалён.`)
    list.load()
  }

  function handleDeleteFailed({ message, reload }) {
    notice.value = ''
    actionError.value = message
    if (reload) list.load()
  }

  return {
    query: list.query,
    managers: list.managers,
    listState: list.state,
    listError: list.error,
    emptyText: list.emptyText,
    notice,
    actionError,
    canCreate,
    isFormOpen,
    editingManager,
    openCreate,
    openEdit,
    closeForm,
    handleSaved,
    handleDeleted,
    handleDeleteFailed,
  }
}
