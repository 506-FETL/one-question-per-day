<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

function decrease() {
  // TODO: 减少计数。
}

function increase() {
  // TODO: 增加计数。
}
</script>

<template>
  <section class="exercise-demo exercise-counter">
    <button type="button" @click="decrease">减 1</button>
    <output aria-live="polite">{{ count }}</output>
    <button type="button" @click="increase">加 1</button>
  </section>
</template>
