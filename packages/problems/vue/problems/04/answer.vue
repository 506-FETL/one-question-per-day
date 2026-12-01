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
const result = ref<string | null>(null)
useTimeout(() => {
  result.value = value.value
  delay.value = null
}, delay)
</script>

<template>
  <section class="exercise-demo">
    <label>内容 <input v-model="value"></label>
    <button type="button" :disabled="delay !== null" @click="delay = 800">开始 800ms 计时</button>
    <button type="button" :disabled="delay === null" @click="delay = null">取消计时</button>
    <div class="exercise-readout">
      <span>最近抄录</span>
      <div aria-label="最近一次抄录" aria-live="polite">{{ result ?? '尚未记录' }}</div>
    </div>
  </section>
</template>
