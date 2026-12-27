<script setup>
import { computed } from 'vue'
import { getRoleBadgeClass } from '../lib/format.js'

const props = defineProps({
  // { name, slug } or null
  role: {
    type: Object,
    default: null,
  },
  isSuperAdmin: {
    type: Boolean,
    default: false,
  },
  // Shown instead of the badge when there is no role ('' shows nothing)
  placeholder: {
    type: String,
    default: '',
  },
})

const badgeClass = computed(() => getRoleBadgeClass(props.isSuperAdmin))
</script>

<template>
  <span v-if="role" class="badge rounded-pill fw-normal" :class="badgeClass">{{ role.name }}</span>
  <span v-else-if="placeholder" class="text-body-secondary">{{ placeholder }}</span>
</template>
