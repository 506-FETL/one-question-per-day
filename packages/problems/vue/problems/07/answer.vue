<script setup lang="ts">
import type { Ref } from 'vue'
import { ref, shallowRef, watch } from 'vue'

function usePrevious<T>(value: Ref<T>) {
  const previous = shallowRef<T>()
  watch(value, (_, oldValue) => {
    previous.value = oldValue
  })
  return previous
}

const count = ref(0)
const previous = usePrevious(count)
</script>

<template>
  <section class="exercise-demo">
    <button type="button" @click="count++">加 1</button>
    <p>当前：{{ count }}，上次：{{ previous ?? '无' }}</p>
  </section>
</template>
