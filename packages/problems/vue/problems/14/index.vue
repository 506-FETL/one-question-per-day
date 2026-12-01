<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import ArrayState from './ArrayState.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer title="我的练习 · 列表编辑" instruction="追加数字或删除第二项，对照列表顺序。">
      <ArrayState />
    </ProblemAnswer>
  </Problems>
</template>
