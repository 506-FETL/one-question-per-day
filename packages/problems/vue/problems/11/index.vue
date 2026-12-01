<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import EffectOnce from './EffectOnce.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer>
      <EffectOnce />
    </ProblemAnswer>
  </Problems>
</template>
