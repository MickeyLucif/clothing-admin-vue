import { api } from '@/shared/api'

export async function fetchManagers(q = '') {
  const { data } = await api.get('/managers', { params: { q } })
  return data
}

// All admin roles from the shared roles route: [{ id, name, slug, isSystem, ... }]
export async function fetchRoles() {
  const { data } = await api.get('/roles')
  return data
}

export async function createManager(manager) {
  const { data } = await api.post('/managers', manager)
  return data
}

// Partial update: only the fields that are sent change.
export async function updateManager(id, changes) {
  const { data } = await api.patch(`/managers/${id}`, changes)
  return data
}

export async function deleteManager(id) {
  await api.delete(`/managers/${id}`)
}
