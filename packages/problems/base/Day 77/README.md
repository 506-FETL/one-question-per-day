# 手动连接构造函数的继承链

## 题目描述

两个传统构造函数已经分别定义了原型方法。现在需要子实例能访问父实例的方法，并允许子构造函数访问父构造函数的静态属性。

## 要求

1. 连接构造函数与原型对象两条继承链。
2. 保留子构造函数原型上已定义的属性。
3. 建立继承关系不执行父构造函数。

## 函数签名

```ts
interface ConstructorLike {
  prototype: object
}

export function inherit(_child: ConstructorLike, _parent: ConstructorLike): void {
  // 在这里完成实现
}
```

## 示例

```js
function Parent() {}
Parent.prototype.say = () => '父级'
function Child() {}
Child.prototype.own = () => '子级'
inherit(Child, Parent)
const child = new Child()
child.say() // '父级'
child.own() // '子级'
child instanceof Parent // true
```

## 提示

分别观察 Child 和 Child.prototype 各自的原型链，它们承担不同的查找职责。

## 进阶

只用早期浏览器可用的 API 复制需要的静态属性，分析复制与实时继承的区别。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
