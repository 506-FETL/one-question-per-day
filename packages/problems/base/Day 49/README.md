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
declare function sum(total?: number): Chain
```

## 示例

```js
const base = sum(4)
Number(base(3)(-2)) // 5
Number(base) // 4
Number(sum(0)(8)) // 8
```

### 如何保留可继续调用的合计

sum(4) 产生一个带当前总额的函数。在它上面依次补 3 和 -2 得到总额 5，原先那份仍代表 4。展示余额时再通过 Number 转换。

## 边界自测

从同一个 sum(4) 分别追加 0 和 -4。两条分支转成数字后应为 4、0，原分支仍是 4。把总额放在所有调用共用的可变变量里会破坏这个性质。

## 提示

返回函数，同时给它实现数字转换时会调用的 Symbol.toPrimitive。每一步在闭包里保存当前累加值。

## 进阶

为 BigInt 设计单独版本，明确混用 number 和 bigint 时的行为。

## 动手练习

在本题目录填写 `sum.js`，或在 `ts/sum.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 49/sum.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 49/ts/sum.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
