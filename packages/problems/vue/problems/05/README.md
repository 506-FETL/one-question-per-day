<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 判断是否仍在首次渲染

## 题目描述

实现 useIsFirstRender。组件初次渲染报告 true，此后的状态更新报告 false。

## 接口与行为

每个组件实例单独记忆状态，判断操作本身不触发额外渲染。

| 参数或状态 | 类型           | 行为                           |
| ---------- | -------------- | ------------------------------ |
| 调用时机   | 组件渲染期间   | 首次读取为 `true`              |
| 后续读取   | 组件状态更新后 | 返回 `false`，不因读取额外刷新 |

## 类型定义

setup 内提供 isFirstRender(): boolean，读取当前实例的挂载标志。

## 用法示例

### 判断首次渲染

```ts
let mounted = false
onMounted(() => { mounted = true })
const firstRender = () => !mounted
// 在后续渲染中调用 firstRender() 得到 false
```

### 在应用里引入

```html
<script setup lang="ts">
import FirstRender from './FirstRender.vue'
</script>

<template>
  <FirstRender />
</template>
```

### 操作与状态变化

首次打开组件，文字显示「首次」。点击「更新」改变一个与判断无关的计数，文字才变为「已更新」。

## 边界条件

重新挂载会恢复首次状态，其他实例更新不会影响当前实例。

## 测试要点

新挂载的另一个实例也会先显示「首次」。在不触发状态更新的情况下，初始画面无需主动刷新。

## 提示

首次提交完成后记录已渲染。不要用一次额外的状态更新只为改变内部标志。

## 进阶

观察严格模式、重新挂载以及同一页面两个实例的行为。

## 如何练习

填写 `FirstRender.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `FirstRender.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
