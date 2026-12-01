<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import ClickOutside from './ClickOutside.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer title="我的练习 · 外侧点击" instruction="打开面板，分别点面板内容与外部区域。">
      <ClickOutside />
    </ProblemAnswer>
  </Problems>
</template>
