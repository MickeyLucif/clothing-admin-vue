import {defineStore} from "pinia";
import {ref} from "vue";

export const usePermissionsStore = defineStore('permissions', ()=>{
    const permissions = ref({});

    function setPermissions(newPermissions){
        permissions.value = newPermissions
    }

    return {permissions, setPermissions}
    }
)