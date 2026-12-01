# 竞争回调式异步任务的第一个结果

## 题目描述

页面可以同时向几个可替代服务查询，从最快返回的服务获得结果。这个版本也接受最快服务返回的错误。

实现 race(tasks)，把同一输入传给全部任务，只交付首次完成的结果或错误。空任务列表不调用回调。

## 要求

1. 所有任务收到相同输入。
2. 完成结果包括成功、错误或同步抛出的异常。
3. 只交付一次结果。空列表没有获胜者。

## 函数签名

```ts
type Done<T> = (error: unknown, value?: T) => void
type Task<I, O> = (done: Done<O>, input: I) => void
declare function race<I, O>(tasks: readonly Task<I, O>[]): (done: Done<O>, initial: I) => void
```

## 示例

```js
const run = race([
  done => setTimeout(() => done(null, '慢'), 50),
  done => done(null, '快'),
])
run((error, value) => console.log(error, value))
// null '快'
```

### 第一个回调可能是错误

启动慢任务和快任务后，先调用 done 的一方决定整个结果。若快任务交付错误，慢任务之后即便成功，最终回调也不会重新变成成功。

## 边界自测

让任务先回调一个值，随后抛出异常或再次回调。调用方只能收到首次结果。传入空列表时没有任何竞争者，最终回调应保持未调用。

## 提示

所有任务可以复用一个最终回调包装器。第一次通知时关闭入口，其余通知直接忽略。

## 进阶

给任务增加取消接口，在有获胜者时收回不再需要的其他请求。

## 动手练习

在本题目录填写 `race.js`，或在 `ts/race.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 57/race.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 57/ts/race.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
