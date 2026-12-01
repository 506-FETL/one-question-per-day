<script setup lang="ts">
import { ref } from 'vue'

function useHover() {
  const element = ref<HTMLElement | null>(null)
  const hovered = ref(false)
  // TODO: 跟踪绑定元素的指针事件。
  return { element, hovered }
}

const { element, hovered } = useHover()
</script>

<template>
  <div ref="element" class="exercise-demo exercise-hover" :data-hovered="hovered">
    {{ hovered ? '已悬停' : '将指针移入这里' }}
  </div>
</template>
