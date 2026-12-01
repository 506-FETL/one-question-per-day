<script setup lang="ts">
import { onMounted, ref } from 'vue'

const hasMounted = false
onMounted(() => {
  // TODO: 标记组件已完成首次渲染。
})

const count = ref(0)
const isFirstRender = () => !hasMounted
</script>

<template>
  <section class="exercise-demo">
    <p>{{ isFirstRender() ? '首次' : '已更新' }}</p>
    <button type="button" @click="count++">更新（{{ count }}）</button>
  </section>
</template>
