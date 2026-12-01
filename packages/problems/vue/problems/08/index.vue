<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Hover from './Hover.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer title="我的练习 · 悬停区域" instruction="将指针移入框内，再移出边界。">
      <Hover />
    </ProblemAnswer>
  </Problems>
</template>
