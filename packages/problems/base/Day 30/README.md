# 首次执行并补齐最后一次调用

## 题目描述

拖动滑块时，应用需要立即更新一次预览。之后即使收到高频事件，每个时间窗口也只处理最后一次位置变化。

实现 throttle(fn, wait)。第一次立即执行，在窗口内只保留最后一组参数，窗口结束时补执行，并开始下一个窗口。

## 要求

1. 第一次调用立即执行。
2. 等待期内仅保留最新一次的 this 和参数。
3. 补执行后重新计时，没有排队调用时保持空闲。

## 函数签名

```ts
export function throttle<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number): (this: unknown, ...args: A) => void {
  // 在这里完成实现
}
```

## 示例

```js
const update = throttle(value => console.log(value), 100)
update('A') // 立即记录 A
update('B')
update('C')
// 约 100ms 时记录 C，B 被覆盖
```

## 提示

用定时器表示当前窗口，另外保存一份待执行的接收者和参数。补执行时开启下一个窗口。

## 进阶

给节流后的函数加入 cancel 和 flush，并说明这两个方法如何影响下一次调用。

## 文件说明

- JavaScript 练习填写 `throttle.js`，运行 `throttle.spec.js`。
- TypeScript 练习填写 `ts/throttle.ts`，运行 `ts/throttle.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
