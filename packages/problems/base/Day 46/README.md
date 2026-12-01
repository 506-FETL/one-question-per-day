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
export function detectType(value: unknown): string {
  // 在这里完成实现
}
```

## 示例

```js
detectType(null) // 'null'
detectType(new Map()) // 'map'
detectType([]) // 'array'
detectType(/abc/) // 'regexp'
```

## 提示

查看 Object.prototype.toString 以不同接收者调用时的结果，再切出方括号里的内建标签。

## 进阶

比较跨 iframe 的数组判断，并解释为什么标签可以被 Symbol.toStringTag 改写。

## 文件说明

- JavaScript 练习填写 `detectType.js`，运行 `detectType.spec.js`。
- TypeScript 练习填写 `ts/detectType.ts`，运行 `ts/detectType.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
