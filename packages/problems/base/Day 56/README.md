# 并行运行回调式异步任务

## 题目描述

互不依赖的多个查询可以立即一起开始，但调用方通常希望结果和原始任务列表保持一一对应。

实现 parallel(tasks)。所有函数接收同一初始值，结果按输入任务顺序排列。任意任务失败时结束，并只交付一次结果。

## 要求

1. 启动所有任务并传入相同初始值。
2. 按任务列表排列成功结果，空任务列表得到空数组。
3. 首个失败结束聚合，后续回调不得二次交付结果。

## 函数签名

```ts
type Done<T> = (error: unknown, value?: T) => void

type Task<I, O> = (done: Done<O>, input: I) => void

export function parallel<I, O>(tasks: readonly Task<I, O>[]): (done: Done<(O | undefined)[]>, initial: I) => void {
  // 在这里完成实现
}
```

## 示例

```js
const run = parallel([
  done => setTimeout(() => done(null, '甲'), 20),
  done => done(null, '乙'),
])
run((error, values) => console.log(error, values))
// null ['甲', '乙']，即使乙先完成
```

## 提示

每个任务保留原始下标。单独跟踪剩余数量和是否已结束，防止后续回调重复交付。

## 进阶

增加并发上限参数，在队列中保留慢任务的输入顺序和失败行为。

## 文件说明

- JavaScript 练习填写 `parallel.js`，运行 `parallel.spec.js`。
- TypeScript 练习填写 `ts/parallel.ts`，运行 `ts/parallel.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
