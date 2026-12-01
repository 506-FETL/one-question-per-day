# 聚合全部 Promise 的成功结果

## 题目描述

下载页面依赖的多个资源后，需要一次得到全部结果。组合器应对完成时间不同的资源使用请求列表的顺序。

实现 promiseAll(iterable)。支持普通值和 Promise，返回值按迭代顺序排列，首个拒绝结束聚合。

## 要求

1. 支持任意可迭代对象，包括 Set 和生成器。
2. 对普通值按已解决 Promise 处理，结果顺序与输入一致。
3. 任意一项失败即拒绝，空输入解决为空数组。

## 函数签名

```ts
declare function promiseAll<T>(iterable: Iterable<T>): Promise<Awaited<T>[]>
```

## 示例

```js
const slow = new Promise(resolve => setTimeout(() => resolve('一'), 30))
await promiseAll([slow, '二']) // ['一', '二']
await promiseAll([]) // []
```

### 完成顺序与数组下标

输入第一项需要 30 ms，第二项是普通值。第二项很早就能写入下标 1，但只有第一项也成功时才返回完整数组。一个慢任务不能改变输入的遍历顺序。

## 边界自测

传入 Set 检查对可迭代对象的支持，再传空 Set，结果为 []。若一项先拒绝，外层 Promise 应立即以同一原因拒绝，其他任务无需替它等待。

## 提示

给每项记录下标，用 Promise.resolve 统一处理，然后减少未完成计数。不要用 push 记录完成顺序。

## 进阶

支持调用当前 Promise 子类的 resolve，比较静态方法在子类中返回的实例类型。

## 动手练习

在本题目录填写 `promiseAll.js`，或在 `ts/promiseAll.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 58/promiseAll.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 58/ts/promiseAll.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
