# 以迭代方式求斐波那契数

## 题目描述

递归定义很简洁，但直接递归会多次计算同一个位置。实现快速计算第 n 项的方法。

## 要求

1. 序列从 F(0)=0、F(1)=1 开始。
2. n 为非负整数，返回 number，在安全整数范围内比较结果。
3. 额外空间为常量。

## 函数签名

```ts
export function fibonacci(_n: number): number {
  // 在这里完成实现
}
```

## 示例

```js
fibonacci(0) // 0
fibonacci(1) // 1
fibonacci(10) // 55
```

## 提示

只保存前两项。每轮得到下一项后，把窗口向右移动一格。

## 进阶

研究快速倍增公式，使用 bigint 把递归深度降到 O(log n)。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
