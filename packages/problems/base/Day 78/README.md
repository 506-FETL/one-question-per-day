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
declare function flattenThunk<T>(start: Thunk<T>): (done: (error: unknown, value?: T) => void) => void
```

## 示例

```js
const task = done => done(null, next => next(null, 42))
flattenThunk(task)((error, value) => console.log(error, value))
// null 42
```

### 怎样识别一层惰性任务

第一层调用 done(null, inner) 交付的是函数，还没拿到最终值。继续执行 inner，当它交付 42 时，外部最终回调才收到 null 和 42。每一层都可能稍后才回调。

## 边界自测

让内层先交付错误，再交付一个数字。最终回调只能收到这一次错误。大量同步嵌套任务也应能完成，可借助微任务把后续工作移出当前调用栈。

## 提示

统一用错误优先的回调分流。值仍是函数时继续运行下一层，借助微任务避免深层同步链占满调用栈。

## 进阶

增加可取消的执行器，并考虑如何识别返回自身的任务。

## 动手练习

在本题目录填写 `flattenThunk.js`，或在 `ts/flattenThunk.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 78/flattenThunk.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 78/ts/flattenThunk.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
