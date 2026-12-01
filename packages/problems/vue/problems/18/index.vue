<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.md'
import UpdateEffect from './UpdateEffect.vue'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer>
      <UpdateEffect />
    </ProblemAnswer>
  </Problems>
</template>
