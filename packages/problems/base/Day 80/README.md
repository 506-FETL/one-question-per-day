# 计算 DOM 元素树的高度

## 题目描述

需要判断一个容器里元素嵌套了多少层。文本、注释这些节点不参与深度统计。

## 要求

1. 根元素本身算一层。
2. 只沿 children 遍历。
3. 没有根时高度返回 0。

## 函数签名

```ts
declare function getTreeHeight(root: Element | null): number
```

## 示例

```js
const main = document.createElement('main')
main.innerHTML = '<div>文字<p><strong>最深处</strong></p></div>'
getTreeHeight(main) // 4
getTreeHeight(null) // 0
```

### 树高按元素层数计算

main → div → p → strong 这条路径有四个元素，因而高度是 4。另一个更浅的兄弟节点不会增加这条路径的长度；文字和注释也不单独算一层。

## 边界自测

给只有文字的元素计算高度，应为 1。再给一个完全没有根的 null，应为 0。若把根到叶之间的边数当作高度，两个结果会相差一层。

## 提示

记录每一批元素所在深度，用队列或逐层数组扩展子节点。

## 进阶

返回最深元素的路径，比较深度优先与广度优先的额外空间。

## 动手练习

在本题目录填写 `getTreeHeight.js`，或在 `ts/getTreeHeight.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 80/getTreeHeight.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 80/ts/getTreeHeight.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
