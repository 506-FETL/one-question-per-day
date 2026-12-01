# 使用二叉堆维护优先队列

## 题目描述

任务调度器通常先处理优先级高的任务。把所有项目反复排序成本较高，可以用一个二叉堆仅维护父节点和子节点之间的顺序。

为 PriorityQueue 实现 add、peek、poll 和 size。构造时传入比较函数，比较结果较小的元素优先。

## 要求

1. 比较函数返回负值表示第一个值优先。
2. 读取队首不改变队列，取出队首后应恢复堆的顺序。
3. 空队列的 peek、poll 返回 undefined。add 和 poll 的目标复杂度为 O(log n)。

## 函数签名

```ts
export class PriorityQueue<T> {
  constructor(_compare: (left: T, right: T) => number) {}

  get size(): number {
    // 在这里完成实现
  }

  add(_value: T): void {
    // 在这里完成实现
  }

  peek(): T | undefined {
    // 在这里完成实现
  }

  poll(): T | undefined {
    // 在这里完成实现
  }
}
```

## 示例

```js
const queue = new PriorityQueue((left, right) => left - right)
queue.add(7)
queue.add(2)
queue.add(5)
queue.peek() // 2，仍在队列中
queue.poll() // 2
queue.poll() // 5
```

## 提示

用数组保存完全二叉树。插入后上浮，删除根时用末尾元素填空并向下调整。左右子节点中选择优先级更高的一个。

## 进阶

让相同优先级的任务按入队顺序取出，讨论为什么堆排序本身默认不稳定。

## 文件说明

- JavaScript 练习填写 `PriorityQueue.js`，运行 `PriorityQueue.spec.js`。
- TypeScript 练习填写 `ts/PriorityQueue.ts`，运行 `ts/PriorityQueue.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
