# 在单调发布记录中定位首个故障

## 题目描述

软件发布版本按时间编号。回归一旦出现，后续版本均受影响，系统只提供逐个版本检查接口。

给定 isBad(version)，返回一个函数，在 1 到 n 中寻找第一个有问题的版本。某版本出错后，其后的版本都出错，没有故障则返回 -1。

## 要求

1. 不应调用 isBad 查询区间外的版本。
2. 故障状态具有单调性，查询次数应随 n 对数增长。
3. 没有故障或者 n 为 0 时返回 -1。

## 函数签名

```ts
declare function firstBad(isBad: (version: number) => boolean): (n: number) => number
```

## 示例

```js
const find = firstBad(version => version >= 5)

find(8) // 5
find(4) // -1
firstBad(() => true)(1) // 1
```

### 如何确认找到的是第一版

版本 1 至 8 中，从 5 起均故障。查询 4 正常只能排除 1 至 4；查询 6 故障时仍要保留 5。最终需要同时满足「本版故障」与「没有更早故障版」。

## 边界自测

用会记录实参的 isBad 自测：n 为 0 时直接得到 -1，回调一次也不应执行。全为正常的版本同样得到 -1，不能为了确认越界再查询 n+1。

## 提示

用半开区间保存候选范围。中点出错时保留它和左侧，中点正常时排除它和左侧。

## 进阶

若 isBad 需要发网络请求，设计异步版本，并计算最坏情况下的请求次数。

## 动手练习

在本题目录填写 `firstBad.js`，或在 `ts/firstBad.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 36/firstBad.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 36/ts/firstBad.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
