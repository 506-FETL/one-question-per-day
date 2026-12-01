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
export function promiseAll<T>(iterable: Iterable<T>): Promise<Awaited<T>[]> {
  // 在这里完成实现
}
```

## 示例

```js
const slow = new Promise(resolve => setTimeout(() => resolve('一'), 30))
await promiseAll([slow, '二']) // ['一', '二']
await promiseAll([]) // []
```

## 提示

给每项记录下标，用 Promise.resolve 统一处理，然后减少未完成计数。不要用 push 记录完成顺序。

## 进阶

支持调用当前 Promise 子类的 resolve，比较静态方法在子类中返回的实例类型。

## 文件说明

- JavaScript 练习填写 `promiseAll.js`，运行 `promiseAll.spec.js`。
- TypeScript 练习填写 `ts/promiseAll.ts`，运行 `ts/promiseAll.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
