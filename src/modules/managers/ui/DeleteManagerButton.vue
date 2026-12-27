<script setup>
import { useDeleteManager } from '../model/use-delete-manager.js'

const props = defineProps({
  manager: {
    type: Object,
    required: true,
  },
})

// deleted(manager) | failed({ message, reload })
const emit = defineEmits(['deleted', 'failed'])

const { deleting, label, remove } = useDeleteManager(() => props.manager, emit)
</script>

<template>
  <button type="button" class="btn btn-outline-danger btn-sm text-nowrap" :disabled="deleting" @click="remove">{{ label }}</button>
</template>
