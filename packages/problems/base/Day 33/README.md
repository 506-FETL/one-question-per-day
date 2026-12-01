# 为防抖配置立即执行和末尾执行

## 题目描述

有些交互既希望第一次立刻响应，也希望输入停止时处理最后一次数据。这个版本把两种行为分别开放配置。

实现可分别开启 leading 和 trailing 的 debounce。如果两项都开启且只调用一次，不重复执行。

## 要求

1. leading 为 true 时，一串调用的首项立即执行。
2. trailing 为 true 时，等待期末尾执行最后一次有效调用。
3. 首尾都开启时，单独一次调用只产生一次执行。

## 函数签名

```ts
declare function debounce<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number, options?: {
  leading?: boolean
  trailing?: boolean
}): (this: unknown, ...args: A) => void
```

## 示例

```js
const report = debounce(console.log, 100, { leading: true, trailing: true })
report('开始') // 立即输出“开始”
report('结束')
// 约 100ms 后输出“结束”
```

### 单击和连击的差别

两端都开启且等待 100 ms 时，单击 A 会立即执行，100 ms 后无需再发 A。若 A 后 40 ms 又点 B，第二次操作会把窗口延至 140 ms，此时才补发 B。

## 边界自测

把 trailing 关掉，快速点 A、B 只应收到 A。等完整的静默期过去再点 C，C 应当重新获得立即执行的机会。

## 提示

区分当前调用是否发生在上一轮的等待期内。两项都启用时，单独一次调用不需要末尾补发。

## 进阶

提供 cancel 和 pending 方法，验证取消后再次首发的行为。

## 动手练习

在本题目录填写 `debounce.js`，或在 `ts/debounce.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 33/debounce.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 33/ts/debounce.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
