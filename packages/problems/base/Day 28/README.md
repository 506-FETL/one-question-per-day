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
export const placeholder = Symbol('placeholder')

type Curried<T, R> = (...args: (T | typeof placeholder)[]) => R | Curried<T, R>

export function curry<A extends unknown[], R>(fn: (...args: A) => R): Curried<A[number], R> {
  // 在这里完成实现
}
```

## 示例

```js
const format = (prefix, count, unit) => [prefix, count, unit]
const pending = curry(format)(placeholder, 3, placeholder)

pending('还剩', '个') // ['还剩', 3, '个']
pending('已售', '箱') // ['已售', 3, '箱']
```

## 提示

将本轮输入优先填到此前预留的位置。只遍历已有的参数列表，避免把当前一轮中新追加的占位符也填掉。

## 进阶

为不同类型的参数元组推导剩余参数位置，并检查填入占位符的参数类型。

## 文件说明

- JavaScript 练习填写 `curry.js`，运行 `curry.spec.js`。
- TypeScript 练习填写 `ts/curry.ts`，运行 `ts/curry.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
