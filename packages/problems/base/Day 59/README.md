# 收集 Promise 的成功和失败状态

## 题目描述

批量上传任务中，界面需要知道哪几项失败，并允许逐项重试。任意一次失败都不能隐藏其余结果。

实现 allSettled(iterable)，等待每一项结束，按原顺序报告 fulfilled 和 rejected。

## 要求

1. 等待所有任务结束，不能因某一项失败而提前结束。
2. 成功项包含 status 和 value，失败项包含 status 和 reason。
3. 结果按输入排列，空输入得到空数组。

## 函数签名

```ts
declare function allSettled<T>(iterable: Iterable<T>): Promise<PromiseSettledResult<Awaited<T>>[]>
```

## 示例

```js
await allSettled([Promise.reject('不可达'), 8])
// [
//   { status: 'rejected', reason: '不可达' },
//   { status: 'fulfilled', value: 8 },
// ]
```

### 把失败当作一条结果记录

第一个请求拒绝时，结果的第 0 项写入 status 和 reason；第二项为普通数值 8，记录 status 和 value。只要输入任务都已结束，就可正常返回整个记录数组。

## 边界自测

即使两个输入都拒绝，调用方的 await 也应得到两条 rejected 记录。记录按输入顺序排列，失败记录没有 value 字段，成功记录没有 reason 字段。

## 提示

为每项 Promise 的成功和失败建立不同的记录。把拒绝理由也包装为一个成功产生的记录，再按顺序聚合。

## 进阶

设计一个 TypeScript 元组类型，让每个输入位置保留自身 fulfilled 的值类型。

## 动手练习

在本题目录填写 `allSettled.js`，或在 `ts/allSettled.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 59/allSettled.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 59/ts/allSettled.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
