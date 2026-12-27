import {defineStore} from "pinia";
import {computed, ref} from "vue";

// Same permissions in any order, empty modules ignored.
function normalize(permissions) {
    return Object.keys(permissions ?? {})
        .sort()
        .flatMap((module) => [...(permissions[module] ?? [])].sort().map((name) => module + '.' + name))
        .join(',')
}

function copy(permissions) {
    return Object.fromEntries(Object.entries(permissions ?? {}).map(([module, names]) => [module, [...names]]))
}

export const usePermissionsStore = defineStore('permissions', () => {
    // Permissions of the selected role as edited in the matrix
    const granted = ref({});
    // Permissions as last loaded or saved, for "cancel" and the unsaved-changes check
    const saved = ref({});

    const isDirty = computed(() => normalize(granted.value) !== normalize(saved.value))

    function setPermissions(permissions) {
        saved.value = copy(permissions)
        granted.value = copy(permissions)
    }

    function reset() {
        granted.value = copy(saved.value)
    }

    function togglePermission(module, permission) {
        const currentModule = granted.value[module] ?? []

        if (currentModule.includes(permission)) {
            granted.value[module] = currentModule.filter((permissionInModule) => permissionInModule !== permission)
        } else {
            granted.value[module] = [...currentModule, permission]
        }
    }

    return {granted, isDirty, setPermissions, reset, togglePermission}
})
