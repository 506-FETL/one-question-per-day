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
declare function reverseTree<T>(root: TreeNode<T> | null): TreeNode<T> | null
```

## 示例

```js
const leaf = { value: 8, left: null, right: null }
const root = { value: 4, left: leaf, right: null }
reverseTree(root) === root // true
root.left // null
root.right === leaf // true
```

### 只交换根节点为什么不够

假设根 4 的左孩子是 2，2 的左孩子是 1。镜像后 2 应位于 4 的右侧，1 也应位于 2 的右侧；只对根交换一次会把 1 留在错误的位置。

## 边界自测

将同一棵树连续镜像两次，所有连接都应恢复，同时根和子节点仍是原来的对象。单叶节点的两个引用始终为 null，空树则直接返回 null。

## 提示

将当前节点左右子树进行交换，再分别处理两个非空分支。

## 进阶

使用显式栈实现迭代版本，并讨论树退化成单链时的空间变化。

## 动手练习

在本题目录填写 `reverseTree.js`，或在 `ts/reverseTree.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 91/reverseTree.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 91/ts/reverseTree.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
