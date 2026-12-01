<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 从异步回调查询组件是否仍挂载

## 题目描述

封装 useIsMounted，给异步回调提供一个可随时调用的判断函数。

## 接口与行为

返回值为函数。挂载完成后返回 true，卸载后返回 false。函数引用在组件实例存活期间保持稳定。

| 参数或状态 | 类型            | 行为                           |
| ---------- | --------------- | ------------------------------ |
| 返回函数   | `() => boolean` | 调用当下的组件挂载状态         |
| 典型用法   | 异步完成回调    | 先查询状态，再决定是否写入组件 |

## 类型定义

```ts
useIsMounted(): () => boolean
```

## 用法示例

### 异步结束时检查挂载状态

```ts
const isMounted = useIsMounted()
async function start() {
  const value = await request()
  if (isMounted())
    result.value = value
}
```

### 在应用里引入

```html
<script setup lang="ts">
import IsMounted from './IsMounted.vue'
</script>

<template>
  <IsMounted />
</template>
```

### 操作与状态变化

点击「执行异步任务」，保持子组件显示，500ms 后可以看到「已完成」。第二次启动任务后立刻隐藏子组件，完成回调不应更新已经不存在的界面。

## 边界条件

判断以调用时的状态为准。每个实例各自维护挂载状态。

## 测试要点

异步任务开始时的布尔值不能代表完成时的状态。组件重新挂载后，新旧实例的检测函数互不干扰。

## 提示

用不触发渲染的存储记录实例是否有效。异步回调结束时再查询，不要在任务开始时就记下布尔值。

## 进阶

对比检查挂载状态和使用 AbortController 主动取消请求的适用场景。

## 如何练习

填写 `IsMounted.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `IsMounted.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
