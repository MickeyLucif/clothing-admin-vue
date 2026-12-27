import { computed, ref, watch } from 'vue'
import { fetchManagers } from '../api/managers-api.js'
import { listErrorMessage } from '../lib/messages.js'

/**
 * Managers list with search. Reloads when the query changes; a slow answer
 * to an old query never overwrites a newer one.
 */
export function useManagersList() {
  const query = ref('')
  const managers = ref([])
  const loading = ref(false)
  const error = ref('')

  let requestId = 0

  async function load() {
    const current = ++requestId
    loading.value = true
    error.value = ''
    try {
      const data = await fetchManagers(query.value)
      if (current === requestId) managers.value = data
    } catch (exception) {
      if (current === requestId) error.value = listErrorMessage(exception)
    } finally {
      if (current === requestId) loading.value = false
    }
  }

  watch(query, load, { immediate: true })

  // What the list area shows: 'loading' | 'error' | 'empty' | 'ready'.
  // While reloading a non-empty list the old rows stay on screen.
  const state = computed(() => {
    if (loading.value && !managers.value.length) return 'loading'
    if (error.value) return 'error'
    if (!managers.value.length) return 'empty'
    return 'ready'
  })

  const emptyText = computed(() => (query.value ? 'Ничего не найдено' : 'Сотрудников пока нет'))

  return { query, managers, error, state, emptyText, load }
}
