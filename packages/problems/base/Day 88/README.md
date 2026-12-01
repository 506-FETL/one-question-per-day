# 把两份升序列表合成一份

## 题目描述

两个数据源各自返回了按时间排列的记录值。再次对全部数据排序会浪费输入已经有序的信息。

## 要求

1. 返回新的升序数组，不修改输入。
2. 保留重复值，结果长度等于两份输入长度之和。
3. 总比较次数应为线性级。

## 函数签名

```ts
declare function mergeSorted(left: readonly number[], right: readonly number[]): number[]
```

## 示例

```js
mergeSorted([1, 5, 5], [2, 5, 9]) // [1, 2, 5, 5, 5, 9]
mergeSorted([], [-2, 0]) // [-2, 0]
```

### 两支游标如何处理相等值

左表 [1, 5, 5] 和右表 [2, 5, 9] 先后贡献 1、2。遇到相等的两个 5 时只推进其中一支游标，另一项仍有机会输出，因此最终会保留三个 5。

## 边界自测

当一侧率先耗尽，另一侧剩余项已经有序，可直接接到尾部。空表与非空表合并时仍要返回新数组，之后修改结果不应改动输入数组。

## 提示

同时维护两边各一个位置，每次拿较小的一项，最后追加尚未取完的一侧。

## 进阶

扩展成合并 K 个已经排序的输入迭代器，避免构造所有中间数组。

## 动手练习

在本题目录填写 `mergeSorted.js`，或在 `ts/mergeSorted.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 88/mergeSorted.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 88/ts/mergeSorted.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
