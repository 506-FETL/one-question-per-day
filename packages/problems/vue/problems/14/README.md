<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 为数组状态封装增删操作

## 题目描述

编写泛型 useArray，通过统一接口管理组件内的列表。

## 接口与行为

返回 value、push(item) 和 removeByIndex(index)。只有合法的整数下标才能删除，已有值的顺序保持不变。

| 参数或状态    | 类型                      | 行为                               |
| ------------- | ------------------------- | ---------------------------------- |
| initial       | `readonly T[]`            | 只作为初始值，不由后续操作直接修改 |
| push          | `(item: T) => void`       | 在当前列表末尾追加                 |
| removeByIndex | `(index: number) => void` | 只删除合法下标对应的一项           |

## 类型定义

```ts
useArray<T>(initial: readonly T[]): ArrayState<Ref<T[]>, T>
```

## 用法示例

### 合并多次列表更新

```ts
const { value, push, removeByIndex } = useArray([2, 6, 9])
removeByIndex(1)
push(5)
value.value // [2, 9, 5]
```

### 在应用里引入

```html
<script setup lang="ts">
import ArrayState from './ArrayState.vue'
</script>

<template>
  <ArrayState />
</template>
```

### 操作与状态变化

初始列表是 2、6、9。点「删除第二项」后为 2、9，点「添加 5」后为 2、9、5。两个按钮只操作当前列表。

## 边界条件

删除越界下标或负数时保持原列表。操作不修改传入的初始数组。

## 测试要点

下标从 0 开始。越界、负数、非整数和空数组删除都不应改变列表。

## 提示

用新数组表示更新，使用 filter 按索引删除，空值不代表不存在的项。

## 进阶

增加 replaceAt 和 clear，区分下标非法与目标元素为 undefined。

## 如何练习

填写 `ArrayState.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `ArrayState.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
