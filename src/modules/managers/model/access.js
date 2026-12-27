// Mirrors AccountAccessPolicy on the API. `viewer` is the signed-in admin:
// { id, isSuperAdmin } (see useManagerViewer).

export function isOwnAccount(manager, viewer) {
  return Boolean(manager) && manager.id === viewer.id
}

// Super admin accounts are managed only by a super admin.
export function canManageManager(manager, viewer) {
  return !manager.isSuperAdmin || viewer.isSuperAdmin
}

// Nobody deletes their own account.
export function canDeleteManager(manager, viewer) {
  return canManageManager(manager, viewer) && !isOwnAccount(manager, viewer)
}
