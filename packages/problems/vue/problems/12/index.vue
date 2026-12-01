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
    <ProblemAnswer>
      <PhoneNumberInput />
    </ProblemAnswer>
  </Problems>
</template>
