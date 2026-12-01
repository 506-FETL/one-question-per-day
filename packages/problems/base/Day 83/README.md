# 收集 DOM 子树出现的标签

## 题目描述

调试界面需要列出一个容器内用过哪些标签，以便确认渲染结构。只记录标签类型，不统计重复次数。

## 要求

1. 要统计根元素，使用先序遍历首次出现的顺序。
2. 标签名转为小写，重复类型只出现一次。
3. 输入为空时返回 []。

## 函数签名

```ts
declare function domTags(root: Element | null): string[]
```

## 示例

```js
const root = document.createElement('div')
root.innerHTML = '<p><b>加粗</b></p><p>重复</p>'
domTags(root) // ['div', 'p', 'b']
```

### 第一次见到标签的顺序

先记录根 div，再遍历第一个 p 及其中的 b，之后才访问第二个 p。第二个 p 本身已经记录，但仍要遍历它的子元素，否则会漏掉只出现在第二段里的标签。

## 边界自测

将第二个 p 中放入 i，结果应为 ['div', 'p', 'b', 'i']。文本、空格和注释不占结果位置，空根得到空数组。

## 提示

深度优先遍历时按元素的 children 顺序访问，用 Set 去重并保留插入顺序。

## 进阶

扩展为返回每种标签的出现次数，并支持选择是否遍历开放的影子根。

## 动手练习

在本题目录填写 `domTags.js`，或在 `ts/domTags.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 83/domTags.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 83/ts/domTags.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
