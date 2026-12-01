<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import IsMounted from './IsMounted.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer>
      <IsMounted />
    </ProblemAnswer>
  </Problems>
</template>
