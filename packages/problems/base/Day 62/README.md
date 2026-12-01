# 用虚拟时钟测试定时任务

## 题目描述

单元测试如果真的等待定时器，会受机器负载和时间精度影响。实现一个从 0 开始的虚拟时钟，手动推进后按顺序执行到期任务。

## 要求

1. 提供 setTimeout、clearTimeout、now 和 tick。
2. 延时相同的任务按登记顺序执行，清除的任务跳过。
3. 回调内部可登记新任务，执行完成后才把时钟推进到目标时间。

## 函数签名

```ts
export class FakeTimer {
  now(): number { // 在这里完成实现 }
  setTimeout(_callback: () => void, _delay = 0): number { // 在这里完成实现 }
  clearTimeout(_id: number): void { // 在这里完成实现 }
  tick(_milliseconds: number): void { // 在这里完成实现 }
}
```

## 示例

```js
const clock = new FakeTimer()
clock.setTimeout(() => console.log(clock.now(), '打开'), 10)
const canceled = clock.setTimeout(() => console.log('取消'), 15)
clock.clearTimeout(canceled)
clock.tick(20)
// 输出：10 打开
clock.now() // 20
```

## 提示

记录绝对到期时间和登记顺序。从待运行任务中选最早的一项执行，执行前把当前时间设为它的到期时间。

## 进阶

换成最小堆以降低查找下一项的时间，并支持模拟周期定时器。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
