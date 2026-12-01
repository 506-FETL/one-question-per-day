<script setup lang="ts">
import type { WatchSource } from 'vue'
import { ref } from 'vue'

function useUpdateEffect<T>(source: WatchSource<T>, effect: (value: T) => void | (() => void)) {
  void source
  void effect
  // TODO: 在响应式来源变化时执行，并注册清理。
}

const count = ref(0)
const message = ref('')
useUpdateEffect(count, (value) => {
  message.value = `结果已更新为 ${value}`
})
</script>

<template>
  <section class="exercise-demo">
    <button type="button" @click="count++">加 1</button>
    <span>当前数量：{{ count }}</span>
    <output>{{ message || '尚无更新记录' }}</output>
  </section>
</template>
