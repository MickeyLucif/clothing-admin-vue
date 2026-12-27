export function confirmManagerDeletion(manager) {
  return window.confirm(`Удалить сотрудника «${manager.name}»? Он потеряет доступ к админке.`)
}
