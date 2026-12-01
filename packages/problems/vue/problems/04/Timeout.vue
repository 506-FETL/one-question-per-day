<script setup lang="ts">
import type { Ref } from 'vue'
import { ref } from 'vue'

function useTimeout(callback: () => void, delay: Ref<number | null>) {
  void callback
  void delay
  // TODO: 监听延迟，安排和清除定时器。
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
