<script setup lang="ts">
import { ref } from 'vue'

function useToggle(initial = false) {
  const enabled = ref(initial)
  const toggle = () => { /* TODO: 反转当前状态。 */ }
  return { enabled, toggle }
}

const { enabled, toggle } = useToggle()
</script>

<template>
  <section class="exercise-demo exercise-toggle">
    <button type="button" :aria-pressed="enabled" @click="toggle">
      通知（{{ enabled ? '开' : '关' }}）
    </button>
  </section>
</template>
