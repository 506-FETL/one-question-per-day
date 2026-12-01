# 查找严格大于目标的最小值

## 题目描述

从排序已知的列表中跳到用户输入之后的下一档数值。相等的元素都需要跳过。

## 要求

1. 返回严格大于目标的最小值。
2. 找不到时返回 undefined。
3. 时间复杂度为 O(log n)。

## 函数签名

```ts
declare function findJustLarger(values: readonly number[], target: number): number | undefined
```

## 示例

```js
findJustLarger([3, 6, 6, 10], 6) // 10
findJustLarger([3, 6, 6, 10], 5) // 6
findJustLarger([3, 6], 6) // undefined
```

### 在已有档位中向上取一档

给 [3, 6, 6, 10] 和目标 6，越过整个相等段后的第一个值是 10。若目标改成 5，第一个严格更大的值则是 6，即使它出现了两次也只返回一个数。

## 边界自测

当目标小于最小项，应得到第一项；当目标等于最大项，应得到 undefined。尤其要区分「不存在」和合法的返回值 0。

## 提示

在二分区间中，把所有小于等于目标的值划到左侧。最终左端点就是答案的位置。

## 进阶

同时给出该值第一次出现的位置，扩展为可在区间内查询。

## 动手练习

在本题目录填写 `findJustLarger.js`，或在 `ts/findJustLarger.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 76/findJustLarger.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 76/ts/findJustLarger.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
