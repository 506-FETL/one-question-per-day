# 把函数变成可分批传参的函数

## 题目描述

一个定价函数需要商品原价、会员折扣和税率。调用方已经有折扣参数，但税率要等地址选择后才知道，可以先保存已知参数。

实现 curry(fn)。累计收到至少 fn.length 个参数时调用 fn。一次可以传多个参数，空调用不增加参数。

## 要求

1. 分批调用可以混合使用一项和多项参数。
2. 中途调用不能提前执行原函数，也不能修改已经产生的分支。
3. 用最后一次调用的接收者执行原函数，并用原函数的返回值结束。

## 函数签名

```ts
type Curried<T, R> = (...args: T[]) => R | Curried<T, R>

export function curry<A extends unknown[], R>(fn: (...args: A) => R): Curried<A[number], R> {
  // 在这里完成实现
}
```

## 示例

```js
const calculate = (price, discount, tax) => price * discount + tax
const discounted = curry(calculate)(100, 0.8)

discounted(5) // 85
discounted(15) // 95，两次调用共用已经确定的原价和折扣
```

## 提示

每次调用都用新的数组拼接之前保存的参数。用原函数的 length 判断什么时候可以执行。

## 进阶

允许调用方显式传入所需参数数量，观察默认参数和剩余参数对 Function.length 的影响。

## 文件说明

- JavaScript 练习填写 `curry.js`，运行 `curry.spec.js`。
- TypeScript 练习填写 `ts/curry.ts`，运行 `ts/curry.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
