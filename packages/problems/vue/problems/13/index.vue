<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import FocusRegion from './FocusRegion.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer title="我的练习 · 姓名输入区" instruction="用 Tab 在两个输入框与区域外按钮之间移动。">
      <FocusRegion />
    </ProblemAnswer>
  </Problems>
</template>
