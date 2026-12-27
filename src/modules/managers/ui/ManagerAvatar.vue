<script setup>
import { computed } from 'vue'
import { getManagerInitial } from '../lib/format.js'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
})

const initial = computed(() => getManagerInitial(props.name))
</script>

<template>
  <span class="manager-avatar text-bg-primary" aria-hidden="true">{{ initial }}</span>
</template>

<style scoped>
.manager-avatar { display: grid; place-items: center; width: 34px; height: 34px; flex-shrink: 0; border-radius: 50%; font-weight: 600; }
</style>
