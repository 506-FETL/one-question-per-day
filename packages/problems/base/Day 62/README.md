# 用虚拟时钟测试定时任务

## 题目描述

单元测试如果真的等待定时器，会受机器负载和时间精度影响。实现一个从 0 开始的虚拟时钟，手动推进后按顺序执行到期任务。

## 要求

1. 提供 setTimeout、clearTimeout、now 和 tick。
2. 延时相同的任务按登记顺序执行，清除的任务跳过。
3. 回调内部可登记新任务，执行完成后才把时钟推进到目标时间。

## 函数签名

```ts
declare class FakeTimer {
  now(): number
  setTimeout(callback: () => void, delay?: number): number
  clearTimeout(id: number): void
  tick(milliseconds: number): void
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

### 一次 tick 中嵌套的任务

虚拟时间从 0 开始。先在 3 ms 安排 A，A 内再安排延迟 2 ms 的 B。调用 tick(10) 时，A 读到 3，B 读到 5，两者执行完后外部再读时钟才得到 10。

## 边界自测

同一时刻的两个回调按登记顺序运行，被 clearTimeout 的任务要跳过。若时间增量是负数或 Infinity，应抛出 RangeError 并保留原时间。

## 提示

记录绝对到期时间和登记顺序。从待运行任务中选最早的一项执行，执行前把当前时间设为它的到期时间。

## 进阶

换成最小堆以降低查找下一项的时间，并支持模拟周期定时器。

## 动手练习

在本题目录填写 `FakeTimer.js`，或在 `ts/FakeTimer.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 62/FakeTimer.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 62/ts/FakeTimer.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
