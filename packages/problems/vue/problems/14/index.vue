<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import ArrayState from './ArrayState.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer>
      <ArrayState />
    </ProblemAnswer>
  </Problems>
</template>
