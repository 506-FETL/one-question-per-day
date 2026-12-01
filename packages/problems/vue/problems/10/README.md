<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 等待输入稳定后再发布

## 题目描述

搜索框要让人马上看到输入的每个字，但只在停笔 350 ms 后才发布查询词。请保留即时值和稳定值，让结果区在输入过程中继续显示上一次已经发布的词。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

连续输入几个字，再停下观察结果。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 输入 a，停留至少 350 ms | 结果变为「稳定值：a」 | 一次完整静默期产生一次发布 |
| 在 350 ms 内连续改为 ab、abc | 输入框是 abc，稳定值暂时仍为 a | 后一次输入取代前一次待发布值 |
| 从最后一次输入再等 350 ms | 稳定值直接变成 abc | 期间无需短暂显示 ab |

<!-- #endregion steps -->

## 接口与行为

初次返回输入值，后续每次更新重新计时，等待结束后才发布最新值。签名保留泛型 T。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| value | `Ref<T>` | 输入框立即更新的值，支持字符串以外的类型。 |
| delay | `Ref<number>` | 从最近一次变更起等待的毫秒数。 |
| 返回值 | `Ref<T>` | 初始与输入相同，等待期内保留上次发布的值。 |

## 类型定义

```ts
// #region signature
declare function useDebounce<T>(value: Ref<T>, delay: Ref<number>): Ref<T>
// #endregion signature
```

## 用法示例

### 从稳定值发起查询

```ts
// #region usage
const keyword = ref('')
const stableKeyword = useDebounce(keyword, ref(350))
// 用 v-model 修改 keyword，在预览区显示 stableKeyword。
// #endregion usage
```

<!-- #region edges -->

## 边界条件

延迟更新重新开始等待。组件卸载取消尚未到期的更新。

<!-- #endregion edges -->

## 实现提示

v-model 更新即时值，watch 在来源或延时变化时重新安排发布。清理函数应撤销上一轮，避免卸载后仍写入结果。

<!-- #region further -->

## 进阶

提供 flush 和 cancel，验证卸载、延迟变化以及函数作为待防抖值的情况。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 10。编辑 `Debounce.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/10/Debounce.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
