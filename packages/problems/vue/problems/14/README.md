<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 为数组状态封装增删操作

## 题目描述

给列表编辑器加上追加和按位置删除两种操作，列表按加入顺序展示数字。初始内容为 2、6、9。相同数字可以出现多次，每次删除应只影响指定位置。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

追加数字或删除第二项，对照列表顺序。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 点「删除第二项」 | 2、6、9 变成 2、9 | 删除的是下标 1 上的 6 |
| 点两次「添加 5」 | 依次为 2、9、5 和 2、9、5、5 | 重复值分别占一个位置 |
| 反复删除第二项直到只剩 2，再点一次 | 仍为 2 | 越界的删除不改变列表 |

<!-- #endregion steps -->

## 接口与行为

返回 value、push(item) 和 removeByIndex(index)。只有合法的整数下标才能删除，已有值的顺序保持不变。

| 参数或状态    | 类型                      | 行为                               |
| ------------- | ------------------------- | ---------------------------------- |
| initial       | `readonly T[]`            | 只作为初始值，不由后续操作直接修改 |
| push          | `(item: T) => void`       | 在当前列表末尾追加                 |
| removeByIndex | `(index: number) => void` | 只删除合法下标对应的一项           |

## 类型定义

```ts
// #region signature
declare function useArray<T>(initial: readonly T[]): {
  value: Ref<T[]>
  push: (item: T) => void
  removeByIndex: (index: number) => void
}
// #endregion signature
```

## 用法示例

### 合并多次列表更新

```ts
// #region usage
const { value, push, removeByIndex } = useArray([2, 6, 9])
removeByIndex(1)
push(5)
value.value // [2, 9, 5]
// #endregion usage
```

<!-- #region edges -->

## 边界条件

删除越界下标或负数时保持原列表。操作不修改传入的初始数组。

<!-- #endregion edges -->

## 实现提示

让 value 保存当前数组，操作时先检查整数下标及范围，再生成下一份数组。模板每次从同一个 ref 读取。

<!-- #region further -->

## 进阶

增加 replaceAt 和 clear，区分下标非法与目标元素为 undefined。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 14。编辑 `ArrayState.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/14/ArrayState.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
