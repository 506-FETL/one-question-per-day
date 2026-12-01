<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <section class="space-x-3">
    <button type="button" @click="count--">减 1</button>
    <output aria-live="polite">{{ count }}</output>
    <button type="button" @click="count++">加 1</button>
  </section>
</template>
