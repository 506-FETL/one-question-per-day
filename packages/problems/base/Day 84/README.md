# 深入比较数组与普通对象

## 题目描述

两次加载的 JSON 风格数据可能结构一样，但对象引用不同。实现能够判断嵌套值是否等价的比较方法。

## 要求

1. 支持数组、普通对象、日期、正则、循环引用和基本类型。
2. 比较可枚举自有字符串键与 Symbol 键，键顺序不影响结果。
3. 区分正零和负零，NaN 与自身相等。

## 函数签名

```ts
export function deepEqual(_left: unknown, _right: unknown): boolean {
  // 在这里完成实现
}
```

## 示例

```js
deepEqual({ values: [3, { n: 5 }] }, { values: [3, { n: 5 }] }) // true
deepEqual({ value: -0 }, { value: 0 }) // false
```

## 提示

先快速检查基本值与原型。递归遇到对象时记录已经比较过的对象对，避免沿环反复进入。

## 进阶

增加 Map、Set 和自定义类的比较语义，说明别名拓扑不同时是否判等。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
