# 查找严格小于目标的最大值

## 题目描述

在价格表里找比用户预算严格低一档的数字。数组可能重复，预算本身也不一定出现在表里。

## 要求

1. 返回值必须严格小于目标。
2. 找不到符合条件的值时返回 undefined。
3. 时间复杂度为 O(log n)。

## 函数签名

```ts
declare function findJustSmaller(values: readonly number[], target: number): number | undefined
```

## 示例

```js
findJustSmaller([3, 6, 6, 10], 6) // 3
findJustSmaller([3, 6, 6, 10], 9) // 6
findJustSmaller([3, 6], 3) // undefined
```

### 在已有档位中向下取一档

给可选档位 [3, 6, 6, 10] 和目标 6，两个等于 6 的值都要排除，剩余较小值中最大的为 3。目标换成 9 时，两个 6 都可作为候选，返回数值 6。

## 边界自测

目标小于或等于最小项、以及空数组，都应得到 undefined。目标大于最大项时应得到最后一项。返回的是元素值，例如 3，而非它的下标 0。

## 提示

第一个大于等于目标的元素划定右边界，前一个元素就是符合条件的最大值。

## 进阶

在比较器返回 0 但对象不同的场景中实现该函数，保留对象引用。

## 动手练习

在本题目录填写 `findJustSmaller.js`，或在 `ts/findJustSmaller.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 75/findJustSmaller.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 75/ts/findJustSmaller.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
