<script setup lang="ts">
import { ref } from 'vue'

function useClickOutside(callback: (event: MouseEvent) => void) {
  void callback
  return ref<HTMLElement | null>(null) // TODO: 点击外侧时调用回调。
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
