# 模拟 new 的实例化过程

## 题目描述

调用一个能够作为构造器的普通函数时，new 负责创建对象、设置原型并决定返回哪个对象。请手写这几个步骤。

## 要求

1. 构造器接收传入参数。
2. 构造器返回对象或函数时采用该返回值，其他情况返回新实例。
3. 普通构造函数有效，不支持 class 或依赖 new.target 的构造函数。

## 函数签名

```ts
type Initializer<A extends unknown[]> = ((this: object, ...args: A) => unknown) & { prototype: unknown }

export function createInstance<A extends unknown[]>(_initializer: Initializer<A>, ..._args: A): object {
  // 在这里完成实现
}
```

## 示例

```js
function Card(label) { this.label = label }
const card = createInstance(Card, '已读')
card.label // '已读'
card instanceof Card // true
```

## 提示

用 Object.create 建立原型关系，再用 Reflect.apply 将新对象作为 this。

## 进阶

比较 Reflect.construct 的行为，说明为什么 ES 标准里的 class 不能通过普通调用模拟。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
