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
export function debounce<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number, options: { leading?: boolean, trailing?: boolean } = {}): (this: unknown, ...args: A) => void {
  // 在这里完成实现
}
```

## 示例

```js
const report = debounce(console.log, 100, { leading: true, trailing: true })
report('开始') // 立即输出“开始”
report('结束')
// 约 100ms 后输出“结束”
```

## 提示

区分当前调用是否发生在上一轮的等待期内。两项都启用时，单独一次调用不需要末尾补发。

## 进阶

提供 cancel 和 pending 方法，验证取消后再次首发的行为。

## 文件说明

- JavaScript 练习填写 `debounce.js`，运行 `debounce.spec.js`。
- TypeScript 练习填写 `ts/debounce.ts`，运行 `ts/debounce.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
