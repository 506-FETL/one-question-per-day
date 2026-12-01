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
    <ProblemAnswer title="我的练习 · 更新记录" instruction="改变数量，对照当前值和最近一次更新记录。">
      <UpdateEffect />
    </ProblemAnswer>
  </Problems>
</template>
