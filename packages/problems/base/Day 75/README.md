# 查找严格小于目标的最大值

## 题目描述

在价格表里找比用户预算严格低一档的数字。数组可能重复，预算本身也不一定出现在表里。

## 要求

1. 返回值必须严格小于目标。
2. 找不到符合条件的值时返回 undefined。
3. 时间复杂度为 O(log n)。

## 函数签名

```ts
export function findJustSmaller(_values: readonly number[], _target: number): number | undefined {
  // 在这里完成实现
}
```

## 示例

```js
findJustSmaller([3, 6, 6, 10], 6) // 3
findJustSmaller([3, 6, 6, 10], 9) // 6
findJustSmaller([3, 6], 3) // undefined
```

## 提示

第一个大于等于目标的元素划定右边界，前一个元素就是符合条件的最大值。

## 进阶

在比较器返回 0 但对象不同的场景中实现该函数，保留对象引用。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
