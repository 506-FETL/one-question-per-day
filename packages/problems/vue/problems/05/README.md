<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 判断是否仍在首次渲染

## 题目描述

欢迎语只在组件第一次出现在页面时使用，后续更新显示常规文案。请记录当前实例是否已经提交过首次渲染。页面提供一个无关的计数按钮，让你能主动制造第二次和第三次渲染。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

点「更新」触发一次渲染，查看阶段文字。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 第一次进入页面 | 显示「首次」，按钮计数为 0 | 记录挂载本身不应引发第二次渲染 |
| 点击「更新」两次 | 显示「已更新」，按钮计数变为 2 | 一旦更新过就不会再回到首次 |
| 换到别的题目再返回 | 重新显示「首次」 | 重新挂载会创建新的实例 |

<!-- #endregion steps -->

## 接口与行为

每个组件实例单独记忆状态，判断操作本身不触发额外渲染。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| 首次渲染 | `isFirstRender()` | 本实例第一次渲染读到 true。 |
| 后续渲染 | `boolean` | 按钮触发下一次更新后读到 false，读取本身不触发更新。 |
| 重新进入 | `新实例` | 初始标记与之前实例独立。 |

## 类型定义

setup 内提供 isFirstRender(): boolean，读取当前实例的挂载标志。

```ts
// #region signature
declare function isFirstRender(): boolean
// #endregion signature
```

## 用法示例

### 判断首次渲染

```ts
// #region usage
let mounted = false
onMounted(() => { mounted = true })
const firstRender = () => !mounted
// 在后续渲染中调用 firstRender() 得到 false
// #endregion usage
```

<!-- #region edges -->

## 边界条件

重新挂载会恢复首次状态，其他实例更新不会影响当前实例。

<!-- #endregion edges -->

## 实现提示

在 setup 内保留普通布尔值，在 onMounted 中标记。模板每次渲染时调用判断函数，其他渲染依赖负责触发更新。

<!-- #region further -->

## 进阶

观察严格模式、重新挂载以及同一页面两个实例的行为。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 05。编辑 `FirstRender.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/05/FirstRender.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
