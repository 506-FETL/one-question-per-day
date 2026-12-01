<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 为代理状态实现按键订阅

## 题目描述

有两个可以独立修改的字段：计数和备注修订次数。两个读数来自同一个对象，请让各自的展示组件只订阅自己读取的字段。这样才能分辨「确实写入了备注」和「对计数产生了更新」。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

分别写入计数和备注，对照两处读数。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 首次打开 | 计数 0，备注修订 0 | 两个字段有各自的读数 |
| 点「修改备注」两次 | 备注修订 2，计数仍为 0 | 一次写入只通知对应字段 |
| 再点「计数加 1」 | 计数 1，备注仍为 2 | 订阅的字段由显示组件选择 |

<!-- #endregion steps -->

## 接口与行为

只跟踪对象的第一层字段。每个读数组件只读取指定的一个键。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| 初始字段 | `count、notes` | 前者记录计数，后者记录备注被修改的次数，初始都为 0。 |
| 写入对象 | `reactive 对象` | 每次只修改一个字段，相同值不触发该字段的更新。 |
| 读取字段 | `子组件渲染时读取 state[key]` | 两处输出分别观察 count 和 notes，卸载时释放各自订阅。 |

## 类型定义

用 reactive() 生成可被外部写入的状态，在展示组件中只读取所需字段。

```ts
// #region signature
declare const state: { count: number, notes: number }
// #endregion signature
```

## 用法示例

### 只订阅当前组件需要的字段

```ts
// #region usage
const state = reactive({ count: 0, notes: 0 })
const CountView = defineComponent({
  setup: () => () => h('output', state.count),
})
// CountView 的渲染函数只读取 count，因此不会跟踪 notes。
// #endregion usage
```

<!-- #region edges -->

## 边界条件

写入和当前值 Object.is 相等时不发送通知。订阅组件卸载后清理监听。

<!-- #endregion edges -->

## 实现提示

把 reactive 对象传入两个独立的读取位置。每个子组件在自己的渲染函数里读取所需字段，避免让共同的父组件订阅两个字段。

<!-- #region further -->

## 进阶

支持嵌套属性和删除操作，并设计订阅作用域在读取字段改变时的行为。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 15。编辑 `ProxyState.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/15/ProxyState.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
