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
export function memo<A extends unknown[], R>(fn: (this: unknown, ...args: A) => R, resolver?: (this: unknown, ...args: A) => unknown): (this: unknown, ...args: A) => R {
  // 在这里完成实现
}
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

## 提示

用多层 Map 逐个存放键。给结果另设一个专用键，避免把真实参数和缓存值混淆。

## 进阶

为缓存增加大小限制或淘汰策略，并明确何时回收以对象为键的条目。

## 文件说明

- JavaScript 练习填写 `memo.js`，运行 `memo.spec.js`。
- TypeScript 练习填写 `ts/memo.ts`，运行 `ts/memo.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
