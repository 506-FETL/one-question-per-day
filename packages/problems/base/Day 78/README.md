# 逐层解开回调式惰性任务

## 题目描述

部分回调式任务不会直接产生数据，而是产生下一项待执行任务。需要将这些层次对调用方隐藏。

## 要求

1. 最终回调收到普通值或第一个错误。
2. 每层可以同步或异步回调，处理多次回调时只采纳第一次。
3. 同步异常按错误交付，后续任务不再启动。

## 函数签名

```ts
type Thunk<T> = (done: (error: unknown, result?: T | Thunk<T>) => void) => void

export function flattenThunk<T>(_start: Thunk<T>): (done: (error: unknown, value?: T) => void) => void {
  // 在这里完成实现
}
```

## 示例

```js
const task = done => done(null, next => next(null, 42))
flattenThunk(task)((error, value) => console.log(error, value))
// null 42
```

## 提示

统一用错误优先的回调分流。值仍是函数时继续运行下一层，借助微任务避免深层同步链占满调用栈。

## 进阶

增加可取消的执行器，并考虑如何识别返回自身的任务。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
