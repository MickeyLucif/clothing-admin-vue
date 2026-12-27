<script setup>
import { ref } from 'vue'
import { useModalLifecycle } from '../lib/use-modal-lifecycle.js'

// Attributes (e.g. @submit) go to .modal-content, which may be a <form>.
defineOptions({ inheritAttrs: false })

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  // Element of .modal-content: 'form' to submit with Enter
  tag: {
    type: String,
    default: 'div',
  },
  // While true the modal stays open (e.g. a request is running)
  closeDisabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const content = ref(null)

function requestClose() {
  if (!props.closeDisabled) emit('close')
}

useModalLifecycle(content, requestClose)
</script>

<template>
  <Teleport to="body">
    <div class="modal-backdrop show"></div>
    <div class="modal d-block" tabindex="-1" role="dialog" @click.self="requestClose">
      <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <component :is="tag" ref="content" class="modal-content" v-bind="$attrs">
          <div class="modal-header">
            <h2 class="modal-title fs-5">{{ title }}</h2>
            <button type="button" class="btn-close" aria-label="Закрыть" :disabled="closeDisabled" @click="requestClose"></button>
          </div>
          <div class="modal-body">
            <slot />
          </div>
          <div v-if="$slots.footer" class="modal-footer justify-content-between">
            <slot name="footer" />
          </div>
        </component>
      </div>
    </div>
  </Teleport>
</template>
