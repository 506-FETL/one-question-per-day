<script setup lang="ts">
import { defineComponent, h } from 'vue'

const state = { count: 0, notes: 0 } // TODO: 将对象转换为可跟踪的状态。

const FieldValue = defineComponent({
  props: { field: { type: String, required: true }, label: { type: String, required: true } },
  setup(props) {
    return () => h('div', { class: 'field-reading' }, [
      h('span', props.label),
      h('output', { 'aria-label': props.label }, props.field === 'count' ? state.count : state.notes),
    ])
  },
})
</script>

<template>
  <section class="exercise-demo">
    <button type="button" @click="state.count++">计数加 1</button>
    <button type="button" @click="state.notes++">修改备注</button>
    <FieldValue field="count" label="计数" />
    <FieldValue field="notes" label="备注修订" />
  </section>
</template>
