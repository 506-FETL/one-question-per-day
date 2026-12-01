<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import ProxyState from './ProxyState.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer>
      <ProxyState />
    </ProblemAnswer>
  </Problems>
</template>
