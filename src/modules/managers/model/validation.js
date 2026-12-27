// Field rules of the manager form, same limits as the API
// (StoreManagerRequest / UpdateManagerRequest). true = valid.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_LENGTH = 255
const MIN_PASSWORD = 12

export function validateName(value) {
  const trimmed = (value ?? '').trim()
  if (!trimmed) return 'Введите имя.'
  if (trimmed.length > MAX_LENGTH) return `Не больше ${MAX_LENGTH} символов.`
  return true
}

export function validateEmail(value) {
  const trimmed = (value ?? '').trim()
  if (!trimmed) return 'Введите email.'
  if (trimmed.length > MAX_LENGTH) return `Не больше ${MAX_LENGTH} символов.`
  if (!EMAIL_PATTERN.test(trimmed)) return 'Некорректный email.'
  return true
}

export function validateRole(value) {
  return value ? true : 'Выберите роль.'
}

// On edit the password is optional: empty keeps the current one.
export function validatePassword(value, isEdit) {
  if (!value) return isEdit ? true : 'Введите пароль.'
  if (value.length < MIN_PASSWORD) return `Не меньше ${MIN_PASSWORD} символов.`
  if (value.length > MAX_LENGTH) return `Не больше ${MAX_LENGTH} символов.`
  return true
}
