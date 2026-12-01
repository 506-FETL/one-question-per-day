<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 跳过首次挂载，在依赖变化后执行副作用

## 题目描述

数量一旦被修改就要产生一条更新记录，初始的 0 不计为修改。请让副作用跳过首次挂载，只在依赖真正变化后写下最新结果。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

改变数量，对照当前值和最近一次更新记录。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 打开页面 | 数量为 0，显示「尚无更新记录」 | 首次挂载只建立比较基准 |
| 点一次「加 1」 | 数量 1，记录为「结果已更新为 1」 | 第一次真实变化触发副作用 |
| 再点一次并切换到其他题再返回 | 先记录 2，重新进入时恢复初始状态 | 清理与记录均归当前实例 |

<!-- #endregion steps -->

## 接口与行为

支持返回清理函数。下一次执行前或卸载时运行上一次的清理。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| 依赖 | `source: WatchSource<T>` | 挂载时只记录初值，后续变化触发回调。 |
| 回调 | `effect(value)` | effect 执行后可返回一个清理函数。 |
| 清理 | `() => void` | 在下一次真实更新前和卸载时，释放上一次建立的资源。 |

## 类型定义

```ts
// #region signature
declare function useUpdateEffect<T>(source: WatchSource<T>, effect: (value: T) => void | (() => void)): void
// #endregion signature
```

## 用法示例

### 只在值发生变化后记录

```ts
// #region usage
const count = ref(0)
useUpdateEffect(count, value => console.log(value))
count.value = 1
// 初始不记录。监听器在 count 更新后记录 1。
// #endregion usage
```

<!-- #region edges -->

## 边界条件

相同的值不会触发新的更新记录。副作用若返回清理函数，应在下次实际执行前以及最终卸载时清理其资源。

<!-- #endregion edges -->

## 实现提示

通过默认的非立即 watch 监听来源。用户回调可能返回释放函数，将它交给当前 watch 回调的 onCleanup。

<!-- #region further -->

## 进阶

加入多来源监听，并验证依赖没变、依赖变化、卸载三种情况下的清理次数。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 18。编辑 `UpdateEffect.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/18/UpdateEffect.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
