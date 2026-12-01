# 交换二叉树的左右分支

## 题目描述

一个二叉树视图想把布局镜像。对节点进行左右交换，并在整个子树内递归应用该操作。

## 要求

1. 原地交换每个节点的左右引用。
2. 返回原根节点，空树仍返回 null。
3. 不修改节点值。

## 函数签名

```ts
interface TreeNode<T> {
  value: T
  left: TreeNode<T> | null
  right: TreeNode<T> | null
}

export function reverseTree<T>(_root: TreeNode<T> | null): TreeNode<T> | null {
  // 在这里完成实现
}
```

## 示例

```js
const leaf = { value: 8, left: null, right: null }
const root = { value: 4, left: leaf, right: null }
reverseTree(root) === root // true
root.left // null
root.right === leaf // true
```

## 提示

将当前节点左右子树进行交换，再分别处理两个非空分支。

## 进阶

使用显式栈实现迭代版本，并讨论树退化成单链时的空间变化。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
