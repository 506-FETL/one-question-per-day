<script setup lang="ts">
import { onMounted, ref } from 'vue'

let hasMounted = false
onMounted(() => {
  hasMounted = true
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
