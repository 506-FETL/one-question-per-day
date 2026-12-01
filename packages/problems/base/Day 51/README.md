# 按目标下标原地重排数组

## 题目描述

一个列表的重排指令已给出每个元素的目标位置。现在要求复用原数组，避免为了重排再开辟一个等长数组。

destination[i] 表示第 i 个元素要移到的位置，destination 为完整排列。原地修改两组数组，把 destination 恢复成自然下标，避免额外分配等长数组。

## 要求

1. destination 为从 0 到 n - 1 的一个排列，长度与值数组相同。
2. 修改原数组并返回该引用，同时把 destination 变成自然下标。
3. 不要分配与输入同长度的临时数组。

## 函数签名

```ts
export function reorder<T>(values: T[], destination: number[]): T[] {
  // 在这里完成实现
}
```

## 示例

```js
const letters = ['a', 'b', 'c']
const target = [2, 0, 1]

reorder(letters, target) // ['b', 'c', 'a']
letters // ['b', 'c', 'a']，原数组已改变
target // [0, 1, 2]
```

## 提示

把每个目标下标视为从当前索引指向下一索引的边。交换值的同时更新指令，每次交换至少固定一个位置。

## 进阶

在目标下标数组只读时设计另一种方法，比较额外空间与修改次数。

## 文件说明

- JavaScript 练习填写 `reorder.js`，运行 `reorder.spec.js`。
- TypeScript 练习填写 `ts/reorder.ts`，运行 `ts/reorder.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
