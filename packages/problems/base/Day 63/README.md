# 在升序无重复数组中二分查找

## 题目描述

列表按从小到大排列且不存在重复项，需要快速确定各个数值是否出现以及所在位置。

## 要求

1. 找到时返回从 0 开始的下标，否则返回 -1。
2. 不使用 indexOf 或线性遍历。
3. 空数组直接返回 -1。

## 函数签名

```ts
declare function binarySearch(values: readonly number[], target: number): number
```

## 示例

```js
binarySearch([2, 5, 9, 17], 9) // 2
binarySearch([2, 5, 9, 17], 8) // -1
binarySearch([], 2) // -1
```

### 窗口里还有没有目标

在 [2, 5, 9, 17] 中寻找 8，看到 5 后可舍弃它及左侧，看到 9 后可舍弃它及右侧。最后上下界错开说明没有命中，不能返回最接近的 9。

## 边界自测

用只有一个元素的数组分别查找该值、较小值和较大值。应依次得到 0、-1、-1。检查最后剩下的一个位置能发现把闭区间误写成开区间的问题。

## 提示

比较中点后只保留可能包含目标的那半边。区间每轮至少缩小一个位置。

## 进阶

支持自定义比较器，从对象列表中按指定字段查找对应元素。

## 动手练习

在本题目录填写 `binarySearch.js`，或在 `ts/binarySearch.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 63/binarySearch.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 63/ts/binarySearch.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
