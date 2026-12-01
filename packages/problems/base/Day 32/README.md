# 等到连续调用停止后再执行

## 题目描述

搜索框收到逐个字符的输入时，发请求前先等待输入停下来，可以省去对不完整关键词的查询。

实现 debounce(fn, wait)。每次调用重置计时，直到最后一次调用后的 wait 毫秒才执行，保留本次参数和 this。

## 要求

1. 调用以毫秒计时，每次调用都覆盖尚未执行的任务。
2. 触发时间由最后一次有效调用决定。
3. 将最后一次调用的 this 和全部参数传给原函数。

## 函数签名

```ts
export function debounce<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number): (this: unknown, ...args: A) => void {
  // 在这里完成实现
}
```

## 示例

```js
const search = debounce(console.log, 100)
search('c')
search('ca')
search('cat')
// 停止输入 100ms 后只输出 cat
```

## 提示

每次调用先清除旧定时器。新的定时回调应捕获本次的接收者和参数。

## 进阶

提供 maxWait 上限，确保持续输入时也可以按间隔发出查询。

## 文件说明

- JavaScript 练习填写 `debounce.js`，运行 `debounce.spec.js`。
- TypeScript 练习填写 `ts/debounce.ts`，运行 `ts/debounce.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
