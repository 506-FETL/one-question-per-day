# 实现可链式追加的累加函数

## 题目描述

调用方希望像 sum(3)(7)(2) 一样继续追加金额。读取结果时又希望按普通数字比较，不另写 getValue 方法。

编写 sum(n)，每次调用返回一个新的累加函数。通过数值强制转换读取总和，不改变先前得到的函数。

## 要求

1. 每次传入数字产生新的累加函数，已创建的分支不受影响。
2. Number() 或一元加号可读取累加结果。
3. 支持 0 与负数。

## 函数签名

```ts
interface Chain {
  (value: number): Chain
  [Symbol.toPrimitive]: () => number
}

export function sum(total = 0): Chain {
  // 在这里完成实现
}
```

## 示例

```js
const base = sum(4)
Number(base(3)(-2)) // 5
Number(base) // 4
+sum(0)(8) // 8
```

## 提示

返回函数，同时给它实现数字转换时会调用的 Symbol.toPrimitive。每一步在闭包里保存当前累加值。

## 进阶

为 BigInt 设计单独版本，明确混用 number 和 bigint 时的行为。

## 文件说明

- JavaScript 练习填写 `sum.js`，运行 `sum.spec.js`。
- TypeScript 练习填写 `ts/sum.ts`，运行 `ts/sum.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
