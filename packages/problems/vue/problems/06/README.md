<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 从异步函数读取数据和错误

## 题目描述

封装 useSWR(key, fetcher) 的基本读取行为。Vue 版返回响应式状态。

## 接口与行为

提供 data、error 和 loading。key 为空时暂停，key 发生变化时读取新数据。较慢的旧请求不得覆盖新的结果。

| 参数或状态 | 类型                          | 行为                            |
| ---------- | ----------------------------- | ------------------------------- |
| key        | `string` 或 `null`            | 资源标识，`null` 暂停读取       |
| fetcher    | `(key: string) => Promise<T>` | 异步获取数据                    |
| 返回状态   | `Ref<RequestState<T>>`        | 包含 `data`、`error`、`loading` |

## 类型定义

```ts
useSWR<T>(key: Ref<string | null>, fetcher: (key: string) => Promise<T>): Ref<RequestState<T>>
```

## 用法示例

### 切换资源标识

```ts
const key = ref<string | null>('a')
const state = useSWR(key, fetchLabel)
key.value = 'b'
// Vue 模板读取 state.loading、state.data 和 state.error
```

### 在应用里引入

```html
<script setup lang="ts">
import Request from './Request.vue'
</script>

<template>
  <Request />
</template>
```

### 操作与状态变化

A 需要 450ms，B 需要 150ms。打开组件后马上点「查询 B」，先看到「读取中」，随后看到 B。即使 A 最后返回，结果也仍然是 B。

## 边界条件

同步抛错和 Promise 拒绝都进入错误状态。读取到 0、空字符串或 false 也算成功。

## 测试要点

旧请求完成或拒绝不能写入新状态。返回 0、false、空字符串都算成功。可以把失败的 fetcher 传给 Hook 测试错误分支。

## 提示

把请求和它对应的 key 视为一次独立运行。在依赖变化和卸载时停用之前的回调。

## 进阶

给相同 key 的读取添加缓存和请求去重，过期时重新验证。

## 如何练习

填写 `Request.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `Request.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
