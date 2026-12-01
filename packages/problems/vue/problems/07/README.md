<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 读取上一次的值

## 题目描述

为变化的值记录上一轮结果。React 提供泛型 usePrevious，Vue 组合式函数接收 ref。

## 接口与行为

初始的历史值为 undefined，当前值更新后可以读取先前值。返回的值保持原类型。

| 参数或状态 | 类型               | 行为                           |
| ---------- | ------------------ | ------------------------------ |
| value      | 泛型 `T`           | 当次值，Vue 中传入 `Ref<T>`    |
| 返回值     | `T` 或 `undefined` | 前一次不同的值，初次读取未定义 |

## 类型定义

```ts
usePrevious<T>(value: Ref<T>): Ref<T | undefined>
```

## 用法示例

### 对照当前值和历史值

```ts
const count = ref(0)
const previous = usePrevious(count)
count.value = 5
await nextTick()
previous.value // 0
```

### 在应用里引入

```html
<script setup lang="ts">
import Previous from './Previous.vue'
</script>

<template>
  <Previous />
</template>
```

### 操作与状态变化

打开计数预览显示「当前：0，上次：无」。点击一次加号后显示「当前：1，上次：0」，连续点击后历史值总比当前值晚一次更新。

## 边界条件

同一值的重复赋值不产生新的历史值。对象按引用记录。

## 测试要点

相同输入不覆盖历史，同一值对象按引用比较。更换整个对象才记录新的历史对象。

## 提示

先计算要展示的上一项，再记录新的值。React 中记录已提交的值，Vue 的 watch 回调直接提供旧值。

## 进阶

将引用比较抽成可配置的比较函数，检查 NaN 和正负零。

## 如何练习

填写 `Previous.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `Previous.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
