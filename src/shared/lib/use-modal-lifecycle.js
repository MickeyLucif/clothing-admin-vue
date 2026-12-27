import { onMounted, onUnmounted } from 'vue'

/**
 * What a native <dialog> did for us: Esc closes, focus moves into the modal
 * (to the element with data-autofocus) and back afterwards, the page under
 * the modal does not scroll.
 *
 * @param {import('vue').Ref<HTMLElement|null>} containerRef
 * @param {() => void} onEscape
 */
export function useModalLifecycle(containerRef, onEscape) {
  let previousFocus = null
  let previousOverflow = ''

  function handleKeydown(event) {
    if (event.key === 'Escape') onEscape()
  }

  onMounted(() => {
    previousFocus = document.activeElement
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeydown)
    containerRef.value?.querySelector('[data-autofocus]')?.focus()
  })

  onUnmounted(() => {
    document.body.style.overflow = previousOverflow
    document.removeEventListener('keydown', handleKeydown)
    previousFocus?.focus?.()
  })
}
