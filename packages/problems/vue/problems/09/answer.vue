<script setup lang="ts">
import { ref } from 'vue'

function useToggle(initial = false) {
  const enabled = ref(initial)
  const toggle = () => {
    enabled.value = !enabled.value
  }
  return { enabled, toggle }
}

const { enabled, toggle } = useToggle()
</script>

<template>
  <button type="button" :aria-pressed="enabled" @click="toggle">
    通知（{{ enabled ? '开' : '关' }}）
  </button>
</template>
