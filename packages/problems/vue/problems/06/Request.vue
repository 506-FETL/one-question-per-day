<script setup lang="ts">
import type { Ref } from 'vue'
import type { RequestState } from './types'
import { ref, shallowRef } from 'vue'

function useSWR<T>(key: Ref<string | null>, fetcher: (key: string) => Promise<T>) {
  void fetcher
  return shallowRef<RequestState<T>>({ loading: key.value !== null }) // TODO: 处理请求和清理。
}

const key = ref<string | null>('a')
const state = useSWR(key, value => new Promise<string>((resolve, reject) => {
  setTimeout(() => {
    if (value === 'error')
      reject(new Error('读取失败'))
    else
      resolve(value.toUpperCase())
  }, value === 'a' ? 450 : 150)
}))
</script>

<template>
  <section class="exercise-demo exercise-request">
    <button type="button" :aria-pressed="key === 'a'" @click="key = 'a'">查询 A</button>
    <button type="button" :aria-pressed="key === 'b'" @click="key = 'b'">查询 B</button>
    <button type="button" @click="key = 'error'">模拟失败</button>
    <button type="button" @click="key = null">暂停</button>
    <div class="exercise-readout">
      <span>查询结果</span>
      <p aria-live="polite" :data-failed="'error' in state">
        {{ key === null ? '已暂停' : state.loading ? '读取中' : 'error' in state ? '读取失败' : state.data }}
      </p>
    </div>
  </section>
</template>
