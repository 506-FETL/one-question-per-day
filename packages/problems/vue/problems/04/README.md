<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 保留最新回调的延时器

## 题目描述

封装一个组件级计时器。React 实现 useTimeout，Vue 使用组合式函数实现同样的行为。

## 接口与行为

入参是回调和毫秒延迟。变更延迟会重启计时，单独变更回调只替换执行目标。传入 null 暂停。

| 参数或状态 | 类型               | 行为                       |
| ---------- | ------------------ | -------------------------- |
| callback   | `() => void`       | 计时结束读取调用方最新数据 |
| delay      | `number` 或 `null` | 毫秒数，传入 `null` 时暂停 |

## 类型定义

```ts
useTimeout(callback: () => void, delay: Ref<number | null>): void
```

## 用法示例

### 延迟读取最新输入

```ts
const message = ref('')
const delay = ref<number | null>(null)
useTimeout(() => {
  report(message.value)
  delay.value = null
}, delay)
// 将 delay 改为 800 开始计时
```

### 在应用里引入

```html
<script setup lang="ts">
import Timeout from './Timeout.vue'
</script>

<template>
  <Timeout />
</template>
```

### 操作与状态变化

点击「开始 800ms 计时」，在结果出现前把内容改成「乙」。到 800ms 时，结果应显示「乙」，修改输入不会把计时起点后移。

## 边界条件

延迟为 0 时也应安排异步任务。组件卸载后取消未执行的任务。

## 测试要点

改变 delay 才重新安排计时。回调变化不应安排第二个计时器，卸载时剩余回调不再执行。

## 提示

计时器只依赖延迟。React 中让计时到期时调用当时最新的回调。Vue 中 watch 延迟并注册清理。

## 进阶

增加暂停和恢复，同时保留已经等待的时间。

## 如何练习

填写 `Timeout.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `Timeout.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
