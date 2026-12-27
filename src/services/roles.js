import { api } from './api'

export async function getRoles(q = '') {
  const { data } = await api.get('/roles', { params: { q } })
  return data
}

export async function getRole(slug) {
  const { data } = await api.get(`/roles/${encodeURIComponent(slug)}`)
  return data
}

export async function updateRole(slug, roleName, permissions) {
  const { data } = await api.patch(`/roles/${encodeURIComponent(slug)}`, {
    name: roleName,
    permissions,
  })
  return data
}
