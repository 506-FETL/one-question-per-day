# 在含重复值的数组中定位首次出现

## 题目描述

升序列表可能有几个相同的键，调用方需要把光标跳到该组的第一项。

## 要求

1. 返回目标值首次出现的位置，找不到返回 -1。
2. 数组允许重复值，不应逐个检查重复段。
3. 时间复杂度为 O(log n)。

## 函数签名

```ts
declare function firstIndex(values: readonly number[], target: number): number
```

## 示例

```js
firstIndex([2, 3, 3, 3, 8], 3) // 1
firstIndex([2, 3, 3, 3, 8], 4) // -1
```

### 命中后为什么继续向左

在 [2, 3, 3, 3, 8] 中直接命中下标 2 的 3 只说明找到了一个匹配项。继续缩小左半段，直到确定下标 1 左侧的元素均小于 3，才得到首次出现位置。

## 边界自测

用 [3, 3] 找 3 应得到 0，用同一数组找 2 应得到 -1。后一个例子的插入点同样是 0，所以还须检查该位置是否真的等于目标。

## 提示

找到第一个不小于目标的位置后，检查其值是否真的相等。

## 进阶

返回首尾下标以及重复项数量，验证数组开头和结尾的重复段。

## 动手练习

在本题目录填写 `firstIndex.js`，或在 `ts/firstIndex.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 73/firstIndex.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 73/ts/firstIndex.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
