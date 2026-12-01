<script setup lang="ts">
import type { Ref } from 'vue'
import { ref, shallowRef } from 'vue'

function usePrevious<T>(value: Ref<T>) {
  void value
  return shallowRef<T>() // TODO: 监听并记录前一次值。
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
