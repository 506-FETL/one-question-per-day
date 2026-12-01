<script setup lang="ts">
import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import PhoneNumberInput from './PhoneNumberInput.vue'
import Description from './README.md'
</script>

<template>
  <Problems>
    <ProblemDescription>
      <Description />
    </ProblemDescription>
    <ProblemAnswer title="我的练习 · 电话号码" instruction="输入、粘贴或删除数字，观察括号和连字符。">
      <PhoneNumberInput />
    </ProblemAnswer>
  </Problems>
</template>
