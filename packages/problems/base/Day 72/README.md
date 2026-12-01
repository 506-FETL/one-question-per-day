# 原地反转单向链表

## 题目描述

链表的每个节点只记录下一个节点。请把整条链的方向反过来，并返回新的表头。

## 要求

1. 复用现有节点，不创建节点副本。
2. 空链表返回 null。
3. 原表头在结果中成为尾节点，next 设为 null。

## 函数签名

```ts
export interface ListNode<T> {
  value: T
  next: ListNode<T> | null
}

export function reverseList<T>(_head: ListNode<T> | null): ListNode<T> | null {
  // 在这里完成实现
}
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

## 提示

更改当前节点的 next 之前，先保存它原来的下一个节点。用另一个变量记录已反转部分的头。

## 进阶

只反转指定位置范围内的节点，并保留区间两侧的连接。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
