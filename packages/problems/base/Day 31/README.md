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
export function throttle<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number, options: { leading?: boolean, trailing?: boolean } = {}): (this: unknown, ...args: A) => void {
  // 在这里完成实现
}
```

## 示例

```js
const update = throttle(console.log, 100, { leading: false, trailing: true })
update('第一次')
update('第二次')
// 调用时没有立即输出，约 100ms 后只输出“第二次”
```

## 提示

先把“空闲时收到调用”“窗口内收到调用”“窗口到期”分开处理。分别写用例覆盖四种开关组合。

## 进阶

增加在不丢失待处理参数的情况下修改 wait 的能力。

## 文件说明

- JavaScript 练习填写 `throttle.js`，运行 `throttle.spec.js`。
- TypeScript 练习填写 `ts/throttle.ts`，运行 `ts/throttle.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
