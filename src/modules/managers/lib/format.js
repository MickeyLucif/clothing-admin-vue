// First letter of the name for the avatar
export function getManagerInitial(name) {
  return (name ?? '').trim().charAt(0).toUpperCase()
}

// Super admins get a highlighted role badge
export function getRoleBadgeClass(isSuperAdmin) {
  return isSuperAdmin ? 'text-bg-info' : 'text-bg-light border'
}
