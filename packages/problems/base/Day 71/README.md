# 只在第一次调用时执行函数

## 题目描述

初始化任务可能被几个入口同时调用。封装成一个函数，让多次调用复用第一次成功的结果。

## 要求

1. 原函数第一次成功后不再运行，包括返回 undefined 的情况。
2. 保存最初调用时的参数与 this。
3. 第一次调用抛错时允许再次尝试。

## 函数签名

```ts
declare function once<A extends unknown[], R>(fn: (this: unknown, ...args: A) => R): (this: unknown, ...args: A) => R
```

## 示例

```js
const calculate = once(value => value * 2)
calculate(4) // 8
calculate(9) // 8，原函数不再执行
```

### 首次成功与首次调用

假设初始化函数第一次抛错、第二次返回 0。包装后的第一次调用应把错误传出；第二次得到 0，第三次直接读到保存的 0。原函数实际执行了两次。

## 边界自测

把成功结果换成 undefined，仍然只能执行到第一次成功为止。不能把返回值是否为真当成「已经运行」的判断条件。

## 提示

保存执行状态和结果两份信息。仅比较结果是不是 undefined 无法区分未调用和已返回 undefined。

## 进阶

增加异步版本并定义 Promise 拒绝之后是否允许重试。

## 动手练习

在本题目录填写 `once.js`，或在 `ts/once.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 71/once.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 71/ts/once.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
