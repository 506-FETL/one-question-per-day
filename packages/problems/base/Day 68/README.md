# 用基准值分区实现快速排序

## 题目描述

用基准值把无序数据划成两边，再分别处理。大量相同的值不应该在递归中反复分区。

## 要求

1. 返回新的升序数组，输入不变。
2. 分区时单独处理与基准相等的值。
3. 空数组、单元素数组和重复值均可处理。

## 函数签名

```ts
declare function quickSort(values: readonly number[]): number[]
```

## 示例

```js
const values = [9, 1, 4, 4, 3]
quickSort(values) // [1, 3, 4, 4, 9]
values // [9, 1, 4, 4, 3]
```

### 基准值出现多次怎么办

选择 4 为基准，输入 [9, 1, 4, 4, 3] 可分为 [1, 3]、[4, 4]、[9]。只需进一步排列左右两组，属于中间组的两个 4 都要进入结果。

## 边界自测

用 [4, 4, 4] 检查递归是否缩小问题，用单项数组检查返回引用。哪怕无须重排，结果也应是新数组，原数组可供调用方继续使用。

## 提示

将数据分成小于、等于和大于基准的三个区间。相等组保持原顺序，另外两组递归处理。

## 进阶

实现原地分区的版本，用随机基准降低最坏情况出现的概率。

## 动手练习

在本题目录填写 `quickSort.js`，或在 `ts/quickSort.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 68/quickSort.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 68/ts/quickSort.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
