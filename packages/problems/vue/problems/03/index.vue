<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Counter from './Counter.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer title="我的练习 · 计分牌" instruction="交替加减，观察中间的比分。">
      <Counter />
    </ProblemAnswer>
  </Problems>
</template>
