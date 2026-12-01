# 计算 DOM 元素树的高度

## 题目描述

需要判断一个容器里元素嵌套了多少层。文本、注释这些节点不参与深度统计。

## 要求

1. 根元素本身算一层。
2. 只沿 children 遍历。
3. 没有根时高度返回 0。

## 函数签名

```ts
export function getTreeHeight(_root: Element | null): number {
  // 在这里完成实现
}
```

## 示例

```js
const main = document.createElement('main')
main.innerHTML = '<div>文字<p><strong>最深处</strong></p></div>'
getTreeHeight(main) // 4
getTreeHeight(null) // 0
```

## 提示

记录每一批元素所在深度，用队列或逐层数组扩展子节点。

## 进阶

返回最深元素的路径，比较深度优先与广度优先的额外空间。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
