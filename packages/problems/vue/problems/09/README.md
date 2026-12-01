<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 封装开关状态的反转操作

## 题目描述

实现 useToggle，将布尔值和切换方法放到同一个接口。

## 接口与行为

接收可选初始状态，默认关闭。调用 toggle 会反转当时的值。

| 参数或状态 | 类型            | 行为         |
| ---------- | --------------- | ------------ |
| initial    | `boolean`，可选 | 默认 `false` |
| enabled    | `boolean`       | 当前开关状态 |
| toggle     | `() => void`    | 反转当前状态 |

## 类型定义

```ts
useToggle(initial?: boolean): { enabled: Ref<boolean>, toggle: () => void }
```

## 用法示例

### 让按钮反映开关状态

```ts
const { enabled, toggle } = useToggle(false)
// 按钮使用 :aria-pressed="enabled" 和 @click="toggle"。
```

### 在应用里引入

```html
<script setup lang="ts">
import Toggle from './Toggle.vue'
</script>

<template>
  <Toggle />
</template>
```

### 操作与状态变化

按钮最初显示「通知（关）」。点击它以后显示「通知（开）」且 aria-pressed 为 true，再点一次恢复。

## 边界条件

同一批次内调用两次也要保留两次反转。按钮用 aria-pressed 暴露状态。

## 测试要点

同一批更新里调用两次应抵消。用属性检查状态，不能只靠颜色判断开关是否启用。

## 提示

反转操作依赖当前值。React 用函数式更新，Vue 在调用时读取 ref.value。

## 进阶

增加显式设置的接口，允许调用方决定是否使用受控状态。

## 如何练习

填写 `Toggle.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `Toggle.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
