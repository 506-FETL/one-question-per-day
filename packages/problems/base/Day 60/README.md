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
declare function promiseAny<T>(iterable: Iterable<T>): Promise<Awaited<T>>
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

### 等待第一个成功者

候选甲先失败时只能记下失败原因，仍需等待乙。只要乙成功，外层就交付乙的值。只有所有候选都失败，外层才交付 AggregateError。

## 边界自测

让后登记的请求先失败，再让第一项失败。errors[0] 依然要对应第一项。空输入也走失败分支，此时 errors 是空数组。

## 提示

成功处理器尝试解决聚合 Promise。拒绝处理器按输入位置记下错误，只有剩余候选数量降到零才整体拒绝。

## 进阶

为所有候选失败时的 AggregateError 增加每个来源的标记，方便定位哪项失败。

## 动手练习

在本题目录填写 `promiseAny.js`，或在 `ts/promiseAny.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 60/promiseAny.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 60/ts/promiseAny.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
