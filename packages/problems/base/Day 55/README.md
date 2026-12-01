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

export function sequence<T>(tasks: readonly Task<T>[]): (done: Done<T>, initial: T) => void {
  // 在这里完成实现
}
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

## 提示

把任务下标和当前值保存进执行闭包。只有收到成功信号才能移动到下一任务。

## 进阶

允许为每一步配置超时或取消信号，明确取消发生时最终回调得到什么。

## 文件说明

- JavaScript 练习填写 `sequence.js`，运行 `sequence.spec.js`。
- TypeScript 练习填写 `ts/sequence.ts`，运行 `ts/sequence.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
