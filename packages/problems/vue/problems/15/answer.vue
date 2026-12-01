<script setup lang="ts">
import { defineComponent, h, reactive } from 'vue'

const state = reactive({ count: 0, notes: 0 })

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
