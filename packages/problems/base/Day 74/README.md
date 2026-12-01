# 在含重复值的数组中定位末次出现

## 题目描述

筛选条件命中多个相邻元素时，希望直接定位到该组结尾，而不逐项浏览。

## 要求

1. 返回目标最后出现的下标，缺失返回 -1。
2. 输入为升序数组，允许重复。
3. 使用 O(log n) 时间。

## 函数签名

```ts
declare function lastIndex(values: readonly number[], target: number): number
```

## 示例

```js
lastIndex([0, 2, 2, 2, 7], 2) // 3
lastIndex([0, 2, 2, 2, 7], 6) // -1
```

### 越过整段相等值

在 [0, 2, 2, 2, 7] 中查找 2 时，第一个严格大于 2 的位置是 4。退一步到下标 3，才是最后一项 2。直接返回第一次命中的中点会把重复段截短。

## 边界自测

目标若正是最大值，右边界可以到达数组长度。若目标夹在两个已有值之间，边界前一项仍可能小于目标，此时应返回 -1。

## 提示

搜索第一个严格大于目标的位置，向左一格便得到最后一个可能相等的位置。

## 进阶

结合首次出现的位置，计算目标在索引区间 [start, end) 内的出现次数。

## 动手练习

在本题目录填写 `lastIndex.js`，或在 `ts/lastIndex.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 74/lastIndex.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 74/ts/lastIndex.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
