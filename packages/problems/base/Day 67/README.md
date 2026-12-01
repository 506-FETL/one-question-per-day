# 将元素插入已有序的前缀

## 题目描述

把数组划分为已排序的左半边和待处理的右半边。每次从右侧取一个值，插入正确位置。

## 要求

1. 从小到大、原地排序。
2. 允许重复值，相同值之间保持相对顺序。
3. 支持空数组和单个值的输入。

## 函数签名

```ts
declare function insertionSort(values: number[]): number[]
```

## 示例

```js
insertionSort([9, 5, 1, 5]) // [1, 5, 5, 9]
insertionSort([3]) // [3]
```

### 有序前缀如何增长

处理 [9, 5, 1, 5] 时，第一个 5 插到 9 前，前缀变成 [5, 9]。读到 1 后，先右移 9 和 5，再把 1 放进空位。最后一个 5 应插到已有 5 后。

## 边界自测

在右移前保存待插入值，否则移动时会覆盖它。空数组、单项数组和全部相等的数组都应按原引用返回，已有的相对次序保持不变。

## 提示

暂存要插入的值，把前缀里严格大于它的元素向右移一格，最后写入空位。

## 进阶

实现二分查找插入位置的版本，比较查找次数和总体移动次数。

## 动手练习

在本题目录填写 `insertionSort.js`，或在 `ts/insertionSort.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 67/insertionSort.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 67/ts/insertionSort.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
