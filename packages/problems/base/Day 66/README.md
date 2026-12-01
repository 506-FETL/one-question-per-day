# 用相邻交换完成冒泡排序

## 题目描述

给定无序数字列表，通过相邻比较和交换将其排序。外层每轮至少固定一个末尾元素。

## 要求

1. 从小到大排序，修改原数组并返回它。
2. 遇到相等元素不交换。
3. 一轮没有交换时提前结束。

## 函数签名

```ts
declare function bubbleSort(values: number[]): number[]
```

## 示例

```js
const values = [4, 2, 2, -1]
bubbleSort(values) // [-1, 2, 2, 4]
values // [-1, 2, 2, 4]，已经原地修改
```

### 一轮交换确定一个末位

从 [4, 2, 2, -1] 开始，第一轮中 4 依次越过 2、2、-1，数组变成 [2, 2, -1, 4]。下一轮无需再比较已就位的 4。

## 边界自测

对已经升序的数组应能在一轮无交换后结束。比较相等的邻居时保留顺序；调用前保存数组引用，结束后用 === 检查返回值指向同一数组。

## 提示

每次内层比较后一项，把较大的值逐步推到右边界。下一轮缩短右边界。

## 进阶

使用对象和比较器验证稳定性，比较接近有序与逆序输入的比较次数。

## 动手练习

在本题目录填写 `bubbleSort.js`，或在 `ts/bubbleSort.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 66/bubbleSort.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 66/ts/bubbleSort.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
