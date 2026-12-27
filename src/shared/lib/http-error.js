// Readers for axios errors from the API.

export function getStatus(exception) {
  return exception?.response?.status
}

// Code of a DomainException, e.g. "SUPER_ADMIN_ACCOUNT_PROTECTED"
export function getDomainError(exception) {
  return exception?.response?.data?.domainError
}

// Laravel validation errors: { field: ['message', ...] }
export function getValidationErrors(exception) {
  return exception?.response?.data?.errors ?? {}
}
