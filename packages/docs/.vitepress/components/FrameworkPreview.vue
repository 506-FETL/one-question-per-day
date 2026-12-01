<script setup lang="ts">
import type { ComponentType } from 'react'
import type { Component } from 'vue'
import { createElement } from 'react'
import { ref, watch } from 'vue'
import '../../../problems/exercise-demo.css'

const props = defineProps<{ reactExample: ComponentType, vueExample: Component }>()
const framework = ref('Vue')
const host = ref<HTMLDivElement | null>(null)

watch([host, () => props.reactExample], async ([element, Example], _, onCleanup) => {
  if (!element)
    return
  // 阅读 Vue 示例时无需加载 React DOM。切页时也可能仍在加载。
  let disposed = false
  let unmount: (() => void) | undefined
  onCleanup(() => {
    disposed = true
    unmount?.()
  })
  const { createRoot } = await import('react-dom/client')
  if (disposed)
    return
  const root = createRoot(element)
  unmount = () => root.unmount()
  root.render(createElement(Example))
}, { flush: 'post' })
</script>

<template>
  <div class="framework-preview">
    <label>演示版本
      <select v-model="framework">
        <option>Vue</option>
        <option>React</option>
      </select>
    </label>
    <component :is="vueExample" v-if="framework === 'Vue'" />
    <div v-else ref="host" />
  </div>
</template>

<style scoped>
.framework-preview {
  display: grid;
  gap: 0.5rem;
  min-width: 0;
  --card: var(--vp-c-bg);
  --card-foreground: var(--vp-c-text-1);
  --background: var(--vp-c-bg);
  --foreground: var(--vp-c-text-1);
  --muted: var(--vp-c-bg-soft);
  --muted-foreground: var(--vp-c-text-2);
  --secondary: var(--vp-c-default-soft);
  --secondary-foreground: var(--vp-c-text-1);
  --border: var(--vp-c-divider);
  --ring: var(--vp-c-text-2);
  --radius: 0.625rem;
}
.framework-preview > label {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.6rem;
  font-size: 0.9rem;
}
.framework-preview select {
  appearance: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.3rem;
  padding: 0.15rem 0.4rem;
  font: inherit;
}
</style>
