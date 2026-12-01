# 取第一个成功的 Promise

## 题目描述

同一个资源可能来自多个地址。任意一个成功响应就够用，其他地址的单独失败不应直接中断查询。

实现 promiseAny(iterable)。仅当所有项都失败时拒绝，AggregateError.errors 按原输入顺序排列。

## 要求

1. 第一个成功结果应交给调用方，单次拒绝不结束聚合。
2. 全部失败时以 AggregateError 拒绝，错误使用输入顺序。
3. 空输入也以 AggregateError 拒绝，errors 数组为空。

## 函数签名

```ts
export function promiseAny<T>(iterable: Iterable<T>): Promise<Awaited<T>> {
  // 在这里完成实现
}
```

## 示例

```js
await promiseAny([Promise.reject('备用失败'), '成功']) // '成功'

try {
  await promiseAny([Promise.reject('甲'), Promise.reject('乙')])
}
catch (error) {
  error.errors // ['甲', '乙']
}
```

## 提示

成功处理器尝试解决聚合 Promise。拒绝处理器按输入位置记下错误，只有剩余候选数量降到零才整体拒绝。

## 进阶

为所有候选失败时的 AggregateError 增加每个来源的标记，方便定位哪项失败。

## 文件说明

- JavaScript 练习填写 `promiseAny.js`，运行 `promiseAny.spec.js`。
- TypeScript 练习填写 `ts/promiseAny.ts`，运行 `ts/promiseAny.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
