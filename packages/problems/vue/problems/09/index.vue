<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.md'
import Toggle from './Toggle.vue'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer title="我的练习 · 通知开关" instruction="切换通知，核对按钮文字与开关位置。">
      <Toggle />
    </ProblemAnswer>
  </Problems>
</template>
