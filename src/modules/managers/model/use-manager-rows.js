import { computed } from 'vue'
import { useAbility } from '@casl/vue'
import { canDeleteManager, canManageManager, isOwnAccount } from './access.js'
import { useManagerViewer } from './use-manager-viewer.js'

/**
 * Table rows with what the signed-in admin may do with each manager.
 * @param {() => object[]} getManagers
 */
export function useManagerRows(getManagers) {
  const ability = useAbility()
  const viewer = useManagerViewer()

  return computed(() => {
    const canUpdate = ability.can('update', 'managers')
    const canDelete = ability.can('delete', 'managers')

    return getManagers().map((manager) => ({
      manager,
      isOwn: isOwnAccount(manager, viewer.value),
      canEdit: canUpdate && canManageManager(manager, viewer.value),
      canDelete: canDelete && canDeleteManager(manager, viewer.value),
    }))
  })
}
