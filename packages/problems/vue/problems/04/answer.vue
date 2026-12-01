<script setup lang="ts">
import type { Ref } from 'vue'
import { ref, watch } from 'vue'

function useTimeout(callback: () => void, delay: Ref<number | null>) {
  watch(delay, (milliseconds, _, onCleanup) => {
    if (milliseconds === null)
      return
    const timer = setTimeout(callback, milliseconds)
    onCleanup(() => clearTimeout(timer))
  }, { immediate: true })
}

const value = ref('甲')
const delay = ref<number | null>(null)
const result = ref('')
useTimeout(() => {
  result.value = value.value
  delay.value = null
}, delay)
</script>

<template>
  <section class="space-y-3">
    <label>内容 <input v-model="value"></label>
    <button type="button" @click="delay = 800">开始 800ms 计时</button>
    <div aria-live="polite">{{ result }}</div>
  </section>
</template>
