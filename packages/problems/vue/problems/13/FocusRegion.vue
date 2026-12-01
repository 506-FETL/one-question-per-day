<script setup lang="ts">
import { ref } from 'vue'

const focused = ref(false)

function handleBlur(_event: FocusEvent) {
  // TODO: 焦点离开整个区域时更新状态。
}

function handleFocus() {
  // TODO: 更新区域的焦点状态。
}
</script>

<template>
  <section class="exercise-demo">
    <div class="focus-fields" @focusin="handleFocus" @focusout="handleBlur">
      <label>姓氏 <input></label>
      <label>名字 <input></label>
    </div>
    <button type="button">移出输入区</button>
    <output aria-live="polite">{{ focused ? '区域内有焦点' : '区域内无焦点' }}</output>
  </section>
</template>
