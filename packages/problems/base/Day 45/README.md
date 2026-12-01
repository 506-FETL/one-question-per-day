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
export function correspondingNode(firstRoot: Element, secondRoot: Element, target: Element): Element | null {
  // 在这里完成实现
}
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

## 提示

从目标元素向上找到根，记录每一层的子元素下标。把下标序列反向应用到另一棵树上。

## 进阶

如果树里混有文本节点和注释，改用 childNodes 支持任意节点，并明确两棵树的同构条件。

## 文件说明

- JavaScript 练习填写 `correspondingNode.js`，运行 `correspondingNode.spec.js`。
- TypeScript 练习填写 `ts/correspondingNode.ts`，运行 `ts/correspondingNode.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
