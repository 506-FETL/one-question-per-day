<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 在点击面板外侧时关闭面板

## 题目描述

封装 useClickOutside，调用方把返回的 ref 附到应保护的区域。

## 接口与行为

点击面板及其任意后代不会调用回调。点击同一文档中其他位置时调用最新的回调。

| 参数或状态 | 类型                          | 行为                               |
| ---------- | ----------------------------- | ---------------------------------- |
| onOutside  | `(event: MouseEvent) => void` | 点击发生在目标区域外时调用         |
| 返回值     | 元素 ref                      | 将其绑定到触发按钮和面板的共同容器 |

## 类型定义

```ts
useClickOutside(onOutside: (event: MouseEvent) => void): Ref<HTMLElement | null>
```

## 用法示例

### 把触发器与面板放在同一个区域

```ts
const open = ref(false)
const region = useClickOutside(() => { open.value = false })
// 给承载触发按钮和面板的容器绑定 ref="region"。
```

### 在应用里引入

```html
<script setup lang="ts">
import ClickOutside from './ClickOutside.vue'
</script>

<template>
  <ClickOutside />
</template>
```

### 操作与状态变化

打开面板，点击「这里是面板内部」时继续显示，点击「这里是面板外部」时关闭。触发按钮放在同一容器里，因此打开操作本身不会被当作外部点击。

## 边界条件

ref 尚未绑定时忽略事件。组件卸载时清除全局监听器。

## 测试要点

忽略未绑定时的点击，卸载后不再监听文档。点击由嵌套元素冒泡时仍需识别为内部点击。

## 提示

监听目标元素所属文档，点击发生时用事件路径或 contains 判断目标归属。

## 进阶

支持多个区域共同构成内部范围，例如面板和经过 Teleport 渲染的下拉内容。

## 如何练习

填写 `ClickOutside.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `ClickOutside.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
