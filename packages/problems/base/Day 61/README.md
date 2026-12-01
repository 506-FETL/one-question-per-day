# 交付最先结束的 Promise

## 题目描述

请求需要与一个超时信号竞争。请求先完成时返回请求的值，超时先发生时要转发超时错误。

实现 promiseRace(iterable)。转发最先成功或失败的一项，空迭代器返回保持挂起的 Promise。

## 要求

1. 最快完成项的成功或失败都会结束聚合。
2. 支持普通值和 thenable，不修改输入迭代器。
3. 空迭代器保持未决，不能同步抛错。

## 函数签名

```ts
export function promiseRace<T>(iterable: Iterable<T>): Promise<Awaited<T>> {
  // 在这里完成实现
}
```

## 示例

```js
await promiseRace([Promise.resolve('先'), '后']) // '先'

await promiseRace([
  new Promise(resolve => setTimeout(resolve, 80, '慢')),
  Promise.resolve('快'),
]) // '快'
```

## 提示

把同一组 resolve 和 reject 交给每个输入。Promise 本身只接受第一次结算。

## 进阶

用 race 实现超时包装器，并处理请求成功后取消无用计时器的情况。

## 文件说明

- JavaScript 练习填写 `promiseRace.js`，运行 `promiseRace.spec.js`。
- TypeScript 练习填写 `ts/promiseRace.ts`，运行 `ts/promiseRace.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
