<script setup lang="ts">
import { defineComponent, h, ref } from 'vue'

function useEffectOnce(setup: () => void | (() => void)) {
  void setup
  // TODO: 挂载初始化，卸载释放。
}

const visible = ref(false)
const events = ref<string[]>([])
const ExampleChild = defineComponent({
  setup() {
    useEffectOnce(() => {
      events.value.push('挂载')
      return () => events.value.push('清理')
    })
    return () => h('p', '子组件已挂载')
  },
})
</script>

<template>
  <section class="exercise-demo">
    <button type="button" @click="visible = !visible">切换子组件</button>
    <ExampleChild v-if="visible" />
    <p>记录：{{ events.join('、') }}</p>
  </section>
</template>
