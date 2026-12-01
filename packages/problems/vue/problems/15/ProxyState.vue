<script setup lang="ts">
import { defineComponent, h } from 'vue'

const state = { count: 0, notes: 0 } // TODO: 将对象转换为可跟踪的状态。

const CountView = defineComponent({
  setup() {
    return () => h('output', state.count)
  },
})
</script>

<template>
  <section>
    <button type="button" @click="state.count++">计数加 1</button>
    <button type="button" @click="state.notes++">修改备注</button>
    <CountView />
  </section>
</template>
