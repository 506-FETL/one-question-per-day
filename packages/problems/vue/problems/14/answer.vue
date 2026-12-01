<script setup lang="ts">
import { shallowRef } from 'vue'

function useArray<T>(initial: readonly T[]) {
  const value = shallowRef([...initial])
  const push = (item: T) => {
    value.value = [...value.value, item]
  }

  function removeByIndex(index: number) {
    if (Number.isInteger(index) && index >= 0 && index < value.value.length)
      value.value = value.value.filter((_, position) => position !== index)
  }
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
