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

export function race<I, O>(tasks: readonly Task<I, O>[]): (done: Done<O>, initial: I) => void {
  // 在这里完成实现
}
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

## 提示

所有任务可以复用一个最终回调包装器。第一次通知时关闭入口，其余通知直接忽略。

## 进阶

给任务增加取消接口，在有获胜者时收回不再需要的其他请求。

## 文件说明

- JavaScript 练习填写 `race.js`，运行 `race.spec.js`。
- TypeScript 练习填写 `ts/race.ts`，运行 `ts/race.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
