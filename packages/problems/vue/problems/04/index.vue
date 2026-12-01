<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.md'
import Timeout from './Timeout.vue'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer title="我的练习 · 延迟抄录" instruction="开始计时后修改文字，或在到期前取消。">
      <Timeout />
    </ProblemAnswer>
  </Problems>
</template>
