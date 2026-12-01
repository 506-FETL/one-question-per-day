<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 实现可加减的计数器

## 题目描述

给记分牌做两个按钮。打开时比分是 0，按一次「加 1」就多一分，按一次「减 1」就少一分。两队拉开负分时仍要显示真实数值。你要补的是组件内计数的保存和更新。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

交替加减，观察中间的比分。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 从 0 点「减 1」 | 显示 -1 | 没有把 0 当作下限 |
| 再连续点两次「加 1」 | 依次显示 0、1 | 每一次点击都以上一次的结果为起点 |
| 用 Tab 聚焦减分按钮，再按 Enter | 显示 0 | 原生按钮的键盘操作同样有效 |

<!-- #endregion steps -->

## 接口与行为

初始值为 0，两种按钮分别让当前值加 1 和减 1，显示即时更新。给按钮设置明确的名称。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| 当前分数 | `number` | 新实例从 0 开始，可以降到负数。 |
| 加 1、减 1 | `click` | 每触发一次只改变一分。 |
| 结果区 | `output` | 更新后读到当前分数。 |

## 类型定义

无参数组件，初始值来自 ref(0)。

```ts
// #region signature
declare const count: Ref<number>
// #endregion signature
```

## 用法示例

### 交互状态

```ts
// #region usage
const count = ref(0)
const increase = () => { count.value++ }
const decrease = () => { count.value-- }
// 模板在按钮事件中调用 increase 或 decrease
// #endregion usage
```

<!-- #region edges -->

## 边界条件

允许负数。快速连续点击也应累计每次变化。

<!-- #endregion edges -->

## 实现提示

两个事件处理函数应修改同一份 ref，模板读取它的值；每个计分牌在 setup 中创建自己的计数。

<!-- #region further -->

## 进阶

增加重置按钮，再支持可配置的步长和上下限。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 03。编辑 `Counter.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/03/Counter.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
