# 在无序数组中找出第 k 大元素

## 题目描述

只需要成绩榜的第 k 个排名，无需确定所有名次。请找出这个位置的值。

## 要求

1. k 从 1 开始，相同值分别计入排名。
2. 不用对整个输入排序，不修改原数组。
3. k 非整数或在有效范围之外时抛出 RangeError。

## 函数签名

```ts
declare function kthLargest(values: readonly number[], k: number): number
```

## 示例

```js
kthLargest([4, 10, 2, 5, 10], 2) // 10
kthLargest([4, 10, 2, 5, 10], 3) // 5
```

### 排名会把重复值算几次

给 [4, 10, 2, 5, 10] 标上从大到小的名次，两项 10 分别占第一、第二名，5 是第三名。选取基准后，只需继续检查包含目标名次的那组。

## 边界自测

k 取 1 应得到最大值，取数组长度应得到最小值。k 为 0、小数或超过长度应抛出 RangeError，查找结束后输入元素顺序应保持原样。

## 提示

将目标转成升序的零基下标。每轮按基准值三路划分，仅继续处理目标所在分区。

## 进阶

改用固定大小的最小堆，实现从无法一次读取全量数据的输入流中查询前 k 项。

## 动手练习

在本题目录填写 `kthLargest.js`，或在 `ts/kthLargest.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 70/kthLargest.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 70/ts/kthLargest.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
