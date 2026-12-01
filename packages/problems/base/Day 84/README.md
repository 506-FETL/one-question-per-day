# 深入比较数组与普通对象

## 题目描述

两次加载的 JSON 风格数据可能结构一样，但对象引用不同。实现能够判断嵌套值是否等价的比较方法。

## 要求

1. 支持数组、普通对象、日期、正则、循环引用和基本类型。
2. 比较可枚举自有字符串键与 Symbol 键，键顺序不影响结果。
3. 区分正零和负零，NaN 与自身相等。

## 函数签名

```ts
declare function deepEqual(left: unknown, right: unknown): boolean
```

## 示例

```js
deepEqual({ values: [3, { n: 5 }] }, { values: [3, { n: 5 }] }) // true
deepEqual({ value: -0 }, { value: 0 }) // false
```

### 两个不同对象如何判等

对象属性的写入顺序可以不同，只要可枚举自有键相同，且每个键对应的值递归相等，就应得到 true。比较中若再次遇到同一对对象，说明沿这条路径进入了循环。

## 边界自测

稀疏数组的空槽与显式 undefined 拥有不同的自有键，应判断为不等。基本类型遵循 Object.is，所以 NaN 等于自身而 -0 与 0 不相等。

## 提示

先快速检查基本值与原型。递归遇到对象时记录已经比较过的对象对，避免沿环反复进入。

## 进阶

增加 Map、Set 和自定义类的比较语义，说明别名拓扑不同时是否判等。

## 动手练习

在本题目录填写 `deepEqual.js`，或在 `ts/deepEqual.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 84/deepEqual.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 84/ts/deepEqual.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
