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
export function assign<T extends object>(target: T, ...sources: unknown[]): T {
  // 在这里完成实现
}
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

## 提示

使用 Reflect.ownKeys 同时枚举字符串键和 Symbol 键，再通过属性的 enumerable 标志过滤。

## 进阶

对比访问器在来源和目标上的执行行为，说明为什么复制描述符不是同一种操作。

## 文件说明

- JavaScript 练习填写 `assign.js`，运行 `assign.spec.js`。
- TypeScript 练习填写 `ts/assign.ts`，运行 `ts/assign.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
