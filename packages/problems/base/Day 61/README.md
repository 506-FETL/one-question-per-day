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
declare function promiseRace<T>(iterable: Iterable<T>): Promise<Awaited<T>>
```

## 示例

```js
await promiseRace([Promise.resolve('先'), '后']) // '先'

await promiseRace([
  new Promise(resolve => setTimeout(resolve, 80, '慢')),
  Promise.resolve('快'),
]) // '快'
```

### 谁先结束谁决定状态

把一个慢成功和一个立即失败放在一起，外层会先拒绝。慢任务仍然可能执行完成，只是它的结果无法再改变已经落定的外层 Promise。

## 边界自测

传入空数组时没有任何一次 resolve 或 reject。测试时可附上两个记录回调、推进微任务后检查记录仍为空；直接 await 这个空竞争会一直等下去。

## 提示

把同一组 resolve 和 reject 交给每个输入。Promise 本身只接受第一次结算。

## 进阶

用 race 实现超时包装器，并处理请求成功后取消无用计时器的情况。

## 动手练习

在本题目录填写 `promiseRace.js`，或在 `ts/promiseRace.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 61/promiseRace.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 61/ts/promiseRace.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
