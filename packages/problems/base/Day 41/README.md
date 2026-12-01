# 为 DOM 元素提供链式样式接口

## 题目描述

一个组件需要连续写入几个行内样式。可以给元素包一层窄接口，让连续操作读起来像一组设置。

实现 $(element).css(name, value)，更新单个 CSS 属性，并返回相同包装器供继续调用。支持普通属性和自定义属性。

## 要求

1. css 接收 CSS 属性名和字符串值，例如 background-color。
2. 支持以 -- 开头的 CSS 自定义属性。
3. 连续调用使用同一包装器，并修改真实元素的行内样式。

## 函数签名

```ts
interface StyleChain {
  css: (name: string, value: string) => StyleChain
}
declare function $(element: HTMLElement): StyleChain
```

## 示例

```js
const node = document.createElement('div')
$(node).css('color', 'navy').css('--gap', '8px')

node.style.color // 'navy'
node.style.getPropertyValue('--gap') // '8px'
```

### 两次设置作用在哪个节点

先对 node 设置 color，再对上次 css 的返回值设置 --gap。链结束后，直接读 node.style 能同时读到 navy 和 8px；接收第二个调用的仍是原包装器。

## 边界自测

再创建一个元素并设置不同的 --gap。两个元素的行内样式应各自保留。自定义属性名包括开头的两个连字符，读取请用 getPropertyValue。

## 提示

使用 style.setProperty 处理标准 CSS 属性名和自定义属性。每次写入后返回包装器本身。

## 进阶

增加读取和删除方法，并约定一个方法同时作为 getter 和 setter 时的返回值类型。

## 动手练习

在本题目录填写 `style.js`，或在 `ts/style.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 41/style.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 41/ts/style.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
