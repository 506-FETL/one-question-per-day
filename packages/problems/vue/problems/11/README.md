<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 在组件挂载时运行副作用

## 题目描述

封装一次性的挂载副作用，例如注册监听或启动计时。

## 接口与行为

接收一个回调，可返回清理函数。组件的普通状态更新不重启副作用。

| 参数或状态 | 类型                        | 行为                         |
| ---------- | --------------------------- | ---------------------------- |
| setup      | `() => void` 或返回清理函数 | 建立计时器、监听或订阅       |
| 清理       | `() => void`                | 组件卸载前释放本次建立的资源 |

## 类型定义

```ts
useEffectOnce(effect: () => void | (() => void)): void
```

## 用法示例

### 注册和清理资源

```ts
useEffectOnce(() => {
  document.addEventListener('keydown', handleKeydown)
  return () => document.removeEventListener('keydown', handleKeydown)
})
// 组合式函数在 onMounted 建立资源，在 onBeforeUnmount 清理。
```

### 在应用里引入

```html
<script setup lang="ts">
import EffectOnce from './EffectOnce.vue'
</script>

<template>
  <EffectOnce />
</template>
```

### 操作与状态变化

点击「切换子组件」让子组件挂载，记录中出现「挂载」。再次点击卸载，随后增加「清理」。演示用来检查一次注册对应一次释放。

## 边界条件

每个实例独立运行。React 严格模式会额外检查一次副作用的建立和清理。

## 测试要点

父组件重新渲染不重新注册。测试严格模式时，React 可能额外检查一次建立和清理，但不能累积重复监听。

## 提示

建立和释放资源必须成对。React 即使只声明挂载效果，也需要正确处理严格模式对清理流程的检查。

## 进阶

综合测试事件监听、计时器和订阅三种资源，确认卸载后没有残留。

## 如何练习

填写 `EffectOnce.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `EffectOnce.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
