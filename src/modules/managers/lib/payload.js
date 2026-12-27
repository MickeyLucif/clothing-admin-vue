/**
 * Request body of the manager form.
 * @param {{ name: string, email: string, role: string, password: string }} values
 * @param {object|null} manager null when creating
 */
export function buildManagerPayload(values, manager) {
  const isEdit = manager !== null
  const payload = { name: values.name.trim(), email: values.email.trim() }

  // On edit an empty password means "keep the current one".
  if (!isEdit || values.password) payload.password = values.password
  // Send the role only when it changes: the own role cannot be changed.
  if (!isEdit || values.role !== manager.role?.slug) payload.role = values.role

  return payload
}
