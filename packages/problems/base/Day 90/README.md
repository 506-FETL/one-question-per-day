# 以迭代方式求斐波那契数

## 题目描述

递归定义很简洁，但直接递归会多次计算同一个位置。实现快速计算第 n 项的方法。

## 要求

1. 序列从 F(0)=0、F(1)=1 开始。
2. n 为非负整数，返回 number，在安全整数范围内比较结果。
3. 额外空间为常量。

## 函数签名

```ts
declare function fibonacci(n: number): number
```

## 示例

```js
fibonacci(0) // 0
fibonacci(1) // 1
fibonacci(10) // 55
```

### 两个变量怎样走到第十项

把相邻两项从 (0, 1) 开始记录，每次把 (a, b) 更新为 (b, a+b)。连续三次得到 (1, 1)、(1, 2)、(2, 3)，此时第 3 项是左边的 2。

## 边界自测

n 为 0 时无需迭代，应直接得到 0。第 78 项为 8944394323791464，仍在 Number 的安全整数范围内；本题对更大项不要求精确的整数结果。

## 提示

只保存前两项。每轮得到下一项后，把窗口向右移动一格。

## 进阶

研究快速倍增公式，使用 bigint 把递归深度降到 O(log n)。

## 动手练习

在本题目录填写 `fibonacci.js`，或在 `ts/fibonacci.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 90/fibonacci.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 90/ts/fibonacci.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
