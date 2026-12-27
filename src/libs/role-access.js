import { ability } from './ability.js'
import { SUPER_ADMIN_ROLE } from '../constants/role.js'

/**
 * Mirrors the API rules for PATCH /roles/{role}:
 * - nobody changes a role they hold;
 * - only a super admin changes a system role's permissions;
 * - the admin needs the roles "update" permission.
 *
 * @param {{ roles?: string[] } | null} admin signed-in admin (GET /auth/admin)
 * @param {{ name: string, isSystem: boolean } | null} role
 */
export function canEditRole(admin, role) {
    if (!role || !admin || !ability.can('update', 'roles')) return false

    const adminRoles = admin.roles ?? []
    if (adminRoles.includes(role.name)) return false
    if (role.isSystem) return adminRoles.includes(SUPER_ADMIN_ROLE)

    return true
}
