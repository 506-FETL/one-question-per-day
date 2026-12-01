# 为节流配置窗口首尾行为

## 题目描述

搜索提示和滚动处理对首次响应有不同要求。通过配置控制时间窗口首尾，可以复用同一个节流函数。

扩展 throttle(fn, wait, options)。leading 与 trailing 独立控制首次执行与窗口末尾补发，两者默认开启。

## 要求

1. leading 为 false 时，第一组参数应进入等待队列。
2. trailing 为 false 时，其他参数在等待期内丢弃。
3. 两项都关闭时不创建定时器，也不执行回调。

## 函数签名

```ts
declare function throttle<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number, options?: {
  leading?: boolean
  trailing?: boolean
}): (this: unknown, ...args: A) => void
```

## 示例

```js
const update = throttle(console.log, 100, { leading: false, trailing: true })
update('第一次')
update('第二次')
// 调用时没有立即输出，约 100ms 后只输出“第二次”
```

### 同一串点击的四种结果

设 A 在 0 ms、B 在 30 ms 到达，窗口为 100 ms。两端开启时得到 A、B；仅开首端时只有 A；仅开末端时 100 ms 才出现 B；全部关闭时记录为空。

## 边界自测

只开末端并只传 A，100 ms 到期仍应交付 A。这里首项本身就是一个待处理任务，不能等第二次调用才开始保存参数。

## 提示

先把“空闲时收到调用”“窗口内收到调用”“窗口到期”分开处理。分别写用例覆盖四种开关组合。

## 进阶

增加在不丢失待处理参数的情况下修改 wait 的能力。

## 动手练习

在本题目录填写 `throttle.js`，或在 `ts/throttle.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 31/throttle.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 31/ts/throttle.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
