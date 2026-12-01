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
declare function curry<A extends unknown[], R>(fn: (...args: A) => R): Curried<A[number], R>
```

## 示例

```js
const calculate = (price, discount, tax) => price * discount + tax
const discounted = curry(calculate)(100, 0.8)

discounted(5) // 85
discounted(15) // 95，两次调用共用已经确定的原价和折扣
```

### 为什么同一个折扣可以报价两次

原函数声明了三个形参。收到 100 和 0.8 时只确定了两个位置，中间结果仍可调用。第一次补 5 算出 85，第二次从同一个中间结果补 15 算出 95；第一次报价不能把税额留在第二次报价里。

## 边界自测

在两批参数中间插入一次空调用，应当仍缺同样数量的参数。若原函数读取 this，把最后一批参数通过 call 交给它，核对读取的是这一次的接收者。

## 提示

每次调用都用新的数组拼接之前保存的参数。用原函数的 length 判断什么时候可以执行。

## 进阶

允许调用方显式传入所需参数数量，观察默认参数和剩余参数对 Function.length 的影响。

## 动手练习

在本题目录填写 `curry.js`，或在 `ts/curry.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 27/curry.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 27/ts/curry.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
