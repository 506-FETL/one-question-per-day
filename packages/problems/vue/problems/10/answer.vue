<script setup lang="ts">
import type { Ref } from 'vue'
import { ref, shallowRef, watch } from 'vue'

function useDebounce<T>(value: Ref<T>, delay: Ref<number>) {
  const debounced = shallowRef(value.value)
  watch([value, delay], ([next, wait], _, onCleanup) => {
    const timer = setTimeout(() => {
      debounced.value = next
    }, wait)
    onCleanup(() => clearTimeout(timer))
  })
  return debounced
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
