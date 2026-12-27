import { computed, ref } from 'vue'
import { useField, useForm } from 'vee-validate'
import { useMutation, useQuery } from '@pinia/colada'
import { createManager, fetchRoles, updateManager } from '../api/managers-api.js'
import { buildManagerPayload } from '../lib/payload.js'
import { saveErrorFor } from '../lib/messages.js'
import { toRoleOptions } from '../lib/roles.js'
import { isOwnAccount } from './access.js'
import { useManagerViewer } from './use-manager-viewer.js'
import { validateEmail, validateName, validatePassword, validateRole } from './validation.js'

/**
 * Create / edit form of a manager. The component is mounted on every
 * opening, so the initial values are read once.
 * @param {{ manager: object|null }} props
 * @param {(event: 'close'|'saved', ...args: any[]) => void} emit
 */
export function useManagerForm(props, emit) {
  const viewer = useManagerViewer()

  const isEdit = computed(() => props.manager !== null)
  const isOwn = computed(() => isOwnAccount(props.manager, viewer.value))

  // Roles for the select. staleTime 0: every opening refetches, the cached
  // list is shown meanwhile.
  const {
    data: roles,
    isPending: rolesPending,
    error: rolesError,
    refetch: reloadRoles,
  } = useQuery({
    key: ['roles'],
    query: () => fetchRoles(),
    staleTime: 30000,
  })

  const { mutateAsync: saveManager, isLoading: saving } = useMutation({
    mutation: ({ id, payload }) => (id === null ? createManager(payload) : updateManager(id, payload)),
  })

  const { handleSubmit, setErrors } = useForm({
    initialValues: {
      name: props.manager?.name ?? '',
      email: props.manager?.email ?? '',
      role: props.manager?.role?.slug ?? '',
      password: '',
    },
  })

  const { value: name, errorMessage: nameError } = useField('name', validateName)
  const { value: email, errorMessage: emailError } = useField('email', validateEmail)
  const { value: role, errorMessage: roleError } = useField('role', validateRole)
  const { value: password, errorMessage: passwordError } = useField('password', (value) => validatePassword(value, isEdit.value))

  const formError = ref('')

  // Saving needs the role list; a failed load with nothing cached blocks it
  const hasRoles = computed(() => Boolean(roles.value))
  const rolesFailed = computed(() => Boolean(rolesError.value) && !hasRoles.value)
  const roleOptions = computed(() => toRoleOptions(roles.value ?? [], props.manager?.role))
  const rolePlaceholder = computed(() => (rolesPending.value && !rolesFailed.value ? 'Загрузка ролей…' : 'Выберите роль'))

  const title = computed(() => (isEdit.value ? 'Редактирование сотрудника' : 'Новый сотрудник'))
  const submitLabel = computed(() => {
    if (saving.value) return 'Сохранение…'
    return isEdit.value ? 'Сохранить' : 'Создать'
  })
  const passwordHint = computed(() => (isEdit.value ? 'Оставьте пустым, чтобы не менять пароль.' : 'Не меньше 12 символов.'))
  const roleSelectDisabled = computed(() => saving.value || !hasRoles.value || isOwn.value)
  const roleHint = computed(() => (isOwn.value ? 'Свою роль изменить нельзя.' : ''))
  const canSubmit = computed(() => !saving.value && hasRoles.value)

  function close() {
    if (!saving.value) emit('close')
  }

  const submit = handleSubmit(async (values) => {
    if (!canSubmit.value) return
    formError.value = ''

    try {
      const saved = await saveManager({
        id: props.manager?.id ?? null,
        payload: buildManagerPayload(values, props.manager),
      })
      emit('saved', saved)
    } catch (exception) {
      const { fieldErrors, message } = saveErrorFor(exception)
      setErrors(fieldErrors)
      formError.value = message
    }
  })

  return {
    title,
    submitLabel,
    saving,
    canSubmit,
    formError,
    name,
    nameError,
    email,
    emailError,
    role,
    roleError,
    roleHint,
    roleSelectDisabled,
    roleOptions,
    rolePlaceholder,
    rolesFailed,
    reloadRoles,
    password,
    passwordError,
    passwordHint,
    close,
    submit,
  }
}
