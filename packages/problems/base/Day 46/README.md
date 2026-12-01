# 获取能区分内建对象的类型名

## 题目描述

数据调试面板希望把 Map、数组和日期分别显示。typeof 对大多数对象都给出 object，单用它无法满足这个需求。

实现 detectType(value)，返回小写类型名。要求区分 null、数组、日期、Map、Set 和普通对象。考虑 Symbol.toStringTag 可以伪造标签。

## 要求

1. 返回小写标签，覆盖 primitive、array、date、regexp、map 和 set。
2. null 与 undefined 有各自的标签。
3. 本题按 Object.prototype.toString 的标签规则输出，设置 Symbol.toStringTag 的对象会影响结果。

## 函数签名

```ts
declare function detectType(value: unknown): string
```

## 示例

```js
detectType(null) // 'null'
detectType(new Map()) // 'map'
detectType([]) // 'array'
detectType(/abc/) // 'regexp'
```

### 原生类型标签提供了什么

对 null、数组和日期直接使用 typeof 会得到相同的 object。本题需要分别报告 null、array、date，调用方据此选择不同的显示方式。

## 边界自测

给普通对象设置 Symbol.toStringTag 为 Widget，期望输出 widget。这里识别的是 JavaScript 暴露的标签，因此这个工具不能用来验证一个对象的来源。

## 提示

查看 Object.prototype.toString 以不同接收者调用时的结果，再切出方括号里的内建标签。

## 进阶

比较跨 iframe 的数组判断，并解释为什么标签可以被 Symbol.toStringTag 改写。

## 动手练习

在本题目录填写 `detectType.js`，或在 `ts/detectType.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 46/detectType.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 46/ts/detectType.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
