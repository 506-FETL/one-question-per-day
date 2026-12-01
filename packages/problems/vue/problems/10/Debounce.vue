<script setup lang="ts">
import type { Ref } from 'vue'
import { ref, shallowRef } from 'vue'

function useDebounce<T>(value: Ref<T>, delay: Ref<number>) {
  void delay
  return shallowRef(value.value) // TODO: 静默结束后更新。
}

const value = ref('')
const debounced = useDebounce(value, ref(350))
</script>

<template>
  <section class="exercise-demo">
    <label>即时输入 <input v-model="value"></label>
    <p aria-live="polite">稳定值：{{ debounced }}</p>
  </section>
</template>
