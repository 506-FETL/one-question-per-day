<script setup lang="ts">
import { ref, watch } from 'vue'

function useHover() {
  const element = ref<HTMLElement | null>(null)
  const hovered = ref(false)
  watch(element, (node, _, onCleanup) => {
    hovered.value = node?.matches(':hover') ?? false
    if (!node)
      return
    const enter = () => {
      hovered.value = true
    }
    const leave = () => {
      hovered.value = false
    }
    node.addEventListener('pointerenter', enter)
    node.addEventListener('pointerleave', leave)
    onCleanup(() => {
      node.removeEventListener('pointerenter', enter)
      node.removeEventListener('pointerleave', leave)
    })
  })
  return { element, hovered }
}

const { element, hovered } = useHover()
</script>

<template>
  <div ref="element" class="exercise-demo exercise-hover" :data-hovered="hovered">
    {{ hovered ? '已悬停' : '将指针移入这里' }}
  </div>
</template>
