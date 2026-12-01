<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import FirstRender from './FirstRender.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer>
      <FirstRender />
    </ProblemAnswer>
  </Problems>
</template>
