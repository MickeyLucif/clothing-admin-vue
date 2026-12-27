export const PERMISSION = {
    VIEW: 'view',
    CREATE: 'create',
    UPDATE: 'update',
    DELETE: 'delete'
}

// Matrix rows: the subjects of each API module. A permission is
// "<subject>_<action>" inside its module, e.g. auth → "roles_view".
// Must match the permission enums on the API.
export const PERMISSION_SUBJECTS = {
    auth: ['roles', 'permissions', 'users'],
    product: ['products'],
    users: ['managers'],
}
