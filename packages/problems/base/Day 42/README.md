# 实现可取消订阅的事件中心

## 题目描述

上传流程的不同界面可能监听同一进度事件。离开页面时移除当前界面的订阅，其他监听者继续接收通知。

同一个事件可注册多个监听器，同一个函数也可以独立注册多次。subscribe 返回含 release 的订阅对象，emit 按注册顺序传递参数。

## 要求

1. 监听器按注册顺序接收全部参数。
2. 同一个函数独立注册两次会收到两次通知。
3. 释放某次订阅不会删除其他订阅，重复调用 release 应安全。

## 函数签名

```ts
declare class EventEmitter {
  subscribe<A extends unknown[]>(event: PropertyKey, callback: (...args: A) => void): {
    release: () => void
  }
  emit(event: PropertyKey, ...args: unknown[]): void
}
```

## 示例

```js
const emitter = new EventEmitter()
const log = value => console.log(value)
const registration = emitter.subscribe('done', log)
emitter.subscribe('done', log)

emitter.emit('done', 1) // 输出两次 1
registration.release()
emitter.emit('done', 2) // 只输出一次 2
```

### 一次注册对应一次释放

把同一监听函数注册两次，再发送 done(1)，输出两次 1。释放第一张订阅凭据后再发送 done(2)，只剩第二次注册接收 2。

## 边界自测

对第一张凭据连续 release 两次，再发送另一种事件名。既不能误移除第二张订阅，也不能把另一事件的参数交给 done 的监听器。

## 提示

给每次订阅建立独立记录，即使回调是同一个函数也保留两份。派发前或派发时明确监听列表变化的规则。

## 进阶

加入只执行一次的订阅，并考虑监听器在派发时取消自身或注册新监听的行为。

## 动手练习

在本题目录填写 `EventEmitter.js`，或在 `ts/EventEmitter.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 42/EventEmitter.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 42/ts/EventEmitter.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
