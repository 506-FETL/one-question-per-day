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
declare class PriorityQueue<T> {
  constructor(compare: (left: T, right: T) => number)
  get size(): number
  add(value: T): void
  peek(): T | undefined
  poll(): T | undefined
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

### 按比较器确定谁先出队

比较器取 left - right 时，较小数字优先。加入 7、2、5 后先 peek 看到 2，队列仍有三项；连续 poll 后应得到 2、5、7，长度一步步降至 0。

## 边界自测

把比较器反过来，应先得到 7。队列允许比较结果相等的两个值，它们均需被取出。对空队列执行 peek 或 poll 都应得到 undefined。

## 提示

用数组保存完全二叉树。插入后上浮，删除根时用末尾元素填空并向下调整。左右子节点中选择优先级更高的一个。

## 进阶

让相同优先级的任务按入队顺序取出，讨论为什么堆排序本身默认不稳定。

## 动手练习

在本题目录填写 `PriorityQueue.js`，或在 `ts/PriorityQueue.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 50/PriorityQueue.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 50/ts/PriorityQueue.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
