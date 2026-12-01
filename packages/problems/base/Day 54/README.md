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

export function createTimeoutRegistry(host: Pick<typeof globalThis, 'setTimeout' | 'clearTimeout'> = globalThis): TimeoutRegistry {
  // 在这里完成实现
}
```

## 示例

```js
const timers = createTimeoutRegistry()
timers.setTimeout(() => console.log('第一项'), 100)
timers.setTimeout(() => console.log('第二项'), 200)
timers.clearAllTimeout()
// 两项都不会输出
```

## 提示

用一个 Set 管理编号。任务开始执行之前删除编号，批量取消时迭代当前登记后清空集合。

## 进阶

加入同样受管理的 setInterval，并定义单独取消、批量取消和自我清理的关系。

## 文件说明

- JavaScript 练习填写 `createTimeoutRegistry.js`，运行 `createTimeoutRegistry.spec.js`。
- TypeScript 练习填写 `ts/createTimeoutRegistry.ts`，运行 `ts/createTimeoutRegistry.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
