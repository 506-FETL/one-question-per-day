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
declare function parallel<I, O>(tasks: readonly Task<I, O>[]): (done: Done<(O | undefined)[]>, initial: I) => void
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

### 按启动位置收集并行结果

甲先登记但耗时 20 ms，乙马上完成。乙的值应写进下标 1，结果数组等甲写入下标 0 后才交付。两个任务都接收调用 run 时提供的同一个初始输入。

## 边界自测

让一个任务先报错，另一个稍后成功。最终回调只收到一次错误，迟来的成功不应引发第二次回调。空列表应直接交付空数组。

## 提示

每个任务保留原始下标。单独跟踪剩余数量和是否已结束，防止后续回调重复交付。

## 进阶

增加并发上限参数，在队列中保留慢任务的输入顺序和失败行为。

## 动手练习

在本题目录填写 `parallel.js`，或在 `ts/parallel.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 56/parallel.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 56/ts/parallel.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
