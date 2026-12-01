<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 等待输入稳定后再发布

## 题目描述

封装 useDebounce，使调用方同时拥有即时值和防抖后的值。

## 接口与行为

初次返回输入值，后续每次更新重新计时，等待结束后才发布最新值。签名保留泛型 T。

| 参数或状态 | 类型     | 行为                         |
| ---------- | -------- | ---------------------------- |
| value      | 泛型 `T` | 立即随输入更新               |
| delay      | `number` | 等待时长，单位为毫秒         |
| 返回值     | 泛型 `T` | 截止到最后一次静默期完成的值 |

## 类型定义

```ts
useDebounce<T>(value: Ref<T>, delay: Ref<number>): Ref<T>
```

## 用法示例

### 从稳定值发起查询

```ts
const keyword = ref('')
const stableKeyword = useDebounce(keyword, ref(350))
// 用 v-model 修改 keyword，在预览区显示 stableKeyword。
```

### 在应用里引入

```html
<script setup lang="ts">
import Debounce from './Debounce.vue'
</script>

<template>
  <Debounce />
</template>
```

### 操作与状态变化

连续输入 a、ab、abc 时，输入框立即显示 abc。预览在最后一次输入后 350ms 才更新。输入过程中无需清除已经显示的稳定值。

## 边界条件

延迟更新重新开始等待。组件卸载取消尚未到期的更新。

## 测试要点

只读取最后一次有效输入，输入变化时重置计时。组件卸载后不发布新值。

## 提示

首次直接采用输入。后续更新安排新任务，通过清理函数清除旧任务。

## 进阶

提供 flush 和 cancel，验证卸载、延迟变化以及函数作为待防抖值的情况。

## 如何练习

填写 `Debounce.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `Debounce.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
