# 按顺序运行回调式异步任务

## 题目描述

一系列异步步骤存在依赖，例如先加载资料，再根据资料计算摘要。每一步都使用错误优先的回调传回结果。

实现 sequence(tasks)，由返回的函数接收 done 和初始值。每个任务的输出传给下一个任务，首个错误交给 done 并停止。

## 要求

1. 将前一步成功输出作为后一任务的输入。
2. 没有任务时回调初始值，出错时后续任务不启动。
3. 同一任务重复调用回调按第一次处理。

## 函数签名

```ts
type Done<T> = (error: unknown, value?: T) => void
type Task<T> = (done: Done<T>, input?: T) => void
declare function sequence<T>(tasks: readonly Task<T>[]): (done: Done<T>, initial: T) => void
```

## 示例

```js
const run = sequence([
  (done, value) => done(null, value + 2),
  (done, value) => done(null, value * 3),
])
run((error, value) => console.log(error, value), 4)
// null 18
```

### 串行任务的输入来自哪里

初始值为 4，第一个任务回调 done(null, 6) 之后第二个任务才启动，并以 6 为输入。它交付 18，最终回调收到 null 和 18。

## 边界自测

第一个任务若同时回调两次，第二个任务也只能启动一次。若给的是空任务列表，最终回调直接收到初始值；第一步报错则后续任务均应跳过。

## 提示

把任务下标和当前值保存进执行闭包。只有收到成功信号才能移动到下一任务。

## 进阶

允许为每一步配置超时或取消信号，明确取消发生时最终回调得到什么。

## 动手练习

在本题目录填写 `sequence.js`，或在 `ts/sequence.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 55/sequence.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 55/ts/sequence.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
