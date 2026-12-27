import { getDomainError, getStatus, getValidationErrors } from '@/shared/lib/http-error.js'

export function listErrorMessage(exception) {
  const status = getStatus(exception)
  if (status === 403) return 'Недостаточно прав для просмотра сотрудников.'
  if (status === 422) return 'Слишком длинный запрос: не больше 255 символов.'
  return 'Не удалось загрузить сотрудников. Попробуйте обновить страницу.'
}

const SAVE_FORBIDDEN = {
  SUPER_ADMIN_ACCOUNT_PROTECTED: 'Управлять суперадминами может только суперадмин.',
  OWN_ACCOUNT_MODIFICATION: 'Нельзя изменить свою роль.',
}

/**
 * Error of saving the form.
 * @returns {{ fieldErrors: Record<string, string|string[]>, message: string }}
 */
export function saveErrorFor(exception) {
  const status = getStatus(exception)
  if (status === 422) return { fieldErrors: getValidationErrors(exception), message: 'Проверьте введенные данные.' }
  if (status === 409) return { fieldErrors: { email: 'Этот email уже используется.' }, message: '' }
  if (status === 403) {
    return { fieldErrors: {}, message: SAVE_FORBIDDEN[getDomainError(exception)] ?? 'Недостаточно прав для этого действия.' }
  }
  if (status === 404) return { fieldErrors: {}, message: 'Сотрудник не найден. Обновите список.' }
  return { fieldErrors: {}, message: 'Не удалось сохранить сотрудника. Попробуйте снова.' }
}

const DELETE_FORBIDDEN = {
  SUPER_ADMIN_ACCOUNT_PROTECTED: 'Удалить суперадмина может только суперадмин.',
  OWN_ACCOUNT_MODIFICATION: 'Нельзя удалить свою учётную запись.',
}

/**
 * Error of deleting a manager. `reload` — the list is stale and must be reloaded.
 * @returns {{ message: string, reload: boolean }}
 */
export function deleteErrorFor(exception, manager) {
  const status = getStatus(exception)
  if (status === 404) return { message: `Сотрудник «${manager.name}» уже удалён.`, reload: true }
  if (status === 403) {
    return { message: DELETE_FORBIDDEN[getDomainError(exception)] ?? 'Недостаточно прав для удаления сотрудника.', reload: false }
  }
  return { message: 'Не удалось удалить сотрудника. Попробуйте снова.', reload: false }
}
