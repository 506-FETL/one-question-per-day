# 允许跳过待填参数的柯里化

## 题目描述

当缺失的参数不在最后一位时，仅从左往右分批传参不够用。占位符允许先固定后面的参数。

给 curry 增加占位符。同一轮传入的真实参数不能填掉该轮新建的占位符，后续调用按从左到右的顺序填补。

## 要求

1. 占位符要占用参数位置，即使同一批调用后面跟有其他参数。
2. 后续调用按顺序消耗空位。仍有必要的位置未填时返回函数。
3. 支持从同一个中间结果分别补入多组参数。

## 函数签名

```ts
declare const placeholder: unique symbol
type Curried<T, R> = (...args: (T | typeof placeholder)[]) => R | Curried<T, R>
declare function curry<A extends unknown[], R>(fn: (...args: A) => R): Curried<A[number], R>
```

## 示例

```js
const format = (prefix, count, unit) => [prefix, count, unit]
const pending = curry(format)(placeholder, 3, placeholder)

pending('还剩', '个') // ['还剩', 3, '个']
pending('已售', '箱') // ['已售', 3, '箱']
```

### 三个位置如何补齐

先传入「空、3、空」，3 已占据第二个位置。下一批只有一个词时，它填在第一个空位，结果仍是函数。最后一个词填入第三个位置后才调用原函数。

## 边界自测

用同一份「空、3、空」分别组合「还剩、个」和「已售、箱」。若第二份结果带有第一份的前缀，说明两个分支共享了可变参数数组。

## 提示

将本轮输入优先填到此前预留的位置。只遍历已有的参数列表，避免把当前一轮中新追加的占位符也填掉。

## 进阶

为不同类型的参数元组推导剩余参数位置，并检查填入占位符的参数类型。

## 动手练习

在本题目录填写 `curry.js`，或在 `ts/curry.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 28/curry.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 28/ts/curry.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
