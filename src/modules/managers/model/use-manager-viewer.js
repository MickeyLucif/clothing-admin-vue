import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth.js'
import { SUPER_ADMIN_ROLE } from '@/constants/role.js'

// The signed-in admin as seen by the manager rules: { id, isSuperAdmin }
export function useManagerViewer() {
  const auth = useAuthStore()

  return computed(() => ({
    id: auth.admin?.id ?? null,
    isSuperAdmin: (auth.admin?.roles ?? []).includes(SUPER_ADMIN_ROLE),
  }))
}
