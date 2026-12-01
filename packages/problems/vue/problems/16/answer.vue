<script setup lang="ts">
import { defineComponent, h, onMounted, onUnmounted, ref } from 'vue'

function useIsMounted() {
  let mounted = false
  onMounted(() => {
    mounted = true
  })
  onUnmounted(() => {
    mounted = false
  })
  return () => mounted
}

const visible = ref(true)
const DeferredUpdate = defineComponent({
  setup() {
    const isMounted = useIsMounted()
    const result = ref('')
    function start() {
      result.value = '等待中'
      setTimeout(() => {
        if (isMounted())
          result.value = '已完成'
      }, 500)
    }
    return () => h('button', { type: 'button', onClick: start }, `执行异步任务 ${result.value}`)
  },
})
</script>

<template>
  <section class="exercise-demo">
    <button type="button" @click="visible = !visible">切换子组件</button>
    <DeferredUpdate v-if="visible" />
  </section>
</template>
