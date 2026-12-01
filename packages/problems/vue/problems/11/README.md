<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 在组件挂载时运行副作用

## 题目描述

子组件挂载时建立一份资源，移除时释放它。练习用「挂载」和「清理」两种日志代替真实订阅，便于核对每次建立是否都找得到对应的释放。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

显示、隐藏子组件两次，按顺序读日志。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 首次进入 | 子组件隐藏，日志尚为空 | 建立父组件不会分配子组件资源 |
| 点「切换子组件」显示，再点一次隐藏 | 记录中每次挂载都能找到对应清理 | 子组件消失后没有活动资源 |
| 再次显示子组件 | 末尾出现新的挂载记录 | 新实例拥有自己的一份资源 |

<!-- #endregion steps -->

## 接口与行为

接收一个回调，可返回清理函数。组件的普通状态更新不重启副作用。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| setup | `() => void 或返回清理函数` | 在子组件挂载后调用一次，开发环境的挂载检查见实现提示。 |
| 清理函数 | `() => void` | 当前实例释放时执行，与建立资源的那次调用对应。 |
| 重复渲染 | `同一实例` | 普通更新不重复登记资源。 |

## 类型定义

```ts
// #region signature
declare function useEffectOnce(effect: () => void | (() => void)): void
// #endregion signature
```

## 用法示例

### 注册和清理资源

```ts
// #region usage
const handleKeydown = (event: KeyboardEvent) => console.log(event.key)
useEffectOnce(() => {
  document.addEventListener('keydown', handleKeydown)
  return () => document.removeEventListener('keydown', handleKeydown)
})
// 组合式函数在 onMounted 建立资源，在 onBeforeUnmount 清理。
// #endregion usage
```

<!-- #region edges -->

## 边界条件

组件实例各自管理资源。连续显示、隐藏两轮后，每份已经建立的资源都应被释放。

<!-- #endregion edges -->

## 实现提示

在 onMounted 调用注册函数，把它返回的释放函数保存在当前实例，在 onBeforeUnmount 调用。一次显示再隐藏的日志顺序为「挂载、清理」。

<!-- #region further -->

## 进阶

综合测试事件监听、计时器和订阅三种资源，确认卸载后没有残留。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 11。编辑 `EffectOnce.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/11/EffectOnce.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
