import { api } from './api'

export async function getRoles(q = '') {
  const { data } = await api.get('/roles', { params: { q } })
  return data
}

export async function getPermissions(role){
  const {data} = await api.get(`/roles/permissions?role=${role}`)
  return data
}

export async function updateRole(activeRole, roleName, permissions){
  const {data} = await api.patch(`/roles/${activeRole}`,{
    name: roleName,
    permissions
  })
  return data
}
