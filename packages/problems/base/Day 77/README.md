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
declare function inherit(child: ConstructorLike, parent: ConstructorLike): void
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

### 静态方法和实例方法各走哪条链

new Child() 通过 Child.prototype 寻找父实例方法。Child 自己读取静态成员时则直接沿构造函数的原型查找。这是两次独立的属性查找，需要两条连接。

## 边界自测

在建立继承前先保存 Child.prototype 的引用，并给它加一个方法。连接后引用和方法均须保留；给父构造器加调用计数，建立连接这一步不应使计数增加。

## 提示

分别观察 Child 和 Child.prototype 各自的原型链，它们承担不同的查找职责。

## 进阶

只用早期浏览器可用的 API 复制需要的静态属性，分析复制与实时继承的区别。

## 动手练习

在本题目录填写 `inherit.js`，或在 `ts/inherit.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 77/inherit.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 77/ts/inherit.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
