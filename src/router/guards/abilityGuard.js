import { ability } from '../../libs/ability'

/**
 * Routes declare the CASL check they need: `meta: { can: ['view', 'roles'] }`.
 * Runs after authGuard, so the admin's abilities are already loaded.
 * The API still enforces every permission; this only keeps pages the admin
 * cannot use out of reach.
 */
export function abilityGuard(to) {
    for (const record of to.matched) {
        const rule = record.meta.can
        if (!rule) continue

        const [action, subject] = rule
        if (!ability.can(action, subject)) {
            return { name: 'dashboard', replace: true }
        }
    }
}
