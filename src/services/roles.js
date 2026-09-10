import { api } from './api'

export async function getRoles(q = '') {
  const { data } = await api.get('/roles', { params: { q } })
  return data
}
