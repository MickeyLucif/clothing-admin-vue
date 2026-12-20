import { createMongoAbility } from '@casl/ability'
import { PERMISSION } from '../constants/permission.js'

const ACTIONS = new Set(Object.values(PERMISSION))

/**
 * Global CASL ability of the signed-in admin. It starts empty (nothing is
 * allowed) and is filled from the `permissions` field of GET /auth/admin.
 */
export const ability = createMongoAbility([])

/**
 * Turns a permission name in the `<subject>_<action>` format into a CASL rule:
 *   "roles_view"    → { action: 'view', subject: 'roles' }
 *   "products_view" → { action: 'view', subject: 'products' }
 * Unknown actions are ignored, so nothing extra gets allowed.
 */
export function parsePermission(name) {
    if (typeof name !== 'string') return null

    const separator = name.lastIndexOf('_')
    if (separator <= 0) return null

    const subject = name.slice(0, separator)
    const action = name.slice(separator + 1)

    return ACTIONS.has(action) ? { action, subject } : null
}

/**
 * @param {Record<string, string[]>} permissions e.g. { auth: ['roles_view'], product: ['products_view'] }
 */
export function rulesFromPermissions(permissions = {}) {
    const rules = []

    for (const names of Object.values(permissions ?? {})) {
        if (!Array.isArray(names)) continue

        for (const name of names) {
            const rule = parsePermission(name)
            if (rule) rules.push(rule)
        }
    }

    return rules
}

export function updateAbility(permissions) {
    ability.update(rulesFromPermissions(permissions))
}

export function resetAbility() {
    ability.update([])
}
