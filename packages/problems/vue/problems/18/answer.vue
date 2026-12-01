<script setup lang="ts">
import type { WatchSource } from 'vue'
import { ref, watch } from 'vue'

function useUpdateEffect<T>(source: WatchSource<T>, effect: (value: T) => void | (() => void)) {
  watch(source, (value, _, onCleanup) => {
    const dispose = effect(value)
    if (dispose)
      onCleanup(dispose)
  })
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
