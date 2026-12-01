<script setup lang="ts">
import { ref } from 'vue'

const focused = ref(false)

function handleBlur(event: FocusEvent) {
  const next = event.relatedTarget
  const element = event.currentTarget as HTMLElement
  if (!(next instanceof Node) || !element.contains(next))
    focused.value = false
}
</script>

<template>
  <section class="exercise-demo">
    <div class="focus-fields" @focusin="focused = true" @focusout="handleBlur">
      <label>姓氏 <input></label>
      <label>名字 <input></label>
    </div>
    <button type="button">移出输入区</button>
    <output aria-live="polite">{{ focused ? '区域内有焦点' : '区域内无焦点' }}</output>
  </section>
</template>
