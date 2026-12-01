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
export function allSettled<T>(iterable: Iterable<T>): Promise<PromiseSettledResult<Awaited<T>>[]> {
  // 在这里完成实现
}
```

## 示例

```js
await allSettled([Promise.reject('不可达'), 8])
// [
//   { status: 'rejected', reason: '不可达' },
//   { status: 'fulfilled', value: 8 },
// ]
```

## 提示

为每项 Promise 的成功和失败建立不同的记录。把拒绝理由也包装为一个成功产生的记录，再按顺序聚合。

## 进阶

设计一个 TypeScript 元组类型，让每个输入位置保留自身 fulfilled 的值类型。

## 文件说明

- JavaScript 练习填写 `allSettled.js`，运行 `allSettled.spec.js`。
- TypeScript 练习填写 `ts/allSettled.ts`，运行 `ts/allSettled.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
