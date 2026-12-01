<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 仅在依赖首次变化后执行副作用

## 题目描述

编写 useUpdateEffect。首次提交跳过回调，之后在依赖发生变化时执行。

## 接口与行为

支持返回清理函数。下一次执行前或卸载时运行上一次的清理。

| 参数或状态 | 类型                           | 行为                                 |
| ---------- | ------------------------------ | ------------------------------------ |
| effect     | 副作用函数                     | 依赖改变时执行，可返回清理函数       |
| 依赖或来源 | React 依赖数组、Vue 响应式来源 | 首次读取用于记录基线，随后与新值比较 |

## 类型定义

```ts
useUpdateEffect<T>(source: WatchSource<T>, effect: (value: T) => void | (() => void)): void
```

## 用法示例

### 只在值发生变化后记录

```ts
const count = ref(0)
useUpdateEffect(count, value => log(value))
count.value = 1
// 初始不记录。监听器在 count 更新后记录 1。
```

### 在应用里引入

```html
<script setup lang="ts">
import UpdateEffect from './UpdateEffect.vue'
</script>

<template>
  <UpdateEffect />
</template>
```

### 操作与状态变化

初次打开演示的输出为空。点击「加 1」后显示「结果已更新为 1」，第二次点击显示 2。仅为了显示首次状态没有额外输出。

## 边界条件

依赖按 Object.is 比较。React 严格模式的首次重放也要跳过。

## 测试要点

第一次实际更新时要执行旧副作用的清理逻辑（如有）。同一个依赖值的重复渲染不额外执行回调。

## 提示

首次先建立依赖基线。React 严格模式重新执行初始副作用时，基线相同也不应运行回调。Vue 的 watch 可以保持默认的非立即模式。

## 进阶

加入多来源监听，并验证依赖没变、依赖变化、卸载三种情况下的清理次数。

## 如何练习

填写 `UpdateEffect.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `UpdateEffect.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
