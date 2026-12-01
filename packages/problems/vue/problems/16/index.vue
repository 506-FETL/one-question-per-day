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
    <ProblemAnswer title="我的练习 · 异步任务" instruction="在任务结束前隐藏子组件，再重新打开。">
      <IsMounted />
    </ProblemAnswer>
  </Problems>
</template>
