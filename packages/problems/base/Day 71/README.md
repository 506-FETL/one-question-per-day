# 只在第一次调用时执行函数

## 题目描述

初始化任务可能被几个入口同时调用。封装成一个函数，让多次调用复用第一次成功的结果。

## 要求

1. 原函数第一次成功后不再运行，包括返回 undefined 的情况。
2. 保存最初调用时的参数与 this。
3. 第一次调用抛错时允许再次尝试。

## 函数签名

```ts
export function once<A extends unknown[], R>(
  _fn: (this: unknown, ...args: A) => R,
): (this: unknown, ...args: A) => R {
  // 在这里完成实现
}
```

## 示例

```js
const calculate = once(value => value * 2)
calculate(4) // 8
calculate(9) // 8，原函数不再执行
```

## 提示

保存执行状态和结果两份信息。仅比较结果是不是 undefined 无法区分未调用和已返回 undefined。

## 进阶

增加异步版本并定义 Promise 拒绝之后是否允许重试。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
