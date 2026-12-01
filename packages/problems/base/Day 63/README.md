# 在升序无重复数组中二分查找

## 题目描述

列表按从小到大排列且不存在重复项，需要快速确定各个数值是否出现以及所在位置。

## 要求

1. 找到时返回从 0 开始的下标，否则返回 -1。
2. 不使用 indexOf 或线性遍历。
3. 空数组直接返回 -1。

## 函数签名

```ts
export function binarySearch(_values: readonly number[], _target: number): number {
  // 在这里完成实现
}
```

## 示例

```js
binarySearch([2, 5, 9, 17], 9) // 2
binarySearch([2, 5, 9, 17], 8) // -1
binarySearch([], 2) // -1
```

## 提示

比较中点后只保留可能包含目标的那半边。区间每轮至少缩小一个位置。

## 进阶

支持自定义比较器，从对象列表中按指定字段查找对应元素。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
