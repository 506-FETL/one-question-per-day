# 收集 DOM 子树出现的标签

## 题目描述

调试界面需要列出一个容器内用过哪些标签，以便确认渲染结构。只记录标签类型，不统计重复次数。

## 要求

1. 要统计根元素，使用先序遍历首次出现的顺序。
2. 标签名转为小写，重复类型只出现一次。
3. 输入为空时返回 []。

## 函数签名

```ts
export function domTags(_root: Element | null): string[] {
  // 在这里完成实现
}
```

## 示例

```js
const root = document.createElement('div')
root.innerHTML = '<p><b>加粗</b></p><p>重复</p>'
domTags(root) // ['div', 'p', 'b']
```

## 提示

深度优先遍历时按元素的 children 顺序访问，用 Set 去重并保留插入顺序。

## 进阶

扩展为返回每种标签的出现次数，并支持选择是否遍历开放的影子根。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
