# 在同构 DOM 树中寻找对应元素

## 题目描述

页面要在两份结构相同的 DOM 预览间同步高亮。不能依赖元素 id 或文本内容，因为两份预览的内容允许不同。

两棵 DOM 子树具有相同的元素结构，给定第一棵树内的目标节点，在另一棵树里找到同一路径的元素。

## 要求

1. 以 children 的下标描述目标位置，忽略文本节点。
2. 目标正好是第一棵树的根时，返回第二棵树的根。
3. 目标不在第一棵树内或目标路径缺失时返回 null。

## 函数签名

```ts
declare function correspondingNode(firstRoot: Element, secondRoot: Element, target: Element): Element | null
```

## 示例

```js
const source = document.createElement('div')
source.innerHTML = '<p>旧值</p><section><b>选中</b></section>'
const destination = document.createElement('div')
destination.innerHTML = '<p>新值</p><section><b>对应</b></section>'

correspondingNode(source, destination, source.querySelector('b')).textContent
// '对应'
```

### 用元素位置描述目标

从源根出发，目标 b 位于第 1 个下标的 section 内，再取它下标为 0 的子元素。到另一棵树沿 [1, 0] 取值，节点的文字或 id 都无需一致。

## 边界自测

在源树的 section 前插入一段文本，路径仍应为 [1, 0]。从目标树删去 section 后再找，应返回 null，不能退回到最近的匹配祖先。

## 提示

从目标元素向上找到根，记录每一层的子元素下标。把下标序列反向应用到另一棵树上。

## 进阶

如果树里混有文本节点和注释，改用 childNodes 支持任意节点，并明确两棵树的同构条件。

## 动手练习

在本题目录填写 `correspondingNode.js`，或在 `ts/correspondingNode.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 45/correspondingNode.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 45/ts/correspondingNode.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
