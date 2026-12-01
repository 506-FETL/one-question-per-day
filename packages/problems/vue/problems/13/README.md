<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 跟踪目标区域是否拥有焦点

## 题目描述

封装 useFocus，使组件能获知目标元素或其后代是否获得焦点。

## 接口与行为

返回目标 ref 和布尔状态。焦点移到同一容器的另一个子元素时仍应保持 true。

| 参数或状态 | 类型          | 行为                              |
| ---------- | ------------- | --------------------------------- |
| 绑定对象   | `HTMLElement` | 要观察的焦点区域                  |
| focused    | `boolean`     | 区域或任一后代拥有焦点时为 `true` |

## 类型定义

通过 focusin/focusout 更新 `focused: Ref<boolean>`。

## 用法示例

### 判断焦点是否从整个区域移出

```ts
const focused = ref(false)
function onFocusOut(event: FocusEvent) {
  const region = event.currentTarget as HTMLElement
  const next = event.relatedTarget
  if (!(next instanceof Node) || !region.contains(next))
    focused.value = false
}
```

### 在应用里引入

```html
<script setup lang="ts">
import FocusRegion from './FocusRegion.vue'
</script>

<template>
  <FocusRegion />
</template>
```

### 操作与状态变化

用 Tab 将焦点移进姓氏输入框，区域显示「有焦点」。移动到名字仍保留同一状态，再把焦点移出两个输入框所在的区域，状态才变成「无焦点」。

## 边界条件

支持键盘操作。组件卸载或目标更换时移除监听。

## 测试要点

由一个子元素移向另一个时，focusout 的 relatedTarget 仍处在区域内。relatedTarget 为空时按离开处理。

## 提示

focusout 的 relatedTarget 可能仍在同一个容器内。先判断包含关系，再决定是否变为未聚焦。

## 进阶

覆盖按钮、输入框和含 Shadow DOM 的区域，验证键盘焦点移动。

## 如何练习

填写 `FocusRegion.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `FocusRegion.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
