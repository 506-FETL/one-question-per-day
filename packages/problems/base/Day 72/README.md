# 原地反转单向链表

## 题目描述

链表的每个节点只记录下一个节点。请把整条链的方向反过来，并返回新的表头。

## 要求

1. 复用现有节点，不创建节点副本。
2. 空链表返回 null。
3. 原表头在结果中成为尾节点，next 设为 null。

## 函数签名

```ts
interface ListNode<T> {
  value: T
  next: ListNode<T> | null
}
declare function reverseList<T>(head: ListNode<T> | null): ListNode<T> | null
```

## 示例

```js
const first = { value: 3, next: { value: 8, next: null } }
const last = first.next
const result = reverseList(first)
result === last // true
result.next === first // true
first.next // null
```

### 反转的是连接方向

把三个已有节点记作 A → B → C。处理 A 时须先记住原来的 B，再令 A.next 指向 null。最后返回 C，沿 next 得到的应依次是原来的 C、B、A。

## 边界自测

若只重排节点中的 value，外部持有的 A 仍是表头，这不符合题意。测试应同时看对象引用与 next 指向，单节点反转后仍是它自己。

## 提示

更改当前节点的 next 之前，先保存它原来的下一个节点。用另一个变量记录已反转部分的头。

## 进阶

只反转指定位置范围内的节点，并保留区间两侧的连接。

## 动手练习

在本题目录填写 `reverseList.js`，或在 `ts/reverseList.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 72/reverseList.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 72/ts/reverseList.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
