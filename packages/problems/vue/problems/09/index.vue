<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.md'
import Toggle from './Toggle.vue'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer>
      <Toggle />
    </ProblemAnswer>
  </Problems>
</template>
