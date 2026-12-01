<script setup lang="ts">
import { ref } from 'vue'

function formatPhoneNumber(value: string) {
  return value // TODO: 按输入长度格式化号码。
}

const phone = ref('')
function handleInput(event: Event) {
  const field = event.currentTarget as HTMLInputElement
  phone.value = formatPhoneNumber(field.value)
  field.value = phone.value
}
</script>

<template>
  <label>
    电话号码
    <input inputmode="numeric" type="tel" :value="phone" @input="handleInput">
  </label>
</template>
