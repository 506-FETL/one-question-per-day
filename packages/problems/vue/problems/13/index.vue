<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import FocusRegion from './FocusRegion.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer>
      <FocusRegion />
    </ProblemAnswer>
  </Problems>
</template>
