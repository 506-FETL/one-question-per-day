<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.md'
import Request from './Request.vue'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer title="我的练习 · 资源查询" instruction="先后选择两个资源，再试一次失败和暂停。">
      <Request />
    </ProblemAnswer>
  </Problems>
</template>
