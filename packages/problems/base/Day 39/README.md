# 用两个栈模拟先进先出队列

## 题目描述

栈只允许从一端放入或取出值，队列则要求先进先出。利用两次顺序反转可以把这两种结构连接起来。

实现 Queue 的 enqueue、dequeue、peek 和 size。只能从栈尾取元素，空队列返回 undefined。

## 要求

1. 新值先进入一个栈，必要时倒入另一个栈取得队首。
2. peek 只查看，不会移除元素。
3. 交错使用入队和出队时，较早进入的值先出队。

## 函数签名

```ts
declare class Queue<T> {
  enqueue(value: T): void
  dequeue(): T | undefined
  peek(): T | undefined
  get size(): number
}
```

## 示例

```js
const queue = new Queue()
queue.enqueue(8)
queue.enqueue(3)
queue.dequeue() // 8
queue.enqueue(5)
queue.peek() // 3
queue.size // 2
```

### 交错入队时谁在队首

依次加入 8 和 3，移出 8，再加入 5。此时 3 仍排在 5 前。peek 两次都应看到 3，size 仍为 2，只有 dequeue 才会把 size 减一。

## 边界自测

先清空队列并额外 dequeue 一次，结果为 undefined、长度仍为 0。再加入一个值，队列应能从空状态恢复，不依赖上一次倒栈时的内容。

## 提示

把新任务推到输入栈。只有输出栈为空时才把输入栈全部倒过去，避免重复移动同一批元素。

## 进阶

分析连续执行 n 次入队出队后元素的总移动次数，并区分摊还复杂度和单次最坏复杂度。

## 动手练习

在本题目录填写 `Queue.js`，或在 `ts/Queue.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 39/Queue.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 39/ts/Queue.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
