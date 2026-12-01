<script setup lang="ts">
import { ref } from 'vue'

function formatPhoneNumber(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 10)
  if (digits.length <= 3)
    return digits
  const last = digits.length > 6 ? `-${digits.slice(6)}` : ''
  return `(${digits.slice(0, 3)})${digits.slice(3, 6)}${last}`
}

const phone = ref('')
function handleInput(event: Event) {
  const field = event.currentTarget as HTMLInputElement
  phone.value = formatPhoneNumber(field.value)
  field.value = phone.value
}
</script>

<template>
  <label class="exercise-demo exercise-phone">
    电话号码
    <input inputmode="numeric" type="tel" placeholder="(416)728-9031" :value="phone" @input="handleInput">
  </label>
</template>
