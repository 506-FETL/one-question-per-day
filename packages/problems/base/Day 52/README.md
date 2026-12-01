# 把可枚举自有属性赋值到目标对象

## 题目描述

合并默认配置时，需要按先默认、后覆盖的顺序，把多个来源对象的属性写到同一个目标。

实现 assign(target, ...sources)。按参数顺序写入字符串键和 Symbol 键，跳过 null 与 undefined 的来源。

## 要求

1. 读取来源对象上的自有、可枚举属性，包含 Symbol 键。
2. 后来的值覆盖之前的值，按普通赋值规则写入目标。
3. 忽略 null 或 undefined 的来源。运行时传入无效目标应抛出 TypeError。

## 函数签名

```ts
declare function assign<T extends object>(target: T, ...sources: unknown[]): T
```

## 示例

```js
const enabled = Symbol('enabled')
const target = { size: 1 }
const result = assign(target, { size: 2 }, { [enabled]: true })

result === target // true
result.size // 2
result[enabled] // true
```

### 复制时什么时候会读取值

多个来源从左至右写入同一目标，后来的同名字段覆盖早先字段。遇到可枚举 getter 时会读取它当下的结果，再把该值写入目标。

## 边界自测

同时准备一个可枚举 Symbol 键、一个不可枚举键和一个继承来的键。只有第一个应被复制。目标对象的身份不变，因此其他持有目标的调用方也能看到更新。

## 提示

使用 Reflect.ownKeys 同时枚举字符串键和 Symbol 键，再通过属性的 enumerable 标志过滤。

## 进阶

对比访问器在来源和目标上的执行行为，说明为什么复制描述符不是同一种操作。

## 动手练习

在本题目录填写 `assign.js`，或在 `ts/assign.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 52/assign.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 52/ts/assign.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
