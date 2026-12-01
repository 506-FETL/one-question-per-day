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
declare function throttle<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number): (this: unknown, ...args: A) => void
```

## 示例

```js
const update = throttle(value => console.log(value), 100)
update('A') // 立即记录 A
update('B')
update('C')
// 约 100ms 时记录 C，B 被覆盖
```

### 100 毫秒内的三次拖动

把第一条位置 A 记在 0 ms，B 和 C 分别在 20、90 ms 到达。A 当场发给绘图函数，100 ms 时补发 C。尾部执行也占用一个新窗口。

## 边界自测

在 110 ms 再提交 D，预期 200 ms 才出现 D。之后即使继续推进时间，记录也只有 A、C、D，无需重复上一次的位置。

## 提示

用定时器表示当前窗口，另外保存一份待执行的接收者和参数。补执行时开启下一个窗口。

## 进阶

给节流后的函数加入 cancel 和 flush，并说明这两个方法如何影响下一次调用。

## 动手练习

在本题目录填写 `throttle.js`，或在 `ts/throttle.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 30/throttle.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 30/ts/throttle.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
