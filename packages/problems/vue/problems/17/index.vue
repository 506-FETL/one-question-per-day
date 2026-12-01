<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import ClickOutside from './ClickOutside.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer>
      <ClickOutside />
    </ProblemAnswer>
  </Problems>
</template>
