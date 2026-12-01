# 缓存同一接收者和参数的运算结果

## 题目描述

一个昂贵函数可能被连续用相同参数调用。缓存要能区分对象引用和调用接收者，避免不同对象得到错误的共享结果。

实现 memo(fn, resolver?)。默认按 this 和逐个参数的身份比较缓存键，可用 resolver 将参数归并成一个键。

## 要求

1. 默认键由 this 和参数组成，对象按照引用区分。
2. 给出 resolver 后，使用它的结果替换参数序列作为键。
3. undefined 也可以作为成功结果缓存。原函数抛错不缓存错误。

## 函数签名

```ts
declare function memo<A extends unknown[], R>(fn: (this: unknown, ...args: A) => R, resolver?: (this: unknown, ...args: A) => unknown): (this: unknown, ...args: A) => R
```

## 示例

```js
const calls = []
const calculate = memo((a, b) => {
  calls.push([a, b])
  return a + b
})

calculate(2, 9) // 11
calculate(2, 9) // 11
calls // [[2, 9]]
```

### 值相同与键相同

先调用 calculate(2, 9)，再以相同接收者和参数调用一次，两次都返回 11，原函数的调用记录只有一条。交换参数位置后得到相同的和，但应再执行一次。

## 边界自测

让原函数成功返回 undefined，连续调用两次仍只计算一次。再把缓存函数分别作为两个对象的方法调用，即使参数相同，也应为两个接收者独立计算。

## 提示

用多层 Map 逐个存放键。给结果另设一个专用键，避免把真实参数和缓存值混淆。

## 进阶

为缓存增加大小限制或淘汰策略，并明确何时回收以对象为键的条目。

## 动手练习

在本题目录填写 `memo.js`，或在 `ts/memo.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 40/memo.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 40/ts/memo.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
