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
export class EventEmitter {
  subscribe<A extends unknown[]>(_event: PropertyKey, _callback: (...args: A) => void): { release: () => void } {
    // 在这里完成实现
  }

  emit(_event: PropertyKey, ..._args: unknown[]): void {
    // 在这里完成实现
  }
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

## 提示

给每次订阅建立独立记录，即使回调是同一个函数也保留两份。派发前或派发时明确监听列表变化的规则。

## 进阶

加入只执行一次的订阅，并考虑监听器在派发时取消自身或注册新监听的行为。

## 文件说明

- JavaScript 练习填写 `EventEmitter.js`，运行 `EventEmitter.spec.js`。
- TypeScript 练习填写 `ts/EventEmitter.ts`，运行 `ts/EventEmitter.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
