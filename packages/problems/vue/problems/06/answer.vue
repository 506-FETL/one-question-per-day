<script setup lang="ts">
import type { Ref } from 'vue'
import type { RequestState } from './types'
import { ref, shallowRef, watch } from 'vue'

function useSWR<T>(key: Ref<string | null>, fetcher: (key: string) => Promise<T>) {
  const state = shallowRef<RequestState<T>>({ loading: false })
  watch(key, (value, _, onCleanup) => {
    if (value === null) {
      state.value = { loading: false }
      return
    }

    let active = true
    onCleanup(() => {
      active = false
    })
    state.value = { loading: true }
    Promise.resolve().then(() => fetcher(value)).then(
      (data) => {
        if (active)
          state.value = { data, loading: false }
      },
      (error: unknown) => {
        if (active)
          state.value = { error, loading: false }
      },
    )
  }, { immediate: true })
  return state
}

const key = ref<string | null>('a')
const state = useSWR(key, value => new Promise<string>((resolve) => {
  setTimeout(() => resolve(value.toUpperCase()), value === 'a' ? 450 : 150)
}))
</script>

<template>
  <section>
    <button type="button" @click="key = 'a'">查询 A</button>
    <button type="button" @click="key = 'b'">查询 B</button>
    <p aria-live="polite">
      {{ state.loading ? '读取中' : state.error ? '读取失败' : state.data }}
    </p>
  </section>
</template>
