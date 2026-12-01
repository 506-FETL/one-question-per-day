<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 从异步回调查询组件是否仍挂载

## 题目描述

子组件内的任务会在 500 ms 后完成。等待期间用户可以关闭它，甚至重新打开一个新实例。请提供查询函数，让异步回调在写结果前确认自己所属的实例仍然挂载。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

在任务结束前隐藏子组件，再重新打开。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 点击「执行异步任务」并等待 | 先显示等待中，随后显示已完成 | 实例仍在时允许提交 |
| 再次执行，500 ms 内点「切换子组件」隐藏 | 任务按钮消失 | 旧任务即使返回也不能写入视图 |
| 重新显示子组件 | 按钮回到初始状态 | 新实例不会收到旧实例的完成消息 |

<!-- #endregion steps -->

## 接口与行为

返回值为函数。挂载完成后返回 true，卸载后返回 false。函数引用在组件实例存活期间保持稳定。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| useIsMounted | `() => () => boolean` | 为当前实例提供一个可重复调用的查询函数。 |
| isMounted() | `boolean` | 在回调即将写入时查询；实例卸载后返回 false。 |
| 异步结果 | `500 ms 后到达` | 回调不能把旧实例的完成状态写到新实例。 |

## 类型定义

```ts
// #region signature
declare function useIsMounted(): () => boolean
// #endregion signature
```

## 用法示例

### 异步结束时检查挂载状态

```ts
// #region usage
const result = ref('')
const isMounted = useIsMounted()
async function start() {
  const value = await Promise.resolve('已完成')
  if (isMounted())
    result.value = value
}
// #endregion usage
```

<!-- #region edges -->

## 边界条件

判断以调用时的状态为准。每个实例各自维护挂载状态。

<!-- #endregion edges -->

## 实现提示

在 onMounted 和 onUnmounted 更新本实例的标志。把读取操作留到定时器回调中，不能把启动时的布尔值直接带到 500 ms 之后。

<!-- #region further -->

## 进阶

对比检查挂载状态和使用 AbortController 主动取消请求的适用场景。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 16。编辑 `IsMounted.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/16/IsMounted.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
