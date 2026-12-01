<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 为代理状态实现按键订阅

## 题目描述

建立能从组件外更新的对象状态。订阅某个字段的组件只响应该字段的写入。

## 接口与行为

React 实现 createProxyStore 和 useProxyValue。Vue 使用 reactive 的属性跟踪提供相同效果。练习只涉及第一层属性。

| 参数或状态 | 类型         | 行为                                |
| ---------- | ------------ | ----------------------------------- |
| initial    | 对象类型 `T` | 提供初始字段及值                    |
| state      | `T`          | 对代理对象赋值会发布变化            |
| CountView  | 子组件       | 渲染时只读取 count，由 Vue 跟踪依赖 |

## 类型定义

用 reactive() 生成可被外部写入的状态，在展示组件中只读取所需字段。

## 用法示例

### 只订阅当前组件需要的字段

```ts
const state = reactive({ count: 0, notes: 0 })
const CountView = defineComponent({
  setup: () => () => h('output', state.count),
})
// CountView 的渲染函数只读取 count，因此不会跟踪 notes。
```

### 在应用里引入

```html
<script setup lang="ts">
import ProxyState from './ProxyState.vue'
</script>

<template>
  <ProxyState />
</template>
```

### 操作与状态变化

演示初始显示 0。点「修改备注」时计数显示不刷新，点「计数加 1」时计数视图更新。两种写入都通过同一个对象进行。

## 边界条件

写入和当前值 Object.is 相等时不发送通知。订阅组件卸载后清理监听。

## 测试要点

相同值重复写入不通知。删除监听后不再回调。Vue 版要把实际读取 count 的展示逻辑留在独立子组件中。

## 提示

React 使用 useSyncExternalStore 接入外部订阅。Vue 的渲染跟踪应发生在读取该字段的子组件中。

## 进阶

支持嵌套属性和删除操作，并设计订阅作用域在读取字段改变时的行为。

## 如何练习

填写 `ProxyState.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `ProxyState.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
