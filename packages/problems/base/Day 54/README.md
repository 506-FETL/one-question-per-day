# 统一取消由封装创建的定时任务

## 题目描述

页面退出时，常常需要取消它曾经安排的多个延迟任务。单独记录每个编号容易漏掉已经完成或早就取消的任务。

实现一组兼容 setTimeout 和 clearTimeout 的方法，额外支持 clearAllTimeout。只管理经过这一组方法创建的定时器。

## 要求

1. 创建任务时登记编号，任务执行或单独取消时清除登记。
2. clearAllTimeout 只取消由当前对象安排的任务。
3. 要转发附加参数，每个管理对象使用独立登记表。

## 函数签名

```ts
type TimerId = ReturnType<typeof setTimeout>
interface TimeoutRegistry {
  setTimeout: <A extends unknown[]>(callback: (...args: A) => void, delay: number, ...args: A) => TimerId
  clearTimeout: (id: TimerId) => void
  clearAllTimeout: () => void
}
declare function createTimeoutRegistry(host?: Pick<typeof globalThis, 'setTimeout' | 'clearTimeout'>): TimeoutRegistry
```

## 示例

```js
const timers = createTimeoutRegistry()
timers.setTimeout(() => console.log('第一项'), 100)
timers.setTimeout(() => console.log('第二项'), 200)
timers.clearAllTimeout()
// 两项都不会输出
```

### 哪些定时任务属于同一个登记表

登记表 A 创建两个任务，另一个任务由原生 setTimeout 创建。A.clearAllTimeout() 只取消 A 仍在等待的两项；原生任务到时仍然执行。

## 边界自测

先让一项任务自然到期，再清空登记表两次，之后登记一项新任务。新任务应照常收到传给 setTimeout 的额外参数，旧任务不会被再次执行。

## 提示

用一个 Set 管理编号。任务开始执行之前删除编号，批量取消时迭代当前登记后清空集合。

## 进阶

加入同样受管理的 setInterval，并定义单独取消、批量取消和自我清理的关系。

## 动手练习

在本题目录填写 `createTimeoutRegistry.js`，或在 `ts/createTimeoutRegistry.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 54/createTimeoutRegistry.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 54/ts/createTimeoutRegistry.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
