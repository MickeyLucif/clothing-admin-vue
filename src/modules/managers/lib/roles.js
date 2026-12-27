/**
 * Options of the role select. GET /roles already returns only the roles the
 * signed-in admin may grant; the edited account's role may be one of the
 * others (e.g. Super Admin), so it stays in the list for the select to show it.
 * @param {{ name: string, slug: string }[]} roles
 * @param {{ name: string, slug: string }|null|undefined} currentRole
 */
export function toRoleOptions(roles, currentRole) {
  const options = roles.map(({ name, slug }) => ({ name, slug }))

  if (currentRole && !options.some((item) => item.slug === currentRole.slug)) {
    options.push(currentRole)
  }
  return options
}
