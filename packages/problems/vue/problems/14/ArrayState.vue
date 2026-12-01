<script setup lang="ts">
import { shallowRef } from 'vue'

function useArray<T>(initial: readonly T[]) {
  const value = shallowRef([...initial])
  const push = (_item: T) => { /* TODO: 追加。 */ }
  const removeByIndex = (_index: number) => { /* TODO: 删除。 */ }
  return { value, push, removeByIndex }
}

const { value, push, removeByIndex } = useArray([2, 6, 9])
</script>

<template>
  <section class="exercise-demo exercise-array">
    <button type="button" @click="push(5)">添加 5</button>
    <button type="button" @click="removeByIndex(1)">删除第二项</button>
    <div class="exercise-readout">
      <span>当前列表</span>
      <output>{{ value.join('、') }}</output>
    </div>
  </section>
</template>
