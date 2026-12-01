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
declare function debounce<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number): (this: unknown, ...args: A) => void
```

## 示例

```js
const search = debounce(console.log, 100)
search('c')
search('ca')
search('cat')
// 停止输入 100ms 后只输出 cat
```

### 计时起点随输入后移

在 0、60、90 ms 依次输入 c、ca、cat，每次等待 100 ms。时钟到 100 ms 时用户只停了 10 ms；到 190 ms 才把 cat 交给搜索函数。

## 边界自测

在 189 ms 检查调用数应是 0，再推进 1 ms 应是 1。等第一轮结束后再输入 dog，这次输入应开启独立的一轮等待。

## 提示

每次调用先清除旧定时器。新的定时回调应捕获本次的接收者和参数。

## 进阶

提供 maxWait 上限，确保持续输入时也可以按间隔发出查询。

## 动手练习

在本题目录填写 `debounce.js`，或在 `ts/debounce.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 32/debounce.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 32/ts/debounce.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
