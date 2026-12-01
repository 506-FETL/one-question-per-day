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

export function $(element: HTMLElement): StyleChain {
  // 在这里完成实现
}
```

## 示例

```js
const node = document.createElement('div')
$(node).css('color', 'navy').css('--gap', '8px')

node.style.color // 'navy'
node.style.getPropertyValue('--gap') // '8px'
```

## 提示

使用 style.setProperty 处理标准 CSS 属性名和自定义属性。每次写入后返回包装器本身。

## 进阶

增加读取和删除方法，并约定一个方法同时作为 getter 和 setter 时的返回值类型。

## 文件说明

- JavaScript 练习填写 `style.js`，运行 `style.spec.js`。
- TypeScript 练习填写 `ts/style.ts`，运行 `ts/style.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
