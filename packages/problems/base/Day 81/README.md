# 模拟 new 的实例化过程

## 题目描述

调用一个能够作为构造器的普通函数时，new 负责创建对象、设置原型并决定返回哪个对象。请手写这几个步骤。

## 要求

1. 构造器接收传入参数。
2. 构造器返回对象或函数时采用该返回值，其他情况返回新实例。
3. 普通构造函数有效，不支持 class 或依赖 new.target 的构造函数。

## 函数签名

```ts
type Initializer<A extends unknown[]> = ((this: object, ...args: A) => unknown) & {
  prototype: unknown
}
declare function createInstance<A extends unknown[]>(initializer: Initializer<A>, ...args: A): object
```

## 示例

```js
function Card(label) { this.label = label }
const card = createInstance(Card, '已读')
card.label // '已读'
card instanceof Card // true
```

### 构造器可以显式替换实例

先为 Card 准备以 Card.prototype 为原型的新对象，再把这个对象作为 this 调用 Card。构造器只给 this 设 label 时应得到这个实例；若它显式返回另一个对象则采用那个对象。

## 边界自测

分别让构造器返回 0、null 和一个函数。前两次仍得到创建的实例，第三次须得到返回的函数本身。本题只处理可按普通函数调用的构造器。

## 提示

用 Object.create 建立原型关系，再用 Reflect.apply 将新对象作为 this。

## 进阶

比较 Reflect.construct 的行为，说明为什么 ES 标准里的 class 不能通过普通调用模拟。

## 动手练习

在本题目录填写 `createInstance.js`，或在 `ts/createInstance.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 81/createInstance.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 81/ts/createInstance.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
