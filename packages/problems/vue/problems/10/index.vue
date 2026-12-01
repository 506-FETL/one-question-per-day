<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Debounce from './Debounce.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer title="我的练习 · 搜索词预览" instruction="连续输入几个字，再停下观察结果。">
      <Debounce />
    </ProblemAnswer>
  </Problems>
</template>
