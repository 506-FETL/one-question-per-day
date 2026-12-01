<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 实现可加减的计数器

## 题目描述

做一个有当前数值、递增按钮和递减按钮的计数组件。

## 接口与行为

初始值为 0，两种按钮分别让当前值加 1 和减 1，显示即时更新。给按钮设置明确的名称。

| 参数或状态 | 类型  | 行为       |
| ---------- | ----- | ---------- |
| 初始状态   | 无    | 0          |
| 递增按钮   | click | 当前值加 1 |
| 递减按钮   | click | 当前值减 1 |

## 类型定义

无参数组件，初始值来自 ref(0)。

## 用法示例

### 交互状态

```ts
const count = ref(0)
const increase = () => { count.value++ }
const decrease = () => { count.value-- }
// 模板在按钮事件中调用 increase 或 decrease
```

### 在应用里引入

```html
<script setup lang="ts">
import Counter from './Counter.vue'
</script>

<template>
  <Counter />
</template>
```

### 操作与状态变化

把计数器放在购物数量或步数控制里。先点两次「加 1」，再点一次「减 1」，数值依次为 1、2、1。

## 边界条件

允许负数。快速连续点击也应累计每次变化。

## 测试要点

初始应显示 0。从 0 点「减 1」会显示 -1。键盘聚焦按钮后按 Enter 与点击一致。

## 提示

React 用函数式状态更新避免读取过期的 count。Vue 两个按钮可以直接改写同一个 ref。

## 进阶

增加重置按钮，再支持可配置的步长和上下限。

## 如何练习

填写 `Counter.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `Counter.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
