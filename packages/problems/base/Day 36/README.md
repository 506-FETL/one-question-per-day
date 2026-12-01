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
export function firstBad(isBad: (version: number) => boolean): (n: number) => number {
  // 在这里完成实现
}
```

## 示例

```js
const find = firstBad(version => version >= 5)

find(8) // 5
find(4) // -1
firstBad(() => true)(1) // 1
```

## 提示

用半开区间保存候选范围。中点出错时保留它和左侧，中点正常时排除它和左侧。

## 进阶

若 isBad 需要发网络请求，设计异步版本，并计算最坏情况下的请求次数。

## 文件说明

- JavaScript 练习填写 `firstBad.js`，运行 `firstBad.spec.js`。
- TypeScript 练习填写 `ts/firstBad.ts`，运行 `ts/firstBad.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
