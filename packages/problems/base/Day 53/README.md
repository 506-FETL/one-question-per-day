# 复制属性描述符和访问器

## 题目描述

普通赋值会读取来源 getter 的值，失去访问器本身。复制组件配置时，有时要保留 getter、setter 和它们的标志。

实现 completeAssign(target, ...sources)。只复制可枚举自有属性，保留 getter、setter 和属性标志，复制时不读取 getter。

## 要求

1. 复制可枚举自有属性的完整描述符，支持 Symbol 属性。
2. 复制时不得触发 getter。目标上访问器使用目标对象作为接收者。
3. 如果目标属性不允许重新定义，应传播 defineProperty 抛出的错误。

## 函数签名

```ts
declare function completeAssign<T extends object>(target: T, ...sources: unknown[]): T
```

## 示例

```js
const source = { get visible() { return this.count > 0 } }
const target = completeAssign({ count: 1 }, source)

target.visible // true
target.count = 0
target.visible // false，仍是 getter
```

### 复制 getter 后再改变接收者

visible 的 getter 会读取 this.count。复制过程应当保留 getter 本身；以后读 target.visible 时，this 才是 target。于是 target.count 从 1 改成 0 后，读到的值也随之改变。

## 边界自测

给 getter 加一个调用计数器。刚复制完应为 0，只在首次读取目标属性时变为 1。再用 getOwnPropertyDescriptor 核对 getter 和可配置、可写等适用标志。

## 提示

对每个来源键调用 getOwnPropertyDescriptor，过滤不可枚举项，再用 defineProperty 安装到目标。

## 进阶

实现一个复制包括不可枚举键在内的版本，检查数组 length 和不可配置属性。

## 动手练习

在本题目录填写 `completeAssign.js`，或在 `ts/completeAssign.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 53/completeAssign.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 53/ts/completeAssign.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
