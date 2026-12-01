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
declare function reorder<T>(values: T[], destination: number[]): T[]
```

## 示例

```js
const letters = ['a', 'b', 'c']
const target = [2, 0, 1]

reorder(letters, target) // ['b', 'c', 'a']
letters // ['b', 'c', 'a']，原数组已改变
target // [0, 1, 2]
```

### 目标下标是写入位置

原下标 0 的 a 要去位置 2，原下标 1 的 b 去位置 0，原下标 2 的 c 去位置 1，所以读回的是 b、c、a。按目标数组逐项读取源值会得到相反的排列。

## 边界自测

输入保证目标数组恰好是 0 到 n−1 的排列。交换完成时目的数组应恢复为顺序下标；若一项本来就在最终位置，必须能直接越过。

## 提示

把每个目标下标视为从当前索引指向下一索引的边。交换值的同时更新指令，每次交换至少固定一个位置。

## 进阶

在目标下标数组只读时设计另一种方法，比较额外空间与修改次数。

## 动手练习

在本题目录填写 `reorder.js`，或在 `ts/reorder.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 51/reorder.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 51/ts/reorder.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
