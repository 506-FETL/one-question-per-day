<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 读取上一次的值

## 题目描述

数量控件除了本次的值，还要显示上一次更新前的值。第一次打开没有历史值；从 0 增到 1 时，上一次应是 0。请让调用方在同一个视图中读到这两个时刻的值。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

逐次增加数值，对照同一行里的两次读数。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 第一次进入 | 当前 0，上次无 | 初次没有历史，0 本身是有效值 |
| 点击「加 1」 | 当前 1，上次 0 | 历史必须落后当前值一次 |
| 再点一次 | 当前 2，上次 1 | 只需要记住最近一次变化 |

<!-- #endregion steps -->

## 接口与行为

初始的历史值为 undefined，当前值更新后可以读取先前值。返回的值保持原类型。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| 输入值 | `Ref<T>` | 当前需要记录的值。 |
| 历史值 | `Ref<T 或 undefined>` | 首次为 undefined，输入变化后保存变化前的值。 |
| 相同输入 | `无变化` | 一次无关更新不应把当前值误当成上次的值。 |

## 类型定义

```ts
// #region signature
declare function usePrevious<T>(value: Ref<T>): Ref<T | undefined>
// #endregion signature
```

## 用法示例

### 对照当前值和历史值

```ts
// #region usage
const count = ref(0)
const previous = usePrevious(count)
count.value = 5
await nextTick()
previous.value // 0
// #endregion usage
```

<!-- #region edges -->

## 边界条件

同一值的重复赋值不产生新的历史值。对象按引用记录。

<!-- #endregion edges -->

## 实现提示

监听来源的变化，使用回调给出的 oldValue。返回可响应的历史引用，并把首次没有历史的状态显式表示为 undefined。

<!-- #region further -->

## 进阶

将引用比较抽成可配置的比较函数，检查 NaN 和正负零。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 07。编辑 `Previous.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/07/Previous.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
