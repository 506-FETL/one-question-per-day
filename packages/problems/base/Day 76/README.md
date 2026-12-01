# 查找严格大于目标的最小值

## 题目描述

从排序已知的列表中跳到用户输入之后的下一档数值。相等的元素都需要跳过。

## 要求

1. 返回严格大于目标的最小值。
2. 找不到时返回 undefined。
3. 时间复杂度为 O(log n)。

## 函数签名

```ts
export function findJustLarger(_values: readonly number[], _target: number): number | undefined {
  // 在这里完成实现
}
```

## 示例

```js
findJustLarger([3, 6, 6, 10], 6) // 10
findJustLarger([3, 6, 6, 10], 5) // 6
findJustLarger([3, 6], 6) // undefined
```

## 提示

在二分区间中，把所有小于等于目标的值划到左侧。最终左端点就是答案的位置。

## 进阶

同时给出该值第一次出现的位置，扩展为可在区间内查询。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
