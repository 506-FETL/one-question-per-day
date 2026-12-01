<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 跟踪元素的指针悬停状态

## 题目描述

实现 useHover，使组件能够在逻辑中使用悬停状态。

## 接口与行为

返回可绑定到元素的 ref 和布尔状态。指针进入设为 true，离开设为 false。

| 参数或状态 | 类型               | 行为                            |
| ---------- | ------------------ | ------------------------------- |
| 元素引用   | 目标节点或回调 ref | 安装监听的节点，可变更          |
| hovered    | `boolean`          | 指针进入后为 `true`，离开后恢复 |

## 类型定义

```ts
useHover(): { element: Ref<HTMLElement | null>, hovered: Ref<boolean> }
```

## 用法示例

### 用元素引用建立监听

```ts
const { element, hovered } = useHover()
// 模板使用 ref="element" 绑定元素，并用 hovered 更新文案。
```

### 在应用里引入

```html
<script setup lang="ts">
import Hover from './Hover.vue'
</script>

<template>
  <Hover />
</template>
```

### 操作与状态变化

在不改变组件其他状态的情况下，移动指针进入带边框的演示区，文案从「将指针移入这里」切换成「已悬停」。移出后恢复。

## 边界条件

绑定对象更换或组件卸载时，移除旧元素上的监听器。

## 测试要点

旧节点被替换后不再影响结果。卸载清理指针进入和离开监听。验证监听的事件名与演示中的指针事件一致。

## 提示

把监听安装在实际绑定的元素上。节点替换时先从旧节点移除，再向新节点注册。

## 进阶

讨论指针设备与触摸设备的差别，增加聚焦时显示提示的键盘路径。

## 如何练习

填写 `Hover.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `Hover.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
