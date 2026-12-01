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
export class Queue<T> {
  enqueue(_value: T): void {
    // 在这里完成实现
  }

  dequeue(): T | undefined {
    // 在这里完成实现
  }

  peek(): T | undefined {
    // 在这里完成实现
  }

  get size(): number {
    // 在这里完成实现
  }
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

## 提示

把新任务推到输入栈。只有输出栈为空时才把输入栈全部倒过去，避免重复移动同一批元素。

## 进阶

分析连续执行 n 次入队出队后元素的总移动次数，并区分摊还复杂度和单次最坏复杂度。

## 文件说明

- JavaScript 练习填写 `Queue.js`，运行 `Queue.spec.js`。
- TypeScript 练习填写 `ts/Queue.ts`，运行 `ts/Queue.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
