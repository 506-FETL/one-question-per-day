<script setup lang="ts">
import { ref, watch } from 'vue'

function useClickOutside(callback: (event: MouseEvent) => void) {
  const element = ref<HTMLElement | null>(null)
  watch(element, (node, _, onCleanup) => {
    if (!node)
      return
    function handle(event: MouseEvent) {
      if (!event.composedPath().includes(node))
        callback(event)
    }
    node.ownerDocument.addEventListener('click', handle, true)
    onCleanup(() => node.ownerDocument.removeEventListener('click', handle, true))
  })
  return element
}

const open = ref(false)
const element = useClickOutside(() => {
  open.value = false
})
</script>

<template>
  <section class="exercise-demo">
    <div ref="element" class="inside-target">
      <button type="button" :aria-expanded="open" @click="open = !open">打开面板</button>
      <p v-if="open">这里是面板内部</p>
    </div>
    <p class="outside-target">这里是面板外部</p>
  </section>
</template>
